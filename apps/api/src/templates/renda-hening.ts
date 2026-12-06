import { PACKAGE_PRICES } from './package-policy.js';

export const RENDA_HENING_TEMPLATE = {
  name: 'Standard Renda Hening', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'renda-hening', motif: 'renda-hening', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'pearl-lace', name: 'Pearl, Ivory & Lace', primary: '#48413d', secondary: '#8b7b6b', background: '#f5f3ef', text: '#48413d' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
