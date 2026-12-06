# Arah Desain Template WeddingLetter

## Preferensi yang disetujui pengguna

Diperbarui 5 Desember 2026. Panduan proyek untuk riset dan desain template berikutnya. Pengguna meminta fresh reset referensi setelah enam rancangan Standard selesai; gunakan hasil riset baru di bagian akhir sebagai titik awal eksplorasi, bukan formula layout enam tema sebelumnya. Aturan data dinamis dan batas implementasi tetap berlaku.

- Acuan utama koleksi baru: undangan pernikahan digital Indonesia dengan demo website nyata, bukan undangan cetak luar negeri atau poster editorial semata.
- Pengguna menyukai referensi Sketsa Asmara (Kala Bertemu), Floral 01 dan Minimalis 02 (INVIT), serta menyetujui kumpulan referensi lokal yang ditampilkan pada 3 Desember 2026.
- Preferensi visual: muda, personal, romantis, mudah dikenali sebagai undangan digital; boleh memakai foto penuh, ilustrasi/sketsa, floral, kolase atau tanpa foto.
- Pengguna menilai gaya tersebut diminati anak muda. Ini masukan produk dari pengguna, bukan hasil survei atau data penjualan yang sudah diverifikasi.
- Jangan mengulang formula bunga pojok + foto persegi di tengah + nama di bawah untuk seluruh koleksi. Variasikan komposisi dan cara bercerita, bukan hanya warna atau jenis bunga.
- Jangan membatasi seluruh koleksi ke editorial, retro, typography-only, atau color block; arah tersebut sebelumnya belum sesuai dengan referensi yang dicari pengguna.

## Batas implementasi

- Rencana koleksi Rp20.000: statis, tanpa animasi. Demo referensi boleh bergerak; adaptasi mengambil bahasa visual dan layout, bukan ketergantungan pada efek.
- Nama, tanggal, penerima, foto, dan konten undangan tetap dinamis. Artwork produksi harus bebas tulisan dan foto permanen.
- Ornamen raster PNG/WebP; jangan membuat ornamen SVG.
- Foto berbingkai menggunakan persegi panjang, bukan jendela atau lengkungan. Bentuk pada situs referensi bukan persetujuan otomatis untuk mengubah aturan ini.
- Gulir vertikal tanpa navigasi bawah. Lindungi area teks, penerima, dan CTA; uji nama panjang, tanpa foto, serta berbagai ukuran layar.
- Riset dan preview dahulu sebelum produksi massal. Referensi tidak memberi izin menyalin, mengambil, atau mendistribusikan aset pihak lain.

## Referensi lokal awal

