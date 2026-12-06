# Migrasi aset 17 template: development → staging → production

Status: **manifest dan renderer terintegrasi, belum upload/publish**. Audit tidak
mengakses database, secret, jaringan, atau bucket. Export uji membaca database dan
storage sumber tanpa mengubahnya. Tidak ada upload, publish, atau penghapusan file.
Jalankan seluruh perintah laptop dari root repo
kecuali disebutkan lain. Jangan commit file env atau token.

## Temuan 5 Desember 2026

- 17 renderer baru memakai gambar dari `apps/web/src/components/invitation/assets`.
- Audit pertama menemukan 143 file fisik (sekitar 11,88 MiB), tanpa file hilang.
  Tes cloud-only menemukan empat pemakaian bersama `sepucuk-paper` oleh desain lain.
  Manifest akhir memiliki 147 referensi ke 143 file, sekitar 12,05 MiB jika objek
  bersama diberi key terpisah per desain. Semua dependensi tersebut sudah dicakup.
- Gambar yang di-import saat ini dibundel Next.js. Bukan berarti file hanya bisa
  dilihat di laptop; selama build menyertakannya, file tersedia sebagai aset web.
  Yang belum tersedia adalah pengelolaan dan pemindahan melalui publisher R2.
- Exporter kini juga memasukkan file source yang terdaftar pada manifest, dengan
  pemeriksaan direktori, hash dan ukuran. File source yang berubah memerlukan
  regenerasi manifest sebelum export.
- Banyak foto demo juga dipilih melalui static import di
  `template-sample-photos.ts`. Upload saja tidak mengganti referensi tersebut.
- Skema artwork memakai slot yang terbatas. Dekorasi seperti tape, clip, lamp,
  vinyl, dan heart tidak boleh dimasukkan ke slot sembarang hanya agar lolos schema.
- Publisher mendukung `development`, `staging`, dan `production`. Development
  memakai bucket `wedding-letter`. Kesamaan bucket sumber/tujuan hanya diizinkan
  untuk packet development yang seluruhnya file lokal dan tanpa entri katalog.
- Audit ini memetakan static import dalam source, bukan pemeriksaan database,
  URL runtime, CSS dinamis, snapshot undangan pelanggan, atau keberadaan objek R2.

## Inventaris desain

| Desain | File aktif | MiB, dibulatkan |
| --- | ---: | ---: |
| Catatan Kita | 16 | 0,70 |
| Sepucuk Cerita | 11 | 0,94 |
| Satu Frekuensi | 11 | 0,36 |
| Simpul Bahagia | 10 | 0,75 |
| Ruang Temu | 4 | 0,21 |
| Starry Night | 7 | 0,47 |
| Coffee & Books | 10 | 1,06 |
| Fairytale | 10 | 1,20 |
| Taman Senja | 9 | 1,59 |
| Meja Kita | 9 | 0,70 |
| Berita Bahagia | 6 | 0,36 |
| Satu Tujuan | 7 | 0,66 |
| Sisi A, Sisi B | 7 | 0,52 |
| Sketsa Janji | 8 | 0,53 |
| Renda Hening | 8 | 0,78 |
| Pita Merah | 7 | 0,53 |
| Satin Serenade | 7 | 0,69 |

Perbarui audit jika source/aset berubah:

```powershell
node apps/api/scripts/audit-template-assets.mjs
node --test apps/api/scripts/audit-template-assets.test.mjs
```

## Integrasi manifest yang sudah tersedia

- `apps/web/public/themes/static-design-assets.json`: manifest 17 desain; berisi ID,
  dimensi, mime, ukuran, hash penuh dan immutable storage key. URL `source-asset://`
  adalah penanda export, bukan URL HTTP untuk browser.
- `designAssets` sudah divalidasi API, dipertahankan pada normalisasi, builder,
  respons katalog, respons undangan pembeli dan live invitation.
- Renderer cover, dekorasi, CSS background dan pemilihan foto contoh sudah membaca
  manifest. Provider tidak menambah elemen DOM atau mengubah foto pelanggan.
