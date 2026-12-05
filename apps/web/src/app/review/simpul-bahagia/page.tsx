import { notFound } from 'next/navigation';
import { InvitationView } from '@/components/invitation/invitation-view';
import { resolveTemplateSamplePhotos } from '@/lib/template-sample-photos';
import type { InvitationViewData } from '@/lib/types';

export const metadata = { title: 'Simpul Bahagia — review implementasi', robots: { index: false, follow: false } };
export default async function Review({ searchParams }: { searchParams: Promise<{ long?: string; photo?: string; size?: string; kind?: string; future?: string; motion?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const q = await searchParams;
  const theme: InvitationViewData['layout']['theme'] = { preset: 'simpul-bahagia', motif: 'simpul-bahagia', fx: q.motion === 'none' ? 'none' : 'standard', gate: 'none', primary: '#264d7d', secondary: '#668ec4', background: '#fff8eb', text: '#203f65', headingFont: 'serif', bodyFont: 'source' };
  const photos = resolveTemplateSamplePhotos({ theme });
  const media = q.photo === 'none' ? {} : Object.fromEntries(Object.entries(photos).filter(([, url]) => url).map(([id, url]) => [id, { url, type: 'PHOTO' }]));
  const day = q.future === 'true' ? '2027-11-27' : '2026-11-28';
  const covers = ['ornamen', 'penuh', 'bingkai', 'berdua', 'terbagi'];
  const view: InvitationViewData = {
    slug: 'simpul-review', features: {}, media, rsvpEnabled: true, guestbook: [],
    layout: { theme, sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'].map(id => ({ id, title: id, fields: [] })), coverLayouts: covers, musik: { presets: [] } },
    data: {
      cover: { foto: 'cover', tata_letak: covers.includes(q.kind ?? '') ? q.kind! : 'bingkai' },
      mempelai: { pria_nama: q.long === 'true' ? 'Alexandra Putri' : 'Andi', wanita_nama: q.long === 'true' ? 'Muhammad Rasyid' : 'Sinta', pria_lengkap: q.long === 'true' ? 'Alexandra Putri Kusumawardhani' : 'Andi Pratama', wanita_lengkap: q.long === 'true' ? 'Muhammad Rasyid Pratama Wijaya' : 'Sinta Maharani', pria_ortu: 'Putra Bapak Hendra & Ibu Ratna', wanita_ortu: 'Putri Bapak Agus & Ibu Dewi', pria_foto: 'groom', wanita_foto: 'bride' },
      cerita: { cerita: JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Pertama bertemu', text: 'Sebuah pertemuan sederhana, yang menjadi awal dari banyak cerita baik.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Belajar memahami, saling mendukung, dan berjalan di arah yang sama.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan doa dan restu orang-orang tercinta, kami mantap melangkah ke jenjang pernikahan.' }] }) },
      tanggal_lokasi: { akad_tanggal: `${day}T10:00`, akad_lokasi: 'Masjid Al-Ikhlas', akad_alamat: 'Bandung', akad_maps: 'https://maps.google.com', resepsi_tanggal: `${day}T12:00`, resepsi_lokasi: 'Gedung Cahaya', resepsi_alamat: 'Bandung', resepsi_maps: 'https://maps.google.com' },
      galeri: { foto: ['gallery1', 'gallery2', 'gallery3', 'gallery4'] },
      rsvp: { pengantar: 'Kehadiran dan doa Anda melengkapi hari bahagia kami.' },
    },
  };
  const size = q.size === 'short' ? { width: 320, height: 568 } : q.size === 'tall' ? { width: 440, height: 956 } : { width: 390, height: 914 };
  return <main style={{ ...size, position: 'relative' }}><InvitationView view={view} embedded placeholders mode="preview" personalGuestName={q.long === 'true' ? 'Bapak/Ibu Rahmat Hidayat beserta Keluarga Besar' : 'Bapak/Ibu Rahmat & Keluarga'} /></main>;
}
