import { normalizeLayout, withCoverLayouts } from './layout.js';
import { STARRY_NIGHT_TEMPLATE as template } from './starry-night.js';
import { availableCoverLayouts } from './cover-layouts.js';

describe('Starry Night', () => {
  it('matches the Rp75k Standard package without Premium extras', () => {
    expect(template).toMatchObject({ tier: 'STANDARD', price: 100_000, includedWeeks: 4 });
    const layout = withCoverLayouts(normalizeLayout(template.layoutSchema), 'STANDARD');
    expect(layout.theme).toMatchObject({ motif: 'starry-night', gate: 'none', fx: 'standard', primary: '#111e39' });
    expect(layout.sections.map(s => s.id)).toEqual(['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp']);
    expect(layout.galeri).toMatchObject({ maxPhotos: 10, maxVideos: 0 });
    expect(layout.coverDefault).toBe('bingkai');
    expect(layout.coverLayouts).toEqual(['ornamen', 'penuh', 'bingkai', 'berdua', 'terbagi']);
    expect(availableCoverLayouts('BASIC', 'starry-night')).toEqual([]);
    expect(layout.sections.find(s => s.id === 'cover')?.fields.some(f => f.key === 'foto')).toBe(true);
  });
});


