import { PACKAGE_PRICES } from './package-policy.js';

export const FAIRYTALE_TEMPLATE = {
  name: 'Standard Fairytale', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'fairytale', motif: 'fairytale', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'mauve-moss', name: 'Mauve, Moss & Ivory', primary: '#51634f', secondary: '#b9a9c8', background: '#fbf7f0', text: '#49354f' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
