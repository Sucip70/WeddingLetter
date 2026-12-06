import { basicPalettes } from './themes.js';

export const SEPUCUK_CERITA_TEMPLATE = {
  name: 'Basic Sepucuk Cerita', category: 'klasik', tier: 'BASIC' as const, price: 20_000, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'sepucuk-cerita', motif: 'sepucuk-cerita', fx: 'none', gate: 'none' },
    palettes: basicPalettes('sepucuk-cerita').map(p => ({ ...p })),
    sections: ['cover', 'mempelai', 'tanggal_lokasi', 'galeri'],
    galeri: { maxPhotos: 4, maxVideos: 0 }, musik: { allowed: true },
  },
};
