# Presenter Video Studio

Cloud-based presenter-led explainer video production workspace built with [Remotion](https://www.remotion.dev/).

## Current pilot

- Composition: `UnderseaCablePilot`
- Topic: Internet dunia dan kabel bawah laut
- Presenter: user's adult male presenter asset
- Visual language: cinematic 3D-inspired globe + 2D editorial cable routes and labels
- Format: vertical 1080 × 1920 (9:16)
- Frame rate: 30 fps
- Duration: 10 seconds
- Rendering: GitHub Actions (cloud)

The pilot is a visual-direction test, not the final 2:29 edit. Its timing, presenter crop, and visual layout will be refined after review and audio synchronization.

## Preview locally

```bash
npm install
npm run studio
```

Choose `UnderseaCablePilot` in Remotion Studio.

## Render in the cloud

1. Open the **Actions** tab in this repository.
2. Select **Render Presenter Video**.
3. Tap **Run workflow**.
4. When the run finishes, open its summary and download the `undersea-cable-pilot` artifact.

The workflow renders `out/undersea-cable-pilot.mp4` and keeps the artifact for 7 days.

## Asset folders

- `public/character/male-presenter/`: adult male presenter model sheet.
- `public/character/female-presenter/`: little-girl presenter model sheet.
- `public/backgrounds/`: scene backgrounds.
- `public/audio/`: narration, music, and sound effects.
- `public/props/`: reusable visual props.

## Production rules

Read [docs/VIDEO_CONCEPT_RULES.md](docs/VIDEO_CONCEPT_RULES.md) before creating new videos. Use exactly one user-owned presenter asset per video, and treat reference videos as inspiration for the explainer presentation concept only.
