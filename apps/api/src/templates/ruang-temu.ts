import { PACKAGE_PRICES } from './package-policy.js';

export const RUANG_TEMU_TEMPLATE = {
  name: 'Standard Ruang Temu', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'ruang-temu', motif: 'ruang-temu', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'oxblood-blush', name: 'Oxblood, Blush & Warm White', primary: '#641c2c', secondary: '#b66b76', background: '#faf7f1', text: '#242323' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
