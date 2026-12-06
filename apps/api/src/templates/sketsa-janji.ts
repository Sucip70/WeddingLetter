import { PACKAGE_PRICES } from './package-policy.js';

export const SKETSA_JANJI_TEMPLATE = {
  name: 'Standard Sketsa Janji', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'sketsa-janji', motif: 'sketsa-janji', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'cocoa-ivory', name: 'Cocoa, Ivory & Sketch', primary: '#5a3b31', secondary: '#bb8b76', background: '#fbf4e9', text: '#5a3b31' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