- [Sketsa Asmara — Kala Bertemu](https://kalabertemu.id/preview/sketsa-asmara): ilustrasi pasangan memegang foto, doodle floral, karakter tulisan santai.
- [Floral 01 — INVIT](https://invitation.invit.id/tema/floral-01/?to=Nama+Tamu): warna hangat dan dedaunan yang menyatu dengan komposisi foto. Bentuk lingkaran pada referensi bukan aturan produksi WeddingLetter.
- [Minimalis 02 — INVIT](https://invitation.invit.id/tema/minimalis-02/?to=Nama+Tamu): foto memenuhi latar dengan tulisan kontras dan sapaan penerima.
- [Harmony Maroon — UndanganDigital.id](https://web.undangandigital.id/harmony-maroon/nama-tamu/): contoh komposisi karakter pengantin tanpa foto. Jangan menganggap karakter 3D sebagai gaya wajib.
- [Cottage Garden — INVIT](https://invitation.invit.id/tema/cottage-garden/?to=Nama+Tamu): contoh pembuka berbasis foto penuh.
- [Katalog Wedew](https://wedew.id/tema): sumber eksplorasi tema Indonesia; tiap desain perlu diperiksa demonya sebelum dinilai.

## Referensi tambahan yang ditinjau

Demo berikut dibuka dan dilihat pada 3 Desember 2026. Belum merupakan persetujuan pengguna terhadap masing-masing desain.

- [Memori Kecil Kita — Kala Bertemu](https://kalabertemu.id/preview/memori-kecil-kita): dua foto bergaya cetak instan, selotip pastel, sedikit rotasi, judul dan sapaan dalam komposisi scrapbook krem-maroon. Pembelajaran: foto pengguna dapat membangun karakter desain tanpa dekorasi berat. Label masa kecil pada demo tidak boleh dipaksakan bila pengguna tidak mengunggah foto masa kecil.
- [Coretan Ria — Kala Bertemu](https://kalabertemu.id/preview/coretan-ria): kertas titik, karakter doodle, bingkai gambar tangan, potongan selotip, label penerima, dan aksen coral-kuning. Pembelajaran: satu bahasa ilustrasi konsisten dapat memberi identitas muda tanpa material mewah.
- [Surat Hijau — Kala Bertemu](https://kalabertemu.id/preview/surat-hijau): amplop olive bertekstur dengan lipatan diagonal, nama putih dan tanggal kecil. Pembelajaran: bentuk stationery dapat menjadi komposisi utama; untuk paket statis ambil tampilan visual tanpa animasi buka amplop.
- [Wed Watercolor 01 — Ivanna Digital](https://ivannadigital.id/wed-watercolor-01/): sapuan watercolor maroon diagonal, dedaunan cokelat-emas, bidang putih, dan judul serif besar. Pembelajaran: sapuan warna asimetris dapat menghubungkan bagian halaman, tidak selalu memerlukan bingkai foto tengah.

Tangkapan layar riset disimpan di `.tmp/indonesia-digital-references/` yang diabaikan Git; bukan aset produksi atau aset yang boleh didistribusikan ulang.

## Konsep Catatan Kita yang disimpan

Pada 3 Desember 2026 pengguna menyukai rancangan Catatan Kita dan awalnya meminta menyimpannya, lalu mengeksplorasi rancangan lain. Selanjutnya pengguna meminta menerapkan rancangan pertama: Catatan Kita kini diimplementasikan sebagai template Basic statis Rp20.000 dan ditambahkan ke katalog lokal. Belum diterbitkan ke lingkungan remote. Detail aset dan implementasi: `artwork-handoff/basic/catatan-kita/IMPLEMENTATION.md`.

- Arsip preview: `artwork-handoff/basic/catatan-kita/review-v1.png`. PNG lokal disalin dari hasil imagegen; file mentah diabaikan Git sesuai aturan repositori, sehingga perlu backup terpisah sebelum membersihkan workspace.
- Identitas: kertas buku krem bergaris dengan lubang binder, tinta biru, aksen coral dan mustard, foto persegi seperti cetakan instan, selotip, dan coretan kecil. Tanpa floral mewah, ornamen emas, atau bingkai jendela.
- Board empat bagian: sampul kolase foto dan penerima; mempelai dan cerita; kartu acara dan galeri; RSVP dan penutup.
- Foto dan seluruh tulisan dalam PNG hanya mockup. Implementasi kelak wajib memisahkan artwork raster dari foto dan teks dinamis; gulir vertikal tanpa animasi dan tanpa navigasi bawah.
- Dibuat dengan imagegen bawaan, bukan SVG atau CLI. Arah prompt: high-fidelity Indonesian digital wedding invitation review board, four consecutive mobile sections, blue-cream scrapbook stationery, rectangular replaceable couple photos, paper tape and small doodles, readable Indonesian sample text, static vertical scroll, no flowers or ornate gold, no app navigation.

## Sepucuk Cerita — rancangan kedua

Pada 4 Desember 2026 pengguna meminta penerapan rancangan kedua dengan pencocokan ke preview. Identitas: foto penuh, surat ivory dalam amplop sage, cap pos terracotta, serif italic dan handwritten tipis, halaman mempelai bergaya korespondensi, kartu acara dan penutup berlipat. Desain ini mempunyai komposisi sendiri, bukan mengganti warna scrapbook Catatan Kita. Board: `artwork-handoff/basic/sepucuk-cerita/review-v1.png`; detail aset/prompt: `artwork-handoff/basic/sepucuk-cerita/ENGINEER-HANDOFF.md`. Target fidelity tinggi, tanpa klaim kesamaan piksel yang tidak terverifikasi; foto dan teks customer tetap dinamis.

## Satu Frekuensi — rancangan ketiga

Pada 4 Desember 2026 Sepucuk Cerita disetujui dan di-push ke development (`823d6b7`), lalu pengguna meminta melanjutkan rancangan ketiga. Nama kerja implementasi: Satu Frekuensi. Identitas board: peach–maroon–butter, dua strip photobooth, serif tebal, profil horizontal, kartu acara ivory di atas maroon, dan caption handwritten. Basic statis Rp20.000; tidak ada animasi atau navigasi bawah. Detail sumber, prompt raster, layering dan QA: `artwork-handoff/basic/satu-frekuensi/ENGINEER-HANDOFF.md`. Foto demo direkonstruksi dengan imagegen; teks dan unggahan customer tetap terpisah.

## Simpul Bahagia — rancangan Standard pertama

Setelah mengumpulkan enam konsep Standard (Simpul Bahagia, Ruang Temu, Starry Night, Coffee & Books, Fairytale, Taman Senja), pengguna meminta menerapkan yang pertama pada 4 Desember 2026. Simpul Bahagia kini diimplementasikan sebagai satu template Standard Rp75.000, bukan mengganti template sebelumnya. Identitas: pita cornflower biru, butter-ivory, gingham tipis, kartu scallop, foto persegi panjang dominan dan judul serif italic. Teks/foto/cerita/tanggal/countdown/RSVP tetap dinamis, lima pilihan cover didukung, animasi reveal ringan tanpa gerbang Premium. Detail aset/prompt/QA: `artwork-handoff/standard/simpul-bahagia/ENGINEER-HANDOFF.md`. Sudah di-push ke development sebagai `cfbad20`.

## Ruang Temu — rancangan Standard kedua

Pada 4 Desember 2026 pengguna meminta push Simpul Bahagia dan menerapkan rancangan berikutnya. Ruang Temu memakai oxblood–blush–warm white, tipografi Barlow Condensed tegak dan besar, fotografi monokrom, profil berselang-seling, tanggal editorial, RSVP blush dan penutup burgundy. Ini template Standard baru Rp75.000 dengan lima pilihan cover, bukan variasi warna Simpul Bahagia. Foto demo dibuat dengan imagegen; data dan unggahan customer tetap dinamis. Detail sumber/prompt/layering/QA: `artwork-handoff/standard/ruang-temu/ENGINEER-HANDOFF.md`. Sudah di-push ke development sebagai `833e9b1`.

## Starry Night — rancangan Standard ketiga

Pada 4 Desember 2026 pengguna meminta push Ruang Temu dan melanjutkan rancangan berikutnya. Starry Night memakai kertas midnight/slate dan ivory, orbit champagne tipis, nama serif italic besar, foto blue hour yang dapat diganti, profil berselang-seling dan kartu acara ivory. Tetap stationery pernikahan, bukan adegan fantasi atau antarmuka zodiak. Standard Rp75.000 dengan lima pilihan cover, data dinamis dan reveal ringan tanpa gerbang Premium. Sumber/prompt/layering/QA: `artwork-handoff/standard/starry-night/ENGINEER-HANDOFF.md`. Sudah di-push ke development sebagai `be9da0d`.

## Coffee & Books — rancangan Standard keempat

Pada 4 Desember 2026 pengguna meminta push Starry Night dan melanjutkan rancangan berikutnya. Coffee & Books memakai sampul seperti jaket buku dengan spine book-cloth espresso, bookmark terracotta, kertas krem, judul serif buku, label bab monospaced, kartu penerima bergaris dan fotografi kafe/toko buku yang dapat diganti. Sketsa buku/cangkir raster kecil hanya berada di area yang disisihkan, bukan di belakang teks. Standard Rp75.000 dengan lima cover, reveal ringan dan seluruh data tetap dinamis. Sumber/prompt/layering/QA: `artwork-handoff/standard/coffee-books/ENGINEER-HANDOFF.md`. Sudah di-push ke development sebagai `5a76389`.

## Fairytale — rancangan Standard kelima

Pada 4 Desember 2026 pengguna meminta push Coffee & Books dan melanjutkan rancangan berikutnya. Fairytale memakai foto taman dominan yang memudar ke kertas ivory, nama kaligrafi plum, tepian watercolor lilac, dua potret sejajar, alur cerita mengikuti jalan taman, dua kartu acara terpisah dan RSVP ivory yang tenang. Standard Rp75.000, lima pilihan cover, reveal ringan tanpa gerbang Premium; seluruh data dan foto pengguna tetap dinamis. Artwork raster bebas teks dan terpisah dari foto. Sumber/prompt/layering/QA: `artwork-handoff/standard/fairytale/ENGINEER-HANDOFF.md`. Sudah di-push ke development sebagai `715d1d7`.

## Taman Senja — rancangan Standard keenam

Pada 4 Desember 2026 pengguna meminta push Fairytale dan melanjutkan rancangan berikutnya. Taman Senja memakai cover ilustratif tanpa foto, gouache citrus/cosmos, plum–aprikot–ivory, Fraunces ekspresif dengan aksen Caveat, foto pembuka dominan, nama/ortu horizontal, cerita aprikot, acara terbuka dan RSVP pada kertas deckle ivory. Foto dan seluruh data tetap dinamis. Standard Rp75.000, lima cover, reveal ringan tanpa gerbang Premium. Sumber/prompt/layering/QA: `artwork-handoff/standard/taman-senja/ENGINEER-HANDOFF.md`. Keenam rancangan Standard kini memiliki implementasi; Taman Senja sudah di-push ke development sebagai `9b5adf4`.

## Fresh reset referensi — 4–5 Desember 2026

Riset baru memakai katalog primer dan demo publik undangan digital Indonesia. Computer use dipakai untuk menilai cover dan bagian isi yang relevan pada viewport mobile 440 × 956; bukan audit fungsi penuh. Catatan terstruktur, status verifikasi, URL dan tangkapan layar ada di `.tmp/research-invitations-reset-2026-12-04/references.json` dan folder yang sama (diabaikan Git). Jangan menganggap banyaknya tema atau klaim vendor sebagai bukti penjualan/popularitas.

Referensi visual yang ditinjau:

- Janji Sejati: [Black & White Doodle](https://tema.janjisejati.id/b-w-doodle/), [Red & Blue](https://tema.janjisejati.id/red%26blue/) dan [Vintage Voyage](https://tema.janjisejati.id/vintage-voyage). Pembelajaran: dunia doodle jamuan makan; kontras kartu bergaris dengan pembuka foto street-style; border presisi yang terkontrol. Jangan mengikuti bentuk foto oval atau teks yang menyatu ke gambar.
- Janiva: [Kabar Gembira](https://janiva.id/undangan/kabar-gembira/demo) dan [Groovy Vinyl](https://janiva.id/undangan/groovy-vinyl/demo). Pembelajaran: identitas koran atau album harus terbawa ke cerita, acara dan RSVP, bukan hanya cover.
- D-INVITO / Webinvit: [Line Art Brown](https://dinvito.webinvit.id/preview/line-art-brown) dan [Brown Passport](https://dinvito.webinvit.id/preview/brown-passport). Pembelajaran: linework terbatas warna; identitas perjalanan tanpa panorama wisata. Bangunan dekoratif tidak boleh menyiratkan venue pengguna yang belum dikonfirmasi.
- Kala Bertemu: [Renda Zaitun](https://kalabertemu.id/preview/renda-zaitun), [The Art of Us](https://kalabertemu.id/preview/the-art-of-us) dan [TemuChat](https://kalabertemu.id/preview/temu-chat). Pembelajaran: tekstur renda/emboss, satin, dan metafor percakapan. Pada saat ditinjau, The Art of Us menampilkan pembuka 'Our Story, Wrapped' bergaya pemutar musik, bukan galeri seni. Jangan menyimpulkan rupa dari nama tema. Hindari alur wajib bertimer dan notifikasi sistem palsu yang membingungkan tamu.

Katalog WithYou, Wedew dan Sashoki memberi petunjuk tambahan, tetapi demo individualnya belum ditinjau secara visual. Preview boarding WithYou mengarah ke login. Retro Pink dari Webinvit ternyata ulang tahun ke-17, sehingga dikeluarkan dari referensi utama pernikahan.

Kandidat awal (usulan, belum disetujui): **Meja Kita** (doodle jamuan makan), **Berita Bahagia** (koran), **Satu Tujuan** (paspor/tiket), **Sisi A, Sisi B** (album musik), **Sketsa Janji** (linework), **Renda Hening** (emboss monokrom), **Pita Merah** (kartu romantis bergaris), **Satin Serenade** (material satin). Prioritas eksplorasi: Meja Kita, Berita Bahagia, Satu Tujuan—karena paling menambah variasi struktur, bukan klaim potensi penjualan. Belum ada aset produksi atau template baru dari riset ini.

Ambil prinsip komposisi, bukan menyalin artwork, watermark, karakter, logo aplikasi atau teks vendor. Pertahankan nama/penerima/tanggal/foto/kisah/acara/RSVP dinamis, ornamen PNG/WebP terpisah, foto persegi panjang, gulir vertikal dan area baca yang tenang.

## Meja Kita — implementasi pilihan doodle jamuan makan

Pada 5 Desember 2026 pengguna memilih arah doodle jamuan makan untuk diimplementasikan. Meja Kita menjadi template baru Standard Rp75.000: tinta hitam di atas putih, kartu hati dengan nama live, lampu gantung, undangan bergaris tangan, acara seperti menu jamuan dan penutup meja untuk dua. Seluruh ilustrasi raster dibuat orisinal; referensi tidak disalin asetnya. Lima cover, foto persegi panjang dan konten dinamis. Bukan gate Premium. Rincian sumber, prompt, layering dan QA: `artwork-handoff/standard/meja-kita/ENGINEER-HANDOFF.md`. Implementasi dipasang lokal dan di-push ke development sebagai `7bb87e6`; belum diterbitkan ke database remote. Pernyataan belum ada produksi pada bagian riset di atas merujuk status sebelum pilihan ini.

## Berita Bahagia — koran pernikahan

Permintaan berikutnya pada 5 Desember 2026: push Meja Kita, kemudian Berita Bahagia. Template baru Standard Rp75.000 dengan krem–hitam dan merah editorial: masthead, nama pengantin sebagai headline, foto utama persegi panjang, penerima sebagai dispatch, cerita artikel dengan drop cap, rubrik acara, galeri photo essay dan RSVP kolom balasan. Lima cover, default Foto Berbingkai; foto kosong dapat memakai poster tipografi. Identitas koran diterapkan ke seluruh bagian, bukan hanya cover. Seluruh konten personal tetap dinamis. Foto contoh pasangan fiktif baru dibuat dengan imagegen; tipografi, garis dan kolom dibuat langsung di HTML/CSS agar tidak terkunci di gambar. Sumber, prompt dan QA: `artwork-handoff/standard/berita-bahagia/ENGINEER-HANDOFF.md`. Dipasang lokal untuk ditinjau; belum di-push dan belum dipublikasikan ke database remote.

Pembaruan: Berita Bahagia sudah di-push ke development sebagai `6566d8e` atas permintaan pengguna; publikasi database remote tetap terpisah.

## Satu Tujuan — perjalanan pernikahan

Pengguna meminta push Berita Bahagia dan melanjutkan Satu Tujuan pada 5 Desember 2026. Template baru Standard Rp75.000, lima cover dengan default Foto Berbingkai: bookcloth hijau paspor, ivory dan kuningan, kartu foto persegi panjang, monogram live untuk Ornamen, Cormorant yang hangat, timeline catatan perjalanan, tiket acara dan postcard gallery. Tidak menggunakan nomor penerbangan/gerbang, QR palsu, lambang negara atau destinasi yang dikarang. Nama, penerima, tanggal, foto, cerita dan RSVP tetap dinamis. Dua sumber raster orisinal (tekstur dan foto contoh fiktif) dibuat dengan imagegen; seluruh tipografi dan tiket dirender di kode. Handoff dan prompt: `artwork-handoff/standard/satu-tujuan/ENGINEER-HANDOFF.md`. Dipasang lokal untuk review; belum di-push atau dipublikasikan ke database remote.

Pembaruan: Satu Tujuan sudah di-push ke development sebagai `bd5fc3a` atas permintaan pengguna; publikasi database remote tetap terpisah.

## Sisi A, Sisi B — album pernikahan

Pada 5 Desember 2026 pengguna meminta push Satu Tujuan dan melanjutkan Sisi A, Sisi B. Template Standard Rp75.000: krem, merah bata dan hitam vinyl, headline sans condensed dengan aksen italic; foto pada sleeve album dengan vinyl transparan terpisah, kisah sebagai tracklist, acara sebagai tiket perayaan, galeri seperti booklet dan RSVP guest list. Lima cover, default Foto Berbingkai. Semua data personal tetap dinamis; tidak ada lirik, artis, durasi lagu atau kontrol pemutar palsu. Imagegen membuat vinyl text-free dan foto contoh fiktif yang baru; seluruh typography dan layout dirender HTML/CSS. Handoff/prompt: `artwork-handoff/standard/sisi-a-sisi-b/ENGINEER-HANDOFF.md`. Dipasang lokal untuk review; belum di-push atau dipublikasikan ke database remote.

Pembaruan: Sisi A, Sisi B sudah di-push ke development sebagai `4566368` atas permintaan pengguna; publikasi database remote tetap terpisah.

## Sketsa Janji — tinta cokelat pada ivory

Pengguna meminta push Sisi A, Sisi B dan melanjutkan Sketsa Janji pada 5 Desember 2026. Template Standard Rp75.000 dengan foto dominan persegi panjang, sketsa cosmos di pinggir foto, nama script hidup, profil mempelai berselang-seling dan jadwal acara terbuka tanpa metafor tiket. Ornamen memakai ilustrasi universal dua tangan berpegangan; tidak ada wajah pengantin permanen. Seluruh nama/penerima/foto/kisah/tanggal/lokasi/RSVP tetap dinamis. Ornamen dan foto contoh baru dibuat dengan imagegen; bukan menyalin aset referensi. Hasil tangan transparan berkabut ditolak; versi tinta pada putih yang bersih memakai CSS multiply agar menyatu dengan kertas. Sprig memiliki alpha asli. Lima cover dan scroll vertikal tetap berlaku. Handoff/prompt: `artwork-handoff/standard/sketsa-janji/ENGINEER-HANDOFF.md`. Dipasang lokal untuk review; belum di-push atau dipublikasikan ke database remote.

## Renda Hening — ivory, pearl dan renda timbul

Pada 5 Desember 2026 pengguna meminta melanjutkan Renda Hening. Template baru Standard Rp75.000: nama uppercase Libre Baskerville di atas foto persegi dominan, renda katun pada sudut sampul dan penutup, warna ivory–pearl dengan taupe, heading Cormorant, profil seimbang dan isi yang lebih tenang. Lima cover, default Foto Berbingkai; bukan gate Premium. Renda dan foto pasangan fiktif dibuat orisinal melalui imagegen; backing putih pada keluaran awal dibersihkan oleh imagegen sehingga ornamen produksi memakai alpha asli. Foto dan seluruh informasi undangan tetap dinamis. Handoff, sumber dan prompt: `artwork-handoff/standard/renda-hening/ENGINEER-HANDOFF.md`. Dipasang di localhost untuk review; belum di-push atau dipublikasikan ke database remote. Permintaan ini tidak mencakup push Sketsa Janji yang juga masih tersimpan lokal.

Pembaruan: pengguna menyatakan sudah melakukan push sendiri. Commit lokal `ec9d54d` mencakup Renda Hening dan Sketsa Janji; status belum di-push di atas adalah catatan sebelum tindakan pengguna tersebut. Publikasi database remote tetap terpisah.

## Pita Merah — crimson, navy dan kartu bergaris

Pengguna meminta melanjutkan Pita Merah dengan referensi Red & Blue pada 5 Desember 2026. Referensi dibuka langsung dari tab pengguna: pembuka foto kasual merah–navy, tipografi tulisan tangan, profil pada garis pink–cream dan pergantian blok warna. Implementasi baru Standard Rp75.000 memakai pita sutra crimson orisinal, kartu cream bergaris tipis, foto persegi dengan nama di bawahnya, profil bergantian, cerita navy, acara crimson dan penutup navy. Tidak menyalin foto/aset vendor atau bingkai oval; seluruh konten personal tetap dinamis. Lima cover dengan default Foto Berbingkai, bukan gate Premium. Bow dan foto contoh fiktif dibuat dengan imagegen; transparansi bow diperiksa. Handoff/prompt: `artwork-handoff/standard/pita-merah/ENGINEER-HANDOFF.md`. Dipasang lokal; belum di-push dan belum dipublikasikan ke database remote.

Pembaruan: pengguna menyatakan sudah push Pita Merah; commit lokalnya `c2e95bd`. Publikasi database remote tetap terpisah.

## Satin Serenade — social photo journal

Pada 5 Desember 2026 pengguna meminta Satin Serenade lebih seperti Instagram wrapper. Template Standard Rp75.000 baru memakai profil/avatar pasangan, header posting, foto dominan persegi panjang, caption undangan dan grid galeri tiga kolom; satin champagne–dusty rose membungkus kartu yang bersih. Typography Jakarta/Source dengan aksen italic Cormorant, bukan script besar konvensional. Foto, profil, nama, penerima, cerita, tanggal, lokasi dan RSVP tetap dinamis. Tidak ada logo Instagram, akun palsu, jumlah followers/likes, badge verifikasi, tombol sosial mati atau navigasi bawah. Ornamen dan foto contoh fiktif baru dibuat melalui imagegen; tidak ada SVG baru. Lima cover dengan default Foto Berbingkai dan bukan gate Premium. Handoff/prompt: `artwork-handoff/standard/satin-serenade/ENGINEER-HANDOFF.md`. Dipasang lokal; belum di-commit/push atau dipublikasikan ke database remote.

## Kualitas cerita dinamis — acuan Berita Bahagia

Pada 6 Desember 2026 pengguna meminta form cerita yang mengikuti karakter template dan komposisi yang adaptif. `storyWritingGuide` memberi panduan editorial, jurnal atau timeline tanpa mengganti struktur tersimpan `yearly-story`. Batas rekomendasi bukan pemotongan teks. Penggantian contoh meminta konfirmasi jika sudah ada isi; penolakan input di atas batas penyimpanan menjaga nilai sebelumnya, bukan memotong hasil paste. Editor menerima identitas desain dari template dan tetap memakai data pengguna untuk pratinjau langsung.

Aturan khusus Berita Bahagia memakai `planEditorialStory` yang sama di form dan renderer: artikel pertama menjadi feature; hanya dua artikel pendek berurutan yang dipasangkan dalam kolom; artikel panjang/multi-paragraf dan artikel pendek yang tidak mendapat pasangan memakai lebar penuh. Urutan form dipertahankan, tahun tidak diurutkan otomatis. Baris kosong tidak dirender. Pada lebar di bawah 360px kolom ditumpuk; judul panjang mendapat ukuran hierarkis yang lebih tenang. Drop cap hanya untuk paragraf yang cukup panjang dan float-nya tetap berada dalam blok. Contoh form, katalog dan review Berita Bahagia bersumber dari konstanta yang sama. Panduan berlaku lintas template; aturan editorial adaptif ini khusus Berita Bahagia, bukan redesign serentak semua template.

Bug konten tahunan transparan ditangani pada observer reveal bersama: elemen baru dipantau saat ditambahkan oleh editor, tanpa memutar ulang artikel yang sudah muncul; mode tanpa efek, reduced motion dan browser tanpa IntersectionObserver tetap menampilkan konten. Review lokal `review/berita-bahagia?storyEditor=true` menyediakan pengujian form nyata tanpa mengubah draft pelanggan, dan tidak tersedia dalam build produksi. Tidak ada perubahan database atau aset gambar pada upgrade ini.

Verifikasi: 396 tes web, TypeScript, lint terarah dan build produksi webpack lulus. Browser memeriksa konfirmasi/batal penggantian contoh, paragraf menjadi per tahun, tambah/hapus/urut momen, kembali ke paragraf, penolakan paste di atas budget tanpa kehilangan nilai lama, artikel panjang lebar penuh, serta kolom bertumpuk tanpa overflow pada 320px. Tangkapan layar QA disimpan lokal di `.tmp/berita-story-quality/` dan tidak dimasukkan Git. Belum di-commit atau push.
