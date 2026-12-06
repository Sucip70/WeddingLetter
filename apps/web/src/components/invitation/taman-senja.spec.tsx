import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
vi.mock('./assets/senja-demo-cover.webp', () => ({ default: { src: '/senja-demo-cover.webp' } }));
vi.mock('./assets/senja-demo-groom.webp', () => ({ default: { src: '/senja-demo-groom.webp' } }));
vi.mock('./assets/senja-demo-bride.webp', () => ({ default: { src: '/senja-demo-bride.webp' } }));
vi.mock('./assets/senja-demo-memory.webp', () => ({ default: { src: '/senja-demo-memory.webp' } }));
import { SenjaCover, SenjaCouple, SenjaStory, SenjaEvents, SenjaGallery, senjaCountdownParts } from './taman-senja';
import { InvitationView } from './invitation-view';
import { TemplateThumb } from '../template-thumb';
import { sampleView } from '../../lib/sample';
import { coverLayoutsFor } from '../../lib/cover-layouts';
import type { InvitationViewData, Layout } from '../../lib/types';

const theme: Layout['theme'] = { preset: 'taman-senja', motif: 'taman-senja', fx: 'standard', gate: 'none', primary: '#552c48', secondary: '#edac7d', background: '#fff3dd', text: '#552c48', headingFont: 'serif', bodyFont: 'source' };
const props = { names: 'Andi & Sinta', kicker: 'Undangan Pernikahan', dateText: '28 . 11 . 2026', guest: { dear: 'Kepada Yth.', name: 'Keluarga Hasan' }, openLabel: 'Buka Undangan', animated: true, kind: 'bingkai' };
const render = (extra: Partial<Parameters<typeof SenjaCover>[0]> = {}) => renderToStaticMarkup(createElement(SenjaCover, { ...props, ...extra }));
describe('Taman Senja live stationery', () => {
  it('opens with an uploaded couple photo and a live horizontal name block, not fixed portraits', () => {
    const people = [{ nick: 'Rani', full: 'Rani Kusuma', parents: 'Keluarga Kusuma', role: 'bride' }, { nick: 'Rasyid', full: 'Rasyid Wijaya', parents: 'Keluarga Wijaya', role: 'groom' }];
    const html = renderToStaticMarkup(createElement(SenjaCouple, { title: 'Mempelai', people, photo: '/uploads/intro.webp' }));
    for (const text of ['/uploads/intro.webp', 'Rani Kusuma', 'Rasyid Wijaya', 'Keluarga Kusuma', 'Keluarga Wijaya']) expect(html).toContain(text);
    expect(html).not.toContain('senja-demo');
    const empty = renderToStaticMarkup(createElement(SenjaCouple, { title: 'Mempelai', people }));
    expect(empty).not.toContain('<img'); expect(empty).toContain('Rani Kusuma');
  });
  it('keeps text/photos separate from raster ornaments, including long names and missing photos', () => {
    const html = render({ photo: '/uploads/cover.webp', names: 'Alexandra Putri & Muhammad Rasyid' });
    for (const value of ['/uploads/cover.webp', 'Alexandra Putri', 'Muhammad Rasyid', 'Keluarga Hasan', '28 · 11 · 2026', 'data-long="true"', '<button']) expect(html).toContain(value);
    expect(html).not.toContain('<svg'); expect(html).not.toContain('senja-demo');
    expect(render()).not.toContain('alt="Andi &amp; Sinta"');
    expect(render({ decorative: true, thumbnail: true })).not.toContain('<button');
  });
  it('renders all five supported cover choices rather than silently ignoring the selection', () => {
    expect(coverLayoutsFor('STANDARD', 'taman-senja')).toEqual(['ornamen', 'penuh', 'bingkai', 'berdua', 'terbagi']);
    expect(render({ kind: 'ornamen', photo: '/photo.webp' })).not.toContain('/photo.webp');
    const pair = render({ kind: 'berdua', groom: '/groom.webp', bride: '/bride.webp' });
    expect(pair).toContain('/groom.webp'); expect(pair).toContain('/bride.webp');
    for (const kind of ['penuh', 'bingkai', 'terbagi']) expect(render({ kind })).toContain(`data-kind="${kind}"`);
  });
  it('renders arbitrary story entries and plain prose without baking a three-moment story', () => {
    const entries = Array.from({ length: 5 }, (_, i) => ({ year: String(2020 + i), title: `Momen ${i}`, text: `Isi personal ${i}` }));
    const html = renderToStaticMarkup(createElement(SenjaStory, { title: 'Cerita Kami', quote: '', story: JSON.stringify({ type: 'yearly-story', entries }) }));
    for (const entry of entries) expect(html).toContain(entry.text);
    expect((html.match(/<li /g) ?? []).length).toBe(5);
    expect(renderToStaticMarkup(createElement(SenjaStory, { title: 'Cerita Kami', quote: 'Kutipan kami', story: 'Cerita bebas milik pengguna.' }))).toContain('Cerita bebas milik pengguna.');
  });
  it('calculates a real WIB countdown, clamps past events and rejects invalid targets', () => {
    expect(senjaCountdownParts('2027-11-27T10:00', Date.parse('2027-11-26T03:00:00Z'))).toEqual([1, 0, 0, 0]);
    expect(senjaCountdownParts('2026-11-28T10:00', Date.parse('2026-12-04T00:00:00Z'))).toEqual([0, 0, 0, 0]);
    expect(senjaCountdownParts('invalid', Date.now())).toBeNull();
  });
  it('preserves separate event dates/maps and every uploaded gallery photo', () => {
    const html = renderToStaticMarkup(createElement(SenjaEvents, { title: 'Waktu & Tempat', lang: 'id', mapLabel: 'Lihat Lokasi', calendarLabel: 'Simpan', events: [{ title: 'Akad', when: '2027-11-27T10:00', place: 'Masjid', address: 'Bandung', maps: 'https://maps.google.com/a', calendar: 'https://calendar.google.com/a' }, { title: 'Resepsi', when: '2027-11-28T12:00', place: 'Gedung', address: 'Jakarta', maps: 'https://maps.google.com/b', calendar: '' }] }));
    for (const value of ['28 November 2027', 'Bandung', 'Jakarta', 'https://maps.google.com/a', 'https://maps.google.com/b', 'https://calendar.google.com/a']) expect(html).toContain(value);
    const gallery = renderToStaticMarkup(createElement(SenjaGallery, { title: 'Galeri', photos: Array.from({ length: 10 }, (_, i) => `/photos/${i}.webp`), onPhoto: () => {} }));
    expect((gallery.match(/<button /g) ?? []).length).toBe(10);
  });
  it('uses matching catalog photos only in demos and keeps one live countdown/no Premium gate', () => {
    const layout: Layout = { theme, sections: [{ id: 'cover', title: 'Sampul', fields: [{ key: 'foto', label: 'Foto', type: 'image', required: false }] }], coverLayouts: ['bingkai'], galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true, presets: [] }, palettes: [] };
    expect(sampleView(layout).data.cover?.foto).toBe('demo:cover');
    const thumb = renderToStaticMarkup(createElement(TemplateThumb, { theme, imageUrl: '/stale.webp' }));
    expect(thumb).not.toContain('/senja-demo-cover.webp'); expect(thumb).not.toContain('stale.webp');
    const view: InvitationViewData = { slug: 'customer', features: {}, media: {}, guestbook: [], rsvpEnabled: true, layout: { ...layout, theme: { ...theme, gate: 'kayon' }, sections: ['cover', 'cerita', 'tanggal_lokasi', 'countdown', 'rsvp'].map(id => ({ id, title: id, fields: [] })) }, data: { mempelai: { pria_nama: 'Rani', wanita_nama: 'Rasyid' }, cerita: { cerita: 'Kisah pribadi kami' }, tanggal_lokasi: { akad_tanggal: '2027-11-27T10:00' } } };
    const live = renderToStaticMarkup(createElement(InvitationView, { view, personalGuestName: 'Keluarga Hasan' }));
    expect(live).toContain('data-stationery="taman-senja"'); expect(live).toContain('Keluarga Hasan'); expect(live).toContain('Kisah pribadi kami');
    expect((live.match(/role="timer"/g) ?? []).length).toBe(1);
    expect(live).not.toContain('senja-demo'); expect(live).not.toContain('<svg'); expect(live).not.toContain('data-gate="closed"');
  });
});
