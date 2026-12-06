import { describe, expect, it } from 'vitest';
import { BERITA_STORY_EXAMPLE, planEditorialStory, storyWritingGuide, storyWordCount } from './story-presentation';
import type { StoryEntry } from './invitation-content';

const moment = (i: number): StoryEntry => ({ year: String(2020 + i), title: `Momen ${i}`, text: 'Kenangan kecil yang berarti.' });
describe('editorial story composition', () => {
  it('retains the catalog benchmark for three compact articles', () => {
    expect(planEditorialStory(BERITA_STORY_EXAMPLE).map(a => a.layout)).toEqual(['feature', 'column', 'column']);
  });
  it.each([1, 2, 3, 4, 5, 6, 12])('keeps all %i moments in order and never leaves a single half-column', count => {
    const entries = Array.from({ length: count }, (_, i) => moment(i));
    const plan = planEditorialStory(entries);
    expect(plan.map(a => a.entry)).toEqual(entries);
    expect(plan[0].layout).toBe('feature');
    expect(plan.filter(a => a.layout === 'column').length % 2).toBe(0);
    if (count % 2 === 0) expect(plan.at(-1)?.layout).toBe('wide');
  });
  it.each([
    { title: 'Judul yang panjang dan menjelaskan perjalanan cinta kami hingga hari pernikahan' },
    { text: 'Kami saling mendukung. '.repeat(12) },
    { text: 'Paragraf pertama.\n\nParagraf kedua.' },
  ])('gives long or multi-paragraph content full width without rewriting it', extra => {
    const long = { ...moment(1), ...extra };
    const entries = [moment(0), long, moment(2)];
    expect(planEditorialStory(entries).map(a => a.layout)).toEqual(['feature', 'wide', 'wide']);
    expect(planEditorialStory(entries)[1].entry).toBe(long);
  });
  it('does not mutate saved data or render empty editor rows', () => {
    const entries = [{ year: '', title: ' ', text: '\n' }, moment(1), moment(2)], before = JSON.stringify(entries);
    const plan = planEditorialStory(entries);
    expect(plan.map(a => a.sourceIndex)).toEqual([1, 2]);
    expect(plan.map(a => a.layout)).toEqual(['feature', 'wide']);
    expect(JSON.stringify(entries)).toBe(before);
    expect(planEditorialStory([])).toEqual([]);
  });
  it('reserves the drop cap for a sufficiently substantial lead paragraph', () => {
    expect(planEditorialStory([moment(0)])[0].dropCap).toBe(false);
    expect(planEditorialStory([{ ...moment(0), text: 'Kisah kami bermula dari sebuah sapa sederhana yang kemudian tumbuh menjadi cinta untuk selamanya.' }])[0].dropCap).toBe(true);
    expect(storyWordCount('  Satu\n dua   tiga ')).toBe(3);
  });
  it('selects writing guidance without coupling saved data to a template', () => {
    expect(storyWritingGuide('berita-bahagia').kind).toBe('editorial');
    expect(storyWritingGuide('satin-serenade').kind).toBe('journal');
    expect(storyWritingGuide('jawa-sekar-keraton').kind).toBe('timeline');
    expect(storyWritingGuide().kind).toBe('timeline');
  });
});
