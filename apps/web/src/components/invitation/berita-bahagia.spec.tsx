import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
vi.mock('./assets/berita-demo-cover.webp', () => ({ default: { src: '/berita-demo-cover.webp' } }));
vi.mock('./assets/berita-demo-groom.webp', () => ({ default: { src: '/berita-demo-groom.webp' } }));
vi.mock('./assets/berita-demo-bride.webp', () => ({ default: { src: '/berita-demo-bride.webp' } }));
vi.mock('./assets/berita-demo-memory.webp', () => ({ default: { src: '/berita-demo-memory.webp' } }));
import { BeritaCover, BeritaCouple, BeritaStory, BeritaEvents, BeritaGallery, beritaCountdownParts } from './berita-bahagia';
import { InvitationView } from './invitation-view';
import { TemplateThumb } from '../template-thumb';
import { sampleView } from '../../lib/sample';
import { coverLayoutsFor } from '../../lib/cover-layouts';
import type { InvitationViewData, Layout } from '../../lib/types';

const theme: Layout['theme'] = { preset: 'berita-bahagia', motif: 'berita-bahagia', fx: 'standard', gate: 'none', primary: '#27241f', secondary: '#a33528', background: '#f5f0e6', text: '#27241f', headingFont: 'serif', bodyFont: 'source' };
const props = { names: 'Andi & Sinta', kicker: 'Undangan Pernikahan', dateText: '28 . 11 . 2026', guest: { dear: 'Kepada Yth.', name: 'Keluarga Hasan' }, openLabel: 'Buka Undangan', animated: true, kind: 'bingkai' };
const render = (extra: Partial<Parameters<typeof BeritaCover>[0]> = {}) => renderToStaticMarkup(createElement(BeritaCover, { ...props, ...extra }));
describe('Berita Bahagia live stationery', () => {
  it('keeps the name and parent block live without requiring any photographs', () => {
    const people = [{ nick: 'Rani', full: 'Rani Kusuma', parents: 'Keluarga Kusuma', role: 'bride' }, { nick: 'Rasyid', full: 'Rasyid Wijaya', parents: 'Keluarga Wijaya', role: 'groom' }];
    const html = renderToStaticMarkup(createElement(BeritaCouple, { title: 'Mempelai', people }));
    for (const text of ['Rani Kusuma', 'Rasyid Wijaya', 'Keluarga Kusuma', 'Keluarga Wijaya']) expect(html).toContain(text);
    expect(html).not.toContain('berita-demo');
    const empty = renderToStaticMarkup(createElement(BeritaCouple, { title: 'Mempelai', people }));
    expect(empty).not.toContain('alt="Rani Kusuma"'); expect(empty).not.toContain('alt="Rasyid Wijaya"'); expect(empty).toContain('Rani Kusuma');
  });
  it('keeps newspaper hierarchy and customer text/photos separate, including long names and missing photos', () => {
    const html = render({ photo: '/uploads/cover.webp', names: 'Alexandra Putri & Muhammad Rasyid' });
    for (const value of ['/uploads/cover.webp', 'Alexandra Putri', 'Muhammad Rasyid', 'Keluarga Hasan', '28 · 11 · 2026', 'data-long="true"', '<button']) expect(html).toContain(value);
    expect(html).not.toContain('<svg'); expect(html).not.toContain('berita-demo');
    expect(render()).not.toContain('alt="Andi &amp; Sinta"');
    expect(render({ decorative: true, thumbnail: true })).not.toContain('<button');
  });
  it('renders all five supported cover choices rather than silently ignoring the selection', () => {
    expect(coverLayoutsFor('STANDARD', 'berita-bahagia')).toEqual(['ornamen', 'penuh', 'bingkai', 'berdua', 'terbagi']);
    expect(render({ kind: 'ornamen', photo: '/photo.webp' })).not.toContain('/photo.webp');
    const pair = render({ kind: 'berdua', groom: '/groom.webp', bride: '/bride.webp' });
    expect(pair).toContain('/groom.webp'); expect(pair).toContain('/bride.webp');
    for (const kind of ['penuh', 'bingkai', 'terbagi']) expect(render({ kind })).toContain(`data-kind="${kind}"`);
  });
  it('renders arbitrary story entries and plain prose without baking a three-moment story', () => {
    const entries = Array.from({ length: 5 }, (_, i) => ({ year: String(2020 + i), title: `Momen ${i}`, text: `Isi personal ${i}` }));
    const html = renderToStaticMarkup(createElement(BeritaStory, { title: 'Cerita Kami', quote: '', story: JSON.stringify({ type: 'yearly-story', entries }) }));
    for (const entry of entries) expect(html).toContain(entry.text);
    expect((html.match(/<li /g) ?? []).length).toBe(5);
    expect(renderToStaticMarkup(createElement(BeritaStory, { title: 'Cerita Kami', quote: 'Kutipan kami', story: 'Cerita bebas milik pengguna.' }))).toContain('Cerita bebas milik pengguna.');
  });
  it('calculates a real WIB countdown, clamps past events and rejects invalid targets', () => {
    expect(beritaCountdownParts('2027-11-27T10:00', Date.parse('2027-11-26T03:00:00Z'))).toEqual([1, 0, 0, 0]);
    expect(beritaCountdownParts('2026-11-28T10:00', Date.parse('2026-12-04T00:00:00Z'))).toEqual([0, 0, 0, 0]);
    expect(beritaCountdownParts('invalid', Date.now())).toBeNull();
  });
  it('renders long articles full width and omits blank rows without losing user text', () => {
    const long = 'Kami memilih untuk terus tumbuh bersama. '.repeat(10);
    const story = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Bertemu', text: 'Sebuah sapa.' }, { year: '', title: '', text: '' }, { year: '2024', title: 'Perjalanan kami', text: long }, { year: '2026', title: 'Menikah', text: 'Dengan restu keluarga.' }] });
    const html = renderToStaticMarkup(createElement(BeritaStory, { title: 'Cerita Kami', story, quote: '' }));
    expect((html.match(/data-story-layout="wide"/g) ?? []).length).toBe(2);
    expect((html.match(/<li /g) ?? []).length).toBe(3);
    expect(html).toContain(long);
    expect(html).not.toContain('data-dropcap');
    const longTitle = 'Perjalanan panjang untuk saling memahami dan memilih melangkah bersama';
    const headline = renderToStaticMarkup(createElement(BeritaStory, { title: 'Cerita Kami', story: JSON.stringify({ type: 'yearly-story', entries: [{ year: '2024', title: longTitle, text: long }] }), quote: '' }));
    expect(headline).toContain('data-title-length="long"'); expect(headline).toContain(longTitle);
    expect(renderToStaticMarkup(createElement(BeritaStory, { title: 'Cerita Kami', story: JSON.stringify({ type: 'yearly-story', entries: [] }), quote: '' }))).toBe('');
  });
  it('preserves separate event dates/maps and every uploaded gallery photo', () => {
    const html = renderToStaticMarkup(createElement(BeritaEvents, { title: 'Waktu & Tempat', lang: 'id', mapLabel: 'Lihat Lokasi', calendarLabel: 'Simpan', events: [{ title: 'Akad', when: '2027-11-27T10:00', place: 'Masjid', address: 'Bandung', maps: 'https://maps.google.com/a', calendar: 'https://calendar.google.com/a' }, { title: 'Resepsi', when: '2027-11-28T12:00', place: 'Gedung', address: 'Jakarta', maps: 'https://maps.google.com/b', calendar: '' }] }));
    for (const value of ['28 November 2027', 'Bandung', 'Jakarta', 'https://maps.google.com/a', 'https://maps.google.com/b', 'https://calendar.google.com/a']) expect(html).toContain(value);
    const gallery = renderToStaticMarkup(createElement(BeritaGallery, { title: 'Galeri', photos: Array.from({ length: 10 }, (_, i) => `/photos/${i}.webp`), onPhoto: () => {} }));
    expect((gallery.match(/<button /g) ?? []).length).toBe(10);
  });
  it('uses matching catalog photos only in demos and keeps one live countdown/no Premium gate', () => {
    const layout: Layout = { theme, sections: [{ id: 'cover', title: 'Sampul', fields: [{ key: 'foto', label: 'Foto', type: 'image', required: false }] }], coverLayouts: ['bingkai'], galeri: { maxPhotos: 10, maxVideos: 0 }, musik: { allowed: true, presets: [] }, palettes: [] };
    expect(sampleView(layout).data.cover?.foto).toBe('demo:cover');
    const thumb = renderToStaticMarkup(createElement(TemplateThumb, { theme, imageUrl: '/stale.webp' }));
    expect(thumb).toContain('/berita-demo-cover.webp'); expect(thumb).not.toContain('stale.webp');
    const view: InvitationViewData = { slug: 'customer', features: {}, media: {}, guestbook: [], rsvpEnabled: true, layout: { ...layout, theme: { ...theme, gate: 'kayon' }, sections: ['cover', 'cerita', 'tanggal_lokasi', 'countdown', 'rsvp'].map(id => ({ id, title: id, fields: [] })) }, data: { mempelai: { pria_nama: 'Rani', wanita_nama: 'Rasyid' }, cerita: { cerita: 'Kisah pribadi kami' }, tanggal_lokasi: { akad_tanggal: '2027-11-27T10:00' } } };
    const live = renderToStaticMarkup(createElement(InvitationView, { view, personalGuestName: 'Keluarga Hasan' }));
    expect(live).toContain('data-stationery="berita-bahagia"'); expect(live).toContain('Keluarga Hasan'); expect(live).toContain('Kisah pribadi kami');
    expect(live).not.toContain('linear-gradient(165deg');
    expect((live.match(/role="timer"/g) ?? []).length).toBe(1);
    expect(live).not.toContain('berita-demo'); expect(live).not.toContain('<svg'); expect(live).not.toContain('data-gate="closed"');
  });
});
