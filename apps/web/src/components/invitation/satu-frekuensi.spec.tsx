import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
vi.mock('./assets/frekuensi-demo-1.webp', () => ({ default: { src: '/frekuensi-demo-1.webp' } }));
vi.mock('./assets/frekuensi-demo-2.webp', () => ({ default: { src: '/frekuensi-demo-2.webp' } }));
vi.mock('./assets/frekuensi-demo-3.webp', () => ({ default: { src: '/frekuensi-demo-3.webp' } }));
vi.mock('./assets/frekuensi-demo-4.webp', () => ({ default: { src: '/frekuensi-demo-4.webp' } }));
vi.mock('./assets/frekuensi-demo-5.webp', () => ({ default: { src: '/frekuensi-demo-5.webp' } }));
vi.mock('./assets/frekuensi-demo-groom.webp', () => ({ default: { src: '/frekuensi-demo-groom.webp' } }));
vi.mock('./assets/frekuensi-demo-bride.webp', () => ({ default: { src: '/frekuensi-demo-bride.webp' } }));
import { FrekuensiCover, FrekuensiEvents, FrekuensiStory } from './satu-frekuensi';
import { InvitationView } from './invitation-view';
import { TemplateThumb } from '../template-thumb';
import { sampleView } from '../../lib/sample';
import type { Layout } from '../../lib/types';

const theme: Layout['theme'] = { preset: 'satu-frekuensi', motif: 'satu-frekuensi', fx: 'none', gate: 'none', primary: '#78152e', secondary: '#efbb61', background: '#fff3df', text: '#73172e', headingFont: 'serif', bodyFont: 'sans' };
const props = { names: 'Andi & Sinta', kicker: 'Undangan Pernikahan', dateText: '28 . 11 . 2026', guest: { dear: 'Kepada Yth.', name: 'Ibu Ratna & Keluarga' }, openLabel: 'Buka Undangan', animated: false };
const render = (extra: Partial<Parameters<typeof FrekuensiCover>[0]> = {}) => renderToStaticMarkup(createElement(FrekuensiCover, { ...props, ...extra }));
describe('Satu Frekuensi photobooth composition', () => {
  it('keeps all six strip slots replaceable and all invitation text live', () => {
    const html = render({ photo: '/uploads/couple.webp', photos: ['/uploads/memory.webp'] });
    expect((html.match(/<img /g) ?? []).length).toBe(6);
    for (const value of ['/uploads/couple.webp', '/uploads/memory.webp', 'Ibu Ratna &amp; Keluarga', '28 NOVEMBER 2026', '<button']) expect(html).toContain(value);
    expect(html).not.toContain('<svg'); expect(html).not.toContain('frekuensi-demo');
  });
  it('supports long names, missing photos and noninteractive catalog thumbnails', () => {
    expect(render({ names: 'Alexandra Putri & Muhammad Rasyid' })).toContain('data-long="true"');
    expect(render()).not.toContain('<img');
    expect(render({ thumbnail: true, decorative: true })).not.toContain('<button');
    expect(render({ guest: null })).not.toContain('Ibu Ratna');
  });
  it('does not put sample photos or animation into customer invitations', () => {
    const layout: Layout = { theme, sections: [{ id: 'cover', title: 'Sampul', fields: [{ key: 'foto', label: 'Foto', type: 'image', required: false }] }], coverLayouts: [], galeri: { maxPhotos: 4, maxVideos: 0 }, musik: { allowed: true, presets: [] }, palettes: [] };
    const view = sampleView(layout);
    expect(view.data.cover?.foto).toBe('demo:cover');
    const thumb = renderToStaticMarkup(createElement(TemplateThumb, { theme, imageUrl: '/stale.webp' }));
    expect(thumb).not.toContain('stale.webp'); expect(thumb).toContain('you + me');
    view.data = { mempelai: { pria_nama: 'Rani', wanita_nama: 'Rasyid' } }; view.media = {};
    view.layout.theme = { ...theme, fx: 'premium', gate: 'kayon' };
    const live = renderToStaticMarkup(createElement(InvitationView, { view, personalGuestName: 'Keluarga Hasan' }));
    expect(live).toContain('data-stationery="satu-frekuensi"'); expect(live).toContain('Keluarga Hasan');
    expect(live).not.toContain('frekuensi-demo'); expect(live).not.toContain('data-armed'); expect(live).not.toContain('<svg');
  });
  it('preserves actual dates, venues, map links and customer stories', () => {
    const html = renderToStaticMarkup(createElement(FrekuensiEvents, { title: 'Waktu & Tempat', lang: 'id', mapLabel: 'Lihat Lokasi', calendarLabel: 'Simpan', events: [{ title: 'Akad Nikah', when: '2026-11-28T10:00', place: 'Masjid Al-Ikhlas', address: 'Bandung', maps: 'https://maps.google.com', calendar: 'https://calendar.google.com' }, { title: 'Resepsi', when: '2026-11-29T12:00', place: 'Gedung', address: '', maps: 'https://maps.google.com/other', calendar: '' }] }));
    for (const value of ['29 November 2026', 'Masjid Al-Ikhlas', 'https://maps.google.com', 'https://calendar.google.com', 'Jangan sampai kelewatan']) expect(html).toContain(value);
    expect(renderToStaticMarkup(createElement(FrekuensiStory, { title: 'Cerita Kami', story: 'Kisah kami sendiri.', quote: '' }))).toContain('Kisah kami sendiri.');
  });
});
