import { normalizeLayout, withCoverLayouts } from './layout.js';
import { SATU_FREKUENSI_TEMPLATE as template } from './satu-frekuensi.js';
import { BASIC_STANDARD_DESIGN_IDS } from './themes.js';

describe('Satu Frekuensi', () => {
  it('registers a separate static Rp20k Basic template without unlocking optional features', () => {
    expect(template).toMatchObject({ price: 20_000, tier: 'BASIC', includedWeeks: 4 });
    const layout = withCoverLayouts(normalizeLayout(template.layoutSchema), 'BASIC');
    expect(BASIC_STANDARD_DESIGN_IDS).toContain('satu-frekuensi');
    expect(layout.theme).toMatchObject({ motif: 'satu-frekuensi', fx: 'none', gate: 'none', primary: '#78152e' });
    expect(layout.sections.map(s => s.id)).toEqual(['cover', 'mempelai', 'tanggal_lokasi', 'galeri']);
    expect(layout.coverLayouts).toEqual([]);
    expect(layout.galeri).toMatchObject({ maxPhotos: 4, maxVideos: 0 });
    expect(layout.sections.find(s => s.id === 'cover')?.fields.some(f => f.key === 'foto')).toBe(true);
  });
});
