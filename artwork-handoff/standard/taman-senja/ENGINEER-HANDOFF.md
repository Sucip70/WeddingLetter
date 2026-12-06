# Taman Senja — implementation review v1

Implemented 4 December 2026 as Standard design 6 of 6. Fairytale was pushed separately as `715d1d7`. Taman Senja is not yet pushed. Visual revision only; engineering owns immutable artwork database versions.

## Visual system and editable layout

Plum `#552C48`, apricot `#EDAC7D`, ivory `#FFF3DD`, olive `#68704D`, persimmon `#C96745`. Existing self-hosted Fraunces 600 gives expressive soft-bracketed display typography; Caveat gives small handwritten accents; Source Sans 3 gives clear body/form copy. No new network font dependency.

Photo-free plum/apricot illustrated cover → dominant replaceable garden photo and horizontal name/parent block → apricot photo/story timeline → ivory open event layout and horizontal date bar → one wide/two small/one wide gallery → ivory deckle paper RSVP on plum → photo/apricot thank-you. Four gallery photos are demo content, not a hard-coded customer limit.

Code: `apps/web/src/components/invitation/taman-senja.tsx` and `taman-senja.module.css`. Reference boards: `01-cover-through-events.png` and `02-gallery-rsvp-closing.png`. This is a responsive reconstruction, not an assertion of pixel-identical generated type or photographs.

No SVG, arch/window photo frame, permanent couple illustration, bottom navigation, Premium opening gate or continuous particles. Standard reveal effects respect reduced-motion.

## Assets and provenance

All new images were created with built-in imagegen. Exact final prompts and source filenames: `asset-prompts.json`. Production directory: `apps/web/src/components/invitation/assets/`.

- `senja-cover.webp`: 1200 × 2612, opaque painted plum/apricot stationery with an ivory recipient field. Text-free and photo-free.
- `senja-corner.webp`: 1200 × 800, transparent gouache citrus/cosmos branch. Source alpha preserved.
- `senja-paper.webp`: 1200 × 1800, opaque quiet ivory cotton paper.
- `senja-panel.webp`: 1200 × 1800, transparent deckle-edged ivory paper, used for the RSVP surface. Source alpha preserved.
- `senja-demo-{cover,groom,bride,memory,conversation}.webp`: 900 × 900, opaque fictional adult prewedding photos, used only by catalog/sample data.
- `senja-demo-closing.webp`: 900 × 900 alternate fictional demo portrait exported with the set, not hard-wired into customer invitations.

Editable raster originals are in local `masters/{cover,corner,paper,panel,photos}.png`. Raw PNGs and reference boards are Git-ignored and require separate backup. Production WebPs and prompt records are tracked. Full editable typography/layout remains in TSX/CSS, never flattened into raster art.

## Layers that may and must not be combined

Cover uses its complete cover artwork only; do not add the separate corner to that already illustrated cover. Live names/date/recipient/button sit in the quiet central corridor. Extra-long names wrap and the cover grows vertically rather than squeezing to device height. Photo variants use rectangular user photos above live text. The default catalog identity is Ornamen, deliberately photo-free.

Content uses one ivory paper layer plus at most one corner branch in a reserved bottom margin. Story uses flat apricot and one bottom branch. Its timeline grows for any number of story entries or plain prose; no three-entry limit. Never stack multiple corners, generic floral foregrounds or animation effects behind names, addresses, fields, buttons or photo faces.

RSVP uses just plum surround plus one transparent ivory panel. Do not stack the cover or corner under its fields. Closing has a separate photo, apricot copy area and one bottom branch; the brand has a clear opaque backing so it never sits on a flower.

## Dynamic data and package

One Standard template, Rp75,000, four weeks, 10 gallery photos, no included video, music/story/countdown/RSVP. E-gift is optional. All five covers are supported: Ornamen, Foto penuh, Foto berbingkai, Berdua and Terbagi. No Basic/Premium duplicates.

Cover upload is reused as the large post-open introduction; story uses first gallery photo or cover; closing uses last gallery photo or cover. User photos are never baked into artwork. Absent photos do not silently insert generated people; profile names and parents remain live. Demo photographs are injected only for sample/catalog previews, with admin overrides preserved.

Names, recipients, quote, arbitrary story text/entries, dates, independent event dates/locations/maps/calendar links, gallery and RSVP all remain live. The 28 November 2026 sample date is past; real countdown is correctly zero. Preview RSVP displays a no-send notice.

Local detail: `http://localhost:3000/templates/cmx92ig600000swv3vcvovjkl`.

Dev-only QA: `/review/taman-senja`, with `long=true`, `photo=none`, `size=short|tall`, `kind=ornamen|penuh|bingkai|berdua|terbagi`, `motion=none`, `future=true`. Route returns 404 in production. `apps/api/scripts/install-taman-senja.ts --apply` is idempotent and refuses remote database hosts. Remote catalog publication is separate from code push.

## Review captures and verification

Actual browser captures are in ignored `.tmp/taman-senja-standard/implementation-{cover,intro,story,closing}.jpg`; these are running application captures, not generated concept boards. Browser reviewed all content sections and preview-only RSVP submission, with responsive correction passes for long names and photo covers. Final automated build/test results are recorded after completion below.

281 web tests passed in the full suite with bounded workers; seven Taman Senja tests were subsequently rerun and passed after adding the introduction test. 45 selected API tests, web TypeScript no-emit and API production build passed. The initial unconstrained full test run hit a legacy test's five-second timeout under load; the bounded rerun passed without modifying that test. Thumbnail content and internal viewport are both 679px high, with the whole recipient and CTA visible. Actual detail and API endpoints return normally. Temporary browser attachment timeouts were resolved by reusing an existing project preview tab.

Selected-file ESLint completed with no warnings after removing an unused sample-photo import. Long-name validation at 320px keeps whole words intact without horizontal overflow; extra content scrolls naturally below the short viewport. All five cover kinds render independently; the corrected Terbagi cover also has no internal horizontal overflow. Catalog and detail use the same live cover composition, with the catalog's compact scale protecting the recipient and CTA.

Production web build passed with webpack in isolated `.next-senja-verify`, including TypeScript, all 46 static pages and final build traces. Temporary build-added tsconfig includes were removed. Local API/detail continued returning 200; an extra API watch started during build recovery was stopped after confirming an existing project API already owned port 4000.
