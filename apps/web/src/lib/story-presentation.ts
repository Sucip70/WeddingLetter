import type { StoryEntry } from './invitation-content';

export const EDITORIAL_STORY_LIMITS = { title: 40, body: 160, titleWords: 7, bodyWords: 32 } as const;
export const storyWordCount = (text: string) => text.trim() ? text.trim().split(/\s+/u).length : 0;
export const storyEntryHasContent = (entry: StoryEntry) => Boolean(entry.year.trim() || entry.title.trim() || entry.text.trim());
export const BERITA_STORY_EXAMPLE: StoryEntry[] = [
  { year: '2022', title: 'Sebuah sapa', text: 'Kami mulai berkenalan, dari obrolan sederhana yang ternyata terus berlanjut.' },
  { year: '2024', title: 'Bertumbuh bersama', text: 'Saling mendukung, belajar, dan melewati banyak cerita baik, hingga semakin yakin.' },
  { year: '2026', title: 'Memilih selamanya', text: 'Dengan keyakinan dan doa, kami memutuskan untuk melangkah bersama dalam ikatan pernikahan.' },
];
export interface EditorialStoryArticle { entry: StoryEntry; sourceIndex: number; layout: 'feature' | 'column' | 'wide'; dropCap: boolean }
function fitsColumn(entry: StoryEntry) {
  return entry.title.trim().length <= EDITORIAL_STORY_LIMITS.title && storyWordCount(entry.title) <= EDITORIAL_STORY_LIMITS.titleWords
    && entry.text.trim().length <= EDITORIAL_STORY_LIMITS.body && storyWordCount(entry.text) <= EDITORIAL_STORY_LIMITS.bodyWords
    && entry.text.trim().split(/\r?\n/u).length <= 2;
}
// Pair short articles only. Long or unpaired articles span the page. Never
// truncate content or change the editor-defined order to fill a visual slot.
export function planEditorialStory(entries: StoryEntry[]): EditorialStoryArticle[] {
  const articles: EditorialStoryArticle[] = entries.flatMap((entry, sourceIndex) => storyEntryHasContent(entry) ? [{ entry, sourceIndex, layout: 'wide', dropCap: false }] : []);
  if (!articles.length) return articles;
  articles[0].layout = 'feature';
  articles[0].dropCap = storyWordCount(articles[0].entry.text) >= 8;
  for (let i = 1; i < articles.length; i++) if (fitsColumn(articles[i].entry) && articles[i + 1] && fitsColumn(articles[i + 1].entry)) {
    articles[i].layout = articles[i + 1].layout = 'column'; i++;
  }
  return articles;
}
export function storyWritingGuide(designId?: string) {
  if (designId === 'berita-bahagia') return {
    kind: 'editorial' as const, name: 'Artikel koran · Berita Bahagia', title: 40, body: 160,
    description: 'Tiga momen singkat mendekati contoh katalog. Artikel panjang tetap utuh dan mendapat ruang lebih lebar; pada layar kecil kolom ditumpuk.',
    titlePlaceholder: 'Sebuah sapa', bodyPlaceholder: 'Ceritakan satu momen dalam 1–2 kalimat, dengan bahasamu sendiri.',
  };
  if (['satin-serenade', 'catatan-kita', 'sepucuk-cerita'].includes(designId ?? '')) return {
    kind: 'journal' as const, name: 'Jurnal dan caption personal', title: 40, body: 220,
    description: 'Gunakan judul pendek dan satu momen per caption. Pratinjau memakai tulisanmu, bukan teks contoh katalog.',
    titlePlaceholder: 'Hari yang ingin dikenang', bodyPlaceholder: 'Tuliskan kenangan singkat yang paling berarti untuk kalian.',
  };
  return {
    kind: 'timeline' as const, name: 'Cerita per momen', title: 40, body: 220,
    description: 'Mulai dari 3–5 momen penting. Satu tahun boleh memuat beberapa momen; urutannya mengikuti susunan di form.',
    titlePlaceholder: 'Pertemuan pertama', bodyPlaceholder: 'Apa yang terjadi, dan mengapa momen ini berarti untuk kalian?',
  };
}
