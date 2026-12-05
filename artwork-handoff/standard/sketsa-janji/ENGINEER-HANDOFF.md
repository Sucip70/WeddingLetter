# Sketsa Janji — cocoa ink wedding stationery

Visual revision, 5 Desember 2026. No immutable database artwork version assigned.

## Implementation

New Standard template, Rp75.000 / 4 weeks: 10 gallery photos, music, RSVP, countdown and editable story. Five cover layouts, default Foto Berbingkai. Vertical scroll, no bottom navigation, lightweight Standard reveal with reduced-motion support. No Premium gate.

Local template ID: `cmxaeemky0000d8v3ynmf77qh`.

Preview: http://localhost:3000/templates/cmxaeemky0000d8v3ynmf77qh

Local-only idempotent installer: `npx tsx scripts/install-sketsa-janji.ts --apply` from apps/api. Without --apply it checks existence. Remote database hosts are rejected; normal remote catalog publishing remains separate. Sketsa Janji is not yet committed or pushed.

## Composition and live data

Ivory #fbf4e9, cocoa #5a3b31, muted rose-brown #bb8b76, almond #efe2d3. Existing local script font for cover names and closing heading, Cormorant for editorial headings, Source Sans 3 for readable body and controls. No new font downloads.

Cover: wedding kicker → quiet italic prelude → dominant rectangular photo → script names → actual date → divider → recipient → opening button. One fine cosmos sprig touches only the photo's lower edge, not name/guest/CTA zones. Ornamen replaces the photograph with a universal hand-holding ink illustration, not a permanent couple portrait. Foto Penuh, Foto Berbingkai, Berdua and Terbagi each use the selected user media; photo-less selections follow the existing Ornamen fallback. Photos retain their original colors.

Inside: alternating image/text profile rows, arbitrary-length story timeline or prose, open typographic event section with real dates/maps/calendar links, framed gallery/lightbox, quiet RSVP, closing hands and final user photograph. All names, parents, recipient, dates, photos, story entries, venues and RSVP remain live app data. No fake venue illustration or fixed personal story in artwork.

Renderer: `apps/web/src/components/invitation/sketsa-janji.tsx` plus its CSS module. All invitation text and controls are HTML; no production typography is baked into an image. No new SVG.

## Raster assets

Production directory: `apps/web/src/components/invitation/assets/`.

| File | Dimensions | Alpha | Use |
| --- | --- | --- | --- |
| sketsa-hands.webp | 1200 × 800 | no | Cocoa line art on white; **requires CSS multiply blending** |
| sketsa-sprig.webp | 585 × 1400 | yes | Fine botanical photo-edge accent |
| sketsa-demo-cover.webp | 900 × 900 | no | Fictional catalog/review couple |
| sketsa-demo-groom.webp | 900 × 900 | no | Fictional catalog/review portrait |
| sketsa-demo-bride.webp | 900 × 900 | no | Fictional catalog/review portrait |
| sketsa-demo-memory.webp | 900 × 900 | no | Seated couple example |
| sketsa-demo-detail.webp | 900 × 900 | no | Joined-hands photographic detail |
| sketsa-demo-closing.webp | 900 × 900 | no | Closing couple example |

Built-in imagegen generated original artwork and fictional adult-couple samples. Exact selected prompts and source filenames: `asset-prompts.json`. Originals remain in `C:/Users/ThinkPad/.codex/generated_images/01a1c480-311e-76d0-9cfd-f6c7dbbd7620/`. Workspace master copies in `masters/`: hands.png, sprig.png, photos.png. PNG masters are Git-ignored and should be backed up separately; these are raster sources, not layered editable originals. Photos are cropped/upscaled from a 1024 × 1536 six-cell atlas, not native 900px photography. Sprig transparent margins were trimmed mechanically, alpha preserved.

Two transparent hand attempts contained unwanted brown haze and were rejected. The selected hands asset is an opaque white plate with clean cocoa lines. `.promiseArt > .art` and `.closingHands` use `mix-blend-mode:multiply`, which blends white into the cream/almond background. Do not treat this file as alpha-transparent or remove the blend rule: doing so exposes a white rectangle. The sprig has genuine alpha and does not need this workaround.

Demo samples are injected only through `resolveTemplateSamplePhotos` in catalog/review, never into a live customer's missing media. Admin/global demo overrides remain supported.

## Layering and verification

Do not place ink or pigment behind live names, guest or CTA. Use the sprig only at the reserved photo edge; hands only in Ornamen and closing, not stacked behind cover typography. Do not add seasonal particles, vinyl records, passport cloth, generic gradients, full-page floral patterns or Premium gate layers. Keep user photo frames rectangular.

Development-only `/review/sketsa-janji` supports kind, size, long, photo, future and motion variants; production returns 404. Browser checks: photo cover choices at 440px with no horizontal overflow; long names at 320px with and without photos; Ornamen fallback with the final blended hands; opening button; alternating profiles, story, events, gallery lightbox, preview RSVP correctly blocking sends and closing. Catalog source width389, clientHeight=scrollHeight=679; date, recipient and CTA visually clear.

317 web tests, 100 API template tests, TypeScript, targeted ESLint, production web build and API build passed. Local screenshots: `.tmp/sketsa-janji/implementation-{cover,couple,closing}.jpg`, ignored by Git. Sisi A, Sisi B was pushed separately as `4566368`; unrelated AGENTS.md/marketing work was preserved and excluded.
