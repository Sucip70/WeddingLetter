# Starry Night — implementation review v1

Implemented 4 December 2026 after the approved Standard concept. Ruang Temu was pushed separately as `833e9b1`; Starry Night is not yet pushed. This is a visual revision, not a database artwork version.

## Design and editable source

Midnight navy `#111E39`, slate `#354764`, ivory `#F7F3E9`, muted champagne `#C7B28C`. High-contrast Playfair italic names, upright Lora headings, Source Sans 3 body, Caveat captions; all reuse self-hosted fonts. The four-panel generated reference is a visual target, not a promise of pixel-identical fonts or reconstructed photos.

Vertical flow: navy/photo cover and guest card → ivory alternating profile portraits → slate story card → ivory event card on navy → gallery → ivory RSVP → navy thank-you/photo closing. No bottom navigation, Premium gate, zodiac, giant moon, fantasy scene, flowers, ribbon or SVG ornament. Standard motion uses the existing restrained section reveal; no perpetual glitter over text.

Editable implementation: `apps/web/src/components/invitation/starry-night.tsx` and `starry-night.module.css`. Typography and photos are separate live elements. Divider is a small typographic star plus CSS rules, not a vector illustration.

## Assets and generation

All new assets were generated with built-in imagegen. Exact prompts and source filenames: `asset-prompts.json`.

- `apps/web/src/components/invitation/assets/starry-navy.webp`: 1200 × 1800, opaque midnight textured paper, sparse champagne top arcs and bottom-corner constellation. Text/photo-free.
- `starry-orbit.webp` in the same directory: 900 × 900, actual alpha transparency, restrained corner arcs. Used only at the upper-right edge of quiet content pages; never across a name, guest, CTA or form field.
- `starry-demo-{cover,groom,bride,memory}.webp`: 900 × 900 opaque blue-hour photographs of fictional adults, preview/catalog data only. No text or ornaments.
- Existing `sepucuk-paper.webp` is reused under a quiet ivory tint for content/card material; no duplicate paper asset.
- Local `masters/{navy,orbit,photos}.png` and `review-v1.png` preserve imagegen sources/reference. Raw PNGs are Git-ignored and need separate backup. WebP assets and the prompt JSON are tracked.

Do not stack the corner-orbit layer over the navy cover: its sparse ornament is already part of the cover material. Do not add generic foregrounds, particles or extra frame artwork. Photo borders remain thin, rectangular champagne rules. Blue-hour coloring is demo photography, not a mandatory filter applied to uploaded customer photos. Gallery and closing use upper-biased cropping to preserve portrait heads.

## Dynamic data and package

One Standard template: Rp75,000, four weeks, 10 gallery photos, no included video, music presets, story, countdown and RSVP. E-gift remains optional. Seed creates one Standard row, not Basic/Premium duplicates.

Names, recipient, cover choice/photos, profiles, story entries or prose, quote, dates, locations/maps, calendar, gallery, RSVP and closing remain dynamic. No automatic demo-photo fallback in live invitations, and no fixed three-entry story or reduced gallery allowance. Text is never baked into production assets.

Supported covers: Ornamen (typographic/no photo), Foto penuh, Foto berbingkai (rectangular), Berdua, Terbagi. Long names wrap; narrow screens scroll vertically instead of squeezing the artwork. Reduced-motion disables reveal effects.

Local catalog: `http://localhost:3000/templates/cmx8yx43x0000h8v3vyrxi4ha`.

Development QA route: `/review/starry-night`, with optional `long=true`, `photo=none`, `size=short|tall`, `kind=ornamen|penuh|bingkai|berdua|terbagi`, `motion=none`, `future=true`. The route returns 404 in production. Demo date 28 November 2026 is already past, so its real countdown correctly reads zero. Preview RSVP shows a no-send notice.

`apps/api/scripts/install-starry-night.ts --apply` is idempotent and refuses non-local database hosts; remote publishing is a separate workflow.

## QA

263 web tests and 42 selected API tests passed; TypeScript no-emit and selected-file ESLint passed. Browser inspected the 390px cover/profile/story/events/gallery/RSVP/closing, 320px long names without photos (no horizontal overflow), and all five covers at 440px (correct image selection, no horizontal overflow). Original photo crops that cut heads were corrected and visually rechecked. Preview RSVP was filled and submitted without network posting. Web production build (webpack, isolated `.next-starry-verify`) and API build passed. Temporary build-added tsconfig include entries were removed afterward. Local API watch was restarted after the API build; the actual catalog detail and modal load successfully. Catalog thumbnail content height equals its viewport height (679px), with the full guest and CTA visible.

Actual browser screenshots: ignored `.tmp/starry-night-standard/implementation-cover.jpg` and `implementation-content.jpg`.
