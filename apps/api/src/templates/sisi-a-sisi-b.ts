import { PACKAGE_PRICES } from './package-policy.js';

export const SISI_A_SISI_B_TEMPLATE = {
  name: 'Standard Sisi A, Sisi B', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'sisi-a-sisi-b', motif: 'sisi-a-sisi-b', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'vinyl', name: 'Vinyl, Cream & Brick', primary: '#272422', secondary: '#a34132', background: '#f7f0e1', text: '#272422' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
