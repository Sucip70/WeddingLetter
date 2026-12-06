# Sample undangan promosi di staging

Satu undangan ACTIVE untuk setiap baris template berstatus PUBLISHED, termasuk
variasi Basic/Standard/Premium. Tidak mengubah template, undangan pembeli, atau
transaksi asli. Nama pasangan Andi & Sinta dan seluruh data acara adalah fiktif.

## Sifat data demo

- Masa aktif tepat 28 hari sejak script dijalankan dengan `--apply`.
- Hari acara Sabtu, 14–20 hari sesudah pembuatan sehingga countdown masih aktif.
- Layout, gerbang, section dan batas foto mengikuti paket asli; tidak menaikkan Basic.
- Foto memakai sample khusus desain (termasuk pasangan adat), lalu foto demo global
  untuk slot yang belum memiliki sample khusus. Tidak mengambil foto pelanggan.
- Foto disalin ke prefix media milik undangan promo, bukan direferensikan sebagai
  MediaFile bersama. Cleanup demo tidak menghapus aset template atau sample asli.
- Tidak memilih lagu otomatis. Pilih musik dengan hak penggunaan sosial media yang
  sesuai ketika menyunting video promosi.
- Rekening hanya bertuliskan `DEMO — JANGAN TRANSFER`, bukan rekening aktif.
- Buku Tamu yang termasuk dalam template diisi dua ucapan contoh. Daftar tamu
  mendapat satu keluarga fiktif untuk mencoba QR; tidak mengirim WhatsApp/email.
- Email pengingat expiry/draft tidak dikirim untuk order promo; expiry dan cleanup
  normal tetap berlaku.
- Order internal bernilai Rp0 dengan provider `PROMO_SAMPLE`, tanpa payment gateway.
  Statistik admin mengecualikan order promo dari penjualan dan hitungan undangan.
- Semua demo dimiliki akun ADMIN staging yang paling awal dibuat. Gunakan
  `--owner-email admin@example.com` untuk memilih ADMIN staging tertentu.
- Slug berawalan `promo-`, mencakup desain, paket, dan hash ID template.
- Rerun melewati demo yang sudah ada, tanpa duplikasi atau perpanjangan expiry.
  Demo kedaluwarsa tidak dihidupkan ulang otomatis. Benturan ID/owner ditolak.

## Menjalankan di VPS staging

Backup database staging terlebih dahulu. Deploy kode yang memuat script ini dan
filter statistik promo. Katalog serta aset gambar staging harus sudah dipublish.

Jalankan dari direktori `/home/deploy/weddingletter-staging`, **bukan production**:

```bash
docker compose exec -T api npm run promo:samples
```

Perintah ini adalah dry-run: memeriksa template dan keberadaan foto di R2 tanpa
membuat order, undangan atau salinan gambar. Jika hasilnya benar dan `failures=0`:

```bash
docker compose exec -T api npm run promo:samples -- --apply --confirm-staging staging.weddingletter.id
```

Untuk menyimpan daftar tautan dan expiry ke file di VPS:

```bash
docker compose exec -T api npm run promo:samples -- --apply --confirm-staging staging.weddingletter.id > promo-samples-report.txt
```

Gunakan hanya satu perintah apply; contoh terakhir adalah alternatif jika ingin
menyimpan laporan. Perintah boleh diulang jika sebelumnya gagal parsial. Script
memberikan exit code 1 dan daftar alasan jika ada template yang gagal; template
lain yang berhasil tetap tersedia. Salinan R2 yang dibuat sebelum kegagalan DB
dapat tertinggal di prefix promo terkait, tetapi tidak mengubah aset asli.

Pengaman mewajibkan `APP_BASE_URL=https://staging.weddingletter.id`, bucket
`weddingletter-staging`, media origin `https://media-staging.weddingletter.id`, dan
nama database `weddingletter` atau `weddingletter_staging`. Jangan mengubah env
production agar menyerupai staging untuk melewati pengaman.

## Setelah apply

Laporan mencantumkan nama template, paket, tautan `/u/promo-…`, status dan expiry.
Buka tautan dari laporan, bukan URL halaman template. Login memakai akun admin
pemilik untuk melihatnya di **Undangan saya**, mengganti isi, atau mencoba QR.
Verifikasi minimal satu Basic, Standard, Premium dan seluruh desain adat sebelum
merekam promosi. Jangan merekam data pelanggan atau dashboard pembayaran asli.

Domain staging masih dapat dilindungi Basic Auth. Ini cocok untuk rekaman internal,
tetapi tautannya tidak otomatis bisa dibuka publik tanpa login tersebut. Untuk
CTA sosial media gunakan website production, bukan tautan staging ber-password.

Saat meninjau ulang, bandingkan jumlah template published dengan jumlah laporan
yang berhasil, pastikan foto dimuat dari domain media staging dan masa aktif
28 hari. Tidak perlu reset database, seeder penuh atau menandai order pelanggan
sebagai lunas.
