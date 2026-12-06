import { describe, expect, it } from 'vitest';
import { groupByDesign, homeShowcase } from './catalog';
import type { Template, ThemeGroup } from './types';

const row = (design: string, options: Partial<Template> = {}, group: ThemeGroup = 'klasik'): Template => ({
  id: design, name: design, category: group, tier: 'STANDARD', price: 75000, includedWeeks: 4,
  status: 'PUBLISHED', thumbnailUrl: null, design: { id: design, name: design, group, blurb: '' },
  layout: {} as Template['layout'], ...options,
});

describe('catalog display positions', () => {
  it('honors explicit positions across categories and swaps, independent of input timestamps/order', () => {
    const input = [row('marigold', { catalogOrder: 2 }), row('satin-serenade', { catalogOrder: 1 }), row('jawa', { catalogOrder: 0 }, 'suku')];
    for (const rows of [input, [...input].reverse()]) expect(groupByDesign(rows).map(e => e.key)).toEqual(['jawa', 'satin-serenade', 'marigold']);
  });
  it('uses the lowest published package position, stable tie keys, and leaves unranked themes last', () => {
    const input = [row('unranked'), row('b', { catalogOrder: 3 }), row('a', { catalogOrder: 3 }), row('b', { id: 'b-premium', tier: 'PREMIUM', price: 150000, catalogOrder: 0 })];
    expect(groupByDesign(input).map(e => e.key)).toEqual(['b', 'a', 'unranked']);
    expect(groupByDesign([row('b', { catalogOrder: 3 }), row('a', { catalogOrder: 3 })]).map(e => e.key)).toEqual(['a', 'b']);
  });
  it('swaps only Satin/Marigold and Pita/Hortensia, keeping design data and other slots intact', () => {
    const input = ['rustic', 'hortensia', 'marigold', 'wisteria', 'pita-merah', 'satin-serenade'].map(id => row(id));
    const result = groupByDesign(input);
    expect(result.map(e => e.key)).toEqual(['rustic', 'pita-merah', 'satin-serenade', 'wisteria', 'hortensia', 'marigold']);
    for (const entry of result) expect(entry.rows[0]).toBe(input.find(t => t.id === entry.key));
    expect(input.map(t => t.id)).toEqual(['rustic', 'hortensia', 'marigold', 'wisteria', 'pita-merah', 'satin-serenade']);
  });
  it('preserves tier grouping, cheapest-first pricing and category boundaries', () => {
    const input = [row('jawa', {}, 'suku'), row('hortensia', { price: 150000, tier: 'PREMIUM' }), row('pita-merah'), row('hortensia', { id: 'hortensia-standard' })];
    const result = groupByDesign(input);
    expect(result.map(e => e.key)).toEqual(['pita-merah', 'hortensia', 'jawa']);
    expect(result[1].rows.map(t => t.price)).toEqual([75000, 150000]);
  });
  it('does not move absent pairs, add templates, or cross categories', () => {
    expect(groupByDesign([row('rustic'), row('satin-serenade')]).map(e => e.key)).toEqual(['rustic', 'satin-serenade']);
    expect(groupByDesign([row('marigold', {}, 'musim'), row('satin-serenade')]).map(e => e.key)).toEqual(['satin-serenade', 'marigold']);
    expect(groupByDesign([])).toEqual([]);
  });
  it('keeps the separately configured homepage showcase order', () => {
    expect(homeShowcase([
      row('marigold', { showOnHome: true, homeOrder: 1 }),
      row('satin-serenade', { showOnHome: true, homeOrder: 2 }),
    ]).map(e => e.key)).toEqual(['marigold', 'satin-serenade']);
  });
});