- Cloud URL mengambil prioritas. Snapshot lama/tanpa manifest memakai fallback
  bundel yang sama seperti sebelumnya. Tes ketat `allowFallback: false` membuktikan
  cover dan foto contoh seluruh 17 desain dapat dirender hanya dengan URL cloud.
- Exporter mengubah penanda source menjadi `storage://` dan menyertakan file pada
  inventory. Target API nantinya membentuk URL media sesuai bucket environment.
- Target development dan alur upload asset-only tersedia. Belum ada backfill snapshot
  pelanggan, upload, atau publish yang dijalankan oleh agent.

Jika file gambar berubah, regenerasi lalu export/check ulang:

```powershell
node apps/api/scripts/generate-design-assets.mjs
$catalogFile = Join-Path (Get-Location) 'output/template-asset-migration/catalog-integrated.json'
npm.cmd run catalog:export --workspace apps/api -- --file $catalogFile
npm.cmd run catalog:check --workspace apps/api -- --file $catalogFile
```

Export membutuhkan database dan storage sumber yang dapat diakses. Packet uji
masih berisi seluruh katalog lokal (66 template pada verifikasi awal), **bukan**
rilis terisolasi 17 desain. Jangan publish packet tersebut ke production sebelum
filter/scope rilis dan review perbedaannya selesai. Jangan menghapus file import
lokal; fallback bundel masih sengaja dipertahankan.

Hasil lengkap: `output/template-asset-migration/inventory.json` (ignored Git).
Ini **bukan** packet yang bisa diberikan ke `catalog:sync` atau `catalog:publish`.
Setiap file memiliki hash SHA-256, ukuran, dimensi, pemakai, dan usulan object key.
File tanpa referensi import tidak ikut diajukan; jangan otomatis menghapusnya.

## 1. Tujuan bucket dan credential

| Lingkungan | Bucket | URL media | File publisher laptop |
| --- | --- | --- | --- |
| Development | `wedding-letter` (konfigurasi lokal saat audit) | R2 public URL development yang sudah terkonfigurasi | `.env.publisher.development` |
| Staging | `weddingletter-staging` | `https://media-staging.weddingletter.id` | `.env.publisher.staging` |
| Production | `weddingletter-production` | `https://media.weddingletter.id` | `.env.publisher.production` |

Konfirmasi nama bucket development sebelum upload. Tidak perlu
membuat bucket lain atau mengganti bucket lama hanya agar namanya seragam.
Jangan mengubah `apps/api/.env` ke database production untuk melakukan publish.

Setiap file publisher berisi key berikut, dengan credential milik target masing-masing:

```dotenv
TARGET_R2_ACCOUNT_ID=
TARGET_R2_ACCESS_KEY_ID=
TARGET_R2_SECRET_ACCESS_KEY=
TARGET_R2_BUCKET_NAME=
TARGET_R2_PUBLIC_URL=
PUBLISHER_TOKEN=
```

Gunakan credential yang dibatasi ke bucket tujuan. PUBLISHER_TOKEN adalah sesi admin
dari API tujuan, bukan R2 key. Jangan mencampur token staging dengan production.
Hostname media harus benar-benar terhubung ke bucket terkait; periksa CORS jika
ada penggunaan canvas/export lintas origin. Pastikan region/account dan akses
baca-tulis objek benar tanpa memberi izin penghapusan yang tidak diperlukan.

## Perintah upload aset — sudah siap dipakai

Siapkan tiga file env dari contoh di tabel di atas. Jika file sudah ada, periksa
nilainya; **jangan overwrite secret yang sudah benar**. `PUBLISHER_TOKEN` tidak
diperlukan untuk alur asset-only ini. Script tidak mengakses database dan tidak
memanggil publish metadata. Seluruh file sumber harus tersedia di laptop.

Jalankan dari root repo. Coba dry-run untuk setiap tujuan terlebih dahulu:

