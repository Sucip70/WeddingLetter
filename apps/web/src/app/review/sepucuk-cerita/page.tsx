import { notFound } from 'next/navigation';
import { InvitationView } from '@/components/invitation/invitation-view';
import { resolveTemplateSamplePhotos } from '@/lib/template-sample-photos';
import type { InvitationViewData } from '@/lib/types';

export const metadata = { title: 'Sepucuk Cerita — review rancangan kedua', robots: { index: false, follow: false } };
export default async function Review({ searchParams }: { searchParams: Promise<{ long?: string; photo?: string; size?: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const q = await searchParams;
  const theme: InvitationViewData['layout']['theme'] = { preset: 'sepucuk-cerita', motif: 'sepucuk-cerita', fx: 'none', gate: 'none', primary: '#586845', secondary: '#b46340', background: '#fbf6e9', text: '#23341f', headingFont: 'serif', bodyFont: 'source' };
  const photos = resolveTemplateSamplePhotos({ theme });
  const media = q.photo === 'none' ? {} : Object.fromEntries(Object.entries(photos).filter(([, url]) => url).map(([id, url]) => [id, { url, type: 'PHOTO' }]));
  // Optional story/RSVP are design-review examples, not extra free Basic entitlements.
  const view: InvitationViewData = {
    slug: 'sepucuk-review', features: {}, media, rsvpEnabled: true, guestbook: [],
    layout: { theme, sections: ['cover', 'mempelai', 'cerita', 'tanggal_lokasi', 'galeri', 'rsvp'].map(id => ({ id, title: id, fields: [] })), coverLayouts: [], musik: { presets: [] } },
    data: {
      cover: { foto: 'cover' },
      mempelai: { pria_nama: q.long === 'true' ? 'Alexandra Putri' : 'Andi', wanita_nama: q.long === 'true' ? 'Muhammad Rasyid' : 'Sinta', pria_lengkap: 'Andi Pratama', wanita_lengkap: 'Sinta Maharani', pria_ortu: 'Putra Bapak Hendra & Ibu Ratna', wanita_ortu: 'Putri Bapak Agus & Ibu Dewi', pria_foto: 'groom', wanita_foto: 'bride' },
      cerita: { cerita: 'Dari pertemuan sederhana, tumbuh sebuah rasa. Kini kami memilih melanjutkan perjalanan bersama.' },
      tanggal_lokasi: { akad_tanggal: '2026-11-28T10:00', akad_lokasi: 'Masjid Al-Ikhlas', akad_alamat: 'Bandung', akad_maps: 'https://maps.google.com', resepsi_tanggal: '2026-11-28T12:00', resepsi_lokasi: 'Gedung Cahaya', resepsi_alamat: 'Bandung', resepsi_maps: 'https://maps.google.com' },
      galeri: { foto: ['gallery1'] },
    },
  };
  const size = q.size === 'short' ? { width: 320, height: 568 } : q.size === 'tall' ? { width: 440, height: 956 } : { width: 390, height: 914 };
  return <main style={{ ...size, position: 'relative' }}><InvitationView view={view} embedded placeholders mode="preview" personalGuestName="Bapak/Ibu Rahmat & Keluarga" /></main>;
}
