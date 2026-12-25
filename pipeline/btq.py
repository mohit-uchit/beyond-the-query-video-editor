#!/usr/bin/env python3
"""Beyond the Query video editor: the command-line half of the skill.

    python3 pipeline/btq.py doctor
    python3 pipeline/btq.py new ~/Movies/rec.mp4 --name gke-deploy --style classic [--accent violet] [--music focus]
    python3 pipeline/btq.py transcribe gke-deploy
    python3 pipeline/btq.py plan gke-deploy            # decide cuts: silences, fillers, retakes -> cuts.json + cuts.md
    python3 pipeline/btq.py apply gke-deploy           # cut + clean the audio -> cut.mp4, words.json, edit.json
    (Claude fills edit.json: intro, chapters, lower thirds, callouts, zooms, highlights)
    python3 pipeline/btq.py mix gke-deploy             # voice + music bed (ducked) + sound effects, mastered to -14 LUFS
    python3 pipeline/btq.py render gke-deploy          # final.mp4 (+ shorts from shorts.json, thumbnail from thumb.json)
    python3 pipeline/btq.py check gke-deploy           # loudness, black frames, duration, contact sheet

Needs: ffmpeg, Node 18+, numpy. Transcription: whisper.cpp (`whisper-cli`) or the `openai-whisper` / `faster-whisper` Python package.
"""
import argparse, json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENGINE = ROOT / "engine"
JOBS = ENGINE / "public" / "jobs"
ASSETS = ROOT / "assets"
SR = 48000
FILLERS = {"um", "uh", "uhm", "umm", "erm", "er", "ah", "hmm", "mm", "mhm"}
STYLE_MUSIC = {"classic": "focus", "midnight": "focus", "terminal": "drive", "aurora": "bright", "minimal": "calm", "bold": "drive", "editorial": "calm", "neon": "drive"}


def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode != 0:
        sys.exit(f"command failed: {' '.join(map(str, cmd))}\n{r.stderr[-2000:]}")
    return r.stdout


def job_dir(name):
    d = JOBS / name
    if not d.exists():
        sys.exit(f"no job '{name}' (looked in {d}); create it with: btq.py new <recording> --name {name}")
    return d


def load(p, default=None):
    p = Path(p)
    return json.loads(p.read_text()) if p.exists() else default


def save(p, obj):
    Path(p).write_text(json.dumps(obj, indent=2, ensure_ascii=False) + "\n")