```powershell
.\deploy\upload-template-assets.ps1 -Target development
.\deploy\upload-template-assets.ps1 -Target staging
.\deploy\upload-template-assets.ps1 -Target production
```

Setelah tujuan, daftar key, dan credential dipastikan benar, jalankan satu per satu:

```powershell
.\deploy\upload-template-assets.ps1 -Target development -Apply
.\deploy\upload-template-assets.ps1 -Target staging -Apply
.\deploy\upload-template-assets.ps1 -Target production -Apply -ConfirmProduction weddingletter.id
```

Script membuat ulang `assets-only.json` dari manifest, memvalidasi hash sumber,
melakukan sync immutable, lalu memverifikasi kembali objek tujuan. Jika satu
langkah gagal, urutan dihentikan. Tidak ada penghapusan atau overwrite objek yang
hash-nya berbeda. Bucket tidak berubah ketika opsi `-Apply` tidak diberikan.

Packet ini hanya 147 object keys untuk 143 file fisik dan **0 catalog entries**.
Upload menyimpan gambar di R2, tetapi UI baru beralih ke URL cloud setelah metadata
manifest dipublikasikan menggunakan rilis katalog terarah dan kode integrasi telah
dideploy. Jangan memakai packet seluruh katalog untuk itu tanpa review scope.

Alternatif CLI manual:

```powershell
npm.cmd run catalog:assets --workspace apps/api
$assetPacket = Join-Path (Get-Location) 'output/template-asset-migration/assets-only.json'
npm.cmd run catalog:check --workspace apps/api -- --file $assetPacket
npm.cmd run catalog:sync --workspace apps/api -- --file $assetPacket --publisher-env .env.publisher.staging --target staging --apply
npm.cmd run catalog:verify --workspace apps/api -- --file $assetPacket --publisher-env .env.publisher.staging --target staging --apply
```

## 2. Prasyarat implementasi — WAJIB sebelum upload

Checklist untuk Engineer:

1. Definisikan manifest dekorasi bernama per desain dan slot foto contoh.
   Gunakan map yang divalidasi secara eksplisit untuk aset custom, bukan melonggarkan
   validasi seluruh JSON atau memaksa dekorasi ke slot artwork yang tidak sesuai.
2. Object key identik di tiga bucket, tanpa domain/provider di dalam key.
   Format usulan audit: `templates/<design-id>/v1/<nama>-<12digit-hash>.webp`.
   Contoh: `templates/catatan-kita/v1/paper-<hash>.webp`.
   Simpan SHA-256 penuh pada manifest; hash berbeda menghasilkan key baru.
3. Tambahkan sumber file source-assets ke exporter secara terbatas dan dengan
   pemeriksaan path traversal, mime, ukuran, dimensi, serta hash. Jangan membuka
   akses pembacaan sembarang file repo melalui packet.
4. Buat resolver renderer yang membaca manifest dari layout. URL tujuan dibentuk
   dari storage key dan konfigurasi environment. Tidak boleh ada fallback production
   ke domain development atau `/_next/static/media` dari build lama.
5. Hubungkan seluruh 17 renderer, CSS variables, thumbnail, demo photos,
   `sampleView`, preview editor dan undangan pembeli ke resolver tersebut.
   Pertahankan fallback import lama sementara untuk rollback, dan uji mode tanpa
   fallback agar URL cloud yang hilang tidak tertutupi oleh gambar lokal.
6. Dukungan `development` dan packet khusus aset lokal sudah tersedia dan dites.
   Guard source bucket = target bucket tetap berlaku untuk staging, production,
   dan packet development yang membawa entri katalog atau referensi storage sumber.
7. Tambahkan pilihan publisher untuk membatasi rilis pada 17 desain dan dependency
   aset yang benar-benar dirujuk. Publisher sekarang mengekspor seluruh katalog;
   publish seluruh packet dapat menimpa pengaturan template lain termasuk pilihan Home.
8. Siapkan mode verifikasi remote yang read-only untuk file, metadata, dan hash.
   Simpan satu packet rilis final yang sama untuk ketiga lingkungan, beserta checksum.
