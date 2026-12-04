# Ruang Temu — implementation review v1

Implemented 4 December 2026 after the approved Standard concept. Simpul Bahagia was pushed separately as `cfbad20`; this implementation is not yet pushed. This is a visual revision, not an immutable database artwork version.

## Visual system

Editorial oxblood `#641C2C`, blush `#F1E3DE`, warm white `#FAF7F1`, charcoal `#242323`. Large upright Barlow Condensed headings, Source Sans 3 body, Caveat handwritten accents. Self-hosted font files and OFL license live in `apps/web/src/app/fonts/`. The reference is a generated mockup, so the real font and reconstructed photos target visual fidelity, not guaranteed pixel identity.

Vertical flow: oversized split names and full-width monochrome photo → alternating profile portraits → blush story → oversized event date/countdown → burgundy event card → photo gallery → blush RSVP → burgundy photo-and-type closing. No bottom navigation, Premium gate, SVG ornament, flowers, frames, ribbons or decorative scenery.

## Assets and source

- `review-v1.png`: approved four-panel reference. Local raw PNG is Git-ignored; back it up separately.
- `masters/photo-atlas.png`: generated four-photo source, also Git-ignored.
- `asset-prompt.json`: exact imagegen prompt and source path.
- Four production demo WebPs: `apps/web/src/components/invitation/assets/ruang-demo-{cover,groom,bride,memory}.webp`. Each is 900 × 900, opaque, text-free, reconstructed fictional adults. No transparency is needed.
- Editable layout/typography: `ruang-temu.tsx` and `ruang-temu.module.css`. Geometric dividers, thin oval story marker and color fields are CSS, not raster/vector illustrations.

These four photographs belong only to catalog/demo data. Live invitations use uploaded photos; there is no automatic demo-photo fallback. CSS grayscale treatment does not alter customers' original uploaded files. Do not bake text into photos or stack unrelated generic ornaments/background effects behind this layout.

## Product integration

- One Standard template: Rp75,000, 4 weeks, 10 gallery photos, no included video, music presets, story, countdown and RSVP. E-gift remains an optional add-on.
- Five covers: Ornamen (typographic/no cover photo), Foto penuh, Foto berbingkai (rectangular edge-to-edge editorial photo), Berdua, Terbagi.
- Names, guest recipient, date, profiles, story entries/prose, locations/maps, calendar, gallery, RSVP and closing are live data. No hardcoded three-entry story or gallery-photo limit below the package allowance.
- Reduced-motion is respected. Standard uses the existing restrained section-reveal mechanism and no Premium opening animation.
- The reference date is 28 November 2026. It is past the implementation date, so the real countdown correctly reads zero; no fake preview countdown.
- Local template: `http://localhost:3000/templates/cmx8v7wtv0000pgv3qkxrj2kd`.
- Development-only QA: `/review/ruang-temu`; optional `kind`, `size=short|tall`, `long=true`, `photo=none`, `future=true`, `motion=none`. Production builds return 404 for that review page.
- Remote publishing is separate. `apps/api/scripts/install-ruang-temu.ts --apply` is idempotent and explicitly rejects non-local database hosts; normal seed includes the single Standard row.

## Verification

Web suite: 257 tests passed. API theme/cover/Standard tests: 41 passed. TypeScript no-emit passed. Browser inspected at 390px, long names/no photos at 320px, all five cover choices at 440px (no horizontal overflow). Catalog thumbnail has equal content height/scroll height and renders the full guest/CTA area. Preview RSVP accepts sample input and displays the no-send notice. Actual screenshots are in ignored `.tmp/ruang-temu-standard/implementation-{cover,content}.jpg`.

Selected-file ESLint passed. Web production build (`NEXT_DIST_DIR=.next-ruang-verify`, webpack) and API build passed. Build-generated temporary tsconfig include entries were removed afterward without touching pre-existing entries.
