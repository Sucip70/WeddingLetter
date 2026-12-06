import { normalizeLayout, withCoverLayouts } from './layout.js';
import { COFFEE_BOOKS_TEMPLATE as template } from './coffee-books.js';
import { availableCoverLayouts } from './cover-layouts.js';

describe('Coffee & Books', () => {
  it('matches the Rp75k Standard package without Premium extras', () => {
    expect(template).toMatchObject({ tier: 'STANDARD', price: 100_000, includedWeeks: 4 });
    const layout = withCoverLayouts(normalizeLayout(template.layoutSchema), 'STANDARD');
    expect(layout.theme).toMatchObject({ motif: 'coffee-books', gate: 'none', fx: 'standard', primary: '#3b2923' });
    expect(layout.sections.map(s => s.id)).toEqual(['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp']);
    expect(layout.galeri).toMatchObject({ maxPhotos: 10, maxVideos: 0 });
    expect(layout.coverDefault).toBe('bingkai');
    expect(layout.coverLayouts).toEqual(['ornamen', 'penuh', 'bingkai', 'berdua', 'terbagi']);
    expect(availableCoverLayouts('BASIC', 'coffee-books')).toEqual([]);
    expect(layout.sections.find(s => s.id === 'cover')?.fields.some(f => f.key === 'foto')).toBe(true);
  });
});



