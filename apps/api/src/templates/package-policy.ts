export const PACKAGE_PRICES = { BASIC: 20_000, STANDARD: 100_000, PREMIUM: 200_000 } as const;
export const STANDARD_SECTIONS = ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'];

/** Keep the design, artwork, palettes and sample photos; unlock Standard entitlements. */
export function standardLayout(raw: unknown) {
  const layout = structuredClone(raw) as Record<string, unknown>;
  return {
    ...layout,
    theme: { ...(layout.theme as object), fx: 'standard', gate: 'none' },
    sections: [...STANDARD_SECTIONS],
    galeri: { maxPhotos: 10, maxVideos: 0 },
  };
}

interface Offering {
  id: string; name: string; tier: 'BASIC' | 'STANDARD' | 'PREMIUM'; price: number;
  category: string; status: string; includedWeeks: number; layoutSchema: unknown;
  thumbnailUrl: string | null; artworkVersionId: string | null;
}

export function packageUpdatePlan(rows: Offering[]) {
  const designId = (row: Offering) => {
    const layout = row.layoutSchema as { theme?: { motif?: string; preset?: string } } | null;
    return layout?.theme?.motif ?? layout?.theme?.preset;
  };
  const prices = rows.filter(row => row.tier !== 'BASIC' && row.price !== PACKAGE_PRICES[row.tier])
    .map(row => ({ id: row.id, name: row.name, price: PACKAGE_PRICES[row.tier] }));
  const standards = [];
  const seen = new Set<string>();
  for (const row of rows) {
    const design = designId(row);
    if (row.tier !== 'BASIC' || row.status !== 'PUBLISHED' || !design) continue;
    if (rows.some(other => designId(other) === design && other.tier !== 'BASIC')) continue;
    if (seen.has(design)) throw new Error(`Multiple Basic-only templates for ${design}; resolve before migration`);
    seen.add(design);
    standards.push({
      id: `standard-${row.id}`, name: `Standard ${row.name.replace(/^Basic\s+/i, '')}`,
      tier: 'STANDARD' as const, price: PACKAGE_PRICES.STANDARD,
      category: row.category, status: 'PUBLISHED' as const, includedWeeks: row.includedWeeks,
      layoutSchema: standardLayout(row.layoutSchema), thumbnailUrl: row.thumbnailUrl,
      artworkVersionId: row.artworkVersionId, showOnHome: false,
    });
  }
  return { prices, standards };
}
