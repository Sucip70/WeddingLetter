# Renda Hening — implementation handoff

Visual revision only, 5 December 2026. Standard Rp75,000, four included weeks, ten gallery photos, music, RSVP, countdown and editable story. No Premium gate. Installed only in localhost: `cmxakadfd00007ov3wdg1r8qk`. Not committed, pushed or published to a remote database during this task; Sketsa Janji also remains unpushed.

## Composition and dynamic data

Ivory–pearl paper (#f5f3ef), charcoal-taupe (#48413d), restrained cotton lace relief and softly framed rectangular photography. Libre Baskerville uppercase names, Cormorant Garamond section headings and Source Sans body text. Cover names precede the photo; live date, recipient and wide CTA have their own spaces. No invitation text is baked into artwork. Profile, story, event, gallery, RSVP and closing are styled as one system. Contents deliberately use less lace than the cover.

Default Foto Berbingkai; Ornamen uses customer initials without a photo, Foto Penuh bleeds the photo horizontally, Berdua uses two individual portraits, Terbagi separates the recipient into a small paper panel. The five modes are available in the existing editor. Empty or broken customer photos never pull in demo people. Names, full names, parents, guest, photographs, arbitrary story entries/prose, dates, venues, addresses, maps, calendar links and RSVP stay dynamic. Dates use the application's WIB conversion, not a decorative fixed countdown. Demo photos are injected only into sample/catalog views and support the existing admin/global overrides.

## Raster assets and sources

All production assets are under `apps/web/src/components/invitation/assets/`:

| File | Dimensions | Transparency / use |
| --- | --- | --- |
| renda-corner.webp | 1200 × 1200 | Alpha, one top-left cotton lace corner reused with four rotations |
| renda-band.webp | 1000 × 68 | Alpha, thin horizontal lace divider |
| renda-demo-cover.webp | 900 × 900 | Opaque, fictional couple, demo only |
| renda-demo-groom.webp | 900 × 900 | Opaque, demo individual portrait |
| renda-demo-bride.webp | 900 × 900 | Opaque, demo individual portrait |
| renda-demo-memory.webp | 900 × 900 | Opaque, demo gallery |
| renda-demo-detail.webp | 900 × 900 | Opaque, demo gallery |
| renda-demo-closing.webp | 900 × 900 | Opaque, demo gallery and closing |

Created with built-in `image_gen`, not CLI or SVG. Exact prompts, corrections and original filenames: `asset-prompts.json`. Selected high-resolution PNG originals are copied to `masters/{corner,band,photos}.png`; masters are Git-ignored and need separate backup. They are raster sources, not layered editable files. Layout/type remain editable React/CSS. The first lace outputs carried a white backing; these were rejected and the tool removed the backing before production export. Final alpha was preserved. Divider margins were mechanically trimmed. Photo outputs are crops/upscales of 508 × 508 cells from a 1024 × 1536 atlas, not native 900px photography.

## Layering / safe areas

Use only corner lace on the four outer corners of cover and closing, never as a dense all-page border. Corner canvas width is 38% of invitation width; actual thread thickness stays near the outer 7%. Content inset is 10%. Do not stretch a full framed illustration or put lace behind live names, guest or CTA. Use the single band between photo and recipient and sparingly above content headings. Do not stack gold carving, flowers, bows, particles, generic gradients, another frame or Premium gate on this theme. Keep all photo cards rectangular.

Container-relative typography and photo proportions scale together, independently of screen height. A short screen scrolls vertically instead of compressing names, photo or CTA. Long names wrap and reduce in size; content height is allowed to grow. Catalog uses a compact dedicated variant with live text, date, recipient and CTA. Reduced-motion preferences suppress reveal effects; theme.fx=none is supported.

## Verification / review

Development-only `/review/renda-hening` supports `kind`, `size=short|tall`, `long=true`, `photo=none`, `future=true`, `motion=none`; production returns 404. Browser checks covered the rendered photo cover, opening scroll, profiles, closing, 320px long names, no-photo Ornamen, all five choices at 440px, catalog integration, gallery lightbox, and preview RSVP which correctly blocks transmission. The root remains width=scrollWidth at 440px even for intentional full-photo bleed. Long pages scroll; they are not cropped to a fixed screenshot height.

Local screenshots: `.tmp/renda-hening/implementation-{cover,couple,closing}.jpg`, ignored by Git. All 324 web tests and 101 API template tests passed; TypeScript, targeted ESLint, production webpack web build and API build passed. The added API assertion also verifies the default pearl palette and Libre/Source font pairing. Catalog was visually checked with the complete names, photo, date, recipient and CTA visible. No remote catalog publication or immutable database artwork version is assigned here. Existing unrelated AGENTS.md and marketing files are preserved.
