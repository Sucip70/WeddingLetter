import { defaultCoverLayout } from './cover-layouts';
import { resolveTemplateSamplePhotos } from './template-sample-photos';
import type { InvitationViewData, Layout } from './types';

// Isi contoh per key field, dipakai untuk demo template, hero, dan pratinjau builder admin.
const SAMPLE_TEXT: Record<string, string> = {
  pria_nama: 'Andi',
  pria_lengkap: 'Andi Pratama Wijaya',
  pria_ortu: 'Putra dari Bapak Hendra Wijaya & Ibu Ratna Sari',
  wanita_nama: 'Sinta',
  wanita_lengkap: 'Sinta Maharani Putri',
  wanita_ortu: 'Putri dari Bapak Agus Salim & Ibu Dewi Lestari',
  kutipan: 'Di antara sekian banyak pilihan, hatiku memilihmu, hari ini dan selamanya.',
  cerita: 'Kami bertemu di sebuah kedai kopi kecil di Bandung. Dari obrolan singkat tentang buku favorit, tumbuhlah cerita panjang yang kini kami rayakan bersama Anda.',
  akad_lokasi: 'Masjid Al-Ikhlas',
  akad_alamat: 'Jl. Merdeka No. 17, Bandung',
  akad_maps: 'https://maps.google.com',
  resepsi_lokasi: 'Gedung Serbaguna Cahaya',
  resepsi_alamat: 'Jl. Asia Afrika No. 88, Bandung',
  resepsi_maps: 'https://maps.google.com',
  pengantar: '',
  bank_1: 'BCA',
  rekening_1: '1234567890',
  atas_nama_1: 'Andi Pratama',
  bank_2: 'DANA',
  rekening_2: '081234567890',
  atas_nama_2: 'Sinta Maharani',
  alamat_kado: 'Jl. Melati No. 5, Bandung 40111',
};

