'use client';

import { useState, type CSSProperties } from 'react';
import { StoryField } from '@/components/editor/story-field';
import { InvitationView } from '@/components/invitation/invitation-view';
import type { InvitationViewData } from '@/lib/types';

// Local-only regression fixture, reached through the development review page.
export function StoryEditorReview({ view, size }: { view: InvitationViewData; size: CSSProperties }) {
  const [story, setStory] = useState('Sebuah pertemuan sederhana menjadi awal cerita kami.');
  const edited = { ...view, data: { ...view.data, cerita: { ...view.data.cerita, cerita: story } } };
  return <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 24 }}>
    <div style={{ width: 360, padding: 16 }}><StoryField label="Cerita kami" value={story} onChange={setStory} designId="berita-bahagia" /></div>
    <main style={{ ...size, position: 'sticky', top: 0 }}><InvitationView view={edited} embedded placeholders mode="preview" personalGuestName="Keluarga Hasan" /></main>
  </div>;
}
