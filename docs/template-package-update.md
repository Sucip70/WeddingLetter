# Pembaruan paket undangan

## Add-on Buku Tamu + QR Scan — Rp30.000

Kode master data: `GUEST_BOOK`, tipe FLAT (sekali bayar). Tersedia dalam form
kustomisasi jika template belum menyertakan Buku Tamu. Premium yang sudah
menyertakannya tidak dikenakan biaya tambahan; API menolak pembelian ganda.
Pilihan add-on masuk ke perhitungan checkout dan snapshot section `buku_tamu`.
QR personal serta check-in memakai fitur yang sudah ada; hak akses undangan lama
tidak dicabut. Add-on ini bukan pembatasan baru untuk akses QR yang sudah tersedia.

Pasang kode API/web lebih dahulu, lalu jalankan dari root repository:

```powershell
npm.cmd run catalog:guestbook --workspace apps/api -- --apply
$guestbookRelease = Join-Path (Get-Location) 'output/template-asset-migration/guestbook-addon.json'
npm.cmd run catalog:check --workspace apps/api -- --file $guestbookRelease
npm.cmd run catalog:publish --workspace apps/api -- --file $guestbookRelease --publisher-env .env.publisher.staging --target staging --apply
npm.cmd run catalog:verify --workspace apps/api -- --file $guestbookRelease --publisher-env .env.publisher.staging --target staging --apply
```

`catalog:guestbook` tanpa `--apply` hanya menyiapkan packet tanpa menulis database.
Dengan `--apply`, hanya master add-on pada database localhost yang di-upsert.
Packet ini berisi satu add-on dan nol aset: tidak perlu upload gambar, reset DB,
seed penuh, atau publish ulang layout template. Backup master add-on remote jika
kode yang sama sudah ada. `verify --apply` merupakan pemeriksaan read-only.

Setelah staging disetujui, publish packet yang sama ke production menggunakan
`.env.publisher.production --target production --apply --confirm-production weddingletter.id`
pada perintah publish dan verify. Token harus milik admin environment tujuan.
Order dan snapshot undangan lama tetap tidak diubah.

## Harga paket

Harga katalog baru: Basic Rp20.000 (tetap), Standard Rp100.000, Premium Rp200.000.
Catatan Kita, Sepucuk Cerita, dan Satu Frekuensi mendapat pilihan Standard terpisah;
Basic tidak diubah menjadi Standard dan tidak dihapus.

Standard memakai desain/aset/palet/foto contoh yang sama, tanpa gerbang Premium.
Fitur: Cerita Kami, countdown, RSVP, galeri 10 foto tanpa video, serta animasi
section Standard. Komposisi sampul khas tetap dipertahankan, tanpa pilihan layout
alternatif yang belum didukung renderer. Masa aktif mengikuti template Basic sumber.

## Sumber lokal

Dari root repository, jalankan satu per satu dan berhenti jika ada error:

```powershell
npm.cmd run catalog:packages --workspace apps/api
npm.cmd run catalog:packages --workspace apps/api -- --apply
```

Script hanya menerima database localhost. Default dry-run; apply berjalan dalam
transaksi serializable dan mencadangkan harga sebelumnya serta IDs Standard baru
ke `output/template-package-migration/before-<timestamp>.json` sebelum menulis.
Semua harga Standard/Premium lokal, termasuk harga custom admin, disamakan ke
harga baru. ID template lama, layout lama, transaksi, order total, masa aktif
undangan dan snapshot pembeli tidak diubah. Standard baru tidak otomatis dipilih
untuk Home. Menjalankan ulang tidak membuat duplikat.

Seed menggunakan harga baru untuk template baru; seed biasa sengaja tidak menimpa
harga admin yang sudah tersimpan. Gunakan migrasi di atas, bukan seed overwrite.

## Paket rilis metadata

```powershell
npm.cmd run catalog:export --workspace apps/api
npm.cmd run catalog:commercial-release --workspace apps/api
$release = Join-Path (Get-Location) 'output/template-asset-migration/package-release.json'
npm.cmd run catalog:check --workspace apps/api -- --file $release
```

Paket ini memilih seluruh template Standard/Premium yang published beserta aset
dan dependensi musik yang direferensikan. Tidak membawa Basic, add-on atau foto
demo global. Export harus dilakukan setelah migrasi harga lokal; harga lama
membuat pembuatan rilis ditolak. Packet berisi metadata/layout dari sumber lokal,
bukan patch harga saja: pastikan perubahan admin remote yang ingin dipertahankan
telah diselaraskan ke sumber lokal terlebih dahulu.

