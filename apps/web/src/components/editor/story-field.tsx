'use client';

import { useId, useState } from 'react';
import { Button, Field, Input, Textarea } from '../ui';
import { DEFAULT_INVITATION_TEXT, parseYearlyStory, serializeYearlyStory, type StoryEntry } from '../../lib/invitation-content';
import { BERITA_STORY_EXAMPLE, planEditorialStory, storyEntryHasContent, storyWordCount, storyWritingGuide } from '../../lib/story-presentation';

export function StoryField({ value, label, maxLength = 1500, required, error, onChange, designId, defaultValue = DEFAULT_INVITATION_TEXT.cerita.cerita }: {
  value: string; label: string; maxLength?: number; required?: boolean; error?: string; onChange: (value: string) => void; designId?: string; defaultValue?: string;
}) {
  const id = useId();
  const [lengthError, setLengthError] = useState('');
  const [replaceWith, setReplaceWith] = useState<'example' | 'default' | null>(null);
  const entries = parseYearlyStory(value), guide = storyWritingGuide(designId);
  const plan = entries && guide.kind === 'editorial' ? planEditorialStory(entries) : null;
  const commit = (next: string) => {
    if (next.length > maxLength && next.length >= value.length) { setLengthError(`Batas penyimpanan ${maxLength} karakter terlampaui. Tulisan tidak dipotong; ringkas salah satu bagian lalu coba lagi.`); return; }
    setLengthError(''); onChange(next);
  };
  const update = (next: StoryEntry[]) => commit(serializeYearlyStory(next));
  const replace = (kind: 'example' | 'default') => {
    commit(kind === 'example' ? serializeYearlyStory(BERITA_STORY_EXAMPLE) : defaultValue); setReplaceWith(null);
  };
  const requestReplace = (kind: 'example' | 'default') => {
    if (entries ? entries.some(storyEntryHasContent) : value.trim()) setReplaceWith(kind); else replace(kind);
  };
  return <Field label={label} required={required} group error={error || lengthError || (value.length > maxLength ? `Cerita masih melebihi batas ${maxLength} karakter.` : undefined)} hint={`${value.length}/${maxLength} karakter tersimpan${entries ? ' (termasuk struktur tahun)' : ''}`}>
    <div className="space-y-2 rounded-xl border border-line bg-ivory p-3 text-sm" data-story-guide={guide.kind}>
      <p className="font-semibold">{guide.name}</p><p className="text-ink-soft">{guide.description}</p>
      <p className="text-xs text-ink-soft">Saran: judul ≤{guide.title} karakter dan isi ≤{guide.body} karakter per momen. Ini panduan desain, bukan batas wajib.</p>
      {plan && <p className="text-xs font-medium" aria-live="polite">{plan.length} momen terisi · {plan.filter(a => a.layout === 'feature').length} artikel utama · {plan.filter(a => a.layout === 'column').length} artikel kolom · {plan.filter(a => a.layout === 'wide').length} artikel lebar</p>}
    </div>
    {replaceWith && <div role="group" aria-label="Konfirmasi ganti contoh cerita" className="space-y-3 rounded-xl border border-line p-3 text-sm">
      <p>Isi cerita saat ini akan diganti. Gunakan contoh ini sebagai awal lalu ubah sesuai kisah kalian.</p>
      <div className="flex flex-wrap gap-2"><Button type="button" size="sm" onClick={() => replace(replaceWith)}>Ganti dengan contoh</Button><Button type="button" variant="secondary" size="sm" onClick={() => setReplaceWith(null)}>Batal</Button></div>
    </div>}
    {lengthError && <p className="sr-only" role="alert">{lengthError}</p>}
    {entries ? <div className="space-y-3">
      {!entries.length && <p className="text-sm text-ink-soft">Belum ada momen. Tambahkan tahun untuk mulai menulis.</p>}
      {entries.map((entry, index) => {
        const article = plan?.find(a => a.sourceIndex === index), long = entry.title.trim().length > guide.title || entry.text.trim().length > guide.body;
        return <div key={index} className="space-y-3 rounded-xl border border-line p-3">
          <div className="flex items-center justify-between gap-2"><span className="text-sm font-semibold">Momen {index + 1}{guide.kind === 'editorial' ? article?.layout === 'feature' ? ' · Artikel utama' : article?.layout === 'column' ? ' · Kolom ringkas' : ' · Artikel lebar' : ''}</span><Button type="button" variant="secondary" size="sm" aria-label={`Hapus momen ${index + 1}`} onClick={() => update(entries.filter((_, i) => i !== index))}>Hapus</Button></div>
          <label htmlFor={`${id}-year-${index}`} className="block text-xs font-medium">Tahun (opsional)</label>
          <Input id={`${id}-year-${index}`} aria-label={`Tahun cerita ${index + 1}`} placeholder="Mis. 2022" inputMode="numeric" maxLength={4} value={entry.year} onChange={(e) => update(entries.map((item, i) => i === index ? { ...item, year: e.target.value.replace(/\D/g, '') } : item))} />
          <label htmlFor={`${id}-title-${index}`} className="block text-xs font-medium">{guide.kind === 'editorial' ? 'Judul artikel' : 'Judul momen'}</label>
          <Input id={`${id}-title-${index}`} aria-label={`Judul cerita ${index + 1}`} aria-describedby={`${id}-hint-${index}`} placeholder={guide.titlePlaceholder} value={entry.title} onChange={(e) => update(entries.map((item, i) => i === index ? { ...item, title: e.target.value } : item))} />
          <label htmlFor={`${id}-body-${index}`} className="block text-xs font-medium">Cerita kalian</label>
          <Textarea id={`${id}-body-${index}`} aria-label={`Cerita tahun ${index + 1}`} aria-describedby={`${id}-hint-${index}`} placeholder={guide.bodyPlaceholder} rows={4} value={entry.text} onChange={(e) => update(entries.map((item, i) => i === index ? { ...item, text: e.target.value } : item))} />
          <p id={`${id}-hint-${index}`} className="text-xs text-ink-soft">Judul {entry.title.length} karakter · Isi {entry.text.length} karakter / {storyWordCount(entry.text)} kata.{long && (guide.kind === 'editorial' ? ' Tulisan panjang tetap utuh; artikel mendapat ruang lebar.' : ' Coba ringkas jika ingin komposisi lebih ringan. Tulisan tidak dipotong.')}</p>
          <div className="flex flex-wrap gap-2">{[-1, 1].map(offset => <Button key={offset} type="button" variant="secondary" size="sm" aria-label={`${offset < 0 ? 'Naikkan' : 'Turunkan'} momen ${index + 1}`} disabled={index + offset < 0 || index + offset >= entries.length} onClick={() => { const next = [...entries]; [next[index], next[index + offset]] = [next[index + offset]!, next[index]!]; update(next); }}>{offset < 0 ? 'Naik' : 'Turun'}</Button>)}</div>
        </div>;
      })}
      <div className="flex flex-wrap gap-2"><Button type="button" variant="secondary" size="sm" disabled={entries.length >= 12} onClick={() => update([...entries, { year: '', title: '', text: '' }])}>Tambah tahun</Button><Button type="button" variant="secondary" size="sm" onClick={() => commit(entries.map(e => [e.year, e.title, e.text].filter(Boolean).join('\n')).join('\n\n'))}>Jadikan satu cerita</Button></div>
      <p className="text-xs text-ink-soft">Maksimal 12 momen. {guide.kind === 'editorial' ? 'Momen yang masih kosong tidak ditampilkan di undangan.' : 'Hapus momen yang masih kosong sebelum menerbitkan undangan.'}</p>
    </div> : <>
      <Textarea aria-label="Isi cerita" rows={5} value={value} onChange={(e) => commit(e.target.value)} />
      <div className="mt-2 flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={() => update([{ year: '', title: '', text: value }])}>Bagi per tahun</Button>
      </div>
    </>}
    {guide.kind === 'editorial' && <Button type="button" variant="secondary" size="sm" onClick={() => requestReplace('example')}>Gunakan contoh 3 momen</Button>}
    <Button type="button" variant="secondary" size="sm" onClick={() => requestReplace('default')}>Gunakan teks default</Button>
    <p className="text-xs text-ink-soft">Teks default mengikuti pratinjau template. Cerita yang sudah kamu tulis hanya diganti setelah konfirmasi.</p>
  </Field>;
}
