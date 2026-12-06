import { PACKAGE_PRICES } from './package-policy.js';

export const MEJA_KITA_TEMPLATE = {
  name: 'Standard Meja Kita', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'meja-kita', motif: 'meja-kita', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'black-white', name: 'Black & White', primary: '#171717', secondary: '#777777', background: '#ffffff', text: '#171717' }],
    coverDefault: 'ornamen',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
