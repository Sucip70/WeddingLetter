import { normalizeLayout, withCoverLayouts } from './layout.js';
import { SISI_A_SISI_B_TEMPLATE as template } from './sisi-a-sisi-b.js';
import { availableCoverLayouts } from './cover-layouts.js';

describe('Sisi A, Sisi B', () => {
  it('matches the Rp75k Standard package without Premium extras', () => {
    expect(template).toMatchObject({ tier: 'STANDARD', price: 100_000, includedWeeks: 4 });
    const layout = withCoverLayouts(normalizeLayout(template.layoutSchema), 'STANDARD');
    expect(layout.theme).toMatchObject({ motif: 'sisi-a-sisi-b', gate: 'none', fx: 'standard', primary: '#272422' });
    expect(layout.sections.map(s => s.id)).toEqual(['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp']);
    expect(layout.galeri).toMatchObject({ maxPhotos: 10, maxVideos: 0 });
    expect(layout.coverDefault).toBe('bingkai');
    expect(layout.coverLayouts).toEqual(['ornamen', 'penuh', 'bingkai', 'berdua', 'terbagi']);
    expect(availableCoverLayouts('BASIC', 'sisi-a-sisi-b')).toEqual([]);
    expect(layout.sections.find(s => s.id === 'cover')?.fields.some(f => f.key === 'foto')).toBe(true);
  });
});
