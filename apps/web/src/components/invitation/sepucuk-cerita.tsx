'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, parseLocal } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import paper from './assets/sepucuk-paper.webp';
import botanical from './assets/sepucuk-stamp-botanical.webp';
import heart from './assets/sepucuk-stamp-heart.webp';
import stamp from './assets/sepucuk-stamp-date.webp';
import wavesRust from './assets/sepucuk-waves-rust.webp';
import wavesSage from './assets/sepucuk-waves-sage.webp';
import flourish from './assets/sepucuk-flourish.webp';
import styles from './sepucuk-cerita.module.css';

export const sepucukRootClass = styles.root;
export const sepucukVars = { '--p': '#586845', '--s': '#b46340', '--bg': '#fbf6e9', '--tx': '#23341f', '--letter-paper': `url("${paper.src}")`, '--letter-stamp': `url("${stamp.src}")`, color: '#23341f', backgroundColor: '#fbf6e9', fontFamily: 'var(--font-catatan-book), Georgia, serif' } as CSSProperties;
const marks = { botanical, heart, wavesRust, wavesSage, flourish };
export function LetterMark({ kind, className = '' }: { kind: keyof typeof marks; className?: string }) {
  const { assetUrl } = useTemplateAssets();

  return <span className={`${styles.mark} ${className}`} aria-hidden="true" style={{ backgroundImage: `url("${assetUrl(marks[kind].src)}")` }} />;
}
export function LetterDivider({ className = '' }: { className?: string }) { return <div className={`${styles.divider} ${className}`} aria-hidden="true" />; }

function dateParts(text: string) {
  const m = text.match(/^(\d{1,2})\s*[.·]\s*(\d{1,2})\s*[.·]\s*(\d{4})$/u);
  if (!m || Number(m[2]) < 1 || Number(m[2]) > 12) return null;
  return { day: m[1], month: new Intl.DateTimeFormat('id-ID', { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, 1))).toUpperCase(), year: m[3] };
}
function DateStamp({ dateText, round = false }: { dateText: string; round?: boolean }) {
  const d = dateParts(dateText);
  if (!dateText) return null;
  return <div className={round ? styles.roundStamp : styles.dateStamp}><div>{d ? <>{d.day}<br />{d.month}<br />{d.year}</> : dateText}</div><LetterMark kind="wavesRust" /></div>;
}

export function LetterPortrait({ src, label }: { src?: string; label: string }) {
  const [failed, setFailed] = useState<string>();
  return <figure className={styles.portrait}>{src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.trim().charAt(0)}</div>}</figure>;
}

export function SepucukCover({ names, kicker, dateText, guest, photo, openLabel, onOpen, thumbnail, decorative }: Omit<CoverProps, 'kind' | 'artwork'> & { thumbnail?: boolean }) {
  const { assetStyle } = useTemplateAssets();

  const [failed, setFailed] = useState<string>();
  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={{ ...assetStyle(sepucukVars), color: '#fff9e9', backgroundColor: '#708469' }} data-thumbnail={thumbnail || undefined} data-long={names.length > 26 || undefined} data-photo={!!photo && failed !== photo}>
    {photo && failed !== photo && <img className={styles.coverPhoto} src={photo} alt={names} onError={() => setFailed(photo)} />}
    <div className={styles.shade} aria-hidden="true" />
    <p className={styles.kicker}>{kicker}</p>
    <div className={styles.coverFlow}>
      <h1 className={styles.names} aria-label={names}>{parts.map((p, i) => <span key={i}>{i > 0 ? '& ' : ''}{p}</span>)}</h1>
      <div className={styles.recipient}>
        <DateStamp dateText={dateText} />
        <p className={styles.letterIntro}>Sepucuk undangan untuk</p>
        {guest && <><p className={styles.guest}>{guest.name}</p><p className={styles.destination}>di Tempat</p></>}
      </div>
      {decorative ? <span className={styles.action}>{openLabel}</span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel}</button>}
    </div>
    <div className={styles.envelope} aria-hidden="true"><span /><span /><span /></div>
  </div>;
}

