import { PACKAGE_PRICES } from './package-policy.js';

export const SATIN_SERENADE_TEMPLATE = {
  name: 'Standard Satin Serenade', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'satin-serenade', motif: 'satin-serenade', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'rose-satin', name: 'Rose, Pearl & Satin', primary: '#784c60', secondary: '#b08a8e', background: '#fcf8f5', text: '#3c3036' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
