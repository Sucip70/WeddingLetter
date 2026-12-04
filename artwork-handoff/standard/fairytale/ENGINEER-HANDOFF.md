# Fairytale — implementation review v1

Implemented 4 December 2026 as Standard design 5 of 6. Coffee & Books was pushed separately as `5a76389`; Fairytale was subsequently pushed to development as `715d1d7`. Visual revision only; no immutable database artwork version assigned.

## Composition and editable source

Warm ivory `#FBF7F0`, plum `#49354F`, moss `#51634F`, mauve `#B9A9C8`, blush and butter accents. Existing self-hosted Great Vibes supplies live calligraphic names/thanks; Lora supplies Roman/italic headings; Source Sans 3 supplies body copy. No new external font dependency.

Vertical sequence: dominant garden photo dissolving into ivory → calligraphic names and recipient → equal side-by-side rectangular portraits → drop-cap story and winding garden timeline → date ribbon and two separate event notes → decorative bridge → one wide/two small gallery photos → quiet ivory RSVP → photo/calligraphy thank-you. No bottom navigation, arch/window frame, Premium gate, permanent couple illustration, SVG or floating particles. Standard section reveals respect reduced-motion.

Editable layout: `apps/web/src/components/invitation/fairytale.tsx` and `fairytale.module.css`. Reference boards: `01-main-experience.png` and `02-closing.png`; these are references, not production composites or a claim of pixel-identical typography/photography.

## Raster sources and prompts

Generated with built-in imagegen, not CLI or SVG. Exact prompts, source filenames and export metadata are in `asset-prompts.json`. Final WebPs live in `apps/web/src/components/invitation/assets/`:

- `fairy-page.webp`: 1200 × 1800, opaque ivory paper with restrained outer lilac garden border and lower path.
- `fairy-path.webp`: 1200 × 800, opaque watercolor winding garden path for timeline only.
- `fairy-bridge.webp`: 1200 × 600, opaque watercolor garden bridge for the reserved event footer, not a literal venue.
- `fairy-divider.webp`: 900 × 82, transparent fine olive botanical divider; source alpha preserved and empty outer padding trimmed.
- `fairy-demo-{cover,groom,bride,memory,conversation,closing}.webp`: 900 × 900, opaque fictional adult garden photographs. Demo photos are separate from artwork.

Local editable raster masters: `masters/{photos,page,path,bridge,divider}.png`. Raw PNGs/reference boards are Git-ignored and need separate backup. Production WebPs and prompt records are tracked. PNG export originals remain local; WebPs are consumed by the application.

## Layering rules

Use one page layer below live text; keep strong floral detail at edges. Cover/closing photos are independent image elements with a CSS fade, never flattened into paper. Divider uses its alpha above the quiet paper. Couple photos retain simple rectangular white edges. Terbagi uses a translucent ivory CSS information card above the same paper.

Do not stack path and bridge on the same section; path belongs only behind opaque timeline notes, bridge below all event text/buttons in reserved space. Do not add generic theme foreground ornaments, large flowers, another border, landscape behind live text, or Premium gate effects. RSVP deliberately has solid ivory, not the illustrated background. Never put generated demo photos into a customer's missing-photo fallback.

## Live data and integration

One Standard row: Rp75,000, four weeks, 10 gallery photos, no included video, music, story, countdown and RSVP. No duplicate Basic/Premium rows. E-gift remains an optional add-on.

Names, recipient, dates, uploaded cover/profile/gallery photos, quote/story prose or arbitrary yearly entries, event locations/maps/calendar and RSVP remain live. The demo uses three gallery photos; every customer upload within their allowance renders. Closing uses the last gallery photo or uploaded cover, never a fixed generated couple. Missing images render initials. Long names wrap; narrow-height devices scroll instead of squeezing the composition.

Five supported covers: Ornamen, Foto penuh, Foto berbingkai, Berdua and Terbagi. Ornament mode has no cover photo; Berdua uses separate groom/bride images. Typography and geometry scale with invitation width, not desktop viewport width.

The example 28 November 2026 is in the past; countdown correctly shows zero rather than fabricated days. Review RSVP displays a no-send notice. Watercolor artwork contains no invitation text.

Local detail: `http://localhost:3000/templates/cmx91fxoa0000zov3av0nkw1j`.

Development-only QA: `/review/fairytale`, optional `long=true`, `photo=none`, `size=short|tall`, `kind=ornamen|penuh|bingkai|berdua|terbagi`, `motion=none`, `future=true`. Production returns 404 for the QA route.

`apps/api/scripts/install-fairytale.ts --apply` is idempotent and refuses remote database hosts. Code push and remote database publication remain separate operations.

## Verification

275 web tests and 44 selected API tests passed; TypeScript no-emit, selected-file ESLint, API build and webpack production web build passed. Temporary build-generated tsconfig includes were removed. Fairytale component tests were rerun after a redundant cover branch was removed.

Browser inspected cover, couple/story, date/event cards, bridge, gallery, RSVP and thank-you at 390px; long names without photos at 320px; five cover choices at 440px without horizontal overflow. Preview RSVP submission confirmed no-send notice. Actual catalog detail loads, and the catalog thumbnail shows the complete recipient/CTA; its content height equals its 679px internal viewport. Local web/API dev servers were restored after build checks.

Actual implementation screenshots (ignored): `.tmp/fairytale-standard/implementation-{cover,content,events,closing}.jpg`. These are application captures, not the generated reference boards. Closing screenshot is a viewport capture and starts partway through its photo; the full section scrolls vertically.