9. Periksa apakah undangan pelanggan menyimpan snapshot layout/aset lama.
   Jangan otomatis memperbarui semua snapshot; buat backfill terarah hanya untuk
   17 desain bila diperlukan, dengan backup, dry-run, dan pilihan rollback.

Syarat lolos: tidak ada perubahan desain, konten pelanggan, harga, masa aktif,
data RSVP, daftar tamu, atau entitlement akibat migrasi storage.

## 3. Backup dan pilot development

1. Backup database lokal dan simpan salinan immutable packet/manifest sebelum migrasi.
2. Simpan versi aplikasi yang bisa di-rollback. Jangan hapus static import atau file
   lokal pada rilis pertama. Inventaris juga bukan backup file; salin aset asli ke
   penyimpanan backup sebelum cleanup.
3. Jalankan audit, pemeriksaan schema baru, seluruh tes relevan, dan build.
4. Buat packet pilot tiga desain: Catatan Kita, Ruang Temu, dan Fairytale.
   Ketiganya mencakup dekorasi, desain dominan foto, dan beberapa slot foto cerita.
5. Setelah target development dan exporter baru siap, jalankan dry-run lalu upload
   ke bucket development. Publish metadata ke API lokal, bukan API staging.
6. Uji thumbnail, demo, editor, undangan baru, dan contoh undangan dengan snapshot
   lama. Blokir fallback lokal untuk memastikan benar-benar menggunakan URL R2.
7. Setelah pilot lulus, perluas packet yang sama mekanismenya ke seluruh 17 desain.

Jangan memakai `--target staging --api http://localhost:4000` sebagai pengganti
development: guard bucket staging tetap menunjuk bucket staging.

## 4. Staging

1. Backup database staging. Catat release aplikasi, template IDs, serta manifest lama.
2. Deploy renderer/resolver yang kompatibel ke staging terlebih dahulu, dengan
   fallback lama tetap tersedia. Tidak perlu reset database atau seed ulang semua data.
3. Export packet final dari sumber lokal yang benar, lalu gunakan `catalog:release`
   untuk membatasi packet ke 17 desain dalam registry. Bekukan packet dan catat hash.
4. Jalankan check dan dry-run; periksa jumlah desain, object keys, ukuran, dan tujuan.
5. Sync file dahulu. Jika key sudah ada, hash harus identik. Konflik immutable harus
   menghentikan proses; jangan overwrite paksa.
6. Verifikasi URL publik dan tipe media, lalu publish metadata. Jangan publish layout
   yang menunjuk objek belum terunggah.
7. Jalankan remote verify, QA semua 17 desain, dan cek template lama sebagai kontrol.

Upload aset saja tidak menambahkan template ke katalog. Metadata template harus
dipublikasikan melalui API staging menggunakan `PUBLISHER_TOKEN` akun admin staging
di `.env.publisher.staging`. Deploy API dan web yang mendukung manifest terlebih
dahulu. Jalankan perintah berikut dari root repository, satu per satu; hentikan
jika ada kegagalan. `catalog:export` membaca database lokal, bukan database staging.
`catalog:release` tidak memerlukan koneksi database dan menolak desain yang hilang,
duplikat, belum published lokal, atau belum memiliki manifest terintegrasi.

```powershell
npm.cmd run catalog:export --workspace apps/api
npm.cmd run catalog:release --workspace apps/api
$release = Join-Path (Get-Location) 'output/template-asset-migration/static-design-release.json'
npm.cmd run catalog:check --workspace apps/api -- --file $release
npm.cmd run catalog:sync --workspace apps/api -- --file $release --publisher-env .env.publisher.staging --target staging
npm.cmd run catalog:sync --workspace apps/api -- --file $release --publisher-env .env.publisher.staging --target staging --apply
npm.cmd run catalog:publish --workspace apps/api -- --file $release --publisher-env .env.publisher.staging --target staging --apply
npm.cmd run catalog:verify --workspace apps/api -- --file $release --publisher-env .env.publisher.staging --target staging --apply
```

