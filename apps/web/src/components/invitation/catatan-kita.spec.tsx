import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
vi.mock('./assets/catatan-heart.webp', () => ({ default: { src: '/catatan-heart.webp' } }));
vi.mock('./assets/catatan-rays.webp', () => ({ default: { src: '/catatan-rays.webp' } }));
vi.mock('./assets/catatan-underline.webp', () => ({ default: { src: '/catatan-underline.webp' } }));
vi.mock('./assets/catatan-camera.webp', () => ({ default: { src: '/catatan-camera.webp' } }));
vi.mock('./assets/catatan-arrow.webp', () => ({ default: { src: '/catatan-arrow.webp' } }));
vi.mock('./assets/catatan-hearts.webp', () => ({ default: { src: '/catatan-hearts.webp' } }));
vi.mock('./assets/catatan-tape-blue.webp', () => ({ default: { src: '/catatan-tape-blue.webp' } }));
vi.mock('./assets/catatan-tape-gold.webp', () => ({ default: { src: '/catatan-tape-gold.webp' } }));
vi.mock('./assets/catatan-clip.webp', () => ({ default: { src: '/catatan-clip.webp' } }));
vi.mock('./assets/catatan-note.webp', () => ({ default: { src: '/catatan-note.webp' } }));
vi.mock('./assets/catatan-demo-closing.webp', () => ({ default: { src: '/catatan-demo-closing.webp' } }));
vi.mock('./assets/catatan-paper.webp', () => ({ default: { src: '/catatan-paper.webp' } }));
vi.mock('./assets/catatan-demo-cover.webp', () => ({ default: { src: '/catatan-demo-cover.webp' } }));
vi.mock('./assets/catatan-demo-groom.webp', () => ({ default: { src: '/catatan-demo-groom.webp' } }));
vi.mock('./assets/catatan-demo-bride.webp', () => ({ default: { src: '/catatan-demo-bride.webp' } }));
vi.mock('./assets/catatan-demo-memory.webp', () => ({ default: { src: '/catatan-demo-memory.webp' } }));
import { CatatanCover, CatatanCouple, CatatanEvents, CatatanStory } from './catatan-kita';
import { TemplateThumb } from '../template-thumb';
import { sampleView } from '../../lib/sample';
import { InvitationView } from './invitation-view';
import type { Layout } from '../../lib/types';
const props = { names: 'Andi & Sinta', kicker: 'sebuah cerita tentang kita', dateText: '28 NOVEMBER 2026', guest: { dear: 'Kepada Yth.', name: 'Ibu Ratna & Keluarga' }, openLabel: 'Buka Undangan', animated: false };
const render = (extra: Partial<Parameters<typeof CatatanCover>[0]> = {}) => renderToStaticMarkup(createElement(CatatanCover, { ...props, ...extra }));
describe('Catatan Kita', () => {
  it('uses actual raster pen marks and the reference-specific typography', () => {
    const html = render();
    expect(html).toContain('catatan-heart.webp'); expect(html).toContain('catatan-rays.webp'); expect(html).toContain('catatan-underline.webp');
    expect(html).not.toContain('♡');
    const css = readFileSync(new URL('./catatan-kita.module.css', import.meta.url), 'utf8');
    expect(css).toContain('--font-catatan-hand'); expect(css).toContain('--font-catatan-book'); expect(css).toContain('--catatan-note');
    expect(render({ dateText: '28 . 11 . 2026' })).toContain('28 NOVEMBER 2026');
  });
  it('keeps real event details and links in the ticket composition', () => {
    const html = renderToStaticMarkup(createElement(CatatanEvents, { title: 'Waktu & Tempat', lang: 'id', mapLabel: 'Lihat Lokasi', calendarLabel: 'Simpan', events: [{ title: 'Akad Nikah', when: '2026-11-28T10:00', place: 'Masjid Al-Ikhlas', address: 'Bandung', maps: 'https://maps.google.com', calendar: 'https://calendar.google.com' }] }));
    for (const text of ['Sabtu', 'November 2026', 'Masjid Al-Ikhlas', '10:00 WIB', 'https://maps.google.com', 'https://calendar.google.com']) expect(html).toContain(text);
    const story = renderToStaticMarkup(createElement(CatatanStory, { title: 'Cerita Kami', quote: '', story: 'Cerita personal yang tidak berbentuk timeline.' }));
    expect(story).toContain('Cerita personal'); expect(story).not.toContain('Pertama bertemu');
  });
  const layout: Layout = { theme: { preset: 'catatan-kita', motif: 'catatan-kita', fx: 'none', gate: 'none', primary: '#234e7b', secondary: '#d66850', background: '#fbf4e6', text: '#234e7b', headingFont: 'libre', bodyFont: 'source' }, sections: [{ id: 'cover', title: 'Sampul', fields: [{ key: 'foto', label: 'Foto', type: 'image', required: false }] }], coverLayouts: [], galeri: { maxPhotos: 4, maxVideos: 0 }, musik: { allowed: true, presets: [] }, palettes: [] };
  it('uses a live catalog composition and fills the Basic cover sample without unlocking alternate layouts', () => {
    const html = renderToStaticMarkup(createElement(TemplateThumb, { theme: layout.theme, imageUrl: '/stale.webp' }));
    expect(html).toContain('catatan-demo-cover.webp'); expect(html).toContain('data-thumbnail="true"'); expect(html).not.toContain('stale.webp');
    const view = sampleView(layout);
    expect(view.data.cover?.foto).toBe('demo:cover'); expect(view.layout.coverLayouts).toEqual([]);
  });
  it('does not put demo photos in a live customer invitation, and forces a static experience', () => {
    const view = { ...sampleView(layout), data: { mempelai: { pria_nama: 'Alexandra Putri', wanita_nama: 'Muhammad Rasyid' } }, media: {} };
    view.layout.theme = { ...view.layout.theme, fx: 'premium', gate: 'kayon' };
    const html = renderToStaticMarkup(createElement(InvitationView, { view, personalGuestName: 'Ibu Ratna & Keluarga' }));
    expect(html).toContain('data-stationery="catatan-kita"'); expect(html).toContain('data-long="true"'); expect(html).toContain('Ibu Ratna &amp; Keluarga');
    expect(html).not.toContain('catatan-demo-'); expect(html).not.toContain('data-armed'); expect(html).not.toContain('<svg');
  });
  it('renders dynamic copy, user photos and a native CTA, without SVG or baked sample people', () => {
    const html = render({ photo: '/uploaded.webp', secondary: '/memory.webp' });
    for (const text of ['Andi &amp; Sinta', 'Ibu Ratna &amp; Keluarga', '/uploaded.webp', '/memory.webp', '<button']) expect(html).toContain(text);
    expect(html).not.toContain('<svg'); expect(html).not.toContain('demo-');
  });
  it.each(['catatan-kita', 'sepucuk-cerita', 'satu-frekuensi'])('allows Standard section animation for %s while retaining the signature cover', (design) => {
    const standard = { ...layout, theme: { ...layout.theme, preset: design, motif: design, fx: 'standard' as const } };
    const html = renderToStaticMarkup(createElement(InvitationView, { view: sampleView(standard) }));
    expect(html).toContain('data-armed');
    expect(html).toContain(`data-stationery="${design}"`);
    const basic = renderToStaticMarkup(createElement(InvitationView, { view: sampleView({ ...standard, theme: { ...standard.theme, fx: 'none' } }) }));
    expect(basic).not.toContain('data-armed');
  });
  it('handles long names, absent photos and catalog rendering', () => {
    expect(render({ names: 'Alexandra Putri & Muhammad Rasyid' })).toContain('data-long="true"');
    expect(render()).not.toContain('<img');
    expect(render({ guest: null })).not.toContain('Kepada Yth.');
    const html = render({ thumbnail: true, decorative: true });
    expect(html).toContain('data-thumbnail="true"'); expect(html).not.toContain('<button');
  });
  it('uses uploaded portraits and real family information', () => {
    const html = renderToStaticMarkup(createElement(CatatanCouple, { title: 'Mempelai', people: [{ nick: 'Rani', full: 'Rani Putri', parents: 'Putri Bapak Hasan', photo: '/rani.webp', role: 'Mempelai wanita' }] }));
    expect(html).toContain('Rani Putri'); expect(html).toContain('Putri Bapak Hasan'); expect(html).toContain('/rani.webp');
  });
});
