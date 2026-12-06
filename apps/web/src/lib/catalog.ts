import { apiFetch } from './api';
import { GATE_LABEL } from './types';
import type { AddOn, DesignInfo, FxLevel, Palette, Template, TemplateDetail, ThemeGroup, Tier } from './types';

export const TIER_LABEL: Record<Tier, string> = { BASIC: 'Basic', STANDARD: 'Standard', PREMIUM: 'Premium' };

// Urutan & nama grup tema (sama dengan apps/api/src/templates/themes.ts).
export const GROUP_ORDER: ThemeGroup[] = ['klasik', 'suku', 'film', 'musim'];
export const GROUP_LABEL: Record<ThemeGroup, string> = {
  klasik: 'Klasik',
  suku: 'Suku & Budaya',
  film: 'Fantasi',
  musim: 'Musim',
};
export const FX_LABEL: Record<FxLevel, string> = { none: 'Tanpa animasi', standard: 'Animasi standar', premium: 'Animasi penuh' };

export interface DesignEntry {
  key: string;
  design: DesignInfo | null;
  name: string;
  group: string;
  palettes: Palette[];
  // Baris template per paket (termurah dulu). Satu desain bisa dipakai di beberapa paket.
  rows: Template[];
}

// Mengelompokkan baris template (desain x paket) menjadi satu entri per desain untuk katalog.
export function groupByDesign(all: Template[]): DesignEntry[] {
  const map = new Map<string, DesignEntry>();
  for (const t of all) {
    const key = t.design?.id ?? t.id;
    let entry = map.get(key);
    if (!entry) {
      entry = { key, design: t.design, name: t.design?.name ?? t.name, group: t.design?.group ?? t.category, palettes: t.layout.palettes ?? [], rows: [] };
      map.set(key, entry);
    }
    entry.rows.push(t);
  }
  const groupRank = (g: string) => {
    const i = GROUP_ORDER.indexOf(g as ThemeGroup);
    return i === -1 ? GROUP_ORDER.length : i;
  };
  const entries = [...map.values()]
    .map((e) => ({ ...e, rows: e.rows.sort((a, b) => a.price - b.price) }))
    .sort((a, b) => groupRank(a.group) - groupRank(b.group));
  // Tukar slot katalog, bukan identitas, harga, atau timestamp template.
  // Bila salah satu desain tidak tersedia, pertahankan urutan yang ada.
  for (const [first, second] of [['satin-serenade', 'marigold'], ['pita-merah', 'hortensia']]) {
    const a = entries.findIndex((e) => e.key === first);
    const b = entries.findIndex((e) => e.key === second);
    if (a !== -1 && b !== -1 && entries[a].group === entries[b].group) {
      [entries[a], entries[b]] = [entries[b], entries[a]];
    }
  }
  // Explicit catalog positions override legacy slots and categories. Old packets
  // without positions retain their existing order; ties are stable across databases.
  const rank = (entry: DesignEntry) => {
    const orders = entry.rows.flatMap(row => typeof row.catalogOrder === 'number' ? [row.catalogOrder] : []);
    return orders.length ? Math.min(...orders) : Infinity;
  };
  return entries.sort((a, b) => {
    const left = rank(a), right = rank(b);
    if (left !== right) return left < right ? -1 : 1;
    return Number.isFinite(left) ? a.key.localeCompare(b.key) : 0;
  });
}

// Home previews and links must use selected tiers only. The full catalog still
// groups every published tier through groupByDesign without this filtering.
export function homeShowcase(all: Template[]): DesignEntry[] {
  const ranked = groupByDesign(all.filter((t) => t.status === 'PUBLISHED' && t.showOnHome))
    .flatMap((entry) => {
      const selected = entry.rows.filter((t) => t.showOnHome);
      return selected.length ? [{ entry, order: Math.min(...selected.map((t) => t.homeOrder ?? 0)) }] : [];
    });
  return ranked.sort((a, b) => a.order - b.order || a.entry.key.localeCompare(b.entry.key))
    .map(({ entry }) => entry);
}

export const getTemplates = (query: { category?: string; tier?: string } = {}) => {
  const q = new URLSearchParams();
  if (query.category) q.set('category', query.category);
  if (query.tier) q.set('tier', query.tier);
  return apiFetch<Template[]>(`/templates${q.size ? `?${q}` : ''}`);
};

export const getTemplate = (id: string) => apiFetch<TemplateDetail>(`/templates/${id}`);
// Foto contoh untuk demo (peta slot -> URL). Gagal/kosong = demo memakai kotak placeholder.
export const getDemoPhotos = () => apiFetch<Record<string, string>>('/demo-photos').catch(() => ({}) as Record<string, string>);
export const getAddOns = () => apiFetch<AddOn[]>('/pricing/add-ons');

const SECTION_LABEL: Record<string, string> = {
  cerita: 'Cerita kami',
  countdown: 'Hitung mundur',
  rsvp: 'RSVP online',
  amplop_digital: 'Amplop digital',
  buku_tamu: 'Buku Tamu + QR Scan',
};

