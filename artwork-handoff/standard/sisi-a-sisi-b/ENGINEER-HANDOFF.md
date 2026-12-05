# Sisi A, Sisi B — wedding album stationery

Visual revision, 5 Desember 2026. No immutable database artwork version assigned.

## Local implementation

New Standard template: Rp75.000 / 4 weeks, 10 gallery photos, music, RSVP, countdown and editable story. Five covers, default Foto Berbingkai. No Premium gate, fake player controls, automatic vinyl spin or mandatory timed intro. Vertical scroll; Standard reveal respects reduced motion.

Local template ID: `cmxadtwqz0000jwv3cny57uah`.

Preview: http://localhost:3000/templates/cmxadtwqz0000jwv3cny57uah

Local-only idempotent installer: `npx tsx scripts/install-sisi-a-sisi-b.ts --apply` from apps/api. Without --apply it checks existence. Remote hosts are rejected; publishing the remote catalog/database is separate. Sisi A, Sisi B is not yet committed or pushed.

## Visual / dynamic behavior

Cream #f7f0e1, brick #a34132, vinyl-black #272422. Existing local `--font-ruang-display` for bold condensed headlines, Playfair italic accents, Source Sans 3 for body/controls, Fredoka for the small monogram sleeve and track numbers. No additional external fonts.

Cover: side labels → wedding kicker → live names → album sleeve with separate vinyl behind → actual wedding date → recipient → opening button. Default photo is rectangular/square, never a round portrait. Ornamen uses live initials on a typographic sleeve; Berdua has two separate portraits; Penuh has a full-width photograph without the sleeve/record overlay; Terbagi uses a separate recipient panel. Missing user photos resolve via the existing Ornamen fallback. Thumbnail has a separate bounded vinyl height, so the record cannot cover date/guest/CTA in a shorter card.

Inside: two portrait profiles; arbitrary-length story as a tracklist; real events as celebration tickets; photo booklet gallery/lightbox; guest-list RSVP; closing sleeve and record. Names, parents, recipient, photos, story entries, dates, times, venues, maps, calendar links and RSVP remain live app data. No copyrighted lyrics, fixed artist names, fake track durations, fake streaming-app branding, nonfunctional play buttons, QR codes or invented event identifiers. Existing application music controls remain responsible for real audio playback.

## Artwork files

Production directory: `apps/web/src/components/invitation/assets/`.

| File | Dimensions | Alpha | Usage |
| --- | --- | --- | --- |
| sisi-record.webp | 1200 × 1200 | yes | Text-free original vinyl cutout; behind sleeve only |
| sisi-demo-cover.webp | 900 × 900 | no | Fictional demo couple |
| sisi-demo-groom.webp | 900 × 900 | no | Fictional demo portrait |
| sisi-demo-bride.webp | 900 × 900 | no | Fictional demo portrait |
| sisi-demo-memory.webp | 900 × 900 | no | Listening-room couple example |
| sisi-demo-detail.webp | 900 × 900 | no | Hands and blank sleeve example |
| sisi-demo-closing.webp | 900 × 900 | no | Couple close portrait example |

Built-in imagegen generated two original sources. Exact prompts and filenames: `asset-prompts.json`. Originals remain in `C:/Users/ThinkPad/.codex/generated_images/01a1c480-311e-76d0-9cfd-f6c7dbbd7620/`. Workspace master copies: `masters/record.png`, `masters/photos.png`. Alpha preserved on record. Photo atlas is 1024 × 1536; its six cells are cropped/upscaled to 900 × 900, not native 900px photography. Masters are raster PNGs, not layered editable source, and are ignored by Git: back up separately.

Generated adult-couple samples populate catalog/review only via `resolveTemplateSamplePhotos`; never fill missing media in a customer's live invitation. Global/admin demo overrides remain supported. No new SVG. All invitation typography, controls, side labels, track numbers, rules and tickets are HTML/CSS; never baked into production artwork.

## Layering / verification

Use one record behind one sleeve within each designated hero stage. Do not stack generic gradients, newspaper graphics, passport cloth, floral frames, particles or Premium gate artwork. Keep record outside live-text zones. Content sections stay quiet and alternate cream, brick and ink backgrounds. Do not stretch the photo atlas into a page background or force customer photos into the generated demo palette.

Development-only `/review/sisi-a-sisi-b` supports kind, size, long, photo, motion and future variants; production returns 404. Browser checks: all five covers at 440 px with no settled horizontal overflow; long names/recipient without photos at 320 px; opening button and vertical scrolling; profiles, tracklist, tickets, gallery lightbox, RSVP preview correctly blocking sends, closing. Catalog source width 389, clientHeight=scrollHeight=679; vinyl was visually checked clear of date and controls after the compact-height correction.

310 web tests, 99 API template tests, TypeScript, targeted ESLint, production web build and API build passed. Local screenshots: `.tmp/sisi-a-sisi-b/implementation-{cover,couple,closing}.jpg`, Git-ignored. Renderer: `apps/web/src/components/invitation/sisi-a-sisi-b.tsx` and CSS module. Satu Tujuan was pushed separately as `bd5fc3a`; unrelated AGENTS.md/marketing work was preserved and excluded.
