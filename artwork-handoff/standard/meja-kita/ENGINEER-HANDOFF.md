# Meja Kita — doodle jamuan makan

Visual revision, 5 Desember 2026. Tidak menetapkan immutable database artwork version.

## Implementasi

Template baru Standard Rp75.000, bukan penggantian template lain. Terpasang di database lokal sebagai `cmxa9w58f00007gv3z7eyiome`. Preview: http://localhost:3000/templates/cmxa9w58f00007gv3z7eyiome. Installer idempotent lokal: `npx tsx scripts/install-meja-kita.ts --apply` dari apps/api. Tanpa --apply hanya memeriksa status. Belum dipublikasikan ke database remote.

Komponen `apps/web/src/components/invitation/meja-kita.tsx` dan CSS module menangani seluruh sistem. Cover kartu hati dengan nama live; isi dengan lampu gantung dan kartu undangan; dua profil foto persegi panjang; timeline; acara bergaya menu jamuan; galeri; RSVP; penutup meja untuk dua. Scroll vertikal, tanpa navigasi bawah. Animasi reveal Standard saja; reduced-motion dihormati. Tidak ada gate Premium.

Lima cover: Ornamen (default tanpa foto), Foto Penuh, Foto Berbingkai persegi panjang, Berdua, Terbagi. Foto pelanggan tidak dipaksa monokrom. Nama, penerima, tanggal, foto, cerita, lokasi, kalender, countdown dan RSVP menggunakan data aplikasi, bukan gambar berisi teks. Semua entri cerita dan foto galeri diteruskan; data hilang tidak diganti foto demo pada undangan live. Demo menggunakan contoh pasangan fiktif buatan AI, hanya di katalog/review.

## Artwork raster

Production directory: `apps/web/src/components/invitation/assets/`.

| File | Dimensions | Alpha | Use |
| --- | --- | --- | --- |
| meja-heart.webp | 1200 × 1499 | yes | Heart and small hands only; live names over blank white interior |
| meja-table.webp | 1200 × 800 | yes | Cover footer, event footer and closing; reserve space, never behind live text |
| meja-lamp.webp | 1200 × 1600 | yes | Above invitation card, not behind headline |
| meja-divider.webp | 900 × 138 | yes | Small bow divider |
| meja-demo-{cover,groom,bride,memory,conversation,closing}.webp | 900 × 900 | no | Catalog samples only; cropped/upscaled from a generated six-cell contact sheet |

Artwork generated with built-in imagegen; no new SVG. Exact prompts and source filenames: `asset-prompts.json`, including the corrective heart edit that removed central gray pigment. Native source files remain under `C:/Users/ThinkPad/.codex/generated_images/01a1c480-311e-76d0-9cfd-f6c7dbbd7620/`. Copies in `masters/` are raster PNG masters, not layered/vector editable sources. Raw PNG masters are ignored by Git: back them up separately. Production WebPs and prompt metadata are the code handoff.

Typography: existing local Caveat 700 (`--font-catatan-hand`) and Source Sans 3. No new external font request.

## Layering rules

Use pure white background + one hero illustration + live text in the designated empty area. Never stack generic motif/gradient backgrounds, floral frames, seasonal particles, Premium gates, or a second heart behind this cover. The renderer explicitly suppresses its generic fallback gradient for Meja Kita. Never use the six-cell master as a production photo or include generated samples in a customer's blank invitation. Never bake names or buttons into illustrations.

## Verification

289 web tests, 96 API template tests, web TypeScript, targeted ESLint and production web build passed. Visual checks: photo cover kinds at 440 px, long names and long recipient at 320 px with no horizontal overflow, live opening button scroll, couple, events and closing. Catalog thumbnail measured equal client/scroll height. Development-only `/review/meja-kita` supports kind, size, long, photo, future and motion query variants; production returns 404. Screenshots: `.tmp/meja-kita/implementation-{cover,content,closing}.jpg` (ignored by Git).
