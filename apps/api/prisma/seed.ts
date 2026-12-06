// Seed data sesuai keputusan harga di dokumen rancangan (Bagian 6, 7, 7.1, 10).
// Idempotent: aman dijalankan berkali-kali (tidak menggandakan data, tidak menimpa harga yang sudah
// diubah admin). Untuk membuat akun admin pertama: ADMIN_EMAIL=email@anda.com npm run prisma:seed
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { DEMO_SLOTS, defaultKey } from "../src/demo-photos/demo-photos.slots.js";
import { uploadDefaultFile } from "../src/demo-photos/demo-photos.service.js";
import { StorageService } from "../src/storage/storage.service.js";
import { autoPalettes, BASIC_DESIGN_IDS, BASIC_STANDARD_DESIGN_IDS, BASIC_PALETTES, basicPalettes, DESIGNS } from "../src/templates/themes.js";
import { RASTER_ARTWORK, seasonalArtworkFor } from "../src/templates/artwork.js";
import { CATATAN_KITA_TEMPLATE } from "../src/templates/catatan-kita.js";
import { SEPUCUK_CERITA_TEMPLATE } from "../src/templates/sepucuk-cerita.js";
import { SATU_FREKUENSI_TEMPLATE } from "../src/templates/satu-frekuensi.js";
import { SIMPUL_BAHAGIA_TEMPLATE } from "../src/templates/simpul-bahagia.js";
import { RUANG_TEMU_TEMPLATE } from "../src/templates/ruang-temu.js";
import { STARRY_NIGHT_TEMPLATE } from "../src/templates/starry-night.js";
import { COFFEE_BOOKS_TEMPLATE } from "../src/templates/coffee-books.js";
import { FAIRYTALE_TEMPLATE } from "../src/templates/fairytale.js";
import { TAMAN_SENJA_TEMPLATE } from "../src/templates/taman-senja.js";
import { MEJA_KITA_TEMPLATE } from "../src/templates/meja-kita.js";
import { BERITA_BAHAGIA_TEMPLATE } from "../src/templates/berita-bahagia.js";
import { SATU_TUJUAN_TEMPLATE } from "../src/templates/satu-tujuan.js";
import { SISI_A_SISI_B_TEMPLATE } from "../src/templates/sisi-a-sisi-b.js";
import { SKETSA_JANJI_TEMPLATE } from "../src/templates/sketsa-janji.js";
import { RENDA_HENING_TEMPLATE } from "../src/templates/renda-hening.js";
import { PITA_MERAH_TEMPLATE } from "../src/templates/pita-merah.js";
import { SATIN_SERENADE_TEMPLATE } from "../src/templates/satin-serenade.js";
import { PACKAGE_PRICES, STANDARD_SECTIONS, standardLayout } from "../src/templates/package-policy.js";
import { GUESTBOOK_ADDON } from "../src/pricing/guestbook-addon.js";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Katalog = desain x paket. Desain "rustic" tersedia di ketiga paket (Basic juga memakai desain ini dengan 8 pilihan
// warna); ke-33 desain lainnya (suku, religi, perayaan, kartun, game, film, musim) tersedia di Standard & Premium.
// Standard = animasi sedang; Premium = animasi penuh + gerbang pembuka + 1 video. Semua paket boleh memilih lagu bawaan:
// daftar lagunya berasal dari pustaka (Admin -> Musik) dan disaring per paket lewat MusicTrack.minTier.
const TIERS = {
  BASIC: {
    label: "Basic",
    price: PACKAGE_PRICES.BASIC,
    fx: "none" as const,
    sections: ["cover", "mempelai", "tanggal_lokasi", "galeri"],
    galeri: { maxPhotos: 4, maxVideos: 0 },
  },
  STANDARD: {
    label: "Standard",
    price: PACKAGE_PRICES.STANDARD,
    fx: "standard" as const,
    sections: STANDARD_SECTIONS,
    galeri: { maxPhotos: 10, maxVideos: 0 },
  },
  PREMIUM: {
    label: "Premium",
    price: PACKAGE_PRICES.PREMIUM,
    fx: "premium" as const,
    sections: ["cover", "mempelai", "cerita", "tanggal_lokasi", "countdown", "galeri", "rsvp", "amplop_digital", "buku_tamu"],
    galeri: { maxPhotos: 20, maxVideos: 1 },
  },
};

// Nama baris yang sudah ada sejak seed awal dipertahankan supaya pesanan lama tetap menunjuk ke template yang sama.
const LEGACY_NAMES: Record<string, string> = { "BASIC:rustic": "Basic Rustic", "STANDARD:floral": "Standard Floral", "PREMIUM:elegant": "Premium Elegant" };

const SEKAR_KERATON_DESIGN_ID = "jawa-sekar-keraton";
// Desain beraset raster yang belum disetujui tampil sebagai DRAFT di katalog baru (Sekar Keraton sudah disetujui).
const RASTER_DRAFT_DESIGN_IDS: string[] = ["pusako-minang", "horas-nauli"];
const SEKAR_KERATON_SAMPLE_PHOTOS = {
  cover: "/samples/sekar-keraton/cover.webp",
  groom: "/samples/sekar-keraton/groom-v2.webp",
  bride: "/samples/sekar-keraton/bride-v2.webp",
  gallery1: "/samples/sekar-keraton/gallery-walking.webp",
  gallery2: "/samples/sekar-keraton/gallery-romantic.webp",
};

function buildTemplates() {
  const rows: { name: string; category: string; tier: "BASIC" | "STANDARD" | "PREMIUM"; price: number; includedWeeks: number; status?: "DRAFT"; artworkVersionId?: string; layoutSchema: object }[] = [];
  for (const design of DESIGNS) {
    const basicOffering = ({ 'catatan-kita': CATATAN_KITA_TEMPLATE, 'sepucuk-cerita': SEPUCUK_CERITA_TEMPLATE, 'satu-frekuensi': SATU_FREKUENSI_TEMPLATE } as Record<string, typeof CATATAN_KITA_TEMPLATE>)[design.id];
    if (basicOffering) {
      rows.push(basicOffering, { ...basicOffering, name: `Standard ${design.name}`, tier: 'STANDARD', price: PACKAGE_PRICES.STANDARD, layoutSchema: standardLayout(basicOffering.layoutSchema) });
      continue;
    }
    if (design.id === 'simpul-bahagia') { rows.push(SIMPUL_BAHAGIA_TEMPLATE); continue; }
    if (design.id === 'ruang-temu') { rows.push(RUANG_TEMU_TEMPLATE); continue; }
    if (design.id === 'starry-night') { rows.push(STARRY_NIGHT_TEMPLATE); continue; }
    if (design.id === 'coffee-books') { rows.push(COFFEE_BOOKS_TEMPLATE); continue; }
    if (design.id === 'fairytale') { rows.push(FAIRYTALE_TEMPLATE); continue; }
    if (design.id === 'taman-senja') { rows.push(TAMAN_SENJA_TEMPLATE); continue; }
    if (design.id === 'meja-kita') { rows.push(MEJA_KITA_TEMPLATE); continue; }
    if (design.id === 'berita-bahagia') { rows.push(BERITA_BAHAGIA_TEMPLATE); continue; }
    if (design.id === 'satu-tujuan') { rows.push(SATU_TUJUAN_TEMPLATE); continue; }
    if (design.id === 'sisi-a-sisi-b') { rows.push(SISI_A_SISI_B_TEMPLATE); continue; }
    if (design.id === 'sketsa-janji') { rows.push(SKETSA_JANJI_TEMPLATE); continue; }
    if (design.id === 'renda-hening') { rows.push(RENDA_HENING_TEMPLATE); continue; }
    if (design.id === 'pita-merah') { rows.push(PITA_MERAH_TEMPLATE); continue; }
    if (design.id === 'satin-serenade') { rows.push(SATIN_SERENADE_TEMPLATE); continue; }
    const palettes = design.id === "rustic" ? BASIC_PALETTES : autoPalettes(design);
    for (const tier of ["BASIC", "STANDARD", "PREMIUM"] as const) {
      if (tier === "BASIC" && !BASIC_DESIGN_IDS.includes(design.id)) continue;
      if (tier === "PREMIUM" && BASIC_STANDARD_DESIGN_IDS.includes(design.id)) continue;
      const cfg = TIERS[tier];
      const seasonalArtwork = seasonalArtworkFor(design.id);
      const artwork = seasonalArtwork ?? RASTER_ARTWORK[design.id]?.();
      rows.push({
        name: LEGACY_NAMES[tier + ":" + design.id] ?? cfg.label + " " + design.name,
        category: design.group,
        tier,
        price: cfg.price,
        includedWeeks: 4,
        // Desain raster baru tidak masuk katalog publik sebelum disetujui.
        ...(RASTER_DRAFT_DESIGN_IDS.includes(design.id) ? { status: "DRAFT" as const } : {}),
        ...(seasonalArtwork ? { artworkVersionId: `seasonal-${design.id}-v1` } : {}),
        layoutSchema: {
          // Gerbang pembuka hanya untuk Premium (admin bisa mengubahnya per template di builder).
          theme: { preset: design.id, fx: cfg.fx, gate: tier === "PREMIUM" ? design.gate : "none" },
          // Basic memakai 8 warna siap pakai yang sama untuk semua desainnya; Standard/Premium memakai palet desain.
          palettes: tier === "BASIC" ? basicPalettes(design.id) : palettes,
          sections: cfg.sections,
          ...(artwork ? { artwork } : {}),
          ...(design.id === SEKAR_KERATON_DESIGN_ID ? { samplePhotos: SEKAR_KERATON_SAMPLE_PHOTOS } : {}),
          galeri: cfg.galeri,
          musik: { allowed: true },
        },
      });
    }
  }
  return rows;
}

const templates = buildTemplates();

const addOns = [
  GUESTBOOK_ADDON,
  { code: "PHOTO_PACK_5", name: "Paket 5 foto tambahan", type: "FLAT" as const, price: 8_000, unit: "paket" },
  { code: "CUSTOM_SONG", name: "Musik custom upload", type: "FLAT" as const, price: 5_000, unit: null },
  { code: "RSVP_ONLINE", name: "RSVP online", type: "FLAT" as const, price: 10_000, unit: null },
  { code: "DIGITAL_ENVELOPE", name: "Amplop digital/e-gift", type: "FLAT" as const, price: 15_000, unit: null },
  { code: "CUSTOM_DOMAIN", name: "Link/slug custom", type: "FLAT" as const, price: 10_000, unit: null },
  { code: "TRANSLATION_EN", name: "Terjemahan 2 bahasa (ID/EN)", type: "FLAT" as const, price: 10_000, unit: null },
  // Per-unit: sewa media berdurasi (Bagian 7.1) dan perpanjangan masa aktif
  { code: "MEDIA_RENTAL_WEEK", name: "Sewa media per MB per minggu", type: "PER_UNIT" as const, price: 700, unit: "MB/minggu" },
  { code: "EXTEND_ACTIVE_WEEK", name: "Perpanjangan masa aktif undangan", type: "PER_UNIT" as const, price: 10_000, unit: "minggu" },
];

// Foto contoh untuk demo template: berkas bawaan (ilustrasi) diunggah ke folder assets/ storage (R2 bila
// dikonfigurasi) dan didaftarkan per slot. Slot yang sudah terisi (mis. sudah diganti admin) tidak disentuh.
async function installDemoPhotos() {
  const storage = new StorageService();
  for (const slot of DEMO_SLOTS.filter((s) => s.hasDefault)) {
    if (await prisma.demoPhoto.findUnique({ where: { slot: slot.slot } })) continue;
    await uploadDefaultFile(storage, slot.slot);
    await prisma.demoPhoto.create({ data: { slot: slot.slot, storageKey: defaultKey(slot.slot) } });
  }
}

// Desain yang namanya diganti: baris lama diganti nama (bukan dibuat ulang), supaya pesanan lama tetap menunjuk ke
// template yang sama. Aman diulang: tidak menyentuh bila nama baru sudah ada.
const RENAMED_TEMPLATES: Record<string, string> = {
  "Standard Kristiani Lily": "Standard Sepasang Merpati",
  "Premium Kristiani Lily": "Premium Sepasang Merpati",
  // Peranakan Seruni diganti total oleh Hong Xi (desain & aset baru): barisnya diganti nama lalu skemanya ditimpa (lihat RESET_AFTER_RENAME).
  "Standard Peranakan Seruni": "Standard Hong Xi",
  "Premium Peranakan Seruni": "Premium Hong Xi",
};
const RESET_AFTER_RENAME = new Set(["Standard Hong Xi", "Premium Hong Xi"]);

async function main() {
  for (const [from, to] of Object.entries(RENAMED_TEMPLATES)) {
    if (await prisma.template.findFirst({ where: { name: to }, select: { id: true } })) continue;
    await prisma.template.updateMany({ where: { name: from }, data: { name: to } });
  }
  for (const t of templates) {
    const existing = await prisma.template.findFirst({ where: { name: t.name }, select: { id: true, layoutSchema: true } });
    if (existing) {
      // Template yang sudah ada TIDAK ditimpa (perubahan admin di builder: tema, palet, gerbang, bagian, harga, status tetap
      // aman). Untuk sengaja memutakhirkan skema dari seed, jalankan dengan SEED_OVERWRITE_TEMPLATES=1.
      const overwriteSekarKeraton = process.env.SEED_OVERWRITE_SEKAR_KERATON === "1" && t.name.endsWith(" Sekar Keraton");
      if (process.env.SEED_OVERWRITE_TEMPLATES === "1" || overwriteSekarKeraton || (RESET_AFTER_RENAME.has(t.name) && JSON.stringify(existing.layoutSchema ?? "").includes("peranakan-seruni"))) {
        await prisma.template.update({ where: { id: existing.id }, data: { layoutSchema: t.layoutSchema, includedWeeks: t.includedWeeks, category: t.category } });
        console.log(`Skema dimutakhirkan: ${t.name}`);
      }
    } else {
      await prisma.template.create({ data: { ...t, status: t.status ?? "PUBLISHED" } });
    }
  }

  await prisma.addOn.createMany({ data: addOns, skipDuplicates: true });

  await prisma.coupon.createMany({
    data: [{ code: "TEMANKELUARGA", type: "PERCENT", value: 20, quota: 50, status: "ACTIVE" }],
    skipDuplicates: true,
  });

  try {
    await installDemoPhotos();
  } catch (error) {
    // Storage belum siap (mis. R2 salah konfigurasi): seed lain tetap jalan; ulangi seed setelah storage beres.
    console.warn(`Foto demo dilewati: ${error instanceof Error ? error.message : error}`);
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (adminEmail) {
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: { role: "ADMIN" },
      create: { email: adminEmail, name: "Admin", role: "ADMIN", emailVerifiedAt: new Date() },
    });
    console.log(`Admin: ${adminEmail}`);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed selesai.");
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