def probe(path):
    j = json.loads(run(["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(path)]))
    v = next((s for s in j["streams"] if s["codec_type"] == "video"), None)
    a = next((s for s in j["streams"] if s["codec_type"] == "audio"), None)
    fps = 30.0
    if v and v.get("avg_frame_rate", "0/0") != "0/0":
        n, d = v["avg_frame_rate"].split("/"); fps = float(n) / float(d or 1)
    return {"duration": float(j["format"]["duration"]), "width": v and v["width"], "height": v and v["height"], "fps": round(fps, 3), "audio": bool(a), "sample_rate": a and int(a["sample_rate"])}


def read_audio(path, sr=16000, mono=True, start=None, dur=None):
    import numpy as np
    cmd = ["ffmpeg", "-v", "error"] + (["-ss", str(start)] if start is not None else []) + ["-i", str(path)] + (["-t", str(dur)] if dur else []) + ["-f", "f32le", "-ac", "1" if mono else "2", "-ar", str(sr), "-"]
    raw = subprocess.run(cmd, capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).astype(np.float64)
    return x if mono else x.reshape(-1, 2)


def write_wav(path, x, sr=SR):
    import numpy as np, wave
    x = np.clip(x, -1, 1)
    pcm = (x * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1 if x.ndim == 1 else x.shape[1]); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())


# ───────────────────────── doctor / new ─────────────────────────
def cmd_doctor(a):
    ok = True
    for tool in ["ffmpeg", "ffprobe", "node", "npx"]:
        p = shutil.which(tool); print(f"{'✓' if p else '✗'} {tool} {p or '(missing)'}"); ok &= bool(p)
    try:
        import numpy; print(f"✓ numpy {numpy.__version__}")
    except ImportError:
        print("✗ numpy (pip install numpy)"); ok = False
    w = whisper_backend()
    print(f"{'✓' if w else '✗'} transcription: {w or 'none. Install whisper.cpp (brew install whisper-cpp) or pip install openai-whisper'}")
    if w == "whisper-cli":
        m = whisper_model()
        print(f"{'✓' if m else '!'} whisper.cpp model: {m or 'not found. See README: download ggml-base.en.bin and set BTQ_WHISPER_MODEL'}")
    nm = (ENGINE / "node_modules").exists()
    print(f"{'✓' if nm else '✗'} engine dependencies {'installed' if nm else '(run: cd engine && npm install)'}")
    for m in ["focus", "drive", "calm", "bright"]:
        if not (ASSETS / "music" / f"{m}.mp3").exists(): print(f"✗ music {m}.mp3 missing (run: node pipeline/music.mjs)"); ok = False
    print("ready" if ok else "fix the items marked ✗")


def cmd_new(a):
    src = Path(a.recording).expanduser().resolve()
    if not src.exists(): sys.exit(f"recording not found: {src}")
    name = a.name or re.sub(r"[^a-z0-9]+", "-", src.stem.lower()).strip("-")
    d = JOBS / name; d.mkdir(parents=True, exist_ok=True)
    info = probe(src)
    if not info["audio"]: sys.exit("the recording has no audio track")
    job = {"name": name, "source": str(src), "info": info, "style": a.style, "accent": a.accent, "music": a.music or STYLE_MUSIC.get(a.style, "focus"), "fit": a.fit}
    save(d / "job.json", job)
    print(f"job {name}: {info['duration']:.1f}s {info['width']}x{info['height']} @ {info['fps']} fps -> {d}")


# ───────────────────────── transcribe ─────────────────────────
def whisper_backend():
    if shutil.which("whisper-cli"): return "whisper-cli"
    for mod, nm in [("faster_whisper", "faster-whisper"), ("whisper", "openai-whisper")]:
        try:
            __import__(mod); return nm
        except ImportError: pass
    return None


def whisper_model():
    cands = [os.environ.get("BTQ_WHISPER_MODEL", ""), str(Path.home() / ".cache/btq/ggml-base.en.bin"), str(Path.home() / ".cache/btq/ggml-small.en.bin")]
    return next((c for c in cands if c and Path(c).exists()), None)


def cmd_transcribe(a):
    d = job_dir(a.job); job = load(d / "job.json")
    wav = d / "voice16k.wav"
    run(["ffmpeg", "-v", "error", "-y", "-i", job["source"], "-vn", "-ac", "1", "-ar", "16000", str(wav)])
    be = a.backend or whisper_backend(); words = []
    prompt = a.prompt or job.get("prompt", "")
    print(f"transcribing with {be}…")
    if be == "whisper-cli":
        m = whisper_model()
        if not m: sys.exit("whisper.cpp model missing. Download one (see README) and set BTQ_WHISPER_MODEL=/path/ggml-base.en.bin")
        out = d / "whisper"
        cmd = ["whisper-cli", "-m", m, "-f", str(wav), "-ml", "1", "-sow", "-ojf", "-of", str(out), "-np", "-t", str(os.cpu_count() or 4)]
        if prompt: cmd += ["--prompt", prompt]
        if a.language: cmd += ["-l", a.language]
        run(cmd)
        for s in load(str(out) + ".json")["transcription"]:
            t = s["text"].strip()
            if t: words.append({"w": t, "s": s["offsets"]["from"] / 1000, "e": s["offsets"]["to"] / 1000})
    elif be == "faster-whisper":
        from faster_whisper import WhisperModel
        model = WhisperModel(a.model or "small", compute_type="int8")
        segs, _ = model.transcribe(str(wav), word_timestamps=True, initial_prompt=prompt or None, language=a.language)
        for s in segs:
            for w in s.words: words.append({"w": w.word.strip(), "s": w.start, "e": w.end})
    elif be == "openai-whisper":
        import whisper
        model = whisper.load_model(a.model or "small")
        r = model.transcribe(str(wav), word_timestamps=True, initial_prompt=prompt or None, language=a.language)
        for s in r["segments"]:
            for w in s.get("words", []): words.append({"w": w["word"].strip(), "s": w["start"], "e": w["end"]})
    else:
        sys.exit("no transcription backend; run doctor")
    words = [w for w in words if w["w"] and not w["w"].startswith("[")]
    save(d / "words.src.json", words)
    (d / "transcript.txt").write_text(" ".join(w["w"] for w in words) + "\n")
    print(f"{len(words)} words -> words.src.json, transcript.txt")


# ───────────────────────── plan cuts ─────────────────────────
def energy_db(path, hop=0.01):
    import numpy as np
    x = read_audio(path, 16000); h = int(16000 * hop); n = len(x) // h
    e = 20 * np.log10(np.sqrt((x[: n * h].reshape(n, h) ** 2).mean(1)) + 1e-7)
    return np.convolve(e, np.ones(3) / 3, "same")


def norm(w): return re.sub(r"[^a-z0-9']", "", w.lower())


def cmd_plan(a):
    import numpy as np
    d = job_dir(a.job); job = load(d / "job.json"); words = load(d / "words.src.json")
    if words is None: sys.exit("run transcribe first")
    dur = job["info"]["duration"]
    e = energy_db(d / "voice16k.wav")
    floor = float(np.percentile(e[e > -90], 10)) if (e > -90).any() else -60
    thr = max(-48.0, min(-30.0, floor + a.threshold))
    removed = []
    # 1) silences: quiet for longer than --gap, shortened to --keep
    i, n = 0, len(e)
    while i < n:
        if e[i] < thr:
            j = i
            while j < n and e[j] < thr: j += 1
            s, t = i / 100, j / 100
            # silence is judged by the audio, not by whisper: its word times drift by a few hundred ms around pauses
            if t - s >= a.gap:
                pad = a.keep / 2
                if s == 0: removed.append({"a": 0.0, "b": max(0.0, t - 0.15), "why": "silence at start"})
                elif j >= n: removed.append({"a": s + 0.25, "b": dur, "why": "silence at end"})
                else: removed.append({"a": s + pad, "b": t - pad, "why": f"pause {t - s:.1f}s"})
            i = j
        else: i += 1
    # 2) filler words
    if not a.no_fillers:
        for w in words:
            if norm(w["w"]) in FILLERS and w["e"] - w["s"] < 1.2:
                removed.append({"a": w["s"] - 0.03, "b": w["e"] + 0.05, "why": f"filler '{w['w']}'"})
    # 3) retakes: a phrase restarted within 15 s; the earlier attempt goes
    if not a.no_retakes:
        tok = [norm(w["w"]) for w in words]; k = a.retake_words; i = 0
        while i < len(words) - k:
            hit = None
            for j in range(i + 1, min(len(words) - k + 1, i + 60)):
                if words[j]["s"] - words[i]["s"] > 15: break
                if tok[i:i + k] == tok[j:j + k] and all(tok[i:i + k]) and words[j]["s"] - words[j - 1]["e"] > 0.25:
                    hit = j
            if hit:
                removed.append({"a": words[i]["s"] - 0.05, "b": words[hit]["s"] - 0.08, "why": "retake: '" + " ".join(w["w"] for w in words[i:hit])[:80] + "'"})
                i = hit
            else: i += 1
    # merge into keep-segments
    rm = sorted([r for r in removed if r["b"] - r["a"] > 0.05], key=lambda r: r["a"])
    merged = []
    for r in rm:
        if merged and r["a"] <= merged[-1]["b"] + 0.08: merged[-1]["b"] = max(merged[-1]["b"], r["b"]); merged[-1]["why"] += "; " + r["why"]
        else: merged.append(dict(r))
    keep, t = [], 0.0
    for r in merged:
        if r["a"] - t > 0.3: keep.append([round(t, 3), round(r["a"], 3)])
        t = max(t, r["b"])
    if dur - t > 0.15: keep.append([round(t, 3), round(dur, 3)])
    save(d / "cuts.json", {"keep": keep, "removed": merged, "threshold_db": round(thr, 1)})
    total = sum(b - a_ for a_, b in keep)
    lines = [f"# Cuts for {a.job}", "", f"Source {dur:.1f}s -> {total:.1f}s ({100 * (1 - total / dur):.0f}% shorter), {len(keep)} segments. Silence threshold {thr:.1f} dB.", "", "| from | to | removed | reason |", "|---|---|---|---|"]
    for r in merged: lines.append(f"| {r['a']:.2f} | {r['b']:.2f} | {r['b'] - r['a']:.2f}s | {r['why']} |")
    lines += ["", "Edit cuts.json by hand to restore anything (delete a row from `removed` and re-run `plan`, or edit `keep`), then run `apply`."]
    (d / "cuts.md").write_text("\n".join(lines) + "\n")
    print(f"{len(merged)} cuts, {dur:.1f}s -> {total:.1f}s. Review cuts.md")


# ───────────────────────── apply cuts ─────────────────────────
def remap(t, keep):
    o = 0.0
    for a_, b in keep:
        if t < a_: return o
        if t <= b: return o + t - a_
        o += b - a_
    return o


def cmd_apply(a):
    d = job_dir(a.job); job = load(d / "job.json"); cuts = load(d / "cuts.json")
    keep = cuts["keep"] if cuts else [[0, job["info"]["duration"]]]
    fps = 30
    parts, labels = [], []
    for i, (s, e) in enumerate(keep):
        fd = min(0.012, (e - s) / 4)
        parts.append(f"[0:v]trim=start={s}:end={e},setpts=PTS-STARTPTS,fps={fps}[v{i}];")
        parts.append(f"[0:a]atrim=start={s}:end={e},asetpts=PTS-STARTPTS,afade=t=in:d={fd},afade=t=out:st={max(0, e - s - fd)}:d={fd}[a{i}];")
        labels.append(f"[v{i}][a{i}]")
    clean = "highpass=f=75,lowpass=f=16000" + (",afftdn=nf=-25:tn=1" if not a.no_denoise else "") + ",acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2"
    graph = "".join(parts) + "".join(labels) + f"concat=n={len(keep)}:v=1:a=1[vc][ac];[ac]{clean}[ao]"
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as f: f.write(graph); gp = f.name
    w, h = job["info"]["width"], job["info"]["height"]
    scale = [] if (w <= 1920 and h <= 1080) else ["-vf", "scale=1920:-2"]
    print(f"cutting {len(keep)} segments…")
    run(["ffmpeg", "-v", "error", "-y", "-i", job["source"], "-filter_complex_script", gp, "-map", "[vc]", "-map", "[ao]", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-ar", str(SR), "-movflags", "+faststart", str(d / "cut.mp4")])
    os.unlink(gp)
    words = load(d / "words.src.json", [])
    out = []
    for wd in words:  # keep a word if most of it survived; clamp it to its segment (whisper times drift at pauses)
        for s, e in keep:
            if min(e, wd["e"]) - max(s, wd["s"]) >= 0.5 * max(0.05, wd["e"] - wd["s"]) or s <= (wd["s"] + wd["e"]) / 2 <= e:
                ws, we = max(s, wd["s"]), min(e, wd["e"])
                out.append({"w": wd["w"], "s": round(remap(ws, keep), 3), "e": round(remap(max(we, ws + 0.08), keep), 3)}); break
    out = [w for w in out if norm(w["w"]) not in FILLERS]
    save(d / "words.json", out)
    write_srt(d / "captions.srt", out, offset=0)
    dur = probe(d / "cut.mp4")["duration"]
    ep = d / "edit.json"; edit = load(ep, {})
    edit.update({"style": job["style"], "duration": round(dur, 3), "video": f"jobs/{job['name']}/cut.mp4", "audio": f"jobs/{job['name']}/mix.wav", "srcWidth": min(w, 1920), "srcHeight": round(h * min(1, 1920 / w)), "fit": job.get("fit", "frame"), "words": out})
    if job.get("accent"): edit["accent"] = job["accent"]
    edit.setdefault("intro", {"title": "TODO: title with one *accent* word", "subtitle": ""})
    edit.setdefault("outro", {"title": "Thanks for *watching*", "cta": "TODO: one question for the comments"})
    for k in ["chapters", "lowerThirds", "callouts", "zooms", "highlights"]: edit.setdefault(k, [])
    edit.setdefault("progress", True); edit.setdefault("watermark", True)
    save(ep, edit)
    print(f"cut.mp4 {dur:.1f}s, words.json ({len(out)} words), edit.json updated")


def write_srt(path, words, offset=0.0, max_chars=42):
    """Plain SRT of the cut video (upload it to YouTube as subtitles; add the intro length as offset for final.mp4)."""
    lines, cur = [], []
    for w in words:
        if cur and (sum(len(x["w"]) + 1 for x in cur) + len(w["w"]) > max_chars or w["s"] - cur[-1]["e"] > 0.6 or re.search(r"[.?!]$", cur[-1]["w"])):
            lines.append(cur); cur = []
        cur.append(w)
    if cur: lines.append(cur)
    ts = lambda t: f"{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{int(t % 60):02d},{int(round(t % 1 * 1000)) % 1000:03d}"
    Path(path).write_text("\n".join(f"{i + 1}\n{ts(l[0]['s'] + offset)} --> {ts(l[-1]['e'] + offset + 0.2)}\n{' '.join(x['w'] for x in l)}\n" for i, l in enumerate(lines)))


# ───────────────────────── mix ─────────────────────────
def cmd_mix(a):
    import numpy as np
    d = job_dir(a.job); job = load(d / "job.json"); edit = load(d / "edit.json")
    if not edit: sys.exit("run apply first")
    I = 0.0 if edit.get("intro") is None else (edit["intro"].get("dur", 4) if edit.get("intro") else 4)
    O = 0.0 if edit.get("outro") is None else (edit["outro"].get("dur", 6) if edit.get("outro") else 6)
    win = a.window
    voice = read_audio(d / "cut.mp4", SR, mono=False, start=win[0] if win else None, dur=(win[1] - win[0]) if win else None)
    off = 0.0 if win else I
    total = (win[1] - win[0]) if win else I + edit["duration"] + O
    N = int(total * SR); mix_v = np.zeros((N, 2))
    k = min(len(voice), N - int(off * SR)); mix_v[int(off * SR): int(off * SR) + k] = voice[:k]
    db = lambda x: 10 ** (x / 20)
    # music: loop with a 2 s equal-power crossfade
    mood = a.music or job.get("music") or STYLE_MUSIC.get(edit["style"], "focus")
    bed = np.zeros((N, 2))
    if mood != "none":
        m = read_audio(ASSETS / "music" / f"{mood}.mp3", SR, mono=False); x = 2 * SR; p = 0; seg = len(m)
        while p < N:
            c = m.copy(); r = np.linspace(0, 1, x)[:, None]
            if p: c[:x] *= np.sqrt(r)
            c[-x:] *= np.sqrt(1 - r); kk = min(len(c), N - p); bed[p:p + kk] += c[:kk]; p += seg - x
        # ducking target per 10 ms: low under speech, higher in gaps, highest on intro/outro cards
        words = edit.get("words", [])
        g = np.full(N // 480 + 2, a.gap_db)
        for w in words:
            ws, we = (w["s"] - win[0], w["e"] - win[0]) if win else (w["s"] + off, w["e"] + off)
            g[max(0, int((ws - 0.3) * 100)): max(0, int((we + 0.35) * 100))] = a.speech_db
        if not win:
            g[: int(I * 100)] = a.card_db; g[int((I + edit["duration"]) * 100):] = a.card_db
        sm = np.zeros_like(g); y = g[0]
        for i, tv in enumerate(g): y += (tv - y) * (0.06 if tv < y else 0.02); sm[i] = y
        gain = db(np.interp(np.arange(N) / 480, np.arange(len(sm)), sm))
        t = np.arange(N) / SR; gain *= np.interp(t, [0, 0.4, total - 2.5, total], [0, 1, 1, 0])
        bed *= gain[:, None]
    # sound effects on the edit's events
    fx = np.zeros((N, 2)); cache = {}
    def put(name, at, level):
        if at < 0 or at >= total: return
        if name not in cache: cache[name] = read_audio(ASSETS / "sfx" / f"{name}.wav", SR, mono=True)
        s = cache[name]; s = s / (np.abs(s).max() or 1) * db(level); i = int(at * SR); kk = min(len(s), N - i)
        fx[i:i + kk] += s[:kk, None]
    T = (lambda t: t - win[0]) if win else (lambda t: t + I)
    if not win and I:
        put("whoosh", 0.05, -20); put("pop-soft", 1.0, -26); put("confirm", 1.25, -24)
    for c in edit.get("chapters", []): put("whoosh", T(c["t"]) - 0.25, -20); put("glass", T(c["t"]) + 0.45, -26)
    for l in edit.get("lowerThirds", []): put("swish-2", T(l["t"]), -25)
    for c in edit.get("callouts", []): put("pop", T(c["t"]) + 0.05, -26)
    for h in edit.get("highlights", []): put("select", T(h["t"]), -28)
    for z in edit.get("zooms", []): put("swish-1", T(z["t"]), -29)
    if not win and O: put("bong", I + edit["duration"] + 0.2, -24)
    if win: put("swish-3", (win[1] - win[0]) - 2.4, -22)
    premix = mix_v + bed + fx
    tmp = d / "premix.wav"; write_wav(tmp, premix / max(1.0, np.abs(premix).max()))
    outp = d / (a.out or "mix.wav")
    lufs, tp = a.lufs, -1.0
    meas = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(tmp), "-af", f"loudnorm=I={lufs}:TP={tp}:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(meas[meas.rfind("{"): meas.rfind("}") + 1])
    run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", f"loudnorm=I={lufs}:TP={tp}:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample={SR}", "-c:a", "pcm_s16le", str(outp)])
    tmp.unlink()
    print(f"{outp.name}: {total:.1f}s, music '{mood}', mastered to {lufs} LUFS / {tp} dBTP")


# ───────────────────────── render ─────────────────────────
def remotion(args):
    env = dict(os.environ)
    cmd = ["npx", "remotion"] + args
    if env.get("BTQ_CHROME"): cmd += ["--browser-executable", env["BTQ_CHROME"]]
    r = subprocess.run(cmd, cwd=ENGINE, env=env)
    if r.returncode: sys.exit("render failed")


def cmd_render(a):
    d = job_dir(a.job); edit = load(d / "edit.json")
    if not (d / "mix.wav").exists(): sys.exit("run mix first")
    what = a.what
    if what in ("edit", "all"):
        remotion(["render", "Edit", str(d / "final.mp4"), f"--props={d / 'edit.json'}", "--crf=18", f"--concurrency={a.concurrency}"])
    if what in ("shorts", "all") and (d / "shorts.json").exists():
        for s in load(d / "shorts.json"):
            sid = s["id"]
            cmd_mix(argparse.Namespace(job=a.job, window=[s["from"], s["to"]], out=f"short-{sid}.wav", music=None, gap_db=-20, speech_db=-30, card_db=-14, lufs=-14))
            props = {**edit, **s, "shortAudio": f"jobs/{d.name}/short-{sid}.wav", "style": s.get("style", edit["style"])}
            pp = d / f"short-{sid}.props.json"; save(pp, props)
            remotion(["render", "Short", str(d / f"short-{sid}.mp4"), f"--props={pp}", "--crf=18", f"--concurrency={a.concurrency}"])
    if what in ("thumb", "all") and (d / "thumb.json").exists():
        tp = {**load(d / "thumb.json"), "video": edit.get("video")}; tp.setdefault("style", edit["style"]); tp.setdefault("accent", edit.get("accent")); pp = d / "thumb.props.json"; save(pp, tp)
        remotion(["still", "Thumb", str(d / "thumbnail.png"), f"--props={pp}"])
    intro = 0.0 if edit.get("intro") is None else (edit["intro"] or {}).get("dur", 4)
    write_srt(d / "captions.srt", edit.get("words", []), offset=intro)  # timed for final.mp4
    # deliver next to the recording: <recording folder>/<name>-edited/
    job = load(d / "job.json"); dest = Path(a.out).expanduser() if a.out else Path(job["source"]).parent / f"{job['name']}-edited"
    dest.mkdir(parents=True, exist_ok=True); sent = []
    for f in [*d.glob("final.mp4"), *d.glob("short-*.mp4"), *d.glob("thumbnail.png"), *d.glob("youtube.md"), *d.glob("captions.srt")]:
        shutil.copy2(f, dest / f.name); sent.append(f.name)
    print(f"delivered to {dest}: {', '.join(sorted(sent))}")


# ───────────────────────── QA ─────────────────────────
def cmd_sheet(a):
    v = Path(a.video).expanduser(); info = probe(v); n = a.n
    out = Path(a.out) if a.out else v.with_suffix(".sheet.png")
    times = [info["duration"] * (i + 0.5) / n for i in range(n)]
    with tempfile.TemporaryDirectory() as td:
        for i, t in enumerate(times):
            run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(v), "-frames:v", "1", "-vf", "scale=480:-2", f"{td}/{i:03d}.png"])
        cols = 4
        run(["ffmpeg", "-v", "error", "-y", "-i", f"{td}/%03d.png", "-vf", f"tile={cols}x{(n + cols - 1) // cols}:padding=6:color=black", "-frames:v", "1", str(out)])
    print(f"contact sheet -> {out}  (times: {', '.join(f'{t:.1f}' for t in times)})")


def cmd_check(a):
    d = job_dir(a.job); f = d / "final.mp4"
    if not f.exists(): sys.exit("no final.mp4 yet")
    info = probe(f)
    loud = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(f), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", loud); P = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", loud)
    black = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(f), "-vf", "blackdetect=d=0.4:pix_th=0.06", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr
    bl = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", black)
    print(f"final.mp4 {info['duration']:.1f}s {info['width']}x{info['height']} @ {info['fps']} fps")
    print(f"loudness {I[-1] if I else '?'} LUFS (target -14), true peak {P[-1] if P else '?'} dBFS (target ≤ -1)")
    print("black gaps: " + (", ".join(f"{float(s):.1f}-{float(e):.1f}s" for s, e in bl) if bl else "none"))
    cmd_sheet(argparse.Namespace(video=str(f), n=16, out=str(d / "final.sheet.png")))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("doctor")
    s = sub.add_parser("new"); s.add_argument("recording"); s.add_argument("--name"); s.add_argument("--style", default="classic"); s.add_argument("--accent"); s.add_argument("--music", choices=["focus", "drive", "calm", "bright", "none"]); s.add_argument("--fit", default="frame", choices=["frame", "full"])
    s = sub.add_parser("transcribe"); s.add_argument("job"); s.add_argument("--backend"); s.add_argument("--model"); s.add_argument("--language"); s.add_argument("--prompt", help="names and terms the speaker uses, to help spelling")
    s = sub.add_parser("plan"); s.add_argument("job"); s.add_argument("--gap", type=float, default=0.6, help="pauses longer than this are shortened"); s.add_argument("--keep", type=float, default=0.28, help="seconds of each long pause to keep"); s.add_argument("--threshold", type=float, default=12, help="dB above the noise floor that counts as speech"); s.add_argument("--no-fillers", action="store_true"); s.add_argument("--no-retakes", action="store_true"); s.add_argument("--retake-words", type=int, default=4)
    s = sub.add_parser("apply"); s.add_argument("job"); s.add_argument("--no-denoise", action="store_true")
    s = sub.add_parser("mix"); s.add_argument("job"); s.add_argument("--music", choices=["focus", "drive", "calm", "bright", "none"]); s.add_argument("--window", type=float, nargs=2); s.add_argument("--out"); s.add_argument("--speech-db", type=float, default=-30); s.add_argument("--gap-db", type=float, default=-21); s.add_argument("--card-db", type=float, default=-13); s.add_argument("--lufs", type=float, default=-14)
    s = sub.add_parser("render"); s.add_argument("job"); s.add_argument("--out", help="delivery folder (default: next to the recording)"); s.add_argument("--what", default="all", choices=["edit", "shorts", "thumb", "all"]); s.add_argument("--concurrency", type=int, default=max(1, (os.cpu_count() or 4) // 2))
    s = sub.add_parser("sheet"); s.add_argument("video"); s.add_argument("--n", type=int, default=12); s.add_argument("--out")
    s = sub.add_parser("check"); s.add_argument("job")
    a = p.parse_args()
    globals()["cmd_" + a.cmd](a)


if __name__ == "__main__":
    main()