// Sabtu pertama minimal 45 hari dari sekarang, jam 10.00 (resepsi jam 12.00) — format "YYYY-MM-DDTHH:mm".
function sampleDates() {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + 45);
  while (d.getUTCDay() !== 6) d.setUTCDate(d.getUTCDate() + 1);
  const p = (n: number) => String(n).padStart(2, '0');
  const day = `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
  return { akad_tanggal: `${day}T10:00`, resepsi_tanggal: `${day}T12:00` };
}

// Foto demo (Admin -> Foto demo): slot -> URL. Dipakai mengisi bingkai mempelai, galeri, dan (opsional) sampul.
export type DemoPhotos = Record<string, string>;
const GALLERY_SLOTS = ['gallery1', 'gallery2', 'gallery3', 'gallery4', 'gallery5', 'gallery6', 'gallery7', 'gallery8'];

// `coverLayout`: tata letak sampul yang diperagakan (bawaan: layout.coverDefault pilihan admin, lalu yang khusus
// tema / Foto berbingkai). Hanya untuk template yang punya pilihan tata letak (Standard & Premium); Basic tetap
// berornamen walau slot foto sampul terisi.
export function sampleView(layout: Pick<Layout, 'theme' | 'sections' | 'musik'> & { galeri?: Layout['galeri']; coverLayouts?: string[]; coverDefault?: string; artwork?: Layout['artwork']; designAssets?: Layout['designAssets']; samplePhotos?: Layout['samplePhotos'] }, extra: Partial<InvitationViewData> = {}, globalPhotos: DemoPhotos = {}, coverLayout?: string): InvitationViewData {
  const catatan = (layout.theme.motif ?? layout.theme.preset) === 'catatan-kita';
  const sepucuk = (layout.theme.motif ?? layout.theme.preset) === 'sepucuk-cerita';
  const frekuensi = (layout.theme.motif ?? layout.theme.preset) === 'satu-frekuensi';
  const simpul = (layout.theme.motif ?? layout.theme.preset) === 'simpul-bahagia';
  const ruang = (layout.theme.motif ?? layout.theme.preset) === 'ruang-temu';
  const starry = (layout.theme.motif ?? layout.theme.preset) === 'starry-night';
  const coffee = (layout.theme.motif ?? layout.theme.preset) === 'coffee-books';
  const fairy = (layout.theme.motif ?? layout.theme.preset) === 'fairytale';
  const senja = (layout.theme.motif ?? layout.theme.preset) === 'taman-senja';
  const meja = (layout.theme.motif ?? layout.theme.preset) === 'meja-kita';
  const berita = (layout.theme.motif ?? layout.theme.preset) === 'berita-bahagia';
  const tujuan = (layout.theme.motif ?? layout.theme.preset) === 'satu-tujuan';
  const sisi = (layout.theme.motif ?? layout.theme.preset) === 'sisi-a-sisi-b';
  const sketsa = (layout.theme.motif ?? layout.theme.preset) === 'sketsa-janji';
  const renda = (layout.theme.motif ?? layout.theme.preset) === 'renda-hening';
  const pita = (layout.theme.motif ?? layout.theme.preset) === 'pita-merah';
  const satin = (layout.theme.motif ?? layout.theme.preset) === 'satin-serenade';
  const dates = catatan || sepucuk || frekuensi || simpul || ruang || starry || coffee || fairy || senja || meja || berita || tujuan || sisi || sketsa || renda || pita || satin ? { akad_tanggal: '2026-11-28T10:00', resepsi_tanggal: '2026-11-28T12:00' } : sampleDates();
  const texts: Record<string, string> = catatan || sepucuk || frekuensi || simpul || ruang || starry || coffee || fairy || senja || meja || berita || tujuan || sisi || sketsa || renda || pita || satin ? {
    ...SAMPLE_TEXT,
    pria_lengkap: 'Andi Pratama', wanita_lengkap: 'Sinta Maharani',
    pria_ortu: 'Putra Bapak Hendra & Ibu Ratna', wanita_ortu: 'Putri Bapak Agus & Ibu Dewi',
    cerita: sepucuk ? 'Dari pertemuan sederhana, tumbuh sebuah rasa. Kini kami memilih melanjutkan perjalanan bersama.' : JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: frekuensi || ruang || starry || coffee || fairy || senja || meja || berita || tujuan || sisi || sketsa || renda || pita || satin ? 'Bertemu' : 'Pertama bertemu', text: '' }, { year: '2026', title: frekuensi || ruang || starry || coffee || fairy || senja || meja || berita || tujuan || sisi || sketsa || renda || pita || satin ? 'Menikah' : 'Memilih selamanya', text: '' }] }),
    kutipan: '', pengantar: sepucuk ? '' : frekuensi ? 'Kehadiran serta doa Anda berarti bagi kami.' : 'Kehadiran dan doa Anda berarti bagi kami.',
  } : SAMPLE_TEXT;
  if (starry) Object.assign(texts, { kutipan: 'Dari sebuah sapa, tumbuh cerita yang ingin kami jaga selamanya.' });
  if (coffee) Object.assign(texts, { kutipan: 'Dari teman bertukar cerita, menjadi tempat pulang yang sama.' });
  if (fairy) Object.assign(texts, { kutipan: 'Dua langkah yang semula berjalan sendiri, perlahan menemukan arah yang sama.' });
  if (senja) Object.assign(texts, { kutipan: '' });
  if (meja) Object.assign(texts, { kutipan: '' });
  if (berita) Object.assign(texts, { kutipan: '' });
  if (tujuan) Object.assign(texts, { kutipan: '' });
  if (sisi) Object.assign(texts, { kutipan: '' });
  if (sketsa) Object.assign(texts, { kutipan: '' });
  if (renda) Object.assign(texts, { kutipan: '' });
  if (pita) Object.assign(texts, { kutipan: '' });
  if (satin) Object.assign(texts, { kutipan: '' });
  if (simpul) Object.assign(texts, {
    cerita: JSON.stringify({ type: 'yearly-story', entries: [
      { year: '2022', title: 'Pertama bertemu', text: 'Sebuah pertemuan sederhana, yang menjadi awal dari banyak cerita baik.' },
      { year: '2024', title: 'Bertumbuh bersama', text: 'Belajar memahami, saling mendukung, dan berjalan di arah yang sama.' },
      { year: '2026', title: 'Memilih selamanya', text: 'Dengan doa dan restu orang-orang tercinta, kami mantap melangkah ke jenjang pernikahan.' },
    ] }), pengantar: 'Kehadiran dan doa Anda melengkapi hari bahagia kami.',
  });
  if (fairy) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Bertemu', text: '' }, { year: '2024', title: 'Bertumbuh', text: '' }, { year: '2026', title: 'Menikah', text: '' }] });
  if (senja) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  if (meja) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  if (berita) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  if (tujuan) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  if (sisi) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  if (sketsa) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  if (renda) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  if (pita) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  if (satin) texts.cerita = JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] });
  const photos = resolveTemplateSamplePhotos(layout, globalPhotos);
  const data: InvitationViewData['data'] = {};
  for (const section of layout.sections) {
    const values: Record<string, string> = {};
    for (const f of section.fields) {
      if (f.type === 'text' || f.type === 'textarea' || f.type === 'url') {
        if (texts[f.key]) values[f.key] = texts[f.key]!;
      } else if (f.type === 'datetime') {
        const d = dates[f.key as keyof typeof dates];
        if (d) values[f.key] = d;
      }
    }
    if (Object.keys(values).length) data[section.id] = values;
  }
  // Foto demo: hanya untuk field yang memang ada di template.
  const media: InvitationViewData['media'] = {};
  const has = (section: string, key: string) => layout.sections.find((s) => s.id === section)?.fields.some((f) => f.key === key) ?? false;
  const put = (section: string, key: string, slots: string[], list = false) => {
    const ids = slots.filter((slot) => photos[slot]).map((slot) => {
      media[`demo:${slot}`] = { url: photos[slot]!, type: 'PHOTO' };
      return `demo:${slot}`;
    });
    if (!ids.length || !has(section, key)) return;
    data[section] = { ...(data[section] ?? {}), [key]: list ? ids : ids[0]! };
  };
  const coverLayouts = layout.coverLayouts ?? [];
  if (catatan || sepucuk || frekuensi || simpul || ruang || starry || coffee || fairy || senja || meja || berita || tujuan || sisi || sketsa || renda || pita || satin) put('cover', 'foto', ['cover']);
  if (coverLayouts.length > 0 && has('cover', 'tata_letak')) {
    put('cover', 'foto', ['cover']);
    data.cover = { ...(data.cover ?? {}), tata_letak: coverLayout && coverLayouts.includes(coverLayout) ? coverLayout : defaultCoverLayout(coverLayouts, layout.coverDefault) };
  }
  put('mempelai', 'pria_foto', ['groom']);
  put('mempelai', 'wanita_foto', ['bride']);
  put('galeri', 'foto', GALLERY_SLOTS.slice(0, Math.max(0, Math.min(layout.galeri?.maxPhotos ?? 8, 8))), true);

  return {
    slug: 'contoh',
    templateName: 'Contoh',
    layout: { theme: layout.theme, sections: layout.sections, musik: { presets: layout.musik?.presets ?? [] }, coverLayouts, artwork: layout.artwork, designAssets: layout.designAssets },
    features: {},
    data,
    media,
    rsvpEnabled: layout.sections.some((s) => s.id === 'rsvp'),
    guestbook: [],
    ...extra,
  };
}
