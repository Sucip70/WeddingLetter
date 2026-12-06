import { PACKAGE_PRICES } from './package-policy.js';

export const SIMPUL_BAHAGIA_TEMPLATE = {
  name: 'Standard Simpul Bahagia', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'simpul-bahagia', motif: 'simpul-bahagia', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'cornflower-butter', name: 'Cornflower, Butter & Ivory', primary: '#264d7d', secondary: '#668ec4', background: '#fff8eb', text: '#203f65' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
