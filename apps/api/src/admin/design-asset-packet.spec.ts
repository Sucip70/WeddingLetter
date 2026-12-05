import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { createDesignAssetPacket } from './design-asset-packet.js';
import { assertPublisherSourceSeparation } from './publisher-target.js';

describe('asset-only migration packet', () => {
  it('contains only the 147 validated local objects and no database changes or retirement inventory', async () => {
    const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
    const packet = await createDesignAssetPacket(root);
    expect(packet.assets).toHaveLength(147);
    expect(new Set(packet.assets.map(asset => asset.file)).size).toBe(143);
    expect(packet.entries).toEqual([]);
    expect(packet.localFiles).toEqual([]);
    expect(packet.assets.every(asset => asset.file.startsWith('apps/web/src/components/invitation/assets/'))).toBe(true);
  });
  it('permits a development bucket to receive only a local-file-only asset packet', () => {
    expect(() => assertPublisherSourceSeparation('development', true, true)).not.toThrow();
    expect(() => assertPublisherSourceSeparation('development', true, false)).toThrow();
    expect(() => assertPublisherSourceSeparation('staging', true, true)).toThrow();
    expect(() => assertPublisherSourceSeparation('production', true, true)).toThrow();
    expect(() => assertPublisherSourceSeparation('production', false, false)).not.toThrow();
  });
});
