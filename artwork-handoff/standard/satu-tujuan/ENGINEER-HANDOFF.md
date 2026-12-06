# Satu Tujuan — travel wedding stationery

Visual revision, 5 Desember 2026. Immutable database artwork versions remain engineering's responsibility during publishing.

## Implementation

New Standard template, Rp75.000 / 4 weeks, 10 gallery photos, music, RSVP, countdown and dynamic story. Five cover layouts, default Foto Berbingkai. No Premium gate or mandatory boarding sequence. Vertical scroll, no bottom navigation, lightweight Standard reveal, reduced-motion support.

Local database ID: `cmxad1wc20000wsv37nqrt95t`. Preview: http://localhost:3000/templates/cmxad1wc20000wsv37nqrt95t

Local-only idempotent installer: `npx tsx scripts/install-satu-tujuan.ts --apply` from apps/api. Without --apply it checks existence. Rejects remote database hosts; publish remotely only through the normal catalog process. Code was pushed to development as `bd5fc3a`; remote database publishing remains separate.

## Visual system

Deep passport teal #173e40, ivory #f7f2e8, muted brass #b99a63. Locally hosted Cormorant for names/headings and Source Sans 3 for readable body copy. Fine bookcloth texture on cover, ticket-event section and closing; flat ivory for quieter content. Texture repeats vertically at container width to avoid enlarged grain on long sections.

Cover: small wedding kicker → Satu Tujuan title → rectangular framed customer photo or monogram → live names → real wedding date → recipient dispatch → opening button. Ornamen uses live initials, not permanent couple illustration. Foto Penuh, Foto Berbingkai, Berdua and Terbagi each use the selected uploaded media. No-photo fallback uses the application's existing Ornamen resolution. Customer photographs keep their original colors.

Content: two companion portrait cards; arbitrary-length journey timeline or plain story; real event information on perforated tickets; postcard gallery with lightbox; reply card RSVP; closing photo and live names. Ticket dates, times, venues, map and calendar links are real user data. No invented airports, flight numbers, boarding gates, official passport emblems, QR codes or travel-document identifiers. This is wedding stationery, not a functional ticket or identity document.

## Files and sources

Renderer: `apps/web/src/components/invitation/satu-tujuan.tsx`, CSS: `satu-tujuan.module.css`. All invitation text and controls are live HTML; rules, perforations and simple monogram frames are CSS. No new SVG. Plane divider is a text-presentation Unicode glyph, not an external icon or government mark.

Production raster files in `apps/web/src/components/invitation/assets/`:

| File | Dimensions | Alpha | Purpose |
| --- | --- | --- | --- |
| tujuan-cloth.webp | 1200 × 1800 | no | Teal linen bookcloth background, text-free |
| tujuan-demo-cover.webp | 900 × 900 | no | Catalog/review couple example |
| tujuan-demo-groom.webp | 900 × 900 | no | Catalog/review groom example |
| tujuan-demo-bride.webp | 900 × 900 | no | Catalog/review bride example |
| tujuan-demo-memory.webp | 900 × 900 | no | Bench photograph example |
| tujuan-demo-detail.webp | 900 × 900 | no | Hands/suitcase detail example |
| tujuan-demo-closing.webp | 900 × 900 | no | Closing couple example |

Built-in imagegen generated two original raster sources. Exact prompts and filenames: `asset-prompts.json`. Originals remain in `C:/Users/ThinkPad/.codex/generated_images/01a1c480-311e-76d0-9cfd-f6c7dbbd7620/`. Local copies: `masters/cloth.png` and `masters/photos.png`, each 1024 × 1536 opaque PNG. Photo exports are cropped/upscaled from roughly 512 × 512 contact-sheet cells; not native 900px photographs. Masters are raster sources, not layered editable artwork, and are Git-ignored: back them up separately.

Generated fictional adult-couple photos populate only catalog/review samples through `resolveTemplateSamplePhotos`; never fill missing user media in a live invitation. Admin/global sample override behavior remains intact.

## Layering / QA

Use one cloth background under live type; never stack generic cover gradients, seasonal particles, floral borders, newspaper/doodle artwork or Premium gate scenery. Photo borders remain rectangular. Do not bake names, recipient, dates, stories or controls into images. Content pages deliberately use fewer decorative layers.

Development-only `/review/satu-tujuan` supports kind, size, long, photo, motion and future query variants; production returns 404. Browser checks: all five covers at 440 px, no horizontal overflow; long names/recipient without photos at 320 px; live opening button; couple, story, tickets and closing; gallery lightbox; RSVP preview correctly blocks sending; catalog thumbnail source width 389 with clientHeight=scrollHeight=679. Screenshots: `.tmp/satu-tujuan/implementation-{cover,couple,closing}.jpg`, ignored by Git.

303 web tests, 98 API template tests, TypeScript, targeted ESLint, production web build and API build passed. Berita Bahagia was pushed separately as `6566d8e`; unrelated AGENTS.md/marketing changes were preserved and excluded.
