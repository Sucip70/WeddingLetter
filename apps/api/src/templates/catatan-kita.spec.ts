import { CATATAN_KITA_TEMPLATE as template } from './catatan-kita.js';
import { normalizeLayout, withCoverLayouts } from './layout.js';
import { BASIC_STANDARD_DESIGN_IDS } from './themes.js';

describe('Catatan Kita Basic', () => {
  it('is a standalone Rp20k static offering, without changing paid section entitlements', () => {
    expect(template).toMatchObject({ price: 20_000, tier: 'BASIC', includedWeeks: 4 });
    expect(BASIC_STANDARD_DESIGN_IDS).toContain('catatan-kita');
    const layout = withCoverLayouts(normalizeLayout(template.layoutSchema), 'BASIC');
    expect(layout.theme).toMatchObject({ preset: 'catatan-kita', fx: 'none', gate: 'none', primary: '#234e7b' });
    expect(layout.sections.map(s => s.id)).toEqual(['cover', 'mempelai', 'tanggal_lokasi', 'galeri']);
    expect(layout.coverLayouts).toEqual([]);
    expect(layout.sections.find(s => s.id === 'cover')?.fields.some(f => f.key === 'foto')).toBe(true);
  });
});
