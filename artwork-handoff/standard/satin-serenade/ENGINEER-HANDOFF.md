# Satin Serenade — social photo journal

Visual revision only, 5 December 2026. Standard Rp75,000, four included weeks, ten gallery photos, music, RSVP, editable story and countdown. No Premium opening gate. Installed only in localhost: `cmxalmo39000058v3khrnrcj2`. No commit, push or remote database publication during this task.

## Direction and implementation

The user asked for an Instagram-like wrapper. Implemented as an original wedding photo journal: editorial wordmark, live couple avatar/profile, large rectangular photo post, personal caption and recipient/CTA, individual profile posts, story highlights and a real three-column photo grid. This is not an Instagram integration; there is no account login, logo, fabricated handle, follower count, likes, verified badge or inactive social control. All action buttons actually open the invitation, open gallery photos, confirm attendance or use existing maps/calendar functionality. The journal wordmark is HTML, not raster typography.

Pale champagne/dusty-rose satin surrounds the cover and closing cards; content backgrounds are quiet cream or pale rose. Charcoal body text, mauve accents, Jakarta profile/headings, Source Sans captions, Cormorant italic wordmark and closing. Do not replace the profile layout with a conventional large-script wedding cover: the visual difference is intentional.

Core files: `apps/web/src/components/invitation/satin-serenade.tsx` and `.module.css`; standard integration is registered in API themes/seed, cover-layout capability maps, sample-photo resolver, catalog thumbnail and invitation renderer. Five covers remain available: Foto Berbingkai (default post), Foto Penuh (edge-to-edge wrapper), Berdua (two individual portraits), Terbagi (smaller photo plus recipient card), Ornamen (live initials on satin, no cover photo).

## Raster artwork and sources

Built-in `image_gen` mode, not CLI. Exact prompt set and original filenames: `asset-prompts.json`. Selected original PNGs are copied to `masters/{texture,photos}.png`; masters are Git-ignored and need separate backup. These are raster sources, not layered editable originals. React/CSS preserve editable layout and typography. No new SVG assets.

Production assets are in `apps/web/src/components/invitation/assets/`:

| Asset | Dimensions | Transparency / purpose |
| --- | --- | --- |
| satin-texture.webp | 1200 × 1800 | Opaque fabric texture, cover/closing/Ornamen only |
| satin-demo-cover.webp | 900 × 900 | Opaque fictional demo couple |
| satin-demo-groom.webp | 900 × 900 | Opaque fictional demo groom |
| satin-demo-bride.webp | 900 × 900 | Opaque fictional demo bride |
| satin-demo-memory.webp | 900 × 900 | Opaque fictional demo seated couple |
| satin-demo-detail.webp | 900 × 900 | Opaque fictional demo joined hands |
| satin-demo-closing.webp | 900 × 900 | Opaque fictional demo close couple |

Photo files are mechanically cropped/upscaled from 508px square cells of a 1024 × 1536 atlas, not native 900px photography. The satin texture has no alpha and is used behind solid cards, never claimed to be transparent. Artwork has no typography or permanent couple illustration. Customer images are never replaced by demo people when missing or broken; demo assets are injected only by the existing sample/catalog resolver, with admin overrides preserved.

## Dynamic data, safe areas and layering

Names, individual full names, parents, guest, photos, arbitrary story/prose, dates, time, event venues/addresses, maps, calendar links and RSVP stay live data. Cover/profile names and initials derive from the actual couple names; the album count derives from actual gallery media. Date/time uses the existing WIB helpers; one actual countdown, no fabricated social timestamps or engagement metrics.

Main photos stay rectangular. The small round images are profile avatars only. Do not add oval/window-shaped main photo frames. Missing photo sections retain live text; Ornamen uses initials rather than stock people. Profile names wrap; post captions and guest names wrap and expand the cover. The cover is not locked to viewport height: short screens scroll vertically instead of squeezing the photo/CTA. Proportions are width-relative across sizes.

Use satin only as the outer wrapper and Ornamen surface, with solid off-white reading cards above it. Do not add bows, lace borders, flowers, gate carvings, particles, another busy texture or full-page gradients. No decorative fold or pigment behind live reading text. Do not introduce fixed bottom navigation, compulsory timed sequences or fake push-notification dialogs. Reduced-motion preferences and theme.fx=none disable reveal effects.

## Verification

Development-only `/review/satin-serenade` supports `kind`, `size=short|tall`, `long=true`, `photo=none`, `future=true`, `motion=none`; production returns 404. Browser checks cover five choices at 440px (root clientWidth=scrollWidth=440), Alexandra Putri & Muhammad Rasyid at 320px (no horizontal overflow), no-photo initials with zero customer images, opening scroll, profile posts, closing, gallery lightbox and preview RSVP blocking transmission. Catalog source width389, height=scrollHeight=679; profile, date, photo, guest and CTA are all visible. Thumbnail crops use center-top to protect faces in its shorter image area. Local API was restarted after build/watch output collided; catalog and full preview were rechecked after recovery.

338 web tests passed before the additional wrapper-specific test; all eight Satin tests then passed, bringing coverage to 339 web tests plus 103 API template tests. TypeScript, targeted ESLint, API build and production webpack web build passed. Build-only tsconfig entries were removed afterward. Screenshots `.tmp/satin-serenade/implementation-{cover,couple,closing}.jpg` are local/Git-ignored. No immutable database artwork version assigned. Pita Merah is already in the user's commit `c2e95bd`, reported pushed, and is not new work in this package.