const titles: Record<string, string> = { 'Mempelai': 'Dua hati, satu tujuan', 'Cerita Kami': 'Cerita yang kami tulis bersama', 'Waktu & Tempat': 'Simpan tanggalnya', 'Konfirmasi Kehadiran': 'Kirim kabar bahagiamu', 'Galeri': 'kami menunggu kehadiranmu' };
export function SepucukBlock({ title, children }: { title: string; children: ReactNode }) {
  return <section className={`${styles.section} wl-block`}><header><span className={styles.sectionNumber} aria-hidden="true">01</span><h2>{titles[title] ?? title}</h2><LetterMark kind={title === 'Konfirmasi Kehadiran' ? 'heart' : 'botanical'} />{title === 'Konfirmasi Kehadiran' && <LetterMark kind="wavesSage" className={styles.headerPostmark} />}</header><div className={styles.body}>{children}</div></section>;
}
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function SepucukCouple({ title, people }: { title: string; people: Person[] }) {
  return <SepucukBlock title={title}><div className={styles.people}>{people.filter(p => p.nick).map(p => <article key={p.role}><LetterPortrait src={p.photo} label={p.full || p.nick} /><div><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</div></article>)}</div></SepucukBlock>;
}
export function SepucukStory({ title, quote, story }: { title: string; quote: string; story: string }) {
  const entries = parseYearlyStory(story);
  return <section className={`${styles.storySection} wl-block`}><div className={styles.storyCard}><h2>{titles[title] ?? title}</h2>{quote && <blockquote>{quote}</blockquote>}{entries ? <ol>{entries.map((e, i) => <li key={i}>{e.year && <strong>{e.year}</strong>} {e.title && <h3>{e.title}</h3>}{e.text && <p>{e.text}</p>}</li>)}</ol> : <p>{story}</p>}<LetterMark kind="flourish" /></div></section>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function SepucukEvents({ title, events, lang, mapLabel, calendarLabel }: { title: string; events: Event[]; lang: 'id' | 'en'; mapLabel: string; calendarLabel: string }) {
  const first = events[0], date = parseLocal(first?.when ?? '');
  const stampDate = date ? `${date.getUTCDate()} . ${date.getUTCMonth() + 1} . ${date.getUTCFullYear()}` : '';
  return <section className={`${styles.events} wl-block`}><div className={styles.eventCard}><header><h2>{titles[title] ?? title}</h2><DateStamp dateText={stampDate} round /></header>{first && <p className={styles.mainDate}>{formatLocalDate(first.when, lang)}</p>}<div>{events.map(e => <article key={e.title}><h3>{e.title}</h3>{e.when.slice(0, 10) !== first?.when.slice(0, 10) && <p>{formatLocalDate(e.when, lang)}</p>}<p>{formatLocalTime(e.when)}</p><p>{e.place}{e.address && ` · ${e.address}`}</p>{e.maps && <a href={e.maps} target="_blank" rel="noopener noreferrer" className={styles.mapButton}>{mapLabel}</a>}{e.calendar && <a href={e.calendar} target="_blank" rel="noopener noreferrer" className={styles.calendar}>{calendarLabel}</a>}</article>)}</div></div></section>;
}
export function SepucukGallery({ photos, title, onPhoto }: { photos: string[]; title: string; onPhoto: (index: number) => void }) {
  return <section className={`${styles.gallery} wl-block`} aria-label={title}>{photos.map((src, i) => <figure key={`${src}-${i}`}><button type="button" onClick={() => onPhoto(i)} aria-label={`Foto ${i + 1}`}><img src={src} alt="" loading="lazy" /></button>{i === photos.length - 1 && <figcaption>kami menunggu kehadiranmu<LetterDivider /></figcaption>}</figure>)}</section>;
}
export function SepucukClosing({ names, dateText, thanks, children }: { names: string; dateText: string; thanks: string; children?: ReactNode }) {
  return <div className={styles.closing}><span className={styles.fold} aria-hidden="true" /><h2>{thanks}</h2><p className={styles.closingNames}>{names}</p>{dateText && <p className={styles.closingDate}>{dateText}</p>}<LetterDivider /><p className={styles.seeYou}>Sampai bertemu di hari bahagia kami.</p><div className={styles.brand}>{children}</div></div>;
}
