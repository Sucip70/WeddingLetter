import { normalizeLayout, withCoverLayouts } from './layout.js';
import { SEPUCUK_CERITA_TEMPLATE as template } from './sepucuk-cerita.js';
import { BASIC_STANDARD_DESIGN_IDS } from './themes.js';

describe('Sepucuk Cerita', () => {
  it('registers a separate Rp20k static Basic design without extra paid features', () => {
    expect(template).toMatchObject({ price: 20_000, tier: 'BASIC', includedWeeks: 4 });
    const layout = withCoverLayouts(normalizeLayout(template.layoutSchema), 'BASIC');
    expect(BASIC_STANDARD_DESIGN_IDS).toContain('sepucuk-cerita');
    expect(layout.theme).toMatchObject({ preset: 'sepucuk-cerita', motif: 'sepucuk-cerita', fx: 'none', gate: 'none', primary: '#586845' });
    expect(layout.sections.map(s => s.id)).toEqual(['cover', 'mempelai', 'tanggal_lokasi', 'galeri']);
    expect(layout.coverLayouts).toEqual([]);
    expect(layout.sections.find(s => s.id === 'cover')?.fields.some(f => f.key === 'foto')).toBe(true);
  });
});
