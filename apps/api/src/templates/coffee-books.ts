import { PACKAGE_PRICES } from './package-policy.js';

export const COFFEE_BOOKS_TEMPLATE = {
  name: 'Standard Coffee & Books', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'coffee-books', motif: 'coffee-books', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'espresso-cream', name: 'Espresso, Cream & Terracotta', primary: '#3b2923', secondary: '#ab6046', background: '#fbf7ed', text: '#3b2923' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
