import { BadRequestException } from '@nestjs/common';
import { applyPalette, normalizeLayout } from './layout.js';
import { BASIC_DESIGN_IDS, BASIC_PALETTES, basicPalettes, DESIGNS, GATE_KINDS, GROUP_ORDER, autoPalettes, designById } from './themes.js';

const HEX = /^#[0-9a-f]{6}$/i;

describe('registry desain', () => {
  it('hanya memuat desain yang masih memiliki template published', () => {
    expect(DESIGNS.map((x) => x.id)).toEqual([
      'catatan-kita',
      'sepucuk-cerita',
      'satu-frekuensi',
      'simpul-bahagia',
      'ruang-temu',
      'starry-night',
      'coffee-books',
      'fairytale',
      'taman-senja',
      'meja-kita',
      'berita-bahagia',
      'satu-tujuan',
      'sisi-a-sisi-b',
      'sketsa-janji',
      'renda-hening',
      'pita-merah',
      'satin-serenade',
      'rustic', 'floral', 'buket', 'garden', 'lavender', 'hortensia', 'marigold', 'elegant', 'wisteria', 'jawa-sekar-keraton', 'pusako-minang', 'horas-nauli', 'pawiwahan-agung', 'hong-xi', 'noor-e-nikah', 'vivaha-rani',
      'galaksi', 'sihir', 'semi', 'panas', 'gugur', 'salju',
    ]);
  });

  it('id unik, format id aman, dan grup dikenal', () => {
    const ids = DESIGNS.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const design of DESIGNS) {
      expect(design.id).toMatch(/^[a-z0-9-]{2,30}$/);
      expect(GROUP_ORDER).toContain(design.group);
    }
  });

  it('setiap grup punya desain dan warna berupa hex 6 digit', () => {
    for (const group of GROUP_ORDER) expect(DESIGNS.some((x) => x.group === group)).toBe(true);
    for (const design of DESIGNS) {
      for (const color of [design.primary, design.secondary, design.background, design.text]) expect(color).toMatch(HEX);
    }
  });
});

describe('paket Basic', () => {
  it('desain Basic ada di registry: rustic, floral, elegant, buket, garden', () => {
    expect([...BASIC_DESIGN_IDS]).toEqual(['rustic', 'floral', 'elegant', 'buket', 'garden', 'catatan-kita', 'sepucuk-cerita', 'satu-frekuensi']);
    for (const id of BASIC_DESIGN_IDS) expect(designById(id)).toBeDefined();
  });
});

