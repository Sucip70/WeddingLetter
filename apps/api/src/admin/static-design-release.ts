import { catalogEntrySchema, resolveCatalog } from './catalog.js';
import type { z } from 'zod';

type Entry = z.infer<typeof catalogEntrySchema>;
interface Asset { key: string; file?: string; sourceKey?: string; sizeBytes: number; contentType: string; sha256: string }
interface Packet { schemaVersion: 1; entries: Entry[]; assets: Asset[]; localFiles: { file: string; sha256: string }[] }

/** Select the new designs and actual dependencies, never the rest of the catalog. */
export function staticDesignRelease(packet: Packet, designIds: string[]): Packet {
  if (!designIds.length || new Set(designIds).size !== designIds.length) throw new Error('Release design IDs must be nonempty and unique');
  const selected = new Set(designIds);
  const seen = new Set<string>();
  const offerings = new Set<string>();
  const templates = packet.entries.filter(entry => {
    if (entry.kind !== 'template') return false;
    const layout = entry.data.layoutSchema as { theme?: { motif?: string; preset?: string }; designAssets?: { designId?: string } } | undefined;
    const id = layout?.theme?.motif ?? layout?.theme?.preset;
    if (!id || !selected.has(id)) return false;
    const offering = `${id}:${String(entry.data.tier)}`;
    if (offerings.has(offering)) throw new Error(`Multiple template rows for ${offering}; review release scope manually`);
    offerings.add(offering);
    if (entry.data.status !== 'PUBLISHED') throw new Error(`Release template is not published locally: ${id}`);
    if (layout?.designAssets?.designId !== id) throw new Error(`Release template lacks its integrated manifest: ${id}`);
    seen.add(id);
    return true;
  });
  const missing = designIds.filter(id => !seen.has(id));
  if (missing.length) throw new Error(`Release designs missing from source catalog: ${missing.join(', ')}`);
  return catalogDependencyPacket(packet, templates);
}

/** Keep only the selected entries and the media/music they actually reference. */
export function catalogDependencyPacket(packet: Packet, templates: Entry[]): Packet {
  const musicIds = new Set<string>();
  for (const template of templates) {
    const layout = template.data.layoutSchema as { musik?: { presets?: { id?: string }[] } };
    for (const preset of layout.musik?.presets ?? []) if (preset.id) musicIds.add(preset.id.replace(/^preset:/, ''));
  }
  const dependencies = packet.entries.filter(entry => entry.kind === 'musicTrack' && musicIds.has(entry.id));
  const entries = [...dependencies, ...templates];
  const keys = new Set<string>();
  for (const entry of entries) {
    resolveCatalog(entry.data, { publicUrl: key => `https://release.invalid/${key}` }, keys);
    if (entry.kind === 'musicTrack') keys.add(String(entry.data.storageKey));
  }
  const assets = packet.assets.filter(asset => keys.has(asset.key));
  const found = new Set(assets.map(asset => asset.key));
  for (const key of keys) if (!found.has(key)) throw new Error(`Release asset missing from inventory: ${key}`);
  // Retirement is a separate operation. No global demo-photo or add-on changes.
  return { schemaVersion: 1, entries, assets, localFiles: [] };
}
