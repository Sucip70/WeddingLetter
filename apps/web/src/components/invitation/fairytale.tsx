'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, localToInstant, parseLocal } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import page from './assets/fairy-page.webp';
import path from './assets/fairy-path.webp';
import bridge from './assets/fairy-bridge.webp';
import divider from './assets/fairy-divider.webp';
import styles from './fairytale.module.css';

type Lang = 'id' | 'en';
export const fairyRootClass = styles.root;
export const fairyVars = { '--p': '#51634f', '--s': '#b9a9c8', '--bg': '#fbf7f0', '--tx': '#49354f', '--fairy-page': `url("${page.src}")`, '--fairy-path': `url("${path.src}")`, '--fairy-bridge': `url("${bridge.src}")`, color: '#49354f', backgroundColor: '#fbf7f0', fontFamily: 'var(--font-source), Arial, sans-serif' } as CSSProperties;
export function FairyDivider({ className = '' }: { className?: string }) {
  const { assetUrl } = useTemplateAssets();
 return <div className={`${styles.divider} ${className}`} aria-hidden="true"><img src={assetUrl(divider.src)} alt="" /></div>; }
function Photo({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>{src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}</div>;
}
type Cover = Omit<CoverProps, 'kind' | 'artwork'> & { kind?: string; thumbnail?: boolean; lang?: Lang };
export function FairyCover({ names, kicker, dateText, guest, photo, groom, bride, openLabel, onOpen, decorative, thumbnail, kind = 'bingkai', lang = 'id' }: Cover) {
  const { assetStyle } = useTemplateAssets();

  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={assetStyle(fairyVars)} data-thumbnail={thumbnail || undefined}><div className={styles.cover} data-kind={kind} data-thumbnail={thumbnail || undefined} data-long={names.length > 26 || undefined}>
    <p className={styles.kicker}>{kicker}</p>
    {kind !== 'ornamen' && <figure className={styles.coverFigure}>{kind === 'berdua' ? <><Photo src={groom ?? photo} label={parts[0] ?? names} /><Photo src={bride ?? photo} label={parts[1] ?? names} /></> : <Photo src={photo} label={names} />}</figure>}
    <div className={styles.coverCopy}><h1 className={styles.names}>{names}</h1><FairyDivider /><p className={styles.caption}>{lang === 'id' ? 'Di sinilah kisah kita dimulai.' : 'Here is where our story begins.'}</p>{dateText && <p className={styles.date}>{dateText.replace(/\s*[.·]\s*/gu, ' · ')}</p>}{guest && <div className={styles.recipient}><p>{guest.dear}</p><strong>{guest.name}</strong></div>}{decorative ? <span className={styles.action}>{openLabel}</span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel}</button>}</div>
  </div></div>;
}
const headings: Record<string, string> = { Mempelai: 'Dua jiwa dalam satu cerita', 'The Couple': 'Two souls in one story', 'Cerita Kami': 'Pada suatu pertemuan…', 'Our Story': 'Once upon a meeting…', 'Konfirmasi Kehadiran': 'Menjadi bagian dari kisah kami', RSVP: 'Be part of our story', Galeri: 'Halaman-halaman bahagia', Gallery: 'Our happiest pages' };
export function FairyBlock({ title, children }: { title: string; children: ReactNode }) { return <section className={`${styles.section} wl-block`}><header className="wl-reveal"><h2>{headings[title] ?? title}</h2><FairyDivider /></header><div className={styles.body}>{children}</div></section>; }
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function FairyCouple({ title, people }: { title: string; people: Person[] }) { return <FairyBlock title={title}><div className={styles.people}>{people.filter(p => p.nick).map(p => <article className="wl-reveal" key={p.role}><Photo src={p.photo} label={p.full || p.nick} /><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</article>)}</div><FairyDivider /></FairyBlock>; }
export function FairyStory({ title, story, quote }: { title: string; story: string; quote: string }) {
  const entries = parseYearlyStory(story);
  return <section className={`${styles.story} wl-block`}><h2 className="wl-reveal">{headings[title] ?? title}</h2>{quote && <blockquote className={styles.prose}>{quote}</blockquote>}{entries ? <ol className={styles.timeline}>{entries.map((e, i) => <li className="wl-reveal" key={i}><div>{e.year && <strong>{e.year}</strong>}{e.title && <span>{e.year ? ' · ' : ''}{e.title}</span>}{e.text && <p>{e.text}</p>}</div></li>)}</ol> : <p className={styles.prose}>{story}</p>}</section>;
}
export function fairyCountdownParts(target: string, now: number) { const end = localToInstant(target); if (!Number.isFinite(end)) return null; const diff = Math.max(0, end - now); return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60]; }
export function FairyCountdown({ target, lang = 'id' }: { target: string; lang?: Lang }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const tick = () => setNow(Date.now()); const first = setTimeout(tick, 0); const id = setInterval(tick, 1000); return () => { clearTimeout(first); clearInterval(id); }; }, []);
  const parts = now === null ? null : fairyCountdownParts(target, now);
  const labels = lang === 'id' ? ['Hari', 'Jam', 'Menit', 'Detik'] : ['Days', 'Hours', 'Minutes', 'Seconds'];
  return <div className={styles.timer} role="timer" aria-live="off">{labels.map((label, i) => <span key={label}><strong>{parts ? String(parts[i]).padStart(2, '0') : '--'}</strong> {label}</span>)}</div>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function FairyEvents({ events, lang, mapLabel, calendarLabel, countdownTarget }: { title: string; events: Event[]; lang: Lang; mapLabel: string; calendarLabel: string; countdownTarget?: string }) {
  const first = events[0], date = parseLocal(first?.when ?? '');
  return <section className={`${styles.events} wl-block`}><h2 className="wl-reveal">{lang === 'id' ? 'Hari ketika\nkisah berlanjut' : 'The day our\nstory continues'}</h2><FairyDivider />{date && <div className={styles.dateRibbon}><span>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(date)}</span><strong>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(date)}</strong><span>{date.getUTCFullYear()}</span></div>}{countdownTarget && <FairyCountdown target={countdownTarget} lang={lang} />}<div className={styles.notes}>{events.map(e => <article className="wl-reveal" key={e.title}><h3>{e.title}</h3><p className={styles.time}>{formatLocalTime(e.when)}</p>{e.when.slice(0, 10) !== first?.when.slice(0, 10) && <p>{formatLocalDate(e.when, lang)}</p>}<p>{e.place}{e.address && ` · ${e.address}`}</p>{e.maps && <a className={styles.action} href={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel}</a>}</article>)}</div>{first?.calendar && <a className={styles.calendar} href={first.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</section>;
}
export function FairyGallery({ title, photos, onPhoto, lang = 'id' }: { title: string; photos: string[]; onPhoto: (index: number) => void; lang?: Lang }) { return <section className={`${styles.gallery} wl-block`} aria-label={title}><header className="wl-reveal"><h2>{headings[title] ?? title}</h2><FairyDivider /></header><div className={styles.galleryGrid}>{photos.map((src, i) => <figure className="wl-reveal" key={`${src}-${i}`}><button type="button" aria-label={`${lang === 'id' ? 'Foto' : 'Photo'} ${i + 1}`} onClick={() => onPhoto(i)}><Photo src={src} label="" /></button></figure>)}</div></section>; }
export function FairyClosing({ names, dateText, thanks, photo, children }: { names: string; dateText: string; thanks: string; photo?: string; children?: ReactNode }) { const en = thanks === 'Thank you'; return <div className={styles.closing}><p className={styles.closingKicker}>{en ? 'THE END OF A PAGE,' : 'AKHIR SEBUAH HALAMAN,'}<br />{en ? 'THE START OF OUR JOURNEY.' : 'AWAL PERJALANAN BERSAMA.'}</p><FairyDivider />{photo && <Photo src={photo} label={names} className={styles.closingPhoto} />}<h2>{thanks}</h2><FairyDivider /><p className={styles.closingNames}>{names}</p>{dateText && <p className={styles.date}>{dateText.replace(/\s*[.·]\s*/gu, ' · ')}</p>}<p className={styles.closingNote}>{en ? 'For every prayer, smile, and step that brought us together.' : 'Untuk setiap doa, senyum, dan langkah yang membawa kita bertemu.'}</p><p className={styles.caption}>{en ? 'And this story, we write together.' : 'Dan kisah ini, kita tulis bersama.'}</p><div className={styles.brand}>{children}</div></div>; }
