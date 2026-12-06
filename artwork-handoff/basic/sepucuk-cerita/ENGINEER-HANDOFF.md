# Sepucuk Cerita — rancangan kedua

Visual revision: implementation-review-1, 4 Desember 2026. Bukan versi artwork database. Referensi tunggal: `review-v1.png` di folder ini. Belum commit/push atau publish remote.

## Komposisi yang diterapkan

- Sampul foto penuh dengan kicker putih kiri atas; nama italic dua baris kiri bawah; surat penerima ivory, prangko tanggal terracotta dan cap pos; lipatan amplop sage; tombol ivory berbentuk pil. Sekitar 390×914 untuk nama contoh, mengikuti panel 378×884 pada board. Nama panjang memperpanjang flow, bukan menutupi surat/CTA.
- Mempelai: garis vertikal sage tipis, nomor surat kecil, judul italic dan prangko botanical; dua foto persegi tanpa frame dekoratif, kiri–kanan berselang-seling.
- Cerita: lembar surat ivory sedikit miring, heading handwritten terracotta, prosa atau timeline dari data pengguna, flourish hijau/hati kecil.
- Acara: bidang sage bertekstur; satu kartu ivory dengan cap tanggal bulat, pemisah tipis, dua acara dan tombol lokasi. Link kalender tetap tersedia, meskipun tidak digambar pada board.
- Galeri: postcard foto dengan caption handwritten. Demo hanya satu foto agar cocok dengan board; pembeli tetap dapat memakai kuota empat foto Basic.
- RSVP: header balasan dan prangko hati/cap pos, bidang input tipis, pilihan hadir seperti radio, CTA sage. Memakai handler dan entitlement RSVP aplikasi yang sama.
- Penutup: sage, sudut kertas terlipat kanan atas, judul ivory italic, nama/tanggal, garis panjang, kalimat penutup dan branding.

Implementasi: `apps/web/src/components/invitation/sepucuk-cerita.tsx` dan CSS Module pasangannya. Tidak memakai SVG ornament, navigasi bawah, gerbang animasi atau efek gerak. Bentuk lipatan, garis dan kartu sederhana menggunakan CSS; gambar seni memakai raster.

## Tipografi dan data

Playfair Display normal/italic untuk nama/judul; Lora untuk isi; Caveat untuk handwritten; font yang sudah di-host lokal, tanpa font Google eksternal saat runtime. Tulisan, tanggal, penerima dan seluruh foto tetap elemen/data terpisah. Tidak ada foto demo di renderer live: hanya resolver sample/katalog yang memilihnya. Tanpa foto cover menampilkan surat di latar sage; potret menggunakan inisial.

Paket: template baru **Basic Sepucuk Cerita**, Rp20.000, empat minggu, empat foto galeri, tanpa animasi. Story/RSVP pada `/review/sepucuk-cerita` adalah contoh review development-only dan tidak mengubah entitlement Basic atau add-on. Route review 404 pada production. Katalog lokal: `/templates/cmx8mnana0000wwv3wkwep15n`.

Installer sempit: dari `apps/api`, `npx tsx scripts/install-sepucuk-cerita.ts` melakukan dry-run; `--apply` hanya membuat template bila belum ada, menolak database non-localhost, tidak menimpa template/pesanan lain. Remote publishing tetap lewat workflow katalog.

## Aset yang dibundel

`apps/web/src/components/invitation/assets/sepucuk-*.webp`:

| File | Dimensi | Alpha |
| --- | --- | --- |
| paper | 780×1170 | tidak |
| demo-cover | 1100×1650 | tidak |
| demo-groom | 640×800 | tidak |
| demo-bride | 640×800 | tidak |
| demo-gallery | 1100×880 | tidak |
| stamp-botanical | 237×310 | ya |
| stamp-heart | 238×310 | ya |
| stamp-date | 246×313 | ya |
| waves-rust | 333×155 | ya |
| waves-sage | 335×156 | ya |
| flourish | 400×66 | ya |

Paper dipakai ulang di surat/kartu/halaman. Sage diperoleh dengan multiply texture; jangan menumpuk tekstur kedua atau ornamen dari Catatan Kita/tema budaya. Prangko tanggal selalu blank pada raster: angkanya live. Ornamen kecil tidak masuk area nama, penerima, atau CTA.

## Sumber / prompt built-in imagegen

Tidak memakai CLI/API fallback. PNG master di `masters/` dan board asli di `review-v1.png` disimpan lokal, diabaikan Git sesuai aturan raw artwork; WebP implementasi ikut Git. Foto adalah tokoh fiktif, bukan dokumentasi pernikahan nyata.

- `cover-photo.png`: extract/restore main first-panel photo from board; young Indonesian man swept black hair, ivory rolled-sleeve shirt and beige trousers, looking toward woman in beige hijab and embroidered ivory dress, holding his arm, standing in sunlit park. No text, frames, envelope or stamps.
- `groom.png`: same identity, laughing looking slightly upper-right, chest-up green park, 4:5, no graphics.
- `bride.png`: same identity and embroidered garment, smiling over shoulder, green park, 4:5, no graphics.
- `couple-gallery.png`: same couple seated, groom left looking at bride right, bride laughing with chin on hand, warm green/blush garden, 5:4, no captions/frame.
- `ivory-paper.png`: quiet flat light ivory handmade paper, fine natural fibers, full canvas, no text/rules/stamps/photos/folds.
- `postage-atlas-transparent.png`: 3×2 reusable alpha sprite sheet, botanical cream stamp / heart cream stamp / blank terracotta stamp / rust cancellation waves / sage cancellation waves / fine green flourish with terracotta heart. Targeted alpha pass removes surrounding halo/background. Transparent margins were inspected as zero-alpha; PNG RGB in fully transparent areas is not a visible background.

Semua memakai `review-v1.png` sebagai referensi; potret dan galeri juga memakai cover-photo untuk identitas. Crop/trim dan WebP export dilakukan deterministik dengan Sharp, bukan menggambar ornamen melalui kode.

## Batas kesamaan

Target adalah mencocokkan seluruh sistem dengan board. **Identik 100% piksel belum diklaim**: board tidak menyertakan file foto/font sumber terpisah; foto direkonstruksi dan font dicocokkan, bukan diekstrak sebagai file aslinya. Teks live, nama panjang dan data/fitur opsional memang dapat mengubah tinggi halaman. Jangan mengatasi perbedaan dengan menjadikan seluruh board satu background berisi teks/foto permanen.

## Verifikasi

- 241 tes web dan 33 tes registry/paket API lulus.
- TypeScript web, lint file yang diubah, dan build produksi web berhasil; build mencakup 39 halaman dan route review production yang tidak aktif.
- Bukti browser/screenshot ada di `.tmp/sepucuk-cerita/`, tidak masuk Git.
