'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, localToInstant, parseLocal } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import paper from './assets/sepucuk-paper.webp';
import ribbon from './assets/simpul-ribbon.webp';
import bow from './assets/simpul-bow.webp';
import stem from './assets/simpul-stem.webp';
import flowers from './assets/simpul-flowers.webp';
import divider from './assets/simpul-divider.webp';
import styles from './simpul-bahagia.module.css';

type Lang = 'id' | 'en';
export const simpulRootClass = styles.root;
export const simpulVars = { '--p': '#264d7d', '--s': '#668ec4', '--bg': '#fff8eb', '--tx': '#203f65', '--simpul-paper': `url("${paper.src}")`, '--simpul-bow': `url("${bow.src}")`, color: '#203f65', backgroundColor: '#fff8eb', fontFamily: 'var(--font-catatan-book), Georgia, serif' } as CSSProperties;
const marks = { ribbon, bow, stem, flowers, divider };
export function SimpulMark({ kind, className = '' }: { kind: keyof typeof marks; className?: string }) {
  const { assetUrl } = useTemplateAssets();

  return <span aria-hidden="true" className={`${styles.mark} ${className}`} style={{ backgroundImage: `url("${assetUrl(marks[kind].src)}")` }} />;
}
export function SimpulDivider({ className = '' }: { className?: string }) { return <SimpulMark kind="divider" className={`${styles.divider} ${className}`} />; }
function Photo({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>{src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}</div>;
}
function longDate(text: string, lang: Lang) {
  const m = text.match(/^(\d{1,2})\s*[.·]\s*(\d{1,2})\s*[.·]\s*(\d{4})$/u);
  return m && Number(m[2]) >= 1 && Number(m[2]) <= 12 ? `${m[1]} ${new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, 1)))} ${m[3]}`.toUpperCase() : text;
}
type SimpulCoverProps = Omit<CoverProps, 'kind' | 'artwork'> & { kind?: string; thumbnail?: boolean; lang?: Lang };
export function SimpulCover({ names, kicker, dateText, guest, photo, groom, bride, openLabel, onOpen, decorative, thumbnail, kind = 'bingkai', lang = 'id' }: SimpulCoverProps) {
  const { assetStyle } = useTemplateAssets();

  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={assetStyle(simpulVars)} data-thumbnail={thumbnail || undefined}><div className={styles.cover} data-kind={kind} data-long={names.length > 26 || undefined} data-thumbnail={thumbnail || undefined}>
    <p className={styles.kicker}>{kicker}</p>
    <h1 className={styles.names} aria-label={names}>{parts.map((n, i) => <span key={i}>{i ? '& ' : ''}{n}</span>)}</h1>
    {kind !== 'ornamen' && <figure className={styles.coverFigure}><div className={styles.coverPhotos}>{kind === 'berdua' ? <><Photo src={groom ?? photo} label={parts[0] ?? names} /><Photo src={bride ?? photo} label={parts[1] ?? names} /></> : <Photo src={photo} label={names} />}</div><SimpulMark kind="ribbon" className={styles.coverRibbon} />{dateText && <figcaption>{longDate(dateText, lang)}</figcaption>}</figure>}
    {kind === 'ornamen' && <><SimpulMark kind="bow" className={styles.ornamentBow} />{dateText && <p className={styles.ornamentDate}>{longDate(dateText, lang)}</p>}</>}
    {guest && <div className={`${styles.recipient} ${styles.scallop}`}><p>{guest.dear}</p><strong>{guest.name}</strong></div>}
    {decorative ? <span className={styles.action}>{openLabel}</span> : <button className={styles.action} type="button" onClick={onOpen}>{openLabel}</button>}
    <SimpulMark kind="stem" className={styles.coverStem} />
  </div></div>;
}

const headings: Record<string, string> = { Mempelai: 'Dua hati, satu simpul', 'Cerita Kami': 'Pelan-pelan, jadi selamanya.', 'Waktu & Tempat': 'Catat hari bahagia kami', 'Konfirmasi Kehadiran': 'Sampai bertemu, ya?', Galeri: 'Potongan bahagia kami' };
export function SimpulBlock({ title, children }: { title: string; children: ReactNode }) {
  return <section className={`${styles.section} wl-block`}><div className={`${styles.paperCard} ${styles.scallop}`}><header className="wl-reveal"><h2>{headings[title] ?? title}</h2><SimpulDivider /></header><div className={styles.body}>{children}</div></div></section>;
}
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function SimpulCouple({ title, people, lang = 'id' }: { title: string; people: Person[]; lang?: Lang }) {
  return <SimpulBlock title={title}><div className={styles.people}>{people.filter(p => p.nick).map(p => <article className="wl-reveal" key={p.role}><figure><Photo src={p.photo} label={p.full || p.nick} /><span className={styles.tape} aria-hidden="true" /></figure><div><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</div></article>)}</div><SimpulMark kind="flowers" className={styles.coupleFlowers} /><p className={styles.quote}>{lang === 'id' ? 'Bersamamu, pulang selalu terasa dekat.' : 'With you, home is always close.'}</p></SimpulBlock>;
}
export function SimpulStory({ title, story, quote, photo, lang = 'id' }: { title: string; story: string; quote: string; photo?: string; lang?: Lang }) {
  const entries = parseYearlyStory(story);
  return <SimpulBlock title={title}>{photo && <figure className={`${styles.storyPhoto} wl-reveal`}><Photo src={photo} label={lang === 'id' ? 'Kenangan bersama' : 'Our memories'} /><figcaption>{lang === 'id' ? 'cerita kecil kami' : 'our little story'}</figcaption></figure>}{quote && <blockquote>{quote}</blockquote>}{entries ? <ol className={styles.timeline}>{entries.map((e, i) => <li className="wl-reveal" key={i}><h3>{e.year}{e.year && e.title ? ' — ' : ''}{e.title}</h3>{e.text && <p>{e.text}</p>}</li>)}</ol> : <p className={styles.prose}>{story}</p>}<p className={styles.storyEnd}>{lang === 'id' ? 'satu langkah, berdua' : 'one step, together'}</p></SimpulBlock>;
}
export function simpulCountdownParts(target: string, now: number) {
  const end = localToInstant(target);
  if (!Number.isFinite(end)) return null;
  const diff = Math.max(0, end - now);
  return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
}
export function SimpulCountdown({ target, lang = 'id' }: { target: string; lang?: Lang }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const tick = () => setNow(Date.now()); const first = setTimeout(tick, 0); const id = setInterval(tick, 1000); return () => { clearTimeout(first); clearInterval(id); }; }, []);
  const parts = now === null ? null : simpulCountdownParts(target, now);
  const labels = lang === 'id' ? ['Hari', 'Jam', 'Menit', 'Detik'] : ['Days', 'Hours', 'Minutes', 'Seconds'];
  return <div className={styles.timer} role="timer" aria-live="off">{labels.map((label, i) => <span key={label}><strong>{parts ? String(parts[i]).padStart(2, '0') : '--'}</strong> {label}</span>)}</div>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function SimpulEvents({ title, events, lang, mapLabel, calendarLabel, countdownTarget }: { title: string; events: Event[]; lang: Lang; mapLabel: string; calendarLabel: string; countdownTarget?: string }) {
  const first = events[0], date = parseLocal(first?.when ?? '');
  const maps = events.filter((e, i) => e.maps && events.findIndex(x => x.maps === e.maps) === i);
  return <section className={`${styles.events} wl-block`}><SimpulMark kind="bow" className={styles.cardBow} /><div className={`${styles.eventCard} ${styles.scallop}`}><header className="wl-reveal"><h2>{headings[title] ?? title}</h2><SimpulDivider /></header>{date && <div className={styles.mainDate}><strong>{date.getUTCDate()}</strong><p>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(date)} · {new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)}</p><SimpulMark kind="stem" /></div>}{countdownTarget && <SimpulCountdown target={countdownTarget} lang={lang} />}<div className={styles.eventList}>{events.map(e => <article className="wl-reveal" key={e.title}><div><h3>{e.title}</h3><p>{formatLocalTime(e.when)}</p></div>{e.when.slice(0, 10) !== first?.when.slice(0, 10) && <p>{formatLocalDate(e.when, lang)}</p>}<p>{e.place}{e.address && ` · ${e.address}`}</p></article>)}</div><div className={styles.eventActions}>{maps.map(e => <a className={styles.action} href={e.maps} key={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel}{maps.length > 1 ? ` · ${e.title}` : ''}</a>)}{first?.calendar && <a className={styles.calendar} href={first.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</div></div></section>;
}
export function SimpulGallery({ title, photos, onPhoto, lang = 'id' }: { title: string; photos: string[]; onPhoto: (index: number) => void; lang?: Lang }) {
  return <SimpulBlock title={title}><div className={styles.gallery}>{photos.map((src, i) => <figure className="wl-reveal" key={`${src}-${i}`}><button type="button" onClick={() => onPhoto(i)} aria-label={`${lang === 'id' ? 'Foto' : 'Photo'} ${i + 1}`}><Photo src={src} label="" /></button>{i === 0 && <figcaption>{lang === 'id' ? 'tentang kita' : 'about us'}</figcaption>}{i === photos.length - 1 && <figcaption>{lang === 'id' ? 'hari-hari yang ingin diulang' : 'days to remember'}</figcaption>}</figure>)}</div></SimpulBlock>;
}
export function SimpulClosing({ names, dateText, thanks, photo, children }: { names: string; dateText: string; thanks: string; photo?: string; children?: ReactNode }) {
  const en = thanks === 'Thank you';
  return <div className={styles.closing}>{photo && <figure className="wl-reveal"><Photo src={photo} label={names} /><SimpulMark kind="bow" /></figure>}<h2>{thanks}</h2><SimpulDivider /><p className={styles.closingNames}>{names}</p>{dateText && <p className={styles.closingDate}>{dateText}</p>}<p className={styles.closingMessage}>{en ? 'For every prayer and every step that brings us together.' : 'Untuk setiap doa dan langkah yang membawa kita bertemu.'}</p><SimpulMark kind="flowers" className={styles.closingFlowers} /><div className={styles.brand}>{children}</div></div>;
}
