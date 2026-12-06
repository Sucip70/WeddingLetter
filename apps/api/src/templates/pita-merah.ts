import { PACKAGE_PRICES } from './package-policy.js';

export const PITA_MERAH_TEMPLATE = {
  name: 'Standard Pita Merah', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'pita-merah', motif: 'pita-merah', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'red-navy', name: 'Crimson, Navy & Cream', primary: '#7e242c', secondary: '#243c50', background: '#fff4e8', text: '#7e242c' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
