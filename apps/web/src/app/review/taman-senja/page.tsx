import { notFound } from 'next/navigation';
import { InvitationView } from '@/components/invitation/invitation-view';
import { resolveTemplateSamplePhotos } from '@/lib/template-sample-photos';
import type { InvitationViewData } from '@/lib/types';

export const metadata = { title: 'Taman Senja — review implementasi', robots: { index: false, follow: false } };
export default async function Review({ searchParams }: { searchParams: Promise<{ long?: string; photo?: string; size?: string; kind?: string; future?: string; motion?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const q = await searchParams;
  const theme: InvitationViewData['layout']['theme'] = { preset: 'taman-senja', motif: 'taman-senja', fx: q.motion === 'none' ? 'none' : 'standard', gate: 'none', primary: '#552c48', secondary: '#edac7d', background: '#fff3dd', text: '#552c48', headingFont: 'serif', bodyFont: 'source' };
  const photos = resolveTemplateSamplePhotos({ theme });
  const media = q.photo === 'none' ? {} : Object.fromEntries(Object.entries(photos).filter(([, url]) => url).map(([id, url]) => [id, { url, type: 'PHOTO' }]));
  const day = q.future === 'true' ? '2027-11-27' : '2026-11-28';
  const covers = ['ornamen', 'penuh', 'bingkai', 'berdua', 'terbagi'];
  const view: InvitationViewData = {
    slug: 'senja-review', features: {}, media, rsvpEnabled: true, guestbook: [],
    layout: { theme, sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'countdown', 'galeri', 'rsvp'].map(id => ({ id, title: id, fields: [] })), coverLayouts: covers, musik: { presets: [] } },
    data: {
      cover: { foto: 'cover', tata_letak: covers.includes(q.kind ?? '') ? q.kind! : 'ornamen' },
      mempelai: { pria_nama: q.long === 'true' ? 'Alexandra Putri' : 'Andi', wanita_nama: q.long === 'true' ? 'Muhammad Rasyid' : 'Sinta', pria_lengkap: q.long === 'true' ? 'Alexandra Putri Kusumawardhani' : 'Andi Pratama', wanita_lengkap: q.long === 'true' ? 'Muhammad Rasyid Pratama Wijaya' : 'Sinta Maharani', pria_ortu: 'Putra Bapak Hendra & Ibu Ratna', wanita_ortu: 'Putri Bapak Agus & Ibu Dewi', pria_foto: 'groom', wanita_foto: 'bride' },
      cerita: { kutipan: '', cerita: JSON.stringify({ type: 'yearly-story', entries: [{ year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' }, { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' }, { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' }] }) },
      tanggal_lokasi: { akad_tanggal: `${day}T10:00`, akad_lokasi: 'Masjid Al-Ikhlas', akad_alamat: 'Bandung', akad_maps: 'https://maps.google.com', resepsi_tanggal: `${day}T12:00`, resepsi_lokasi: 'Gedung Cahaya', resepsi_alamat: 'Bandung', resepsi_maps: 'https://maps.google.com' },
      galeri: { foto: ['gallery1', 'gallery2', 'gallery3', 'gallery4'] },
      rsvp: { pengantar: 'Kehadiran dan doa Anda melengkapi hari bahagia kami.' },
    },
  };
  const size = q.size === 'short' ? { width: 320, height: 568 } : q.size === 'tall' ? { width: 440, height: 956 } : { width: 390, height: 914 };
  return <main style={{ ...size, position: 'relative' }}><InvitationView view={view} embedded placeholders mode="preview" personalGuestName={q.long === 'true' ? 'Bapak/Ibu Rahmat Hidayat beserta Keluarga Besar' : 'Bapak/Ibu Rahmat & Keluarga'} /></main>;
}
