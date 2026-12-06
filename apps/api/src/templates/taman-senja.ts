import { PACKAGE_PRICES } from './package-policy.js';

export const TAMAN_SENJA_TEMPLATE = {
  name: 'Standard Taman Senja', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'taman-senja', motif: 'taman-senja', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'plum-apricot', name: 'Plum, Apricot & Ivory', primary: '#552c48', secondary: '#edac7d', background: '#fff3dd', text: '#552c48' }],
    coverDefault: 'ornamen',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
