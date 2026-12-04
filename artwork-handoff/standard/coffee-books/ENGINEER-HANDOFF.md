# Coffee & Books — implementation review v1

Implemented 4 December 2026 after the approved Standard concept. Starry Night was pushed separately as `be9da0d`; Coffee & Books was subsequently pushed to development as `5a76389`. Visual revision only; no immutable database artwork version assigned.

## Design and editable source

Espresso `#3B2923`, cream `#F2E6D2`, ivory `#FBF7ED`, terracotta `#AB6046`, a quiet olive countdown tint. Lora book-jacket serif with a lighter italic ampersand, Source Sans 3 body, monospaced chapter/volume labels and small Caveat captions. Existing self-hosted fonts are reused. The generated board is a visual reference, not a guarantee of pixel-identical typography or reconstructed photography.

Vertical composition: book-cloth spine and bookmark cover → alternating character portraits → terracotta story card → inset cream event card on brown cloth → gallery → quiet ivory RSVP → cloth/photo thank-you. No bottom navigation, arch-shaped frame, Premium gate, permanent couple illustration, SVG or constant floating particles. Standard retains restrained section reveals and respects reduced-motion.

Editable source: `apps/web/src/components/invitation/coffee-books.tsx` and `coffee-books.module.css`. Text, photos and material layers remain separate. Bookmark, seams, library-card rules and chapter dividers are ordinary CSS geometry, not vector illustration assets.

## Raster assets and generation

All new raster sources were created with built-in imagegen. Exact prompts and original source filenames are in `asset-prompts.json`.

Assets under `apps/web/src/components/invitation/assets/`:

- `coffee-cloth.webp`: 1000 × 1000, opaque brown bookbinding linen, repeated at a restrained display scale.
- `coffee-books.webp`: 900 × 450, transparent three-book sketch, used only in the reserved space below the cover recipient/CTA card.
- `coffee-cup.webp`: 900 × 600, transparent cup sketch, used only in a reserved right-side area of the final event entry.
- `coffee-demo-cover.webp` and `coffee-demo-closing.webp`: 1000 × 749, opaque landscape bookstore photographs, reconstructed fictional adults. Separate wide compositions keep the two cups visible and protect both faces in the closing banner.
- `coffee-demo-groom.webp`, `coffee-demo-bride.webp`, `coffee-demo-memory.webp`, `coffee-demo-conversation.webp`: 900 × 900 opaque fictional demo photographs.
- Existing `sepucuk-paper.webp` supplies cream paper material; it is reused, not duplicated.

`masters/{photos,wide,cloth,books,cup}.png` and `review-v1.png` retain editable image masters/reference locally. Raw PNGs are Git-ignored and require separate backup. Production WebPs and prompt documentation are tracked.

Use cloth only for the narrow cover spine, event surround, gallery surround and closing. Do not stack the cup/books over a live name, address, photo face, recipient or button. The book sketch belongs below the CTA; the cup has explicit space reserved beside the last event. Keep section backgrounds quieter than the cover. Do not add unrelated generic ornaments or foreground effects.

## Dynamic integration

One Standard row: Rp75,000, four weeks, 10 gallery photos, no included video, music presets, story, countdown and RSVP. E-gift remains an optional add-on. Seed does not create Basic/Premium duplicates.

Names, recipient, date, uploaded cover/profile/gallery photos, story prose or arbitrary yearly entries, quote, event dates/locations/maps, calendar links, RSVP and closing remain live data. Demo photos are injected only for catalog/sample previews, never as a customer fallback. Closing reuses the customer's last gallery photo, or uploaded cover when no gallery exists. The demo has three gallery photos; the implementation supports every uploaded photo within the package allowance and avoids orphaned half-width gallery rows.

Five covers: Ornamen, Foto penuh, Foto berbingkai (rectangular), Berdua and Terbagi. Typography scales to invitation width, not the desktop viewport. Smaller-height devices scroll vertically; long names wrap instead of squeezing the entire composition. No production artwork contains invitation text or a permanent user photo.

The example date is 28 November 2026, so the real countdown is correctly zero after that date. Preview RSVP accepts sample input and shows the no-send notice. Decorative English copy is localized; customer story/quote content remains their own data.

Local detail: `http://localhost:3000/templates/cmx8zos8r0000ogv3krjggkg8`.

Development-only QA: `/review/coffee-books`, optional `long=true`, `photo=none`, `size=short|tall`, `kind=ornamen|penuh|bingkai|berdua|terbagi`, `motion=none`, `future=true`. Production returns 404 for this route.

`apps/api/scripts/install-coffee-books.ts --apply` is idempotent and refuses remote database hosts. Remote catalog publication remains separate from code push.

## Verification

269 web tests, 43 selected API tests, TypeScript no-emit, selected-file ESLint and API build passed. Six Coffee & Books component tests were rerun after final copy refinements. Browser checked cover, profiles/story, event card, gallery, RSVP submission and closing at 390px; long names without photos at 320px; all five covers at 440px (correct photo count and no horizontal overflow). Wide demo-photo corrections were visually verified. Actual catalog detail loads; thumbnail content height equals its 679px viewport height and includes the whole recipient/CTA.

Screenshots in ignored `.tmp/coffee-books-standard/`: `implementation-cover.jpg`, `implementation-content.jpg`, `implementation-closing.jpg`. Web production build passed with webpack in isolated `.next-coffee-verify`; temporary build-added tsconfig entries were removed afterward. Local API watch was restarted after the API build and the actual catalog detail was verified successfully.
