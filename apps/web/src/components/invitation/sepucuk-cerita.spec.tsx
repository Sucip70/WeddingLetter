import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
vi.mock('./assets/sepucuk-paper.webp', () => ({ default: { src: '/sepucuk-paper.webp' } }));
vi.mock('./assets/sepucuk-stamp-botanical.webp', () => ({ default: { src: '/sepucuk-stamp-botanical.webp' } }));
vi.mock('./assets/sepucuk-stamp-heart.webp', () => ({ default: { src: '/sepucuk-stamp-heart.webp' } }));
vi.mock('./assets/sepucuk-stamp-date.webp', () => ({ default: { src: '/sepucuk-stamp-date.webp' } }));
vi.mock('./assets/sepucuk-waves-rust.webp', () => ({ default: { src: '/sepucuk-waves-rust.webp' } }));
vi.mock('./assets/sepucuk-waves-sage.webp', () => ({ default: { src: '/sepucuk-waves-sage.webp' } }));
vi.mock('./assets/sepucuk-flourish.webp', () => ({ default: { src: '/sepucuk-flourish.webp' } }));
vi.mock('./assets/sepucuk-demo-cover.webp', () => ({ default: { src: '/sepucuk-demo-cover.webp' } }));
vi.mock('./assets/sepucuk-demo-groom.webp', () => ({ default: { src: '/sepucuk-demo-groom.webp' } }));
vi.mock('./assets/sepucuk-demo-bride.webp', () => ({ default: { src: '/sepucuk-demo-bride.webp' } }));
vi.mock('./assets/sepucuk-demo-gallery.webp', () => ({ default: { src: '/sepucuk-demo-gallery.webp' } }));
import { SepucukCover, SepucukEvents, SepucukStory } from './sepucuk-cerita';
import { InvitationView } from './invitation-view';
import { TemplateThumb } from '../template-thumb';
import { sampleView } from '../../lib/sample';
import type { Layout } from '../../lib/types';

const theme: Layout['theme'] = { preset: 'sepucuk-cerita', motif: 'sepucuk-cerita', fx: 'none', gate: 'none', primary: '#586845', secondary: '#b46340', background: '#fbf6e9', text: '#23341f', headingFont: 'serif', bodyFont: 'source' };
const props = { names: 'Andi & Sinta', kicker: 'Undangan Pernikahan', dateText: '28 . 11 . 2026', guest: { dear: 'Kepada Yth.', name: 'Ibu Ratna & Keluarga' }, openLabel: 'Buka Undangan', animated: false };
const render = (extra: Partial<Parameters<typeof SepucukCover>[0]> = {}) => renderToStaticMarkup(createElement(SepucukCover, { ...props, ...extra }));
describe('Sepucuk Cerita reference composition', () => {
  it('keeps dynamic text and the uploaded cover separate from text-free raster artwork', () => {
    const html = render({ photo: '/uploads/couple.webp' });
    for (const text of ['/uploads/couple.webp', 'Ibu Ratna &amp; Keluarga', 'Sepucuk undangan untuk', 'sepucuk-stamp-date.webp', '<button']) expect(html).toContain(text);
    expect(html).not.toContain('<svg'); expect(html).not.toContain('sepucuk-demo');
  });
  it('supports long names, missing images and noninteractive thumbnails', () => {
    expect(render({ names: 'Alexandra Putri & Muhammad Rasyid' })).toContain('data-long="true"');
    expect(render()).not.toContain('<img');
    expect(render()).toContain('background-color:#708469');
    expect(render({ thumbnail: true, decorative: true })).not.toContain('<button');
    expect(render({ guest: null })).not.toContain('Ibu Ratna');
  });
  it('uses matching sample photos in Basic previews and not in customer invitations', () => {
    const layout: Layout = { theme, sections: [{ id: 'cover', title: 'Sampul', fields: [{ key: 'foto', label: 'Foto', type: 'image', required: false }] }], coverLayouts: [], galeri: { maxPhotos: 4, maxVideos: 0 }, musik: { allowed: true, presets: [] }, palettes: [] };
    const view = sampleView(layout);
    expect(view.data.cover?.foto).toBe('demo:cover');
    const thumb = renderToStaticMarkup(createElement(TemplateThumb, { theme, imageUrl: '/stale.webp' }));
    expect(thumb).toContain('sepucuk-demo-cover.webp'); expect(thumb).not.toContain('stale.webp');
    view.data = { mempelai: { pria_nama: 'Rani', wanita_nama: 'Rasyid' } }; view.media = {};
    view.layout.theme = { ...theme, fx: 'premium', gate: 'kayon' };
    const live = renderToStaticMarkup(createElement(InvitationView, { view, personalGuestName: 'Keluarga Hasan' }));
    expect(live).toContain('data-stationery="sepucuk-cerita"'); expect(live).toContain('Keluarga Hasan');
    expect(live).not.toContain('sepucuk-demo'); expect(live).not.toContain('data-armed'); expect(live).not.toContain('<svg');
  });
  it('preserves event dates, places, map and calendar links', () => {
    const html = renderToStaticMarkup(createElement(SepucukEvents, { title: 'Waktu & Tempat', lang: 'id', mapLabel: 'Lihat Lokasi', calendarLabel: 'Simpan', events: [{ title: 'Akad Nikah', when: '2026-11-28T10:00', place: 'Masjid Al-Ikhlas', address: 'Bandung', maps: 'https://maps.google.com', calendar: 'https://calendar.google.com' }] }));
    for (const text of ['28 November 2026', 'Masjid Al-Ikhlas', 'https://maps.google.com', 'https://calendar.google.com']) expect(html).toContain(text);
    expect(renderToStaticMarkup(createElement(SepucukStory, { title: 'Cerita Kami', story: 'Kisah personal kami.', quote: '' }))).toContain('Kisah personal kami.');
  });
});
