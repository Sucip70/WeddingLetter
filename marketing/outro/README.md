# WeddingLetter universal video outro

Reusable brand end card, independent from all invitation templates and routes.

- Vertical 1080 × 1920, 30 fps, 5.5 seconds.
- H.264 MP4, yuv420p, faststart, no audio (keep the music from your promo).
- Exact website logo: `apps/web/public/brand/logo-mark.png`.
- Website fonts: locally hosted Fraunces and Plus Jakarta Sans.
- Ivory, burgundy and restrained gold stationery details; no theme-specific cultural ornament.
- The original logo fades into place without a separate envelope animation. CTA is fully settled by 3 seconds, then held for 2.5 seconds.
- Main CTA is above the bottom interface area. Check placement in the final platform preview, since interface overlays vary.

## Outputs

The renderer creates ignored files in `output/marketing-outro/`:

- `weddingletter-outro-clean.mp4`: latest version, without the envelope animation; append to a TikTok/Reels video. The earlier `weddingletter-outro-vertical.mp4` is retained as a previous export.
- `weddingletter-outro-preview.html`: self-contained replayable browser preview with embedded logo and fonts.
- `weddingletter-outro-final.png`: final end-card still.
- `layout-check.json`: dimensions, text-overflow checks, and browser errors.

## Render

Requires Node.js, Playwright, Chrome/Chromium, and FFmpeg with libx264. No application dependencies or deployment configuration are changed.

Set `PLAYWRIGHT_PACKAGE_JSON` to an installed Playwright package.json if it is not installed in the repository. Optionally set `CHROME_EXECUTABLE` to the browser executable. Set `FFMPEG_PATH` to the FFmpeg executable.

```powershell
node marketing/outro/render.mjs --stills
node marketing/outro/render.mjs
```

Animation time is deterministic through `window.renderFrame(seconds)`. All frames are rendered from the same timeline rather than recorded in real time, avoiding dropped frames during export. The preview's replay button uses that same timeline.

The source HTML is a template; open the generated preview HTML, not the source file with placeholder assets.
