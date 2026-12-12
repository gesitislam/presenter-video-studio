# Presenter Video Studio

Cloud-based video production workspace built with [Remotion](https://www.remotion.dev/).

## First prototype

- Composition: `PresenterIntro`
- Format: vertical 1080 × 1920
- Frame rate: 30 fps
- Duration: 5 seconds
- Rendering: GitHub Actions (cloud)

The current presenter illustration is a temporary placeholder. Replace it with the approved character artwork before producing the final presenter videos.

## Run locally

```bash
npm install
npm run studio
npm run render
```

## Render in the cloud

1. Open the **Actions** tab in this repository.
2. Select **Render Presenter Video**.
3. Tap **Run workflow**.
4. When the run finishes, open its summary and download the `presenter-intro` artifact.

The workflow renders `out/presenter-intro.mp4` and keeps the artifact for 7 days.

## Asset folders

- `public/character/`: approved presenter artwork and character views.
- `public/backgrounds/`: scene backgrounds.
- `public/audio/`: narration, music, and sound effects.
- `public/props/`: reusable visual props.

## Next production steps

1. Add the approved presenter character assets.
2. Build reusable scene, expression, and motion components.
3. Add narration, captions, and scene timing.
4. Expand the workflow to accept production-specific settings.
