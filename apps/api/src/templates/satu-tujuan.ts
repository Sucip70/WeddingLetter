import { PACKAGE_PRICES } from './package-policy.js';

export const SATU_TUJUAN_TEMPLATE = {
  name: 'Standard Satu Tujuan', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'satu-tujuan', motif: 'satu-tujuan', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'passport', name: 'Passport, Ivory & Brass', primary: '#173e40', secondary: '#b99a63', background: '#f7f2e8', text: '#173e40' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