## Staging

Backup database staging terlebih dahulu. Pastikan API/web kompatibel dengan semua
desain dan manifest sudah terdeploy, serta `.env.publisher.staging` berisi
`TARGET_R2_*` yang benar dan `PUBLISHER_TOKEN` admin staging.

```powershell
npm.cmd run catalog:sync --workspace apps/api -- --file $release --publisher-env .env.publisher.staging --target staging
npm.cmd run catalog:sync --workspace apps/api -- --file $release --publisher-env .env.publisher.staging --target staging --apply
npm.cmd run catalog:publish --workspace apps/api -- --file $release --publisher-env .env.publisher.staging --target staging --apply
npm.cmd run catalog:verify --workspace apps/api -- --file $release --publisher-env .env.publisher.staging --target staging --apply
```

## Production

### Urutan katalog `/templates`

Urutan katalog lengkap sekarang diatur melalui **Admin → Template → Atur urutan katalog**
(`/admin/templates/order`). Geser tema dengan tombol Naik/Turun, lalu **Simpan urutan katalog**.
Satu baris mencakup seluruh paket published dari tema itu. Urutan berlaku lintas kategori;
filter kategori mempertahankan posisi relatif. Pengaturan Home (`homeOrder`) tetap terpisah.
Simpan tanpa memindahkan baris untuk mengunci susunan development yang sedang terlihat.

Deploy API dan web baru, termasuk migrasi `20261206010000_catalog_order`, sebelum memakai
fitur ini atau memublikasikan packet baru. Migrasi hanya menambah kolom nullable `catalogOrder`;
tidak mengubah tanggal pembuatan, harga, layout, order, maupun undangan pelanggan.
Untuk development, pastikan `DATABASE_URL` menunjuk database lokal lalu jalankan dari `apps/api`:
`npx prisma migrate deploy --config prisma7.config.ts` dan `npx prisma generate --config prisma7.config.ts`.

Exporter katalog menyertakan `catalogOrder`; release packet mempertahankannya. Untuk menyamakan
production dengan development, simpan urutan di development **sebelum export**, buat ulang release
dari export baru, tinjau scope-nya, kemudian jalankan check/publish/verify sesuai prosedur di bawah.
Packet lama tidak otomatis diperbarui ketika urutan development berubah. Packet yang tidak memiliki
field ini tidak menimpa posisi production. Packet baru dengan nilai `null` secara eksplisit melepas
posisi template terkait; tinjau packet sebelum publish agar urutan production tidak ter-reset.
Hanya tema yang masuk release yang ikut diperbarui; gunakan scope seluruh katalog yang diinginkan
jika production juga memiliki paket Basic atau tema lain di luar commercial release.

Tema baru yang belum diurutkan tampil setelah tema dengan posisi eksplisit. Simpan ulang daftar
untuk memasukkannya ke susunan. Jika daftar published berubah saat halaman admin terbuka,
penyimpanan ditolak tanpa perubahan parsial; muat ulang lalu atur kembali.

### Publish paket

Setelah staging disetujui, backup database production dan gunakan packet yang
sama (jangan export ulang tanpa meninjau perubahannya). Ganti env serta target:

```powershell
npm.cmd run catalog:sync --workspace apps/api -- --file $release --publisher-env .env.publisher.production --target production
npm.cmd run catalog:sync --workspace apps/api -- --file $release --publisher-env .env.publisher.production --target production --apply --confirm-production weddingletter.id
npm.cmd run catalog:publish --workspace apps/api -- --file $release --publisher-env .env.publisher.production --target production --apply --confirm-production weddingletter.id
npm.cmd run catalog:verify --workspace apps/api -- --file $release --publisher-env .env.publisher.production --target production --apply --confirm-production weddingletter.id
```

`verify --apply` hanya membaca remote. Sync memverifikasi dan melewati objek yang
sudah sesuai. Tidak perlu reset database atau menghapus aset lama. Setelah publish,
periksa harga kartu/detail/checkout baru, tiga pilihan Standard, serta undangan
pembeli dan order lama sebagai kontrol. Jika rollback diperlukan, pulihkan hanya
metadata template terkait dari backup, bukan seluruh database pelanggan.
