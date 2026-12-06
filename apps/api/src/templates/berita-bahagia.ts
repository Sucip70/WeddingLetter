import { PACKAGE_PRICES } from './package-policy.js';

export const BERITA_BAHAGIA_TEMPLATE = {
  name: 'Standard Berita Bahagia', category: 'klasik', tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'berita-bahagia', motif: 'berita-bahagia', fx: 'standard', gate: 'none' },
    palettes: [{ id: 'newsprint', name: 'Newsprint & Editorial Red', primary: '#27241f', secondary: '#a33528', background: '#f5f0e6', text: '#27241f' }],
    coverDefault: 'bingkai',
    sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'],
    galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true },
  },
};
