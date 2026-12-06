import { describe, expect, it } from 'vitest';
import { packageFeatures, templateFeatures } from './catalog';
import type { Template } from './types';

const offering = (): Pick<Template, 'layout' | 'includedWeeks'> => ({
  includedWeeks: 4,
  layout: {
    theme: { preset: 'elegant', motif: 'elegant', fx: 'premium', gate: 'ring', primary: '#111111', secondary: '#222222', background: '#ffffff', text: '#111111', headingFont: 'serif', bodyFont: 'sans' },
    sections: ['cover', 'mempelai', 'tanggal_lokasi', 'galeri', 'cerita', 'countdown', 'rsvp', 'amplop_digital', 'buku_tamu'].map(id => ({ id, title: id, fields: [] })),
    galeri: { maxPhotos: 20, maxVideos: 1 }, musik: { allowed: true, count: 12, presets: [] },
    palettes: ['a', 'b', 'c', 'd'].map(id => ({ id, name: id, primary: '#111111', secondary: '#222222', background: '#ffffff', text: '#111111' })),
  },
});

describe('pricing package summaries', () => {
  it('describes benefits without leaking a particular gate, palette count or music count', () => {
    const row = offering();
    const features = packageFeatures([row]);
    expect(features).toEqual(['Galeri hingga 20 foto + 1 video', 'Musik latar', 'Animasi penuh', 'Gerbang animasi sesuai desain', 'Cerita kami', 'Hitung mundur', 'RSVP online', 'Amplop digital', 'Buku Tamu + QR Scan', 'Masa aktif 4 minggu']);
    expect(features.join(' ')).not.toMatch(/Kotak cincin|pilihan warna|pilihan lagu/);
    expect(templateFeatures(row).join(' ')).toContain('4 pilihan warna');
    expect(templateFeatures(row)).toContain('Gerbang pembuka: Kotak cincin');
  });
  it('is independent of template order and qualifies features that vary by design', () => {
    const a = offering(); const b = offering();
    b.layout.theme = { ...b.layout.theme, gate: 'none', fx: 'none' };
    b.layout.galeri = { maxPhotos: 10, maxVideos: 0 }; b.includedWeeks = 6;
    b.layout.sections = b.layout.sections.filter(s => s.id !== 'buku_tamu');
    const features = packageFeatures([a, b]);
    expect(features).toEqual(packageFeatures([b, a]));
    expect(features).toContain('Galeri hingga 10–20 foto + 0–1 video');
    expect(features).toContain('Gerbang animasi pada desain tertentu');
    expect(features).not.toContain('Buku Tamu + QR Scan');
    expect(features).toContain('Masa aktif 4–6 minggu, sesuai desain');
  });
  it('handles empty packages and keeps Basic honest about animation', () => {
    expect(packageFeatures([])).toEqual([]);
    const row = offering(); row.layout.theme = { ...row.layout.theme, gate: 'none', fx: 'none' };
    expect(packageFeatures([row])).toContain('Tanpa animasi');
    expect(packageFeatures([row]).join(' ')).not.toContain('Gerbang');
  });
});
