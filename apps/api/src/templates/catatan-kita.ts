import { basicPalettes } from './themes.js';

/** Static Basic offering. Optional sections are still unlocked by the existing entitlement system. */
export const CATATAN_KITA_TEMPLATE = {
  name: 'Basic Catatan Kita', category: 'klasik', tier: 'BASIC' as const, price: 20_000, includedWeeks: 4,
  layoutSchema: {
    theme: { preset: 'catatan-kita', motif: 'catatan-kita', fx: 'none', gate: 'none' },
    palettes: basicPalettes('catatan-kita').map(p => ({ ...p })),
    sections: ['cover', 'mempelai', 'tanggal_lokasi', 'galeri'],
    galeri: { maxPhotos: 4, maxVideos: 0 }, musik: { allowed: true },
  },
};
