import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { normalizeLayout, validateInvitationData, withCoverLayouts } from './layout.js';
import { designAssetsSchema } from './design-assets.js';
import { assertPromoStaging, promoIdentity, promoPhotoKeys, promoSampleData, PROMO_DURATION_MS, PROMO_PROVIDER, CUSTOMER_ORDERS } from './promo-sample.js';

const environment = { APP_BASE_URL: 'https://staging.weddingletter.id', R2_BUCKET_NAME: 'weddingletter-staging', R2_PUBLIC_URL: 'https://media-staging.weddingletter.id', DATABASE_URL: 'postgres://example/weddingletter' };
describe('promotion samples', () => {
  it('requires staging app, database and storage, plus confirmation before writes', () => {
    expect(() => assertPromoStaging(environment, false)).not.toThrow();
    expect(() => assertPromoStaging(environment, true)).toThrow('confirm-staging');
    expect(() => assertPromoStaging(environment, true, 'staging.weddingletter.id')).not.toThrow();
    for (const override of [{ APP_BASE_URL: 'https://weddingletter.id' }, { R2_BUCKET_NAME: 'weddingletter-production' }, { DATABASE_URL: 'postgres://example/weddingletter_production' }, { R2_PUBLIC_URL: 'https://media.weddingletter.id' }]) {
      expect(() => assertPromoStaging({ ...environment, ...override }, false)).toThrow('staging');
    }
  });
  it('has deterministic per-template identities and an exact four-week lifetime', () => {
    expect(promoIdentity('a', 'Rustic', 'PREMIUM')).toEqual(promoIdentity('a', 'Rustic', 'PREMIUM'));
    expect(promoIdentity('a', 'rustic', 'STANDARD').slug).not.toBe(promoIdentity('b', 'rustic', 'STANDARD').slug);
    expect(PROMO_DURATION_MS).toBe(28 * 24 * 3600 * 1000);
    expect(CUSTOMER_ORDERS.OR).toContainEqual({ paymentProvider: null });
    expect(CUSTOMER_ORDERS.OR).toContainEqual({ paymentProvider: { not: PROMO_PROVIDER } });
  });
  it('generates valid complete data, a future Saturday, proper quotas and no usable bank account', () => {
    const layout = withCoverLayouts(normalizeLayout({ theme: { preset: 'rustic' }, sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp', 'amplop_digital', 'buku_tamu'], galeri: { maxPhotos: 2 } }), 'PREMIUM');
    const now = new Date('2026-12-07T10:00:00Z');
    const data = promoSampleData(layout, { cover: 'c', groom: 'g', bride: 'b', gallery1: 'p1', gallery2: 'p2', gallery3: 'p3' }, now);
    expect(data.galeri.foto).toEqual(['p1', 'p2']);
    const date = new Date(`${String(data.tanggal_lokasi.akad_tanggal)}:00Z`);
    expect(date.getUTCDay()).toBe(6);
    expect(date.getTime()).toBeGreaterThan(now.getTime());
    expect(date.getTime()).toBeLessThan(now.getTime() + PROMO_DURATION_MS);
    expect(data.amplop_digital.rekening_1).toContain('JANGAN TRANSFER');
    expect(() => validateInvitationData(layout.sections, layout, data)).not.toThrow();
  });
  it('does not unlock Standard or Premium sections for Basic', () => {
    const layout = normalizeLayout({ sections: ['cover', 'mempelai', 'tanggal_lokasi', 'galeri'] });
    const data = promoSampleData(layout, { cover: 'c', groom: 'g', bride: 'b' }, new Date());
    expect(data.cerita).toBeUndefined(); expect(data.amplop_digital).toBeUndefined();
  });
  it('uses each of the 17 manifest photo sets rather than an unrelated couple', async () => {
    const registry = JSON.parse(await readFile(new URL('../../../web/public/themes/static-design-assets.json', import.meta.url), 'utf8')) as { designs: Record<string, unknown> };
    expect(Object.keys(registry.designs)).toHaveLength(17);
    for (const [design, manifest] of Object.entries(registry.designs)) {
      const layout = normalizeLayout({ theme: { preset: design }, designAssets: designAssetsSchema.parse(manifest) });
      const photos = promoPhotoKeys(layout, { cover: 'wrong/couple.webp', groom: 'wrong/groom.webp', bride: 'wrong/bride.webp' }, environment.R2_PUBLIC_URL);
      expect(photos.cover).toContain(`templates/${design}/`);
      expect(photos.groom).toContain(`templates/${design}/`);
      expect(photos.bride).toContain(`templates/${design}/`);
    }
  });
  it('overrides global slots with cultural photos and rejects unuploaded/local references', () => {
    const layout = normalizeLayout({ samplePhotos: { cover: `${environment.R2_PUBLIC_URL}/samples/jawa/cover.webp` } });
    const globals = { cover: 'demo/cover.webp', groom: 'demo/groom.webp', bride: 'demo/bride.webp' };
    expect(promoPhotoKeys(layout, globals, environment.R2_PUBLIC_URL).cover).toBe('samples/jawa/cover.webp');
    layout.samplePhotos = { cover: '/samples/jawa/cover.webp' };
    expect(() => promoPhotoKeys(layout, globals, environment.R2_PUBLIC_URL)).toThrow('not published');
  });
});