// Ringkasan fitur template untuk kartu & halaman detail.
export function templateFeatures(t: Pick<Template, 'layout' | 'includedWeeks'>) {
  const { layout } = t;
  const ids = layout.sections.map((s) => s.id);
  const features: string[] = [];
  if (ids.includes('galeri')) features.push(`Galeri ${layout.galeri.maxPhotos} foto${layout.galeri.maxVideos ? ` + ${layout.galeri.maxVideos} video` : ''}`);
  const tracks = layout.musik.count ?? layout.musik.presets.length;
  if (layout.musik.allowed) features.push(tracks > 1 ? `Musik latar (${tracks} pilihan lagu)` : 'Musik latar');
  if (layout.theme.fx !== 'none') features.push(FX_LABEL[layout.theme.fx]);
  if (layout.theme.gate && layout.theme.gate !== 'none') features.push(`Gerbang pembuka: ${(layout.theme.motif ?? layout.theme.preset) === 'garden' ? 'Serambi Botani' : (layout.theme.motif ?? layout.theme.preset) === 'hortensia' ? 'Hortensia Atelier' : (layout.theme.motif ?? layout.theme.preset) === 'marigold' ? 'Pita Senja' : (layout.theme.motif ?? layout.theme.preset) === 'wisteria' ? 'Porselen Wisteria' : (layout.theme.motif ?? layout.theme.preset) === 'lavender' ? 'Surat Herbarium Lavender' : GATE_LABEL[layout.theme.gate]}`);
  if ((layout.palettes?.length ?? 0) > 1) features.push(`${layout.palettes.length} pilihan warna`);
  for (const id of ['rsvp', 'amplop_digital', 'buku_tamu', 'countdown', 'cerita']) if (ids.includes(id)) features.push(SECTION_LABEL[id]!);
  features.push(`Masa aktif ${t.includedWeeks} minggu`);
  return features;
}

// Package comparisons summarize every design, not whichever template comes first.
// Design-specific details remain available through templateFeatures on template pages.
export function packageFeatures(rows: Pick<Template, 'layout' | 'includedWeeks'>[]): string[] {
  if (!rows.length) return [];
  const features: string[] = [];
  const allHave = (id: string) => rows.every(t => t.layout.sections.some(s => s.id === id));
  if (allHave('galeri')) {
    const photos = rows.map(t => t.layout.galeri.maxPhotos);
    const videos = rows.map(t => t.layout.galeri.maxVideos);
    const range = (values: number[]) => Math.min(...values) === Math.max(...values) ? `${values[0]}` : `${Math.min(...values)}–${Math.max(...values)}`;
    features.push(`Galeri hingga ${range(photos)} foto${Math.max(...videos) > 0 ? ` + ${range(videos)} video` : ''}`);
  }
  if (rows.every(t => t.layout.musik.allowed)) features.push('Musik latar');
  const effects = new Set(rows.map(t => t.layout.theme.fx));
  if (effects.size === 1) features.push(FX_LABEL[rows[0].layout.theme.fx]);
  else features.push('Animasi sesuai desain pilihan');
  const hasGate = rows.map(t => !!t.layout.theme.gate && t.layout.theme.gate !== 'none');
  if (hasGate.some(Boolean)) features.push(hasGate.every(Boolean) ? 'Gerbang animasi sesuai desain' : 'Gerbang animasi pada desain tertentu');
  for (const id of ['cerita', 'countdown', 'rsvp', 'amplop_digital', 'buku_tamu']) if (allHave(id)) features.push(SECTION_LABEL[id]!);
  const weeks = rows.map(t => t.includedWeeks);
  features.push(Math.min(...weeks) === Math.max(...weeks) ? `Masa aktif ${weeks[0]} minggu` : `Masa aktif ${Math.min(...weeks)}–${Math.max(...weeks)} minggu, sesuai desain`);
  return features;
}

// Deskripsi add-on untuk halaman harga.
export const ADDON_DESC: Record<string, string> = {
  PHOTO_PACK_5: 'Foto galeri di atas kuota template, per paket 5 foto (maks. 5 MB per foto).',
  CUSTOM_SONG: 'Unggah lagu pilihan Anda sendiri (maks. 8 MB, 1 lagu).',
  RSVP_ONLINE: 'Tamu bisa konfirmasi hadir langsung dari undangan. Gratis di template yang sudah menyertakannya.',
  DIGITAL_ENVELOPE: 'Rekening / e-wallet untuk tanda kasih digital. Gratis di template Premium.',
  GUEST_BOOK: 'Ucapan dan doa dari tamu, QR personal tamu, serta scan kehadiran di hari acara. Sudah termasuk jika template menyediakan Buku Tamu.',
  CUSTOM_DOMAIN: 'Link undangan pendek pilihan Anda, mis. weddingletter.id/u/andi-sinta.',
  TRANSLATION_EN: 'Tombol ganti bahasa Indonesia ↔ Inggris di halaman undangan.',
  MEDIA_RENTAL_WEEK: 'Video & foto besar dihitung seperti sewa penyimpanan: ukuran (MB) × lama tayang (minggu) × tarif.',
  EXTEND_ACTIVE_WEEK: 'Perpanjang masa aktif undangan per minggu, kapan saja sebelum data dihapus (masa tenggang 30 hari).',
};
