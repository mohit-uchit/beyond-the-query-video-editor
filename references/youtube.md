# YouTube package: `youtube.md` and the thumbnail

Base every claim on the transcript.

## Title (60 characters or fewer)
The outcome plus the main named tool, with no clickbait. Give 3 options and mark the one you recommend. For example:
- "Deploy a FastAPI model to GKE with GitHub Actions"
- "Why my Kubernetes API test timed out (and the fix)"

## Description
1. Two sentences: what the viewer builds or learns, with real tool names.
2. A short paragraph on the problem or twist the video covers.
3. "To follow along, you need …": prerequisites and any costs ("The GKE cluster and load balancer can incur charges.").
4. **Chapters**:
   - The first line is `00:00 <what the intro promises>`.
   - There are at least 3 chapters, each at least 10 s long.
   - Times are `final.mp4` times: the chapter card's start in film time.
   - Titles are the chapter titles without asterisks.
5. One useful command or link from the video, if there is one.
6. The question for the comments, the same one as in the outro.
7. Credits: "Music: original bed made for Beyond the Query (CC0). Sound effects: Kenney (kenney.nl) and OpenGameArt contributors, CC0." If the user supplied other music, use its required attribution.
8. Three hashtags, for example `#GKE #FastAPI #MLOps`.

## Tags
8–15 lowercase phrases a person would type into search.

## Pinned comment
One line that restates the question and adds a small extra tip that isn't in the video.

## Thumbnail (1280×720)
Build it as a Remotion `<Still>` in the film's style:
- **Title**: 3–6 big words, one accent word, different from the video title.
- **Kicker**: the tools in small caps ("FASTAPI · DOCKER · GKE").
- **Picture**: a frame or rebuilt screen that shows something recognisable (a green check, a dashboard, the result), at an angle or framed. Put a solid area behind the title.
- **Logo**: the BTQ mark, top left.

Check it at 320 px wide. If the title doesn't read, make it shorter or bigger.
