# Simpul Bahagia — Standard

Visual revision: implementation-v1. Tidak menetapkan immutable database artwork version.

Rancangan pertama dari enam konsep Standard, disetujui untuk implementasi pada 4 Desember 2026. Acuan lokal: `01-cover-through-events.png` dan `02-gallery-rsvp-closing.png`. PNG sumber dan master disimpan lokal dan diabaikan Git sesuai aturan raw artwork; backup terpisah diperlukan bila workspace dibersihkan. WebP, kode, tes dan dokumen ini ikut Git saat publishing.

## Paket dan entry points

- Standard Rp75.000, 4 minggu, 10 foto galeri, tanpa video. Cerita, countdown, RSVP dan musik bawaan mengikuti entitlement aplikasi. Tidak membuat gerbang Premium atau menggratiskan amplop digital/buku tamu.
- Katalog lokal: `/templates/cmx8qkhxk000038v3rcmhmjt3`.
- Installer lokal idempotent: `apps/api/scripts/install-simpul-bahagia.ts --apply`; hanya menerima hostname database localhost. Tidak menjalankan global seed atau memperbarui template lain. Registry dan seed mengenali satu row Standard desain ini, bukan duplikat Basic/Premium.
- Komponen: `apps/web/src/components/invitation/simpul-bahagia.tsx` + CSS module.
- Review development: `/review/simpul-bahagia`; production not-found. Query `size=short` 320×568, `size=tall` 440×956, `long=true`, `photo=none`, `kind=ornamen|penuh|bingkai|berdua|terbagi`, `future=true`, `motion=none`.

## Struktur dan data live

1. Cover default Foto berbingkai: kicker, nama italic asimetris, foto persegi panjang dominan, pita di sisi kiri, tab tanggal, kartu scallop penerima dan tombol biru. Seluruh nama/tanggal/penerima/CTA adalah HTML live, tidak tertanam dalam foto atau ornament.
2. Mempelai: dua foto bergantian dengan nama lengkap dan orang tua. Nama panjang membungkus dan tinggi bagian mengikuti isi. Tanpa foto menggunakan inisial; cover tanpa foto mengikuti fallback Ornamen.
3. Cerita: foto memori dari galeri, judul, kutipan pengguna bila ada, timeline mengikuti seluruh yearly-story entries atau paragraf bebas. Tidak membatasi ke tiga tahun contoh. Foto cerita dan penutup menggunakan foto galeri terakhir, fallback foto cover.
4. Acara: bow horizontal, tanggal dari acara pertama, countdown WIB asli, event blocks, tautan Maps terpisah bila lokasinya berbeda, dan kalender. Acara pada tanggal berbeda tetap menampilkan tanggalnya. Countdown dirender tepat sekali di dalam kartu acara jika section countdown aktif; bila acara tidak ada ia tampil sebagai section sendiri.
5. Galeri: semua foto milik pengguna, bukan empat foto permanen. Grid postcard: foto pertama/terakhir lebar, foto tengah dua kolom. Tombol memakai lightbox aplikasi yang sudah ada.
6. RSVP: handler/API yang sudah ada, label jelas, kehadiran, jumlah tamu sesudah memilih Hadir, pesan dan submit. Mode preview menunjukkan pengiriman dinonaktifkan; tidak menyimpan RSVP dummy.
7. Penutup: foto, bow kecil, Terima kasih, nama/tanggal dan branding.

Lima pilihan cover nyata tersedia sinkron di API/web: Ornamen, Foto penuh, Foto berbingkai, Berdua, Terbagi. Jangan menawarkan medali/jendela yang tidak dirender desain ini. Default tetap Foto berbingkai sesuai board.

Foto demo hanya di `resolveTemplateSamplePhotos`/sampleView/thumbnail, tidak disisipkan ke undangan customer. Slot demo kosong di luar empat foto contoh dibersihkan agar foto global dari tema lain tidak ikut. Override samplePhotos admin tetap menang.

## Grafik dan layering

Seluruh file berikut ada di `apps/web/src/components/invitation/assets/`:

| File | Dimensi | Alpha | Pemakaian |
| --- | --- | --- | --- |
| simpul-demo-cover.webp | 900×900 | tidak | contoh foto jalan, preview-only |
| simpul-demo-groom.webp | 900×900 | tidak | contoh pria, preview-only |
| simpul-demo-bride.webp | 900×900 | tidak | contoh wanita, preview-only |
| simpul-demo-memory.webp | 900×900 | tidak | contoh foto tertawa, preview-only |
| simpul-ribbon.webp | 480×2068 | ya | pita panjang sisi kiri cover |
| simpul-bow.webp | 1000×321 | ya | atas kartu acara/RSVP, kecil pada penutup |
| simpul-stem.webp | 400×976 | ya | bunga kecil cover/tanggal |
| simpul-flowers.webp | 400×495 | ya | aksen bawah profil/penutup |
| simpul-divider.webp | 900×111 | ya | divider simpul halus |

Tekstur `sepucuk-paper.webp` digunakan ulang sebagai material ivory. Gingham berupa pola CSS garis sederhana; scallop adalah mask CSS radial, bukan ornamen SVG. Font lokal Playfair italic untuk nama/judul, Lora untuk isi. Tidak perlu koneksi font saat build.

- Pita panjang hanya di cover Foto berbingkai/Berdua, ditempelkan di luar tepi foto. Jangan pasang di tengah wajah/nama.
- Bow horizontal boleh dipakai pada kartu acara, RSVP dan ukuran kecil penutup. Jangan menumpuk dengan pita panjang di tempat yang sama.
- Stem/flowers kecil berada di margin; jangan memasukkan bunga/ornamen dari Lavender, budaya atau tema lain.
- Jangan menjadikan board preview sebagai satu gambar background atau memasukkan contoh foto ke artwork produksi.
- Animasi hanya section reveal sekali/smooth scroll bawaan Standard, tanpa loop pita/kelopak. Reduced-motion menonaktifkan transisi/animasi. Tidak ada navigasi bawah.
- Skala berdasarkan lebar container, bukan tinggi layar; layar pendek bergulir vertikal. CoverHost/root harus tetap menjadi query container agar cqw tidak mengambil lebar desktop.

## Sumber artwork dan prompt

Built-in imagegen, bukan CLI/API fallback. Prompt lengkap ada di `asset-prompts.json`. PNG master tersimpan di `masters/`. Export/crop/trim/resize/WebP melalui Sharp, bukan menggambar ulang ilustrasi lewat kode/SVG.

Foto: atlas dua kolom/dua baris sesuai identitas reference, lalu empat sel dipisahkan. Bow: atlas awal menghasilkan bow horizontal yang melintasi batas sel; horizontal dipotong dari area terisolasi, pita panjang menjalani targeted imagegen edit untuk menghapus bow horizontal tanpa mengubah pita utama. Semua alpha dipertahankan. Efek warna pada RGB pixel alpha=0 bukan background nyata; hasil komposit telah diperiksa di browser.

Fidelity tinggi pada komposisi/material/hierarchy, bukan klaim identik piksel: font sumber board dan foto aslinya tidak tersedia sebagai berkas terpisah, sehingga foto direkonstruksi. Data aktual/nama panjang/jumlah foto memang dapat mengubah tinggi konten. Tanggal contoh board 28 November 2026 sudah lewat; countdown demo nol memang benar. `future=true` pada review memvalidasi hitung mundur tanggal mendatang tanpa memalsukan angka 12 hari di board.

## Verifikasi

- 251 tes web, termasuk 6 tes komponen baru, lulus.
- 40 tes API terkait registry, paket dan cover layouts lulus.
- Lint file web terkait dan build produksi Next 16.5.0 berhasil (41 halaman, termasuk review yang not-found pada production); TypeScript ikut lulus build.
- Browser: catalog detail menunjukkan Rp75.000, 10 foto, RSVP/countdown/cerita, tanpa gate Premium. Modal pratinjau berhasil dibuka.
- Nama Alexandra Putri & Muhammad Rasyid, orang tua dan penerima panjang, tanpa foto: clientWidth=scrollWidth=320. Pada lebar 440, penuh/terbagi/berdua tidak overflow horizontal dan memakai jumlah foto yang benar.
- Countdown WIB masa depan berjalan; target lewat clamp nol. RSVP preview dengan Hadir, guestCount dan pesan tidak terkirim, menampilkan pemberitahuan preview.
- Thumbnail clientHeight=scrollHeight=679, sehingga komposisi tidak meluber dari kartu.
- Screenshot hasil render ada di `.tmp/simpul-bahagia-standard/implementation-cover.jpg` dan `implementation-couple.jpg`, diabaikan Git.