`verify --apply` adalah verifikasi remote read-only pada script saat ini. Hentikan
urutan jika satu langkah gagal; jangan menyalin seluruh blok sebagai satu rangkaian.
Packet rilis hanya membawa 17 template dan asetnya, serta music track yang secara
eksplisit direferensikan jika ada. Tidak membawa template lama, add-on, atau
pengaturan foto demo global. Jangan menggantinya dengan packet katalog penuh
atau `assets-only.json` yang berisi nol metadata template. Objek yang telah diunggah
akan diverifikasi dan dilewati jika hash sesuai. Gunakan target lowercase `staging`.

## 5. Production — hanya setelah staging disetujui

1. Backup database production dan manifest sebelum rilis. Pastikan restore dapat dilakukan.
2. Deploy renderer yang sudah lolos staging; jangan mengubah konfigurasi bucket staging.
3. Pakai packet rilis yang persis sama dengan staging, bukan export baru yang diam-diam
   membawa perubahan katalog lain. Pastikan checksum sesuai.
4. Dry-run, sync objek, verifikasi URL, publish metadata, lalu remote verify.
5. Periksa 17 demo dan undangan pembeli, terutama foto mempelai pria/wanita, galeri,
   penutup, tekstur dan ornamen. Buka dari perangkat berbeda dan cache bersih.
6. Pantau 404/403 media, error aplikasi, dan loading gambar sebelum cleanup apa pun.

```powershell
$release = Join-Path (Get-Location) 'output/template-asset-migration/static-design-release.json'
npm.cmd run catalog:sync --workspace apps/api -- --file $release --publisher-env .env.publisher.production --target production
npm.cmd run catalog:sync --workspace apps/api -- --file $release --publisher-env .env.publisher.production --target production --apply --confirm-production weddingletter.id
npm.cmd run catalog:publish --workspace apps/api -- --file $release --publisher-env .env.publisher.production --target production --apply --confirm-production weddingletter.id
npm.cmd run catalog:verify --workspace apps/api -- --file $release --publisher-env .env.publisher.production --target production --apply --confirm-production weddingletter.id
```

Jangan jalankan `catalog:retire-local`, script reset database, seeder penuh, atau
penghapusan bucket sebagai bagian rilis ini.

## 6. Rollback dan cleanup

- Upload gagal sebelum publish: metadata lama belum berubah; perbaiki dan ulangi sync
  packet yang sama. Objek yang sudah benar harus dilewati secara idempotent.
- Publish parsial: hentikan proses, identifikasi IDs yang sudah berubah, lalu pulihkan
  hanya metadata terkait dari backup rilis atau ulangi packet setelah penyebab diperbaiki.
- Masalah renderer: kembalikan release aplikasi yang kompatibel; metadata dan fallback
  harus sudah direncanakan agar release lama tidak membaca format yang tidak dikenal.
- Jangan hapus objek immutable lama ketika rollback. Jangan restore seluruh database
  production secara membabi buta karena bisa menghilangkan transaksi baru.
- Lepaskan file dari Git hanya setelah renderer tidak lagi meng-import file tersebut,
  seluruh cloud reference lolos, dan backup telah diuji. Static import yang masih ada
  akan membuat build gagal bila file dihapus. Bersihkan dalam commit/rilis terpisah.

## Kriteria penerimaan

- 17 desain terdaftar; semua aset manifest punya hash, metadata, dan pemetaan slot jelas.
- URL development, staging dan production tidak saling bocor.
- Referensi cloud diverifikasi saat fallback lokal diblokir.
- Aset yang diunggah benar-benar dipakai renderer, bukan hanya tersimpan di bucket.
- Semua file manifest dapat dibaca secara publik sesuai kebutuhan demo; tidak ada
  kredensial yang dibundel ke browser.
- Thumbnail, demo, editor, undangan pembeli dan snapshot terarah lolos QA.
- Desain lama, transaksi dan data tamu tidak berubah.
- Bukti verifikasi dan langkah rollback disimpan bersama identitas rilis.
