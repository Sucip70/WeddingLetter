# Berita Bahagia — wedding newspaper

Visual revision, 5 Desember 2026. Engineering assigns immutable database artwork versions during publishing.

## Local implementation

New Standard template, Rp75.000 / 4 weeks, 10 gallery photos, music, RSVP, countdown, dynamic story. No Premium gate. Local database ID: `cmxab4klu0000yov3l5r2g3i5`.

Preview: http://localhost:3000/templates/cmxab4klu0000yov3l5r2g3i5

Local-only idempotent installer, from apps/api: `npx tsx scripts/install-berita-bahagia.ts --apply`. Without --apply, it only checks existence. Remote hosts are rejected. Normal catalog publishing is required for remote environments.

## Design system

Cream #f5f0e6, ink #27241f, editorial red #a33528. Existing locally hosted Fraunces 700–900 for masthead/headlines, Playfair italic/body accents and Source Sans 3 for readable article copy and controls. All text is live HTML. Rules, columns, drop caps and borders are CSS; no new SVG or rasterized invitation text. No AI image of an entire newspaper page.

Cover: masthead → edition/date → live names → editorial photo → recipient dispatch → opening button → folio. Five supported choices: Ornamen (typographic poster, no photo), Foto Penuh, Foto Berbingkai (default), Berdua (separate portraits), Terbagi (photo + contrasting recipient panel). Empty photo selections resolve through the application's existing cover fallback. User photographs retain their original colors.

Inside: couple portraits in equal-width newspaper columns; dynamic story entries as a feature article and supporting columns; announcements with real dates, countdown, independent venue/map/calendar links; photo essay gallery with lightbox; RSVP reply column; closing editorial with the last uploaded gallery image or cover photo. No fixed couple illustration, fabricated user story, fake venue or mandatory intro timer. Scroll vertically, no bottom navigation. Standard reveal and reduced-motion support.

## Raster photo samples

Six fictional adult-couple examples generated with built-in imagegen, source `exec-04ff0be7-958c-4ad0-b55b-a78614426102.png`. Exact prompt: `asset-prompts.json`. Source remains in `C:/Users/ThinkPad/.codex/generated_images/01a1c480-311e-76d0-9cfd-f6c7dbbd7620/`; local master copy: `masters/photos.png` (1024 × 1536, opaque). Raw PNG masters are ignored by Git: back them up separately; no layered editable source exists.

Production sample exports in `apps/web/src/components/invitation/assets/`:

- `berita-demo-cover.webp`
- `berita-demo-groom.webp`
- `berita-demo-bride.webp`
- `berita-demo-memory.webp`
- `berita-demo-detail.webp`
- `berita-demo-closing.webp`

Each is 900 × 900 opaque WebP, cropped/upscaled from its roughly 512 × 512 master cell, not native 900px photography. They populate only demos/catalog samples via `resolveTemplateSamplePhotos`; never customer live content with missing media. Global/admin sample overrides remain supported. Gallery demo contains memory, detail, closing, not repeated portrait images.

## Layering and validation

Never stack floral frames, doodle hearts/tables, seasonal particles, generic fallback gradients or Premium gate layers onto this newspaper system. Do not hide user text under decorative raster images. Keep photos rectangular. Do not stretch sample atlases into backgrounds. No fabricated news quotations or invented personal statements.

Development-only `/review/berita-bahagia` supports kind, size, long, photo, motion and future query variants. Production returns 404. Browser checks: all five covers at 440 px; long couple/recipient names without photos at 320 px with no horizontal overflow; live opening/scroll; editorial couple/story/events/closing; gallery lightbox; RSVP preview submission correctly disabled; catalog thumbnail clientHeight=scrollHeight=679 at source width 389.

Review screenshots in `.tmp/berita-bahagia/implementation-{cover,couple,closing}.jpg` are local and ignored by Git. Source-of-truth renderer: `apps/web/src/components/invitation/berita-bahagia.tsx` with its CSS module. Integration includes seed, API/web cover availability, registry, sample data, catalog thumbnail and invitation renderer. Code handoff targets development; remote template database publishing remains a separate operation.

Verification complete: 296 web tests, 97 API template tests, TypeScript, targeted ESLint, production web build and API build passed. Meja Kita was pushed separately as `7bb87e6`; unrelated AGENTS.md/marketing work was not included.
