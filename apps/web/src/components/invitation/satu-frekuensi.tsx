'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, parseLocal } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import paper from './assets/sepucuk-paper.webp';
import hearts from './assets/frekuensi-hearts.webp';
import underline from './assets/frekuensi-underline.webp';
import star from './assets/frekuensi-star.webp';
import styles from './satu-frekuensi.module.css';

export const frekuensiRootClass = styles.root;
export const frekuensiVars = { '--p': '#78152e', '--s': '#efbb61', '--bg': '#fff3df', '--tx': '#73172e', '--booth-paper': `url("${paper.src}")`, color: '#73172e', backgroundColor: '#fff3df', fontFamily: 'var(--font-jakarta), sans-serif' } as CSSProperties;
const marks = { hearts, underline, star };
export function FrekuensiMark({ kind, className = '' }: { kind: keyof typeof marks; className?: string }) {
  const { assetUrl } = useTemplateAssets();
 return <span aria-hidden="true" className={`${styles.mark} ${className}`} style={{ backgroundImage: `url("${assetUrl(marks[kind].src)}")` }} />; }
export function FrekuensiDivider() { return <div className={styles.divider} aria-hidden="true"><FrekuensiMark kind="underline" /></div>; }

function Photo({ src, label, className = '', position }: { src?: string; label: string; className?: string; position?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>{src && src !== failed ? <img src={src} alt={label} style={{ objectPosition: position }} onError={() => setFailed(src)} /> : <div className={styles.initials} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}</div>;
}
function displayDate(text: string) {
  const m = text.match(/^(\d{1,2})\s*[.·]\s*(\d{1,2})\s*[.·]\s*(\d{4})$/u);
  return m && Number(m[2]) >= 1 && Number(m[2]) <= 12 ? `${m[1]} ${new Intl.DateTimeFormat('id-ID', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, 1)))} ${m[3]}`.toUpperCase() : text;
}
export function FrekuensiCover({ names, kicker, dateText, guest, photo, photos = [], openLabel, onOpen, thumbnail, decorative }: Omit<CoverProps, 'kind' | 'artwork'> & { photos?: string[]; thumbnail?: boolean }) {
  const { assetStyle } = useTemplateAssets();

  const images = Array.from(new Set([photo, ...photos].filter((s): s is string => !!s)));
  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={assetStyle(frekuensiVars)} data-thumbnail={thumbnail || undefined}><div className={styles.cover} data-thumbnail={thumbnail || undefined} data-long={names.length > 25 || undefined}>
    <p className={styles.kicker}>{kicker}</p><h1 className={styles.names} aria-label={names}>{parts.map((p, i) => <span key={i}>{p}{i === 0 && parts.length > 1 ? ' &' : ''}</span>)}</h1>
    {dateText && <p className={styles.date}>{displayDate(dateText)}</p>}
    <div className={styles.photobooth}>{[0, 1].map(col => <figure className={styles.strip} key={col}>{[0, 1, 2].map(row => <Photo key={row} src={images.length ? images[(row * 2 + col) % images.length] : undefined} label={row === 0 ? names : `Momen ${row * 2 + col + 1}`} />)}<figcaption>you + me <FrekuensiMark kind="hearts" /></figcaption></figure>)}</div>
    {guest && <div className={styles.recipient}><p>{guest.dear}</p><strong>{guest.name}</strong></div>}
    {decorative ? <span className={styles.action}>{openLabel}</span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel}</button>}<FrekuensiMark kind="hearts" className={styles.coverHearts} />
  </div></div>;
}

const headings: Record<string, string> = { Mempelai: 'Pasangan satu frekuensi', 'Cerita Kami': 'Dari obrolan kecil…', 'Waktu & Tempat': 'Jangan sampai kelewatan', 'Konfirmasi Kehadiran': 'Bakal datang, kan?' };
export function FrekuensiBlock({ title, children }: { title: string; children: ReactNode }) { return <section className={`${styles.section} wl-block`}><header><h2>{headings[title] ?? title}</h2><FrekuensiMark kind="underline" /></header><div className={styles.body}>{children}</div></section>; }
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function FrekuensiCouple({ title, people }: { title: string; people: Person[] }) {
  return <FrekuensiBlock title={title}><div className={styles.people}>{people.filter(p => p.nick).map((p, i) => <article key={p.role}><div className={styles.personPhoto}><Photo src={p.photo} label={p.full || p.nick} /><span aria-hidden="true">FRAME 0{i + 1}</span></div><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</article>)}</div></FrekuensiBlock>;
}
export function FrekuensiStory({ title, story, quote }: { title: string; story: string; quote: string }) {
  const entries = parseYearlyStory(story);
  return <section className={`${styles.story} wl-block`}><h2>{headings[title] ?? title}</h2>{quote && <blockquote>{quote}</blockquote>}{entries ? <><p>Menjadi teman bercerita,<br />lalu memilih tumbuh bersama.</p><ol>{entries.map((e, i) => <li key={i}>{e.year && <strong>{e.year}</strong>}{e.title && <span> · {e.title}</span>}{e.text && <p>{e.text}</p>}</li>)}</ol></> : <p>{story}</p>}</section>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function FrekuensiEvents({ title, events, lang, mapLabel, calendarLabel }: { title: string; events: Event[]; lang: 'id' | 'en'; mapLabel: string; calendarLabel: string }) {
  const first = events[0], date = parseLocal(first?.when ?? '');
  const maps = events.filter((e, i) => e.maps && events.findIndex(x => x.maps === e.maps) === i);
  return <section className={`${styles.events} wl-block`}><h2>{headings[title] ?? title}</h2><FrekuensiMark kind="star" className={styles.eventStar} />{date && <div className={styles.eventDate}><strong>{date.getUTCDate()}</strong><p>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(date)} · {new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)}</p></div>}<div className={styles.eventCard}>{events.map(e => <article key={e.title}><h3>{e.title}</h3><p className={styles.time}>{formatLocalTime(e.when)}</p>{e.when.slice(0, 10) !== first?.when.slice(0, 10) && <p>{formatLocalDate(e.when, lang)}</p>}<p>{e.place}{e.address && ` · ${e.address}`}</p></article>)}<div className={styles.eventActions}>{maps.map(e => <a key={e.maps} href={e.maps} className={styles.action} target="_blank" rel="noopener noreferrer">{mapLabel}{maps.length > 1 ? ` · ${e.title}` : ''}</a>)}{first?.calendar && <a href={first.calendar} className={styles.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</div></div></section>;
}
export function FrekuensiGallery({ photos, title, onPhoto }: { photos: string[]; title: string; onPhoto: (index: number) => void }) {
  return <section className={`${styles.gallery} wl-block`} aria-label={title}><figure><div>{photos.map((src, i) => <button type="button" key={`${src}-${i}`} onClick={() => onPhoto(i)} aria-label={`Foto ${i + 1}`}><Photo src={src} label="" /></button>)}</div><figcaption>satu hari, banyak cerita <FrekuensiMark kind="hearts" /></figcaption></figure></section>;
}
export function FrekuensiClosing({ names, dateText, children, photo }: { names: string; dateText: string; thanks: string; children?: ReactNode; photo?: string }) { return <div className={styles.closing}>{photo && <Photo src={photo} label={names} />}<h2>Sampai ketemu! <FrekuensiMark kind="hearts" /></h2><p className={styles.closingNames}>{names}</p>{dateText && <p className={styles.closingDate}>{dateText}</p>}<div className={styles.brand}>{children}</div></div>; }
