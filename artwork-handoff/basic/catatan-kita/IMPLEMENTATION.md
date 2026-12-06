# Catatan Kita — implementasi awal

**Diperbarui:** implementasi awal di bawah sudah direvisi untuk mencocokkan board asli. Rujukan aktif, batas kesamaan, aset terbaru, font, dan prompt: [reference-match/README.md](reference-match/README.md). Ringkasan di bawah dipertahankan sebagai catatan implementasi pertama; ukuran dan sumber foto lamanya bukan spesifikasi aset terbaru.

Visual revision: implementation-review-1. Tidak menetapkan versi artwork database.

Template baru Basic Rp20.000, statis, tanpa gerbang animasi dan navigasi bawah. Tidak mengganti desain lama. Foto sampul tetap dapat diunggah meskipun Basic tidak menyediakan pilihan layout sampul.

## Komposisi

Kertas buku krem, tinta biru, aksen coral, selotip gingham biru/mustard, kolase foto persegi. Nama, penerima, tanggal, foto, data keluarga dan acara tetap dinamis. Foto utama dominan berdasarkan lebar; layar pendek menggulir, bukan mengecilkan foto. Nama panjang membungkus dan memperpanjang sampul. Tanpa foto menampilkan inisial, tidak mengambil foto demo.

Bagian mempelai memakai dua baris potret berselang-seling. Acara menggunakan kartu kertas, galeri memakai cetakan foto persegi, penutup menggunakan foto pengguna terakhir. Cerita, RSVP dan amplop hanya tampil jika tersedia lewat aturan paket/add-on yang sudah ada; preview konsep bukan penambahan entitlement gratis.

## Aset

Seluruh WebP ada di `apps/web/src/components/invitation/assets/catatan-*.webp` dan dibundel oleh Next dengan nama hash. Paper: 768×1152 opaque, 49.850 byte. Foto demo sampul: 1100×733; potret pria: 540×645; potret wanita: 540×656; foto kenangan: 900×533. Demo hanya dipilih oleh resolver katalog/sampleView, tidak di renderer customer. Potret dan kenangan merupakan crop foto demo yang sama, bukan foto dokumentasi orang sungguhan.

Kertas digunakan satu kali di latar halaman dan di host sampul. Selotip/rule/lapisan kertas sederhana dibuat dengan CSS, hati adalah glyph dekoratif. Tidak ada SVG ornament, teks produksi yang diraster, atau foto permanen di latar. Jangan menumpuk aset bunga, frame emas, atau gate dari tema lain.

## Sumber dan prompt

Built-in imagegen, bukan CLI. PNG master tetap di direktori generated_images Codex:

- `exec-1cddf3f3-1e97-4633-92dc-6b473d7e072d.png`: warm ivory cream notebook paper, natural matte paper fibers, faint desaturated blue horizontal rules, faded coral left margin, binder holes far left, flat portrait scan, empty center, no text/photos/tape/flowers.
- `exec-918436c4-12ea-448a-94a9-384b092ac33b.png`: fictional young adult Indonesian couple laughing outdoors, ivory linen shirt, beige hijab and modest ivory dress, natural daylight, waist-up landscape photograph, no graphics or text.

Raw backup di folder ini, dikecualikan Git oleh aturan repositori. File WebP implementasi dilacak Git; komponen tidak bergantung pada path Codex atau temporary.

## Katalog lokal

Definisi tunggal: `apps/api/src/templates/catatan-kita.ts`. Seed hanya membuat Basic untuk desain ini. Installer khusus `npx tsx scripts/install-catatan-kita.ts` dari `apps/api` melakukan dry-run; `--apply` hanya membuat satu template jika belum ada. Menolak database non-localhost; tidak mengubah template atau pesanan lama. Publishing remote tetap lewat workflow katalog aplikasi, bukan installer ini.

ID lokal saat review: `cmx7kbu380000egv3hfua4fr3`.

## Verifikasi

- 235 tes web lulus, termasuk data dinamis, nama panjang, tanpa foto, thumbnail dan larangan memasukkan foto demo ke undangan live.
- 33 tes registry/paket API lulus; build API dan pemeriksaan TypeScript web lulus.
- Browser: thumbnail katalog terisi penuh; tombol buka menuju isi; potret, acara, galeri dan penutup diperiksa; tidak ada animasi aktif atau overflow horizontal pada renderer 390/441/480 px. Foto galeri lazy-load baru terunduh saat terlihat.
- Screenshot review disimpan di `.tmp/catatan-kita/` dan diabaikan Git.
- Pemeriksaan TypeScript API menyeluruh juga memuat dua error lama pada test pembayaran dan tipe `supertest/types`; tidak diubah dalam pekerjaan desain ini. Build produksi API tidak memasukkan test tersebut dan berhasil.
- Build web: kompilasi, TypeScript, dan generasi 37 halaman berhasil, tetapi perintah keluar dengan `SecurityFatalError` dari Next.js 16.4.2 (juga setelah satu retry). Build produksi belum dinyatakan lulus. Dependensi tidak diperbarui dalam pekerjaan ini; peringatan keamanan perlu ditangani sebelum deployment.
