// Generated cloud-only regression coverage for all seventeen source-backed designs.
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import registry from '../../../public/themes/static-design-assets.json';
import { TemplateAssetsProvider } from './template-assets';
import { bundledDesignAssets } from './bundled-design-assets.generated';
import { createTemplateAssetResolver } from '../../lib/design-assets';
import { resolveTemplateSamplePhotos } from '../../lib/template-sample-photos';
import type { DesignAssets, Theme } from '../../lib/types';
import { CatatanCover } from './catatan-kita';
import { SepucukCover } from './sepucuk-cerita';
import { FrekuensiCover } from './satu-frekuensi';
import { SimpulCover } from './simpul-bahagia';
import { RuangCover } from './ruang-temu';
import { StarryCover } from './starry-night';
import { CoffeeCover } from './coffee-books';
import { FairyCover } from './fairytale';
import { SenjaCover } from './taman-senja';
import { MejaCover } from './meja-kita';
import { BeritaCover } from './berita-bahagia';
import { TujuanCover } from './satu-tujuan';
import { SisiCover } from './sisi-a-sisi-b';
import { SketsaCover } from './sketsa-janji';
import { RendaCover } from './renda-hening';
import { PitaCover } from './pita-merah';
import { SatinCover } from './satin-serenade';
vi.mock('./assets/catatan-arrow.webp', () => ({ default: { src: '/bundled/catatan-arrow.webp' } }));
vi.mock('./assets/catatan-camera.webp', () => ({ default: { src: '/bundled/catatan-camera.webp' } }));
vi.mock('./assets/catatan-clip.webp', () => ({ default: { src: '/bundled/catatan-clip.webp' } }));
vi.mock('./assets/catatan-demo-bride.webp', () => ({ default: { src: '/bundled/catatan-demo-bride.webp' } }));
vi.mock('./assets/catatan-demo-closing.webp', () => ({ default: { src: '/bundled/catatan-demo-closing.webp' } }));
vi.mock('./assets/catatan-demo-cover.webp', () => ({ default: { src: '/bundled/catatan-demo-cover.webp' } }));
vi.mock('./assets/catatan-demo-groom.webp', () => ({ default: { src: '/bundled/catatan-demo-groom.webp' } }));
vi.mock('./assets/catatan-demo-memory.webp', () => ({ default: { src: '/bundled/catatan-demo-memory.webp' } }));
vi.mock('./assets/catatan-heart.webp', () => ({ default: { src: '/bundled/catatan-heart.webp' } }));
vi.mock('./assets/catatan-hearts.webp', () => ({ default: { src: '/bundled/catatan-hearts.webp' } }));
vi.mock('./assets/catatan-note.webp', () => ({ default: { src: '/bundled/catatan-note.webp' } }));
vi.mock('./assets/catatan-paper.webp', () => ({ default: { src: '/bundled/catatan-paper.webp' } }));
vi.mock('./assets/catatan-rays.webp', () => ({ default: { src: '/bundled/catatan-rays.webp' } }));
vi.mock('./assets/catatan-tape-blue.webp', () => ({ default: { src: '/bundled/catatan-tape-blue.webp' } }));
vi.mock('./assets/catatan-tape-gold.webp', () => ({ default: { src: '/bundled/catatan-tape-gold.webp' } }));
vi.mock('./assets/catatan-underline.webp', () => ({ default: { src: '/bundled/catatan-underline.webp' } }));
vi.mock('./assets/sepucuk-demo-bride.webp', () => ({ default: { src: '/bundled/sepucuk-demo-bride.webp' } }));
vi.mock('./assets/sepucuk-demo-cover.webp', () => ({ default: { src: '/bundled/sepucuk-demo-cover.webp' } }));
vi.mock('./assets/sepucuk-demo-gallery.webp', () => ({ default: { src: '/bundled/sepucuk-demo-gallery.webp' } }));
vi.mock('./assets/sepucuk-demo-groom.webp', () => ({ default: { src: '/bundled/sepucuk-demo-groom.webp' } }));
vi.mock('./assets/sepucuk-flourish.webp', () => ({ default: { src: '/bundled/sepucuk-flourish.webp' } }));
vi.mock('./assets/sepucuk-paper.webp', () => ({ default: { src: '/bundled/sepucuk-paper.webp' } }));
vi.mock('./assets/sepucuk-stamp-botanical.webp', () => ({ default: { src: '/bundled/sepucuk-stamp-botanical.webp' } }));
vi.mock('./assets/sepucuk-stamp-date.webp', () => ({ default: { src: '/bundled/sepucuk-stamp-date.webp' } }));
vi.mock('./assets/sepucuk-stamp-heart.webp', () => ({ default: { src: '/bundled/sepucuk-stamp-heart.webp' } }));
vi.mock('./assets/sepucuk-waves-rust.webp', () => ({ default: { src: '/bundled/sepucuk-waves-rust.webp' } }));
vi.mock('./assets/sepucuk-waves-sage.webp', () => ({ default: { src: '/bundled/sepucuk-waves-sage.webp' } }));
vi.mock('./assets/frekuensi-demo-1.webp', () => ({ default: { src: '/bundled/frekuensi-demo-1.webp' } }));
vi.mock('./assets/frekuensi-demo-2.webp', () => ({ default: { src: '/bundled/frekuensi-demo-2.webp' } }));
vi.mock('./assets/frekuensi-demo-3.webp', () => ({ default: { src: '/bundled/frekuensi-demo-3.webp' } }));
vi.mock('./assets/frekuensi-demo-4.webp', () => ({ default: { src: '/bundled/frekuensi-demo-4.webp' } }));
vi.mock('./assets/frekuensi-demo-5.webp', () => ({ default: { src: '/bundled/frekuensi-demo-5.webp' } }));
vi.mock('./assets/frekuensi-demo-bride.webp', () => ({ default: { src: '/bundled/frekuensi-demo-bride.webp' } }));
vi.mock('./assets/frekuensi-demo-groom.webp', () => ({ default: { src: '/bundled/frekuensi-demo-groom.webp' } }));
vi.mock('./assets/frekuensi-hearts.webp', () => ({ default: { src: '/bundled/frekuensi-hearts.webp' } }));
vi.mock('./assets/frekuensi-star.webp', () => ({ default: { src: '/bundled/frekuensi-star.webp' } }));
vi.mock('./assets/frekuensi-underline.webp', () => ({ default: { src: '/bundled/frekuensi-underline.webp' } }));
vi.mock('./assets/simpul-bow.webp', () => ({ default: { src: '/bundled/simpul-bow.webp' } }));
vi.mock('./assets/simpul-demo-bride.webp', () => ({ default: { src: '/bundled/simpul-demo-bride.webp' } }));
vi.mock('./assets/simpul-demo-cover.webp', () => ({ default: { src: '/bundled/simpul-demo-cover.webp' } }));
vi.mock('./assets/simpul-demo-groom.webp', () => ({ default: { src: '/bundled/simpul-demo-groom.webp' } }));
vi.mock('./assets/simpul-demo-memory.webp', () => ({ default: { src: '/bundled/simpul-demo-memory.webp' } }));
vi.mock('./assets/simpul-divider.webp', () => ({ default: { src: '/bundled/simpul-divider.webp' } }));
vi.mock('./assets/simpul-flowers.webp', () => ({ default: { src: '/bundled/simpul-flowers.webp' } }));
vi.mock('./assets/simpul-ribbon.webp', () => ({ default: { src: '/bundled/simpul-ribbon.webp' } }));
vi.mock('./assets/simpul-stem.webp', () => ({ default: { src: '/bundled/simpul-stem.webp' } }));
vi.mock('./assets/ruang-demo-bride.webp', () => ({ default: { src: '/bundled/ruang-demo-bride.webp' } }));
vi.mock('./assets/ruang-demo-cover.webp', () => ({ default: { src: '/bundled/ruang-demo-cover.webp' } }));
vi.mock('./assets/ruang-demo-groom.webp', () => ({ default: { src: '/bundled/ruang-demo-groom.webp' } }));
vi.mock('./assets/ruang-demo-memory.webp', () => ({ default: { src: '/bundled/ruang-demo-memory.webp' } }));
vi.mock('./assets/starry-demo-bride.webp', () => ({ default: { src: '/bundled/starry-demo-bride.webp' } }));
vi.mock('./assets/starry-demo-cover.webp', () => ({ default: { src: '/bundled/starry-demo-cover.webp' } }));
vi.mock('./assets/starry-demo-groom.webp', () => ({ default: { src: '/bundled/starry-demo-groom.webp' } }));
vi.mock('./assets/starry-demo-memory.webp', () => ({ default: { src: '/bundled/starry-demo-memory.webp' } }));
vi.mock('./assets/starry-navy.webp', () => ({ default: { src: '/bundled/starry-navy.webp' } }));
vi.mock('./assets/starry-orbit.webp', () => ({ default: { src: '/bundled/starry-orbit.webp' } }));
vi.mock('./assets/coffee-books.webp', () => ({ default: { src: '/bundled/coffee-books.webp' } }));
vi.mock('./assets/coffee-cloth.webp', () => ({ default: { src: '/bundled/coffee-cloth.webp' } }));
vi.mock('./assets/coffee-cup.webp', () => ({ default: { src: '/bundled/coffee-cup.webp' } }));
vi.mock('./assets/coffee-demo-bride.webp', () => ({ default: { src: '/bundled/coffee-demo-bride.webp' } }));
vi.mock('./assets/coffee-demo-closing.webp', () => ({ default: { src: '/bundled/coffee-demo-closing.webp' } }));
vi.mock('./assets/coffee-demo-conversation.webp', () => ({ default: { src: '/bundled/coffee-demo-conversation.webp' } }));
vi.mock('./assets/coffee-demo-cover.webp', () => ({ default: { src: '/bundled/coffee-demo-cover.webp' } }));
vi.mock('./assets/coffee-demo-groom.webp', () => ({ default: { src: '/bundled/coffee-demo-groom.webp' } }));
vi.mock('./assets/coffee-demo-memory.webp', () => ({ default: { src: '/bundled/coffee-demo-memory.webp' } }));
vi.mock('./assets/fairy-bridge.webp', () => ({ default: { src: '/bundled/fairy-bridge.webp' } }));
vi.mock('./assets/fairy-demo-bride.webp', () => ({ default: { src: '/bundled/fairy-demo-bride.webp' } }));
vi.mock('./assets/fairy-demo-closing.webp', () => ({ default: { src: '/bundled/fairy-demo-closing.webp' } }));
vi.mock('./assets/fairy-demo-conversation.webp', () => ({ default: { src: '/bundled/fairy-demo-conversation.webp' } }));
vi.mock('./assets/fairy-demo-cover.webp', () => ({ default: { src: '/bundled/fairy-demo-cover.webp' } }));
vi.mock('./assets/fairy-demo-groom.webp', () => ({ default: { src: '/bundled/fairy-demo-groom.webp' } }));
vi.mock('./assets/fairy-demo-memory.webp', () => ({ default: { src: '/bundled/fairy-demo-memory.webp' } }));
vi.mock('./assets/fairy-divider.webp', () => ({ default: { src: '/bundled/fairy-divider.webp' } }));
vi.mock('./assets/fairy-page.webp', () => ({ default: { src: '/bundled/fairy-page.webp' } }));
vi.mock('./assets/fairy-path.webp', () => ({ default: { src: '/bundled/fairy-path.webp' } }));
vi.mock('./assets/senja-corner.webp', () => ({ default: { src: '/bundled/senja-corner.webp' } }));
vi.mock('./assets/senja-cover.webp', () => ({ default: { src: '/bundled/senja-cover.webp' } }));
vi.mock('./assets/senja-demo-bride.webp', () => ({ default: { src: '/bundled/senja-demo-bride.webp' } }));
vi.mock('./assets/senja-demo-conversation.webp', () => ({ default: { src: '/bundled/senja-demo-conversation.webp' } }));
vi.mock('./assets/senja-demo-cover.webp', () => ({ default: { src: '/bundled/senja-demo-cover.webp' } }));
vi.mock('./assets/senja-demo-groom.webp', () => ({ default: { src: '/bundled/senja-demo-groom.webp' } }));
vi.mock('./assets/senja-demo-memory.webp', () => ({ default: { src: '/bundled/senja-demo-memory.webp' } }));
vi.mock('./assets/senja-panel.webp', () => ({ default: { src: '/bundled/senja-panel.webp' } }));
vi.mock('./assets/senja-paper.webp', () => ({ default: { src: '/bundled/senja-paper.webp' } }));
vi.mock('./assets/meja-demo-bride.webp', () => ({ default: { src: '/bundled/meja-demo-bride.webp' } }));
vi.mock('./assets/meja-demo-closing.webp', () => ({ default: { src: '/bundled/meja-demo-closing.webp' } }));
vi.mock('./assets/meja-demo-cover.webp', () => ({ default: { src: '/bundled/meja-demo-cover.webp' } }));
vi.mock('./assets/meja-demo-groom.webp', () => ({ default: { src: '/bundled/meja-demo-groom.webp' } }));
vi.mock('./assets/meja-demo-memory.webp', () => ({ default: { src: '/bundled/meja-demo-memory.webp' } }));
vi.mock('./assets/meja-divider.webp', () => ({ default: { src: '/bundled/meja-divider.webp' } }));
vi.mock('./assets/meja-heart.webp', () => ({ default: { src: '/bundled/meja-heart.webp' } }));
vi.mock('./assets/meja-lamp.webp', () => ({ default: { src: '/bundled/meja-lamp.webp' } }));
vi.mock('./assets/meja-table.webp', () => ({ default: { src: '/bundled/meja-table.webp' } }));
vi.mock('./assets/berita-demo-bride.webp', () => ({ default: { src: '/bundled/berita-demo-bride.webp' } }));
vi.mock('./assets/berita-demo-closing.webp', () => ({ default: { src: '/bundled/berita-demo-closing.webp' } }));
vi.mock('./assets/berita-demo-cover.webp', () => ({ default: { src: '/bundled/berita-demo-cover.webp' } }));
vi.mock('./assets/berita-demo-detail.webp', () => ({ default: { src: '/bundled/berita-demo-detail.webp' } }));
vi.mock('./assets/berita-demo-groom.webp', () => ({ default: { src: '/bundled/berita-demo-groom.webp' } }));
vi.mock('./assets/berita-demo-memory.webp', () => ({ default: { src: '/bundled/berita-demo-memory.webp' } }));
vi.mock('./assets/tujuan-cloth.webp', () => ({ default: { src: '/bundled/tujuan-cloth.webp' } }));
vi.mock('./assets/tujuan-demo-bride.webp', () => ({ default: { src: '/bundled/tujuan-demo-bride.webp' } }));
vi.mock('./assets/tujuan-demo-closing.webp', () => ({ default: { src: '/bundled/tujuan-demo-closing.webp' } }));
vi.mock('./assets/tujuan-demo-cover.webp', () => ({ default: { src: '/bundled/tujuan-demo-cover.webp' } }));
vi.mock('./assets/tujuan-demo-detail.webp', () => ({ default: { src: '/bundled/tujuan-demo-detail.webp' } }));
vi.mock('./assets/tujuan-demo-groom.webp', () => ({ default: { src: '/bundled/tujuan-demo-groom.webp' } }));
vi.mock('./assets/tujuan-demo-memory.webp', () => ({ default: { src: '/bundled/tujuan-demo-memory.webp' } }));
vi.mock('./assets/sisi-demo-bride.webp', () => ({ default: { src: '/bundled/sisi-demo-bride.webp' } }));
vi.mock('./assets/sisi-demo-closing.webp', () => ({ default: { src: '/bundled/sisi-demo-closing.webp' } }));
vi.mock('./assets/sisi-demo-cover.webp', () => ({ default: { src: '/bundled/sisi-demo-cover.webp' } }));
vi.mock('./assets/sisi-demo-detail.webp', () => ({ default: { src: '/bundled/sisi-demo-detail.webp' } }));
vi.mock('./assets/sisi-demo-groom.webp', () => ({ default: { src: '/bundled/sisi-demo-groom.webp' } }));
vi.mock('./assets/sisi-demo-memory.webp', () => ({ default: { src: '/bundled/sisi-demo-memory.webp' } }));
vi.mock('./assets/sisi-record.webp', () => ({ default: { src: '/bundled/sisi-record.webp' } }));
vi.mock('./assets/sketsa-demo-bride.webp', () => ({ default: { src: '/bundled/sketsa-demo-bride.webp' } }));
vi.mock('./assets/sketsa-demo-closing.webp', () => ({ default: { src: '/bundled/sketsa-demo-closing.webp' } }));
vi.mock('./assets/sketsa-demo-cover.webp', () => ({ default: { src: '/bundled/sketsa-demo-cover.webp' } }));
vi.mock('./assets/sketsa-demo-detail.webp', () => ({ default: { src: '/bundled/sketsa-demo-detail.webp' } }));
vi.mock('./assets/sketsa-demo-groom.webp', () => ({ default: { src: '/bundled/sketsa-demo-groom.webp' } }));
vi.mock('./assets/sketsa-demo-memory.webp', () => ({ default: { src: '/bundled/sketsa-demo-memory.webp' } }));
vi.mock('./assets/sketsa-hands.webp', () => ({ default: { src: '/bundled/sketsa-hands.webp' } }));
vi.mock('./assets/sketsa-sprig.webp', () => ({ default: { src: '/bundled/sketsa-sprig.webp' } }));
vi.mock('./assets/renda-band.webp', () => ({ default: { src: '/bundled/renda-band.webp' } }));
vi.mock('./assets/renda-corner.webp', () => ({ default: { src: '/bundled/renda-corner.webp' } }));
vi.mock('./assets/renda-demo-bride.webp', () => ({ default: { src: '/bundled/renda-demo-bride.webp' } }));
vi.mock('./assets/renda-demo-closing.webp', () => ({ default: { src: '/bundled/renda-demo-closing.webp' } }));
vi.mock('./assets/renda-demo-cover.webp', () => ({ default: { src: '/bundled/renda-demo-cover.webp' } }));
vi.mock('./assets/renda-demo-detail.webp', () => ({ default: { src: '/bundled/renda-demo-detail.webp' } }));
vi.mock('./assets/renda-demo-groom.webp', () => ({ default: { src: '/bundled/renda-demo-groom.webp' } }));
vi.mock('./assets/renda-demo-memory.webp', () => ({ default: { src: '/bundled/renda-demo-memory.webp' } }));
vi.mock('./assets/pita-bow.webp', () => ({ default: { src: '/bundled/pita-bow.webp' } }));
vi.mock('./assets/pita-demo-bride.webp', () => ({ default: { src: '/bundled/pita-demo-bride.webp' } }));
vi.mock('./assets/pita-demo-closing.webp', () => ({ default: { src: '/bundled/pita-demo-closing.webp' } }));
vi.mock('./assets/pita-demo-cover.webp', () => ({ default: { src: '/bundled/pita-demo-cover.webp' } }));
vi.mock('./assets/pita-demo-detail.webp', () => ({ default: { src: '/bundled/pita-demo-detail.webp' } }));
vi.mock('./assets/pita-demo-groom.webp', () => ({ default: { src: '/bundled/pita-demo-groom.webp' } }));
vi.mock('./assets/pita-demo-memory.webp', () => ({ default: { src: '/bundled/pita-demo-memory.webp' } }));
vi.mock('./assets/satin-demo-bride.webp', () => ({ default: { src: '/bundled/satin-demo-bride.webp' } }));
vi.mock('./assets/satin-demo-closing.webp', () => ({ default: { src: '/bundled/satin-demo-closing.webp' } }));
vi.mock('./assets/satin-demo-cover.webp', () => ({ default: { src: '/bundled/satin-demo-cover.webp' } }));
vi.mock('./assets/satin-demo-detail.webp', () => ({ default: { src: '/bundled/satin-demo-detail.webp' } }));
vi.mock('./assets/satin-demo-groom.webp', () => ({ default: { src: '/bundled/satin-demo-groom.webp' } }));
vi.mock('./assets/satin-demo-memory.webp', () => ({ default: { src: '/bundled/satin-demo-memory.webp' } }));
vi.mock('./assets/satin-texture.webp', () => ({ default: { src: '/bundled/satin-texture.webp' } }));
const covers: Record<string, ComponentType<Record<string, unknown>>> = {
  'catatan-kita': CatatanCover as unknown as ComponentType<Record<string, unknown>>,
  'sepucuk-cerita': SepucukCover as unknown as ComponentType<Record<string, unknown>>,
  'satu-frekuensi': FrekuensiCover as unknown as ComponentType<Record<string, unknown>>,
  'simpul-bahagia': SimpulCover as unknown as ComponentType<Record<string, unknown>>,
  'ruang-temu': RuangCover as unknown as ComponentType<Record<string, unknown>>,
  'starry-night': StarryCover as unknown as ComponentType<Record<string, unknown>>,
  'coffee-books': CoffeeCover as unknown as ComponentType<Record<string, unknown>>,
  'fairytale': FairyCover as unknown as ComponentType<Record<string, unknown>>,
  'taman-senja': SenjaCover as unknown as ComponentType<Record<string, unknown>>,
  'meja-kita': MejaCover as unknown as ComponentType<Record<string, unknown>>,
  'berita-bahagia': BeritaCover as unknown as ComponentType<Record<string, unknown>>,
  'satu-tujuan': TujuanCover as unknown as ComponentType<Record<string, unknown>>,
  'sisi-a-sisi-b': SisiCover as unknown as ComponentType<Record<string, unknown>>,
  'sketsa-janji': SketsaCover as unknown as ComponentType<Record<string, unknown>>,
  'renda-hening': RendaCover as unknown as ComponentType<Record<string, unknown>>,
  'pita-merah': PitaCover as unknown as ComponentType<Record<string, unknown>>,
  'satin-serenade': SatinCover as unknown as ComponentType<Record<string, unknown>>,
};
const published = (designId: string): DesignAssets => {
  const source = registry.designs[designId as keyof typeof registry.designs];
  return { ...source, assets: Object.fromEntries(Object.entries(source.assets).map(([id, asset]) => [id, { ...asset, url: 'https://media-staging.example/' + asset.storageKey }])) } as DesignAssets;
};
describe('manifest-backed static designs', () => {
  it.each(Object.keys(covers))('%s renders its cover and sample photos without a local asset fallback', (id) => {
    const manifest = published(id);
    const resolver = createTemplateAssetResolver(manifest, false);
    for (const [key, asset] of Object.entries(manifest.assets)) expect(resolver.assetUrl(bundledDesignAssets[key])).toBe(asset.url);
    const theme = { preset: id, motif: id } as Theme;
    const photos = resolveTemplateSamplePhotos({ theme, designAssets: manifest });
    expect(photos.cover.startsWith('https://media-staging.example/')).toBe(true);
    expect(photos.groom.startsWith('https://media-staging.example/')).toBe(true);
    expect(photos.bride.startsWith('https://media-staging.example/')).toBe(true);
    const html = renderToStaticMarkup(<TemplateAssetsProvider manifest={manifest} allowFallback={false}>{createElement(covers[id], {
      kind: 'bingkai', names: 'Andi & Sinta', kicker: 'Undangan Pernikahan', dateText: '12 . 12 . 2026', photo: photos.cover, groom: photos.groom, bride: photos.bride,
      guest: { dear: 'Kepada Yth.', name: 'Tamu' }, openLabel: 'Buka Undangan', animated: false, decorative: true,
    })}</TemplateAssetsProvider>);
    expect(html).not.toContain('/bundled/');
    expect(html).not.toContain('source-asset://');
    expect(html).not.toContain('url(&quot;undefined');
  });
  it('keeps the local fallback for old snapshots, but can fail closed during migration QA', () => {
    const local = bundledDesignAssets['catatan-heart'];
    expect(createTemplateAssetResolver().assetUrl(local)).toBe(local);
    expect(() => createTemplateAssetResolver(undefined, false).assetUrl(local)).toThrow('Cloud design asset missing');
  });
  it('preserves customer photos and explicit sample-photo overrides', () => {
    const manifest = published('catatan-kita');
    const custom = 'https://customer.example/my-photo.webp';
    expect(createTemplateAssetResolver(manifest, false).assetUrl(custom)).toBe(custom);
    expect(resolveTemplateSamplePhotos({ theme: { preset: 'catatan-kita' } as Theme, designAssets: manifest, samplePhotos: { cover: custom } }).cover).toBe(custom);
  });
  it('resolves backgrounds and keeps URLs scoped to the current environment', () => {
    const manifest = published('catatan-kita');
    const src = bundledDesignAssets['catatan-paper'];
    expect(createTemplateAssetResolver(manifest).assetStyle({ backgroundImage: 'url("' + src + '")' }).backgroundImage).toContain('https://media-staging.example/');
    const production = { ...manifest, assets: Object.fromEntries(Object.entries(manifest.assets).map(([id, asset]) => [id, { ...asset, url: asset.url.replace('media-staging.example', 'media.example') }])) };
    expect(createTemplateAssetResolver(production).assetUrl(src)).not.toContain('media-staging');
    expect(createTemplateAssetResolver(manifest).assetUrl(src)).toContain('media-staging');
  });
});
