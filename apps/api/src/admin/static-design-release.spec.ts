import { describe, expect, it } from 'vitest';
import { staticDesignRelease } from './static-design-release.js';

const asset = (key: string) => ({ key, file: `public/${key}`, sizeBytes: 1, contentType: 'image/webp', sha256: 'a'.repeat(64) });
function fixture() {
  return { schemaVersion: 1 as const, localFiles: [{ file: 'old.webp', sha256: 'a'.repeat(64) }], assets: [asset('new/paper.webp'), asset('old/paper.webp'), asset('music/song.mp3')], entries: [
    { kind: 'template' as const, id: 'new-id', data: { status: 'PUBLISHED', layoutSchema: { theme: { motif: 'new-design' }, designAssets: { designId: 'new-design', assets: { paper: { url: 'storage://new/paper.webp' } } } } } },
    { kind: 'template' as const, id: 'old-id', data: { layoutSchema: { theme: { motif: 'old-design' } } } },
    { kind: 'demoPhoto' as const, id: 'groom', data: { storageKey: 'old/paper.webp' } },
    { kind: 'addOn' as const, id: 'addon', data: {} },
    { kind: 'musicTrack' as const, id: 'song', data: { storageKey: 'music/song.mp3' } },
  ] };
}
describe('scoped static design release', () => {
  it('includes only selected templates and referenced assets, leaving the source packet untouched', () => {
    const source = fixture();
    const result = staticDesignRelease(source, ['new-design']);
    expect(result.entries.map(entry => entry.id)).toEqual(['new-id']);
    expect(result.assets.map(entry => entry.key)).toEqual(['new/paper.webp']);
    expect(result.localFiles).toEqual([]);
    expect(source.entries).toHaveLength(5);
  });
  it('includes an explicitly referenced music dependency before the template', () => {
    const source = fixture();
    Object.assign(source.entries[0].data.layoutSchema!, { musik: { presets: [{ id: 'preset:song' }] } });
    const result = staticDesignRelease(source, ['new-design']);
    expect(result.entries.map(entry => entry.id)).toEqual(['song', 'new-id']);
    expect(result.assets.map(entry => entry.key)).toEqual(['new/paper.webp', 'music/song.mp3']);
  });
  it('allows multiple distinct tiers of the same design', () => {
    const source = fixture();
    Object.assign(source.entries[0].data, { tier: 'BASIC' });
    source.entries.push({ ...source.entries[0], id: 'standard-id', data: { ...source.entries[0].data, tier: 'STANDARD' } });
    expect(staticDesignRelease(source, ['new-design']).entries.map(row => row.id)).toEqual(['new-id', 'standard-id']);
  });
  it('refuses missing or duplicate design rows and incomplete inventories', () => {
    expect(() => staticDesignRelease(fixture(), ['missing'])).toThrow('missing from source');
    const duplicate = fixture(); duplicate.entries.push(duplicate.entries[0]);
    expect(() => staticDesignRelease(duplicate, ['new-design'])).toThrow('Multiple template');
    const incomplete = fixture(); incomplete.assets = [];
    expect(() => staticDesignRelease(incomplete, ['new-design'])).toThrow('missing from inventory');
  });
});
