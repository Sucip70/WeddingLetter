import { basicPalettes } from './themes.js';

export const SATU_FREKUENSI_TEMPLATE = {
  name: 'Basic Satu Frekuensi', category: 'klasik', tier: 'BASIC' as const, price: 20_000, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'satu-frekuensi', motif: 'satu-frekuensi', fx: 'none', gate: 'none' },
    palettes: basicPalettes('satu-frekuensi').map(p => ({ ...p })),
    sections: ['cover', 'mempelai', 'tanggal_lokasi', 'galeri'],
    galeri: { maxPhotos: 4, maxVideos: 0 }, musik: { allowed: true },
  },
};
