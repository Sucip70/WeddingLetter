import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { designAssetsSchema } from './design-assets.js';
import { normalizeLayout, toAuthoring } from './layout.js';
import { parseCatalogTemplate, resolveCatalog } from '../admin/catalog.js';

const registry = JSON.parse(readFileSync(new URL('../../../web/public/themes/static-design-assets.json', import.meta.url), 'utf8'));
describe('named design asset manifests', () => {
  it('validates 17 manifests, including shared assets: 147 references to 143 files', () => {
    expect(Object.keys(registry.designs)).toHaveLength(17);
    expect(Object.values(registry.designs).reduce((count: number, entry: any) => count + Object.keys(designAssetsSchema.parse(entry).assets).length, 0)).toBe(147);
    expect(new Set(Object.values(registry.designs).flatMap((entry: any) => Object.values(entry.assets).map((asset: any) => asset.url))).size).toBe(143);
  });
  it.each(Object.keys(registry.designs))('%s survives catalog URL resolution, normalization and admin round-trip', (id) => {
    const source = structuredClone(registry.designs[id]);
    for (const asset of Object.values(source.assets) as any[]) asset.url = `storage://${asset.storageKey}`;
    const keys = new Set<string>();
    const manifest = designAssetsSchema.parse(resolveCatalog(source, { publicUrl: key => `https://media.example/${key}` }, keys));
    expect(keys.size).toBe(Object.keys(manifest.assets).length);
    const template = parseCatalogTemplate({ name: id, category: 'klasik', tier: 'BASIC', price: 20000, includedWeeks: 4, status: 'PUBLISHED',
      layoutSchema: { theme: { preset: id, motif: id }, sections: ['cover', 'mempelai', 'tanggal_lokasi'], designAssets: manifest } });
    expect(normalizeLayout(template.layoutSchema, 'klasik').designAssets).toEqual(manifest);
    expect(toAuthoring(template.layoutSchema, 'klasik').designAssets).toEqual(manifest);
  });
  it('rejects mismatched design keys, traversal, unsafe URLs, and metadata fields', () => {
    const source = registry.designs['catatan-kita'];
    for (const patch of [
      { storageKey: 'templates/wrong-design/v1/image.webp' }, { url: 'source-asset://../../secret.webp' },
      { url: 'http://insecure.example/image.webp' }, { url: 'https://user:password@example.com/image.webp' },
      { url: 'https://example.com/image.webp")' }, { sha256: 'invalid' }, { arbitrary: true },
    ]) {
      const input = structuredClone(source);
      const id = Object.keys(input.assets)[0];
      Object.assign(input.assets[id], patch);
      expect(designAssetsSchema.safeParse(input).success).toBe(false);
    }
    expect(() => normalizeLayout({ theme: { preset: 'floral', motif: 'floral' }, designAssets: source }, 'klasik')).toThrow('does not match');
  });
  it('does not add manifests to unrelated legacy layouts', () => {
    expect(normalizeLayout({ theme: { preset: 'rustic' } }, 'klasik').designAssets).toBeUndefined();
  });
});
