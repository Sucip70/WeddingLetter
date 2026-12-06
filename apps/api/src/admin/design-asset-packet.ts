import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { z } from 'zod';
import { designAssetsSchema } from '../templates/design-assets.js';

export async function createDesignAssetPacket(root: string) {
  const registry = z.object({ schemaVersion: z.literal(1), designs: z.record(z.string(), designAssetsSchema) })
    .parse(JSON.parse(await readFile(path.join(root, 'apps/web/public/themes/static-design-assets.json'), 'utf8')));
  const directory = path.join(root, 'apps/web/src/components/invitation/assets');
  const assets = [];
  const keys = new Set<string>();
  for (const manifest of Object.values(registry.designs)) {
    for (const source of Object.values(manifest.assets)) {
      if (!source.url.startsWith('source-asset://')) throw new Error('Asset-only preparation requires the local source registry');
      const file = path.resolve(directory, source.url.slice('source-asset://'.length));
      if (!file.startsWith(`${directory}${path.sep}`)) throw new Error('Source asset escapes approved directory');
      const body = await readFile(file);
      const digest = createHash('sha256').update(body).digest('hex');
      if (digest !== source.sha256 || body.length !== source.sizeBytes) throw new Error(`Asset changed: ${source.url}; regenerate manifests first`);
      if (keys.has(source.storageKey)) throw new Error(`Duplicate storage key: ${source.storageKey}`);
      keys.add(source.storageKey);
      assets.push({ key: source.storageKey, file: path.relative(root, file).replaceAll('\\', '/'), sizeBytes: body.length, contentType: source.contentType, sha256: digest });
    }
  }
  if (!assets.length) throw new Error('Design asset registry is empty');
  // Deliberately no catalog entries or retirement inventory. This packet cannot
  // update template settings, users, orders, invitations, or remove source files.
  return { schemaVersion: 1 as const, assets, entries: [], localFiles: [] };
}
