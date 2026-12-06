import { createHash } from 'node:crypto';
import { DAY_MS } from '../config/constants.js';
import type { TemplateLayout } from './layout.js';

export const PROMO_PROVIDER = 'PROMO_SAMPLE';
export const PROMO_ORIGIN = 'https://staging.weddingletter.id';
export const PROMO_DURATION_MS = 28 * DAY_MS;
export const CUSTOMER_ORDERS = { OR: [{ paymentProvider: null }, { paymentProvider: { not: PROMO_PROVIDER } }] };

export function assertPromoStaging(env: NodeJS.ProcessEnv, apply: boolean, confirmation?: string) {
  if (env.APP_BASE_URL?.replace(/\/$/, '') !== PROMO_ORIGIN || env.R2_BUCKET_NAME !== 'weddingletter-staging'
    || env.R2_PUBLIC_URL?.replace(/\/$/, '') !== 'https://media-staging.weddingletter.id'
    || !['/weddingletter', '/weddingletter_staging'].includes(new URL(env.DATABASE_URL ?? 'postgres://invalid/unknown').pathname)) {
    throw new Error('Promotion samples require the staging app, bucket and media origin. Production/local are not allowed.');
  }
  if (apply && confirmation !== 'staging.weddingletter.id') throw new Error('Use --confirm-staging staging.weddingletter.id');
}

export function promoIdentity(templateId: string, designId: string, tier: string) {
  const hash = createHash('sha256').update(templateId).digest('hex');
  const design = designId.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 35);
  return { invitationId: `promo-inv-${hash.slice(0, 24)}`, orderId: `promo-order-${hash.slice(0, 24)}`,
    slug: `promo-${design}-${tier.toLowerCase()}-${hash.slice(0, 8)}` };
}

export function promoPhotoKeys(layout: TemplateLayout, global: Record<string, string>, mediaOrigin: string) {
  const photos = { ...global };
  const assets = Object.entries(layout.designAssets?.assets ?? {});
  if (assets.some(([name]) => name.includes('-demo-'))) {
    // Do not mix other couples from the global library into design-specific photo sets.
    for (const slot of Object.keys(photos)) delete photos[slot];
    const photo = (suffix: string) => assets.find(([name]) => name.endsWith(suffix))?.[1].storageKey;
    const cover = photo('-demo-cover') ?? photo('-demo-1');
    if (cover) photos.cover = cover;
    for (const slot of ['groom', 'bride']) { const key = photo(`-demo-${slot}`); if (key) photos[slot] = key; }
    const gallery = assets.filter(([name]) => name.includes('-demo-') && !/-(cover|groom|bride)$/.test(name));
    gallery.slice(0, 8).forEach(([, asset], index) => { if (asset.storageKey) photos[`gallery${index + 1}`] = asset.storageKey; });
  }
  for (const [slot, url] of Object.entries(layout.samplePhotos ?? {})) {
    if (!url) { delete photos[slot]; continue; }
    const prefix = `${mediaOrigin.replace(/\/$/, '')}/`;
    if (!url.startsWith(prefix)) throw new Error(`Sample photo ${slot} is not published in staging storage`);
    const key = decodeURIComponent(url.slice(prefix.length));
    if (!/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_.-]+)+$/.test(key) || key.split('/').includes('..')) throw new Error(`Invalid sample key for ${slot}`);
    photos[slot] = key;
  }
  if (!photos.cover || !photos.groom || !photos.bride) throw new Error('Missing published sample photos: cover, groom and bride are required');
  return photos;
}

export function promoSampleData(layout: TemplateLayout, photos: Record<string, string>, now: Date) {
  const wedding = new Date(now.getTime() + 14 * DAY_MS);
  while (wedding.getUTCDay() !== 6) wedding.setUTCDate(wedding.getUTCDate() + 1);
  const day = wedding.toISOString().slice(0, 10);
  const year = wedding.getUTCFullYear();
  const gallery = Object.entries(photos).filter(([slot]) => /^gallery\d+$/.test(slot))
    .sort(([a], [b]) => Number(a.slice(7)) - Number(b.slice(7)))
    .slice(0, layout.galeri.maxPhotos).map(([, id]) => id);
  const data: Record<string, Record<string, string | string[]>> = {
    cover: { foto: photos.cover, ...(layout.coverDefault ? { tata_letak: layout.coverDefault } : {}) },
    mempelai: { pria_nama: 'Andi', pria_lengkap: 'Andi Pratama', pria_ortu: 'Putra Bapak Hendra & Ibu Ratna', pria_foto: photos.groom,
      wanita_nama: 'Sinta', wanita_lengkap: 'Sinta Maharani', wanita_ortu: 'Putri Bapak Agus & Ibu Dewi', wanita_foto: photos.bride },
    tanggal_lokasi: { akad_tanggal: `${day}T09:00`, akad_lokasi: 'Pendopo Taman Senja', akad_alamat: 'Bandung, Jawa Barat — lokasi contoh',
      resepsi_tanggal: `${day}T11:00`, resepsi_lokasi: 'Pendopo Taman Senja', resepsi_alamat: 'Bandung, Jawa Barat — lokasi contoh' },
    cerita: { kutipan: 'Bersamamu, setiap langkah menjadi cerita yang ingin kami jaga selamanya.', cerita: JSON.stringify({ type: 'yearly-story', entries: [
      { year: String(year - 4), title: 'Pertama Bertemu', text: 'Sebuah percakapan sederhana menjadi awal perjalanan kami.' },
      { year: String(year - 2), title: 'Bertumbuh Bersama', text: 'Kami belajar saling memahami, mendukung, dan menguatkan.' },
      { year: String(year), title: 'Memilih Selamanya', text: 'Dengan restu keluarga, kami memulai babak baru bersama.' },
    ] }) },
    galeri: { foto: gallery, video: [] },
    rsvp: { pengantar: 'Kehadiran dan doa Anda melengkapi hari bahagia kami.' },
    // Never put a usable bank account or real recipient in promotional data.
    amplop_digital: { bank_1: 'Rekening contoh', rekening_1: 'DEMO — JANGAN TRANSFER', atas_nama_1: 'Andi & Sinta (contoh)' },
  };
  const enabled = new Set<string>(layout.sections.map(s => s.id));
  return Object.fromEntries(Object.entries(data).filter(([id]) => enabled.has(id)));
}
