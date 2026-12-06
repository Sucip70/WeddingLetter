import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
import { CatalogOrderEditor, moveCatalogItem } from './catalog-order-editor';
const items = [
  { key: 'a', name: 'Tema A', group: 'klasik', templateIds: ['a-basic', 'a-premium'] },
  { key: 'b', name: 'Tema B', group: 'suku', templateIds: ['b'] },
];
describe('catalog order controls', () => {
  it('moves whole themes without changing their package IDs or the original list', () => {
    const moved = moveCatalogItem(items, 1, -1);
    expect(moved.map(item => item.key)).toEqual(['b', 'a']);
    expect(moved.flatMap(item => item.templateIds)).toEqual(['b', 'a-basic', 'a-premium']);
    expect(items.map(item => item.key)).toEqual(['a', 'b']);
    expect(moveCatalogItem(items, 0, -1)).toBe(items);
    expect(moveCatalogItem(items, 1, 1)).toBe(items);
  });
  it('exposes accessible move/save controls and handles an empty catalog', () => {
    const html = renderToStaticMarkup(createElement(CatalogOrderEditor, { initial: items }));
    for (const label of ['Naikkan Tema A', 'Turunkan Tema B', 'Simpan urutan katalog', '2 paket']) expect(html).toContain(label);
    expect(renderToStaticMarkup(createElement(CatalogOrderEditor, { initial: [] }))).toContain('Belum ada template');
  });
});
