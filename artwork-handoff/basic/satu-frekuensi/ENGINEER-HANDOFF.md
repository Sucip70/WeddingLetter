# Satu Frekuensi — rancangan ketiga

Visual revision: photobooth-v1. Tidak menetapkan database artwork version.

## Acuan dan implementasi

Board yang disetujui: `review-v1.png` (arsip lokal, diabaikan Git). Identitas: peach bertekstur, maroon, butter yellow, judul serif tebal dan pasangan photobooth. Bukan variasi warna dari Catatan Kita atau Sepucuk Cerita.

- `apps/web/src/components/invitation/satu-frekuensi.tsx`: cover, profil, cerita, acara, galeri, penutup.
- `apps/web/src/components/invitation/satu-frekuensi.module.css`: skala berbasis lebar container; tidak bergantung tinggi viewport. Container luar mengendalikan ukuran cover dan thumbnail. Jangan memindahkan `cqw` ke elemen yang tidak memiliki ancestor container.
- `apps/web/src/app/review/satu-frekuensi/page.tsx`: review development saja; production mengembalikan not-found.
- `apps/api/src/templates/satu-frekuensi.ts`: Basic Rp20.000, 4 minggu, 4 foto galeri, tanpa video/animasi/gate. Story dan RSVP di review adalah contoh fitur opsional, bukan tambahan gratis.
- Local catalog ID: `cmx8nqy8r0000u4v3eubh65ik`. Installer khusus `apps/api/scripts/install-satu-frekuensi.ts --apply` hanya menerima database localhost, idempotent dan tidak menjalankan global seed.

## Susunan halaman

1. Cover: kicker, nama besar dua baris, tanggal, dua strip foto persegi panjang di atas kertas butter, penerima, CTA maroon. Tidak ada gerbang kedua yang menduplikasi cover.
2. Profil: judul Pasangan satu frekuensi, dua potret horizontal, nama lengkap dan orang tua live. Label FRAME adalah HTML dekoratif.
3. Cerita opsional: peach, judul Dari obrolan kecil…, isi milik pengguna dan timeline bila format yearly-story digunakan.
4. Acara: maroon, tanggal besar live, kartu ivory, jam butter, lokasi dan kalender. Tanggal berbeda antar acara tetap ditampilkan. Map berbeda tetap memiliki tautan terpisah.
5. Galeri: postcard dua kolom; semua foto pengguna ditampilkan, lightbox memakai mekanisme aplikasi yang sudah ada.
6. RSVP opsional: label, pilihan kehadiran, pesan, submit asli. Tidak mengubah API/submission/entitlement.
7. Penutup: foto cover yang sama, tulisan tangan Sampai ketemu!, nama dan tanggal live, branding.

Foto sampul dan galeri menjadi sumber strip: enam slot diisi bergantian dari foto yang tersedia. Jika foto kurang dari enam, foto digunakan kembali; tidak pernah memasukkan foto demo ke undangan customer. Tanpa foto, inisial menjadi fallback. Tidak menambah kuota paket hanya untuk mengisi strip.

## Aset

WebP di `apps/web/src/components/invitation/assets/frekuensi-*`. Gambar produksi tidak berisi teks undangan, bingkai foto permanen, atau foto pengguna permanen.

- `frekuensi-demo-1` sampai `-5`: foto contoh pasangan fiktif, 800×800, opaque, preview-only.
- `frekuensi-demo-groom`, `-bride`: potret horizontal 1000×563, opaque, preview-only.
- `frekuensi-hearts` 300×259, `-underline` 500×58, `-star` 300×329: PNG master alpha diekspor WebP alpha, terpisah dari teks dan foto.
- Tekstur ivory menggunakan ulang `sepucuk-paper.webp`; warna peach, maroon, dan butter dibentuk melalui CSS background/blend. Tekstur tidak ditumpuk dua kali.
- Font lokal: Fraunces tebal (judul), Jakarta (isi), Caveat (caption). Tidak mengunduh font saat build.

Hanya hearts/underline/star milik desain ini boleh ditumpuk dengan tekstur paper. Jangan memasukkan ornamen floral, emas, amplop, SVG, selotip atau binder dari tema lain. Bingkai strip adalah HTML/CSS, tidak ikut foto; seluruh foto bisa diganti. Gulir vertikal; tanpa navigasi bawah dan tanpa animasi.

## Sumber dan prompt imagegen

Menggunakan built-in imagegen, bukan CLI/API fallback. Master terpilih disalin ke `masters/`; raw PNG dan screenshot `.tmp/satu-frekuensi/` tidak masuk Git.

1. Reference: board `exec-d9a9a014-54ab-4e55-835a-465522b64dfb.png`. Prompt foto: faithfully reconstruct ONLY six photobooth pictures, same young Indonesian couple (wavy black-haired man in ivory shirt; beige-hijab woman in ivory blouse), warm studio curtain, playful leaning/peace signs/laughing poses. Six cells, no margins/borders/paper/text. Final targeted pass: preserve identities and poses, correct total canvas to portrait 2:3 with exactly two columns and three rows of square photos, zoom out so both heads and shoulders remain visible. Selected master `exec-8970b123-ce49-4097-adee-4e6a3dde72ce.png`.
2. Reference: same board. Prompt potret: two-photo atlas, one column/two rows, each 16:9, same groom chin on fist smiling and same bride resting cheeks in hands, beige studio curtain, no labels/frame/UI. Selected master `exec-5719793a-0f5c-44c2-9dc9-e6f9c912196b.png`.
3. Reference: same board. Prompt alpha doodles: three isolated fine pen marks, horizontal row, generous transparent gaps: burgundy double outline hearts; burgundy curved underline; pale-yellow five-point outline star. No paper, shadow, glow, words, flowers or other icons. Selected master `exec-92aea53f-7c57-4b51-895d-aedd7733dcfe.png`.

Crop/trim/resize/WebP dilakukan melalui Sharp; tidak menggambar ulang artwork dengan kode atau SVG. Versi atlas wide yang ditolak bukan aset produksi. Master frame keenam tersedia untuk pengembangan berikutnya, bukan tambahan slot foto customer.

## Fidelity dan QA

Target mencocokkan struktur, warna, hierarchy, foto contoh dan ornamen board, bukan mengklaim identik piksel. Foto direkonstruksi dan font sumber board tidak tersedia; data pengguna, jumlah foto, nama panjang dan add-on dapat mengubah tinggi konten.

- 245 tes web lulus, termasuk 4 tes baru. Registry + paket API: 33 tes lulus.
- TypeScript dan lint file web yang diubah lulus.
- Build produksi web berhasil (40 halaman): kompilasi, TypeScript, prerender, dan standalone packaging. Percobaan awal gagal izin sandbox saat menyalin standalone; pengulangan dengan izin filesystem normal berhasil tanpa mematikan pemeriksaan build.
- Browser: cover sampai penutup diperiksa; nama Alexandra Putri & Muhammad Rasyid tanpa foto di 320×568 tidak overflow horizontal (clientWidth=scrollWidth=320), nol image dan nol CSS animation. Lebar 440 juga tidak overflow horizontal.
- Katalog lokal dan modal pratinjau berhasil dibuka; harga/kuota/add-on tetap sesuai paket.
- Thumbnail disesuaikan ke tinggi kartu yang tersedia dengan strip flex; clientHeight=scrollHeight=679 saat validasi katalog, sehingga nama/penerima/CTA tidak terpotong.
- Bukti render tersimpan di `.tmp/satu-frekuensi/` (diabaikan Git).