describe('Taman Botani', () => {
  const lum = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    const c = [16, 8, 0].map((s) => {
      const v = ((n >> s) & 255) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
  };
  const contrast = (a: string, b: string) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

  it('desain klasik bergerbang "taman" (surat daun hijau), tersedia di semua paket, dan Basic memakai palet desain', () => {
    const d = designById('garden')!;
    expect(d.name).toBe('Taman Botani');
    expect(d.group).toBe('klasik');
    expect(d.gate).toBe('taman');
    expect(GATE_KINDS).toContain('taman');
    expect(BASIC_DESIGN_IDS).toContain('garden');
    expect(basicPalettes('garden')).toEqual(autoPalettes(d));
    expect(autoPalettes(d).length).toBeGreaterThanOrEqual(5);
  });

  it('warna utama & teks cukup kontras di atas latar tiap palet (judul, tombol, dan garis bingkai terbaca)', () => {
    for (const p of autoPalettes(designById('garden')!)) {
      expect(contrast(p.primary, p.background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(p.text, p.background)).toBeGreaterThanOrEqual(7);
    }
  });
});

describe('Lavender, Hortensia, Marigold (warna dominan)', () => {
  const lum = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    const c = [16, 8, 0].map((s) => {
      const v = ((n >> s) & 255) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
  };
  const contrast = (a: string, b: string) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const hue = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((x) => x / 255) as [number, number, number];
    const max = Math.max(r, g, b);
    const d = max - Math.min(r, g, b);
    const h = d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return h * 60;
  };

  it('desain klasik Standard & Premium (bukan Basic) dengan gerbang yang valid', () => {
    for (const id of ['lavender', 'hortensia', 'marigold']) {
      const d = designById(id)!;
      expect(d.group).toBe('klasik');
      expect(GATE_KINDS).toContain(d.gate);
      expect(BASIC_DESIGN_IDS).not.toContain(id);
      expect(autoPalettes(d).length).toBeGreaterThanOrEqual(5);
    }
  });

  it.each([['lavender', 250, 330], ['hortensia', 175, 235], ['marigold', 10, 50]])('%s: rona warna utama tiap palet sesuai warna dominan (%i-%i derajat)', (id, lo, hi) => {
    for (const p of autoPalettes(designById(id)!)) {
      const h = hue(p.primary);
      expect(h).toBeGreaterThanOrEqual(lo);
      expect(h).toBeLessThanOrEqual(hi);
    }
  });

  it.each(['lavender', 'hortensia', 'marigold'])('%s: id palet unik, warna utama & teks cukup kontras di atas latar', (id) => {
    const palettes = autoPalettes(designById(id)!);
    expect(new Set(palettes.map((p) => p.id)).size).toBe(palettes.length);
    for (const p of palettes) {
      for (const c of [p.primary, p.secondary, p.background, p.text]) expect(c).toMatch(HEX);
      expect(contrast(p.primary, p.background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(p.text, p.background)).toBeGreaterThanOrEqual(7);
    }
  });
});

describe('Buket Pengantin', () => {
  const lum = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    const c = [16, 8, 0].map((s) => {
      const v = ((n >> s) & 255) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
  };
  const contrast = (a: string, b: string) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

  it('desain klasik bergerbang "bouquet", tersedia di Basic, dan paket Basic memakai palet desain (bukan 8 warna bumi)', () => {
    const d = designById('buket')!;
    expect(d.group).toBe('klasik');
    expect(d.gate).toBe('bouquet');
    expect(BASIC_DESIGN_IDS).toContain('buket');
    expect(basicPalettes('buket')).toEqual(autoPalettes(d));
    expect(basicPalettes('rustic')).toBe(BASIC_PALETTES);
  });

  it('latar tetap putih di semua palet dan warna utama cukup kontras (judul & tombol) di atas putih', () => {
    const palettes = autoPalettes(designById('buket')!);
    expect(palettes.length).toBeGreaterThanOrEqual(5);
    for (const p of palettes) {
      expect(p.background.toLowerCase()).toBe('#ffffff');
      expect(contrast(p.primary, '#ffffff')).toBeGreaterThanOrEqual(4.5);
      expect(contrast(p.text, '#ffffff')).toBeGreaterThanOrEqual(7);
    }
  });
});

describe('gerbang pembuka', () => {
  it('setiap desain punya gerbang bawaan yang valid; semua jenis gerbang dipakai minimal satu desain', () => {
    for (const design of DESIGNS) expect([...GATE_KINDS, 'none']).toContain(design.gate);
    const used = new Set(DESIGNS.map((x) => x.gate).filter(x => x !== 'none'));
    expect([...used].sort()).toEqual([...GATE_KINDS].sort());
  });

  it('normalizeLayout: gerbang bawaan none; nilai sah dipakai; nilai asing dibuang tanpa melempar', () => {
    expect(normalizeLayout({ theme: { preset: 'rustic' } }).theme.gate).toBe('none');
    expect(normalizeLayout({ theme: { preset: 'rustic', gate: 'twine' } }).theme.gate).toBe('twine');
    expect(normalizeLayout({ theme: { preset: 'rustic', gate: 'none' } }).theme.gate).toBe('none');
    expect(() => normalizeLayout({ theme: { preset: 'rustic', gate: 'door' } })).not.toThrow();
    expect(normalizeLayout({ theme: { preset: 'rustic', gate: 'door' } }).theme.gate).toBe('none');
  });

  it('pemilihan gerbang sesuai rekomendasi tema (contoh)', () => {
    expect(designById('sihir')!.gate).toBe('portal');
    expect(designById('garden')!.gate).toBe('taman');
    expect(designById('buket')!.gate).toBe('bouquet');
    expect(designById('gugur')!.gate).toBe('leaves');
  });
});

describe('palet warna', () => {
  it('delapan palet Basic valid dan id unik', () => {
    expect(BASIC_PALETTES).toHaveLength(8);
    expect(new Set(BASIC_PALETTES.map((p) => p.id)).size).toBe(8);
    for (const p of BASIC_PALETTES) for (const c of [p.primary, p.secondary, p.background, p.text]) expect(c).toMatch(HEX);
  });

  it('palet pertama Basic = warna bawaan desain rustic, jadi tidak ada entri "bawaan" tambahan', () => {
    const layout = normalizeLayout({ theme: { preset: 'rustic' }, palettes: BASIC_PALETTES }, 'klasik');
    expect(layout.palettes).toHaveLength(8);
    expect(layout.palettes.some((p) => p.id === 'bawaan')).toBe(false);
  });

  it('desain lain mendapat varian otomatis + entri "bawaan"; desain warna tetap tidak', () => {
    const semi = designById('semi')!;
    const layout = normalizeLayout({ theme: { preset: 'semi' }, palettes: autoPalettes(semi) }, 'musim');
    expect(layout.palettes.map((p) => p.id)).toEqual(['bawaan', 'hangat', 'sejuk']);
    for (const p of layout.palettes) for (const c of [p.primary, p.secondary, p.background, p.text]) expect(c).toMatch(HEX);
    expect(autoPalettes(designById('galaksi')!)).toEqual([]);
  });

  it.each(['elegant', 'buket', 'garden', 'lavender', 'hortensia', 'marigold', 'wisteria'])('%s memakai palet pilihan tangan (bukan geseran rona): id unik, warna valid, latar terang & teks gelap', (id) => {
    const palettes = autoPalettes(designById(id)!);
    expect(palettes.length).toBeGreaterThan(0);
    expect(new Set(palettes.map((p) => p.id)).size).toBe(palettes.length);
    const lum = (hex: string) => {
      const n = parseInt(hex.slice(1), 16);
      return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
    };
    for (const p of palettes) {
      for (const c of [p.primary, p.secondary, p.background, p.text]) expect(c).toMatch(HEX);
      expect(p.id).not.toBe('bawaan');
      expect(lum(p.background)).toBeGreaterThan(0.85);
      expect(lum(p.text)).toBeLessThan(0.25);
    }
  });

  it('applyPalette mengganti warna snapshot dan menolak id yang tidak ada', () => {
    const layout = normalizeLayout({ theme: { preset: 'rustic' }, palettes: BASIC_PALETTES }, 'klasik');
    const lavender = BASIC_PALETTES.find((p) => p.id === 'lavender')!;
    const applied = applyPalette(layout, 'lavender');
    expect(applied.theme.primary).toBe(lavender.primary);
    expect(applied.theme.background).toBe(lavender.background);
    expect(applied.theme.motif).toBe('rustic');
    expect(applyPalette(layout, undefined)).toBe(layout);
    expect(() => applyPalette(layout, 'tidak-ada')).toThrow(BadRequestException);
  });
});

describe('normalizeLayout: motif & fx', () => {
  it('motif mengikuti preset bila tidak diisi, fx bawaan none', () => {
    const layout = normalizeLayout({ theme: { preset: 'wisteria' } }, 'klasik');
    expect(layout.theme.motif).toBe('wisteria');
    expect(layout.theme.fx).toBe('none');
    expect(layout.theme.primary).toBe(designById('wisteria')!.primary);
  });

  it('fx dan motif eksplisit dipakai; nilai fx tidak valid dibuang tanpa melempar', () => {
    expect(normalizeLayout({ theme: { preset: 'floral', motif: 'hortensia', fx: 'premium' } }).theme).toMatchObject({ motif: 'hortensia', fx: 'premium' });
    expect(() => normalizeLayout({ theme: { preset: 'floral', fx: 'gila' } })).not.toThrow();
  });

  it('URL preset lagu yang berbahaya ditolak (bukan https atau /audio/*.mp3)', () => {
    const layout = normalizeLayout({ musik: { allowed: true, presets: [{ name: 'x', url: 'javascript:alert(1)' }] } });
    expect(layout.musik.presets).toEqual([]);
  });
});
