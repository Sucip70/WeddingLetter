import { notFound } from 'next/navigation';
import { InvitationView } from '@/components/invitation/invitation-view';
import { resolveTemplateSamplePhotos } from '@/lib/template-sample-photos';
import { serializeYearlyStory } from '@/lib/invitation-content';
import type { InvitationViewData } from '@/lib/types';

export const metadata = { title: 'Catatan Kita — pencocokan rancangan', robots: { index: false, follow: false } };
export default async function Review({ searchParams }: { searchParams: Promise<{ long?: string; photo?: string; size?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const q = await searchParams;
  const theme: InvitationViewData['layout']['theme'] = { preset: 'catatan-kita', motif: 'catatan-kita', fx: 'none', gate: 'none', primary: '#234e7b', secondary: '#d66850', text: '#234e7b', background: '#fbf7ef', headingFont: 'libre', bodyFont: 'source' };
  const photos = resolveTemplateSamplePhotos({ theme });
  const media = q.photo === 'none' ? {} : Object.fromEntries(Object.entries(photos).map(([id, url]) => [id, { url, type: 'PHOTO' }]));
  // Development-only design review includes the optional story/RSVP examples from the board.
  // The actual Basic catalog package and customer entitlements are unchanged.
  const view: InvitationViewData = {
    slug: 'catatan-review', features: {}, media, rsvpEnabled: true, guestbook: [],
    layout: { theme, sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'galeri', 'rsvp'].map(id => ({ id, title: id, fields: [] })), coverLayouts: [], musik: { presets: [] } },
    data: {
      cover: { foto: 'cover' },
      mempelai: { pria_nama: q.long === 'true' ? 'Alexandra Putri' : 'Andi', wanita_nama: q.long === 'true' ? 'Muhammad Rasyid' : 'Sinta', pria_lengkap: 'Andi Pratama', wanita_lengkap: 'Sinta Maharani', pria_ortu: 'Putra Bapak Hendra & Ibu Ratna', wanita_ortu: 'Putri Bapak Agus & Ibu Dewi', pria_foto: 'groom', wanita_foto: 'bride' },
      cerita: { cerita: serializeYearlyStory([{ year: '2022', title: 'Pertama bertemu', text: '' }, { year: '2026', title: 'Memilih selamanya', text: '' }]) },
      tanggal_lokasi: { akad_tanggal: '2026-11-28T10:00', akad_lokasi: 'Masjid Al-Ikhlas', akad_alamat: 'Bandung', akad_maps: 'https://maps.google.com', resepsi_tanggal: '2026-11-28T12:00', resepsi_lokasi: 'Gedung Cahaya', resepsi_alamat: 'Bandung', resepsi_maps: 'https://maps.google.com' },
      galeri: { foto: ['gallery1', 'gallery2', 'gallery3', 'gallery4'] }, rsvp: { pengantar: 'Kehadiran dan doa Anda berarti bagi kami.' },
    },
  };
  const size = q.size === 'short' ? { width: 320, height: 568 } : q.size === 'tall' ? { width: 440, height: 956 } : { width: 390, height: 956 };
  return <main style={{ ...size, position: 'relative' }}><InvitationView view={view} embedded mode="preview" placeholders personalGuestName="Bapak/Ibu Rahmat & Keluarga" /></main>;
}
