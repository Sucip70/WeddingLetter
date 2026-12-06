import { describe, expect, it } from 'vitest';
import { PACKAGE_PRICES, packageUpdatePlan, standardLayout } from './package-policy.js';
import { normalizeLayout, withCoverLayouts } from './layout.js';

const basic = (id = 'basic', design = 'catatan-kita') => ({
  id, name: 'Basic Catatan Kita', tier: 'BASIC' as const, price: 20_000,
  status: 'PUBLISHED', category: 'klasik', includedWeeks: 4, thumbnailUrl: null, artworkVersionId: null,
  layoutSchema: { theme: { preset: design, motif: design, fx: 'none', gate: 'none' },
    sections: ['cover', 'mempelai', 'tanggal_lokasi', 'galeri'], galeri: { maxPhotos: 4, maxVideos: 0 },
    samplePhotos: { cover: 'https://media.example/couple.webp' }, musik: { allowed: true } },
});

describe('package upgrade policy', () => {
  it('retains Basic, adds a distinct Standard ID, and keeps design-specific data intact', () => {
    const row = basic();
    const before = structuredClone(row);
    const plan = packageUpdatePlan([row]);
    expect(plan.prices).toEqual([]);
    expect(plan.standards[0]).toMatchObject({ id: 'standard-basic', tier: 'STANDARD', price: 100_000, showOnHome: false,
      layoutSchema: { samplePhotos: row.layoutSchema.samplePhotos, theme: { motif: 'catatan-kita', fx: 'standard', gate: 'none' }, galeri: { maxPhotos: 10, maxVideos: 0 } } });
    const layout = withCoverLayouts(normalizeLayout(plan.standards[0].layoutSchema), 'STANDARD');
    expect(layout.sections.map(s => s.id)).toEqual(expect.arrayContaining(['cerita', 'rsvp', 'countdown']));
    expect(layout.coverLayouts).toEqual([]); // Preserve the signature cover rather than advertising unsupported layouts.
    expect(row).toEqual(before);
  });
  it('changes only catalog prices and is idempotent, including preexisting custom prices', () => {
    const rows = [basic(), { ...basic('standard'), tier: 'STANDARD' as const, price: 75_000 }, { ...basic('premium', 'rustic'), tier: 'PREMIUM' as const, price: 150_000 }];
    const plan = packageUpdatePlan(rows);
    expect(plan.prices.map(p => p.price)).toEqual([100_000, 200_000]);
    expect(plan.standards).toEqual([]);
    expect(packageUpdatePlan(rows.map(r => ({ ...r, price: PACKAGE_PRICES[r.tier] })))).toEqual({ prices: [], standards: [] });
  });
  it('skips drafts and any design already offering another tier, and rejects ambiguous Basic duplicates', () => {
    expect(packageUpdatePlan([{ ...basic(), status: 'DRAFT' }]).standards).toEqual([]);
    expect(() => packageUpdatePlan([basic(), basic('duplicate')])).toThrow('Multiple Basic-only');
  });
  it('does not share nested objects with the original Basic layout', () => {
    const raw = basic().layoutSchema;
    const result = standardLayout(raw);
    expect(result.samplePhotos).not.toBe(raw.samplePhotos);
    expect(raw.galeri.maxPhotos).toBe(4);
  });
});
