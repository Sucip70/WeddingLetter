# Catatan Kita — reference-matching correction

Visual revision only: reference-match-1, 3 Desember 2026. Bukan nomor artwork immutable database. Belum commit/push/publish remote.

## Hasil dan batas kesamaan

Patokan adalah `../review-v1.png`, bukan hasil implementasi pertama. Komposisi sampul diukur terhadap panel 380×930 dan diimplementasikan sebagai flow responsif sekitar 390×956 untuk nama contoh. Nama panjang menambah tinggi, bukan menutupi foto atau penerima. Tidak menggunakan screenshot sebagai background: teks dan foto tetap terpisah dan dinamis.

Kesamaan 100% piksel **belum diklaim**. Board imagegen tidak menyediakan file font atau foto asli terpisah. Foto direkonstruksi dengan imagegen memakai board asli dan foto utama sebagai referensi identitas. Pose, busana, mood dan framing dicocokkan, tetapi detail wajah/piksel tidak identik dengan sumber kecil di board. Font adalah pencocokan visual, bukan identifikasi font asli yang terverifikasi.

## Tipografi

- Judul nama dan nama mempelai: Fraunces, lebih ekspresif dan tebal daripada Libre Baskerville pada implementasi pertama.
- Tulisan tangan pembuka/penutup: Caveat (bukan serif italic sintetis).
- Isi dan judul section italic: Lora normal/italic.
- Caveat dan Lora disimpan di `apps/web/src/app/fonts/catatan-*`, dimuat lokal melalui Next; font lain tidak diganti. Lisensi OFL disertakan. Unduh ulang terarah: `node apps/web/scripts/fetch-fonts.mjs --catatan`.
- Sumber resmi: [Fraunces](https://github.com/google/fonts/tree/main/ofl/fraunces), [Caveat](https://github.com/google/fonts/tree/main/ofl/caveat), [Lora](https://github.com/google/fonts/tree/main/ofl/lora).

## Aset dan prompt

Dibuat dengan built-in imagegen, bukan CLI dan bukan SVG. Semua prompt menggunakan `../review-v1.png` sebagai referensi visual; potret lanjutan juga memakai hasil couple-seated sebagai pengunci identitas.

PNG master lokal di folder ini (diabaikan Git sesuai aturan raw artwork):

- `couple-seated.png`: faithfully restore main large photograph in first panel; youthful fictional Indonesian couple seated on park bench, man laughing upward left, woman beige hijab hand near mouth, ivory clothing, green park, portrait 4:5, no frame/tape/text.
- `groom.png`: restore groom portrait in second panel; same identity, swept wavy hair, ivory shirt, gentle smile looking slightly right, chest-up green park, no graphics.
- `bride.png`: restore bride portrait; same identity, beige hijab, cream dress, looking over shoulder, green park, no graphics.
- `couple-standing.png`: restore small inset in first panel; same couple holding hands standing on park path, looking at one another, portrait 4:5, no graphics.
- `couple-closing.png`: restore horizontal closing photograph in fourth panel; same couple laughing toward one another, chest-up landscape 3:2, no graphics.
- `doodles-transparent.png`: single 3×3 transparent sprite sheet: coral heart / ochre rays / navy double underline; blue gingham tape / mustard tape / copper clip; navy camera / curved arrow / double coral hearts. Hand ink, no emoji, labels, background, or text. Exported as nine individually trimmed alpha WebP files.
- `notebook-paper.png`: restore light neutral cream notebook with very faint gray-blue rules, pale coral margin and frequent binder holes; remove all text, photos and decorations.
- `torn-note-transparent.png`: one blank wide cream torn-paper slip with perforated left edge, actual transparent surroundings, no text/tape/clip. Used with nine-slice borders so dynamic copy can grow.

Implementation files: `apps/web/src/components/invitation/assets/catatan-*.webp`. Paper is opaque; marks, tape, clip and note have alpha. Photos are opaque and preview-only; no customer view imports demo photos.

## Layering

Paper → live photo with white rectangular mount → small raster tape → sparse raster pen marks. Labels/tickets: alpha paper note → live text; clip stays outside recipient copy. Do not stack unrelated ornaments, old floral layers or cultural gates. No animations or bottom navigation.

Kartu acara memakai tanggal, waktu, tempat dan URL peta/kalender asli. Cerita mendukung timeline tersimpan maupun prosa biasa. RSVP tetap memakai handler aplikasi; radio-like styling tidak mengubah payload atau entitlement.

## Review

- `/review/catatan-kita`: development-only full flow including optional story/RSVP examples; 404 in production. Tidak menambah fitur gratis pada paket Basic.
- `?long=true`: long-name validation.
- `?photo=none`: no-photo validation.
- `?size=short` or `?size=tall`: responsive validation.
- Katalog aktual: `/templates/cmx7kbu380000egv3hfua4fr3` (ID lokal).
- Screenshot dan bukti perbandingan: `.tmp/catatan-kita-reference-match/`, tidak masuk Git.

## Pemeriksaan revisi

237 tes web lulus, TypeScript web lulus, lint file yang diubah lulus. Browser memverifikasi flow sampul, mempelai, cerita, acara, galeri, RSVP. Nama panjang pada lebar 320 px tanpa foto menghasilkan scrollWidth = clientWidth = 320, nol foto demo, nol animasi aktif. Batas paket Basic dan data pengguna tidak diubah. Build produksi penuh tidak diulang dalam pass ini: peringatan keamanan Next.js yang dicatat pada implementasi pertama masih merupakan pekerjaan terpisah sebelum deployment.
