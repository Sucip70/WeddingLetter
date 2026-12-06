import { describe, expect, it } from 'vitest';
import { initialInvitationContent, parseYearlyStory, serializeYearlyStory, DEFAULT_INVITATION_TEXT } from './invitation-content';
import { sampleView } from './sample';
import type { Layout, SectionDef } from './types';

describe('invitation default content and yearly stories', () => {
  it.each(['berita-bahagia', 'satin-serenade', 'fairytale', 'sepucuk-cerita', 'sekar-keraton'])('matches catalog story defaults for %s without copying other demo data', (motif) => {
    const sections: SectionDef[] = [
      { id: 'cerita', title: 'Cerita Kami', fields: [{ key: 'cerita', label: 'Cerita', type: 'textarea', required: false }, { key: 'kutipan', label: 'Kutipan', type: 'textarea', required: false }] },
      { id: 'mempelai', title: 'Mempelai', fields: [{ key: 'pria_nama', label: 'Nama', type: 'text', required: true }] },
    ];
    const theme: Layout['theme'] = { preset: motif, motif, fx: 'standard', primary: '#27241f', secondary: '#a33528', background: '#f5f0e6', text: '#27241f', headingFont: 'serif', bodyFont: 'source' };
    const preview = sampleView({ theme, sections, musik: { allowed: false, presets: [] } });
    const data = initialInvitationContent(sections, preview.data.cerita);
    expect(data.cerita?.cerita).toBe(preview.data.cerita?.cerita);
    expect(data.cerita?.kutipan).toBe(preview.data.cerita?.kutipan ?? '');
    expect(data.mempelai).toBeUndefined();
    expect(initialInvitationContent([], preview.data.cerita)).toEqual({});
  });
  it('only initializes fields enabled on the selected template', () => {
    const data = initialInvitationContent([{ id: 'cerita', title: 'Cerita', fields: [{ key: 'kutipan', label: 'Doa', type: 'textarea', required: false }] }]);
    expect(data).toEqual({ cerita: { kutipan: DEFAULT_INVITATION_TEXT.cerita.kutipan } });
    expect(initialInvitationContent([])).toEqual({});
  });
  it('round trips ordered entries including Indonesian text and newlines', () => {
    const entries = [{ year: '2022', title: 'Pertemuan', text: 'Awal cerita\nBerjumpa kembali' }, { year: '2026', title: 'Pernikahan', text: 'Dengan restu keluarga.' }];
    expect(parseYearlyStory(serializeYearlyStory(entries))).toEqual(entries);
  });
  it('preserves legacy plain stories and rejects malformed structures', () => {
    for (const value of ['Cerita lama', '[{"year":"2020"}]', '{"type":"yearly-story","entries":[null]}', '{"type":"yearly-story","entries":[{"year":2022,"title":"A","text":"B"}]}']) expect(parseYearlyStory(value)).toBeNull();
  });
});
