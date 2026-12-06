# Pita Merah — implementation handoff

Visual revision only, 5 December 2026. New Standard template Rp75,000 / four weeks, ten gallery photos, music, RSVP, story and countdown. No Premium opening gate. Local preview: `http://localhost:3000/templates/cmxakwxk70000r8v3bq1jfs79`. Not committed, pushed or published to a remote database during this task.

## Reference and original direction

At the user's request, inspected the already-open [Red & Blue reference](https://tema.janjisejati.id/red%26blue/) directly in the browser, including its full-photo opening, red/navy casual photography, handwritten headings, pink/cream striped profiles and contrasting RSVP/event sections. Adopt the rhythm of color changes and personal stationery, not its artwork, photos, oval frames, baked typography or fixed personal information. No vendor files were copied into this theme.

Pita Merah's original system: a cream invitation card with a fine crimson edge on pink/cream stripes, a real silk ribbon cutout at the top, a navy-keylined rectangular photograph, handwritten live names beneath it, live date/guest and a wide crimson CTA. Alternating profile cards sit on stripes; stories use navy, events use crimson, gallery uses cream, RSVP uses pink, and the closing returns to navy. The same bow ties the opening and closing together without putting decoration behind live text.

## Production assets / editable sources

All images are raster. Created with built-in `image_gen` (not CLI or SVG). Exact generation and extraction prompts are in `asset-prompts.json`. Originals are copied to `masters/bow.png` and `masters/photos.png`; masters are Git-ignored and require separate backup. These are raster masters, not layered editable source files. Typography/layout remain editable in React and CSS.

Production assets in `apps/web/src/components/invitation/assets/`:

| File | Dimensions | Use |
| --- | --- | --- |
| pita-bow.webp | 850 × 1400 | Alpha silk bow, cover and closing only |
| pita-demo-cover.webp | 900 × 900 | Fictional demo couple, tighter square crop |
| pita-demo-groom.webp | 900 × 900 | Fictional demo groom portrait |
| pita-demo-bride.webp | 900 × 900 | Fictional demo bride portrait |
| pita-demo-memory.webp | 900 × 900 | Fictional demo seated couple |
| pita-demo-detail.webp | 900 × 900 | Fictional demo hands/detail |
| pita-demo-closing.webp | 900 × 900 | Fictional demo close couple |

Bow alpha was refined with imagegen; empty areas and loop interiors have alpha zero, and the final alpha is preserved in WebP. Transparent margins were mechanically trimmed. RGB colors in fully transparent pixels do not indicate visible red fog; do not flatten the asset. Photo files are mechanically cropped/upscaled from a 1024 × 1536 six-cell atlas (508px cells; the cover uses a tighter 432px square), not native 900px photography. Production artwork contains no invitation text. Demo photos are never injected into missing customer media; existing sample-photo/admin overrides remain supported.

## Dynamic behavior and layering

- Five choices: Ornamen (live initials, no photo), Foto Penuh (wide photo within the card), Foto Berbingkai (default), Berdua (two portraits) and Terbagi (separate recipient panel).
- Names, full names, parents, guest, all photos, arbitrary story entries or prose, event dates, addresses, venues, maps, calendar links and RSVP remain customer data. Countdown is calculated from the actual date using the application's WIB conversion and clamps past dates to zero.
- Name font: the bundled handwritten `--font-catatan-hand`, paired with Source Sans for detail text and a Cormorant ampersand. The API's script heading setting is intentionally overridden by this fixed composition. Do not bake typography into images.
- Bow occupies its own reserved top space, never overlaps names, guest or CTA. Use the same bow once at the closing. Do not add other bows, flowers, lace corners, gold relief, large bottom arrangements or regional ornaments.
- Stripes are code-native CSS on the outer cover and profile section, not a full-page image. Keep reading cards solid and quiet. Do not layer generic gradients, particles or Premium gate artwork on this design.
- Photo frames stay rectangular. No oval/window frames and no bottom navigation. Width-relative units keep composition proportional; short screens scroll rather than compressing the photo. Long names wrap and allow the cover to grow. Catalog uses the same composition with compact spacing.
- Reduced-motion preference and explicit theme.fx=none suppress reveal effects. RSVP preview does not transmit data.

## Verification

Development-only `/review/pita-merah` supports `size=short|tall`, `kind`, `long=true`, `photo=none`, `future=true`, `motion=none`; returns 404 in production. Browser checks: five covers at 440px (root width=scrollWidth=440), Alexandra Putri & Muhammad Rasyid at 320px (no horizontal overflow), no-photo initials with zero customer images, opening scroll, profile composition, story color transition, closing, gallery lightbox and preview RSVP blocked submission. Catalog at `/templates?page=2` shows the complete image, names, date, guest and CTA; source width389, clientHeight=scrollHeight=679.

331 web tests and 102 API template tests passed, as did TypeScript, targeted ESLint, API build and the production webpack web build. Build-only tsconfig entries were removed afterward. Screenshots `.tmp/pita-merah/implementation-{cover,couple,closing}.jpg` are local and ignored by Git. No immutable database artwork version assigned. Prior Renda Hening / Sketsa Janji work is already in the user's commit `ec9d54d`, which the user reported pushing; it is not included as new work in this task.
