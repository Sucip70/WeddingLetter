// Tata letak sampul (halaman pertama undangan). Daftar id & aturan ketersediaan sama dengan
// apps/api/src/templates/cover-layouts.ts (jaga tetap sinkron); gambarnya ada di components/invitation/cover.tsx.
import type { Tier } from './types';

export type CoverKind =
  | 'ornamen' | 'penuh' | 'penuh-atas' | 'bingkai' | 'medali' | 'terbagi' | 'berdua' | 'bingkai-penuh'
  | 'gapura' | 'portal' | 'karakter' | 'poster' | 'emas' | 'merpati' | 'bunga' | 'orbit' | 'menara';

// Foto yang dibutuhkan: none = tanpa foto; cover = foto sampul; couple = foto mempelai (atau foto sampul).
export type CoverNeeds = 'none' | 'cover' | 'couple';

export const COVER_LAYOUTS: Record<CoverKind, { label: string; hint: string; needs: CoverNeeds; themed?: boolean }> = {
  ornamen: { label: 'Ornamen', hint: 'Tanpa foto: hiasan dan pola tema.', needs: 'none' },
  penuh: { label: 'Foto penuh', hint: 'Foto memenuhi layar, tulisan di bagian bawah.', needs: 'cover' },
  'penuh-atas': { label: 'Foto penuh, nama di atas', hint: 'Foto memenuhi layar, nama di atas dan tombol di bawah.', needs: 'cover' },
  bingkai: { label: 'Foto berbingkai', hint: 'Foto kecil berbingkai di tengah, ornamen tema tetap terlihat.', needs: 'cover' },
  // jendela: { label: 'Jendela', hint: 'Foto di dalam jendela lengkung.', needs: 'cover' },
  medali: { label: 'Medali bulat', hint: 'Foto bulat dengan lingkaran hiasan.', needs: 'cover' },
  terbagi: { label: 'Terbagi', hint: 'Foto di atas yang memudar, kartu bertulisan di bawah.', needs: 'cover' },
  berdua: { label: 'Berdua', hint: 'Foto mempelai pria dan wanita berdampingan.', needs: 'couple' },
  'bingkai-penuh': { label: 'Bingkai penuh', hint: 'Foto memenuhi layar dengan garis bingkai di dalam tepi.', needs: 'cover' },
  gapura: { label: 'Gapura', hint: 'Foto di dalam gapura berukir.', needs: 'cover', themed: true },
  // hati: { label: 'Hati', hint: 'Foto berbentuk hati.', needs: 'cover', themed: true },
  portal: { label: 'Portal', hint: 'Foto di dalam portal bercincin yang berputar.', needs: 'cover', themed: true },
  // kristal: { label: 'Kristal', hint: 'Foto di dalam kristal es.', needs: 'cover', themed: true },
  karakter: { label: 'Pilih karakter', hint: 'Dua kartu karakter bergaya game.', needs: 'couple', themed: true },
  poster: { label: 'Poster film', hint: 'Poster dengan judul dan kredit.', needs: 'cover', themed: true },
  emas: { label: 'Bingkai emas', hint: 'Foto di dalam lengkungan berukir emas.', needs: 'cover', themed: true },
  bunga: { label: 'Lengkung bunga', hint: 'Foto di lengkungan putih bermahkota bunga warna-warni.', needs: 'cover', themed: true },
  orbit: { label: 'Planet bercincin', hint: 'Foto di planet dengan cincin orbit, bulan, dan bintang.', needs: 'cover', themed: true },
  menara: { label: 'Jendela menara', hint: 'Foto di jendela lengkung dengan bulan sabit dan lilin melayang.', needs: 'cover', themed: true },
  merpati: { label: 'Sepasang merpati', hint: 'Foto oval dengan dua merpati dan lily.', needs: 'cover', themed: true },
};

const GENERIC: CoverKind[] = ['ornamen', 'penuh', 'penuh-atas', 'bingkai', 'medali', 'terbagi', 'berdua', 'bingkai-penuh'];
const THEME_BY_DESIGN: Record<string, CoverKind> = {
  galaksi: 'orbit', sihir: 'menara', elegant: 'emas', buket: 'bunga',
};

// Untuk pratinjau di builder (paket & tema belum tersimpan). Undangan sungguhan memakai daftar dari API.
// Layout khusus tema yang juga tersedia di Standard (sinkron dengan STANDARD_THEME_COVERS di API).
const STANDARD_THEME_COVERS: readonly string[] = ['emas', 'bunga'];
const SEKAR_KERATON_REVIEW_COVERS: CoverKind[] = ['ornamen', 'penuh', 'bingkai', 'berdua', 'terbagi'];

export function coverLayoutsFor(tier: Tier, motif: string): CoverKind[] {
  if (tier === 'BASIC') return [];
  if (['catatan-kita', 'sepucuk-cerita', 'satu-frekuensi'].includes(motif)) return [];
  if (motif === 'simpul-bahagia' || motif === 'ruang-temu' || motif === 'starry-night' || motif === 'coffee-books' || motif === 'fairytale' || motif === 'taman-senja' || motif === 'meja-kita' || motif === 'berita-bahagia' || motif === 'satu-tujuan' || motif === 'sisi-a-sisi-b' || motif === 'sketsa-janji' || motif === 'renda-hening' || motif === 'pita-merah' || motif === 'satin-serenade') return [...SEKAR_KERATON_REVIEW_COVERS];
  if (motif === 'jawa-sekar-keraton') return [...SEKAR_KERATON_REVIEW_COVERS];
  const themed = THEME_BY_DESIGN[motif];
  const special = tier === 'PREMIUM' || (tier === 'STANDARD' && themed && STANDARD_THEME_COVERS.includes(themed)) ? themed : undefined;
  return special ? [...GENERIC, special] : [...GENERIC];
}

export const isCoverKind = (v: unknown): v is CoverKind => typeof v === 'string' && v in COVER_LAYOUTS;

// Layout awal untuk template ini: bawaan pilihan admin (layout.coverDefault) bila tersedia; kalau tidak,
// layout khusus tema bila ada, kalau tidak "Foto berbingkai".
export function defaultCoverLayout(available: string[], preferred?: string): CoverKind {
  if (preferred && isCoverKind(preferred) && available.includes(preferred)) return preferred;
  const themed = available.find((k) => isCoverKind(k) && COVER_LAYOUTS[k].themed);
  return (themed as CoverKind | undefined) ?? 'bingkai';
}

// Layout yang benar-benar dipakai bila foto yang dibutuhkan belum ada: kembali ke Ornamen.
export function resolveCover(kind: CoverKind, photos: { cover?: string; groom?: string; bride?: string }): CoverKind {
  const needs = COVER_LAYOUTS[kind].needs;
  if (needs === 'cover') return photos.cover ? kind : 'ornamen';
  if (needs === 'couple') return photos.groom || photos.bride || photos.cover ? kind : 'ornamen';
  return kind;
}
