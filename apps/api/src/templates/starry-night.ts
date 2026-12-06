import { PACKAGE_PRICES } from './package-policy.js';

export const STARRY_NIGHT_TEMPLATE = {
  name: 'Standard Starry Night', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'starry-night', motif: 'starry-night', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'midnight-champagne', name: 'Midnight, Ivory & Champagne', primary: '#111e39', secondary: '#c7b28c', background: '#f7f3e9', text: '#111e39' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
