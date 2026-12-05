'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, localToInstant, parseLocal } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import navy from './assets/starry-navy.webp';
import orbit from './assets/starry-orbit.webp';
import paper from './assets/sepucuk-paper.webp';
import styles from './starry-night.module.css';

type Lang = 'id' | 'en';
export const starryRootClass = styles.root;
export const starryVars = { '--p': '#111e39', '--s': '#c7b28c', '--bg': '#f7f3e9', '--tx': '#111e39', '--starry-navy': `url("${navy.src}")`, '--starry-orbit': `url("${orbit.src}")`, '--starry-paper': `url("${paper.src}")`, color: '#111e39', backgroundColor: '#f7f3e9', fontFamily: 'var(--font-source), Arial, sans-serif' } as CSSProperties;
export function StarryDivider({ className = '' }: { className?: string }) { return <div className={`${styles.divider} ${className}`} aria-hidden="true"><span>✦</span></div>; }
function Photo({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>{src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}</div>;
}
type Cover = Omit<CoverProps, 'kind' | 'artwork'> & { kind?: string; thumbnail?: boolean; lang?: Lang };
export function StarryCover({ names, kicker, dateText, guest, photo, groom, bride, openLabel, onOpen, decorative, thumbnail, kind = 'bingkai', lang = 'id' }: Cover) {
  const { assetStyle } = useTemplateAssets();

  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={assetStyle(starryVars)} data-thumbnail={thumbnail || undefined}><div className={styles.cover} data-thumbnail={thumbnail || undefined} data-kind={kind} data-long={names.length > 26 || undefined}>
    <header className={styles.coverHeader}><p className={styles.kicker}>{kicker}</p><h1 className={styles.names} aria-label={names}>{parts.map((n, i) => <span key={i}>{i ? '& ' : ''}{n}</span>)}</h1><p className={styles.caption}>{lang === 'id' ? 'di bawah langit yang sama' : 'under the same sky'}</p></header>
    {kind !== 'ornamen' && <figure className={styles.coverFigure}>{kind === 'berdua' ? <><Photo src={groom ?? photo} label={parts[0] ?? names} /><Photo src={bride ?? photo} label={parts[1] ?? names} /></> : <Photo src={photo} label={names} />}</figure>}
    <div className={styles.coverBottom}>{dateText && <p className={styles.coverDate}>{dateText.replace(/\s*[.·]\s*/gu, ' · ')}</p>}<StarryDivider />{guest && <div className={styles.recipient}><p>{guest.dear}</p><strong>{guest.name}</strong></div>}{decorative ? <span className={styles.action}>{openLabel}</span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel}</button>}</div>
  </div></div>;
}
const headings: Record<string, string> = { Mempelai: 'Dua hati,\nsatu semesta.', 'Cerita Kami': 'Pertemuan yang\nmenjadi rumah.', 'Konfirmasi Kehadiran': 'Temui kami\ndi hari bahagia.', Galeri: 'Di bawah langit yang sama.' };
export function StarryBlock({ title, children }: { title: string; children: ReactNode }) { return <section className={`${styles.section} wl-block`}><header className="wl-reveal"><h2>{headings[title] ?? title}</h2><StarryDivider /></header><div className={styles.body}>{children}</div></section>; }
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function StarryCouple({ title, people }: { title: string; people: Person[] }) { return <StarryBlock title={title}><div className={styles.people}>{people.filter(p => p.nick).map(p => <article className="wl-reveal" key={p.role}><Photo src={p.photo} label={p.full || p.nick} /><div><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</div></article>)}</div><StarryDivider /></StarryBlock>; }
export function StarryStory({ title, story, quote }: { title: string; story: string; quote: string }) {
  const entries = parseYearlyStory(story);
  return <section className={`${styles.storyWrap} wl-block`}><div className={styles.story}><h2 className="wl-reveal">{headings[title] ?? title}</h2>{quote && <blockquote>{quote}</blockquote>}{entries ? <ol className={styles.timeline} data-detailed={entries.some(e => e.text) || undefined}>{entries.map((e, i) => <li className="wl-reveal" key={i}><div>{e.year && <strong>{e.year}</strong>}{e.title && <span>{e.year ? ' · ' : ''}{e.title}</span>}</div>{e.text && <p>{e.text}</p>}</li>)}</ol> : <p className={styles.prose}>{story}</p>}</div></section>;
}
export function starryCountdownParts(target: string, now: number) {
  const end = localToInstant(target); if (!Number.isFinite(end)) return null;
  const diff = Math.max(0, end - now);
  return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
}
export function StarryCountdown({ target, lang = 'id' }: { target: string; lang?: Lang }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const tick = () => setNow(Date.now()); const first = setTimeout(tick, 0); const id = setInterval(tick, 1000); return () => { clearTimeout(first); clearInterval(id); }; }, []);
  const parts = now === null ? null : starryCountdownParts(target, now);
  const labels = lang === 'id' ? ['Hari', 'Jam', 'Menit', 'Detik'] : ['Days', 'Hours', 'Minutes', 'Seconds'];
  return <div className={styles.timer} role="timer" aria-live="off">{labels.map((label, i) => <span key={label}><strong>{parts ? String(parts[i]).padStart(2, '0') : '--'}</strong> {label}</span>)}</div>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function StarryEvents({ events, lang, mapLabel, calendarLabel, countdownTarget }: { title: string; events: Event[]; lang: Lang; mapLabel: string; calendarLabel: string; countdownTarget?: string }) {
  const first = events[0], date = parseLocal(first?.when ?? '');
  const maps = events.filter((e, i) => e.maps && events.findIndex(x => x.maps === e.maps) === i);
  return <section className={`${styles.events} wl-block`}><div className={styles.eventPaper}><h2 className="wl-reveal">{lang === 'id' ? 'Saat dua orbit\nbertemu' : 'When two orbits\nmeet'}</h2><StarryDivider />{date && <div className={`${styles.eventDate} wl-reveal`}><strong>{date.getUTCDate()}</strong><p>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(date)} · {new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)}</p></div>}{countdownTarget && <StarryCountdown target={countdownTarget} lang={lang} />}<StarryDivider /><div className={styles.eventDetails}>{events.map(e => <article className="wl-reveal" key={e.title}><h3>{e.title}</h3><p className={styles.time}>{formatLocalTime(e.when)}</p>{e.when.slice(0, 10) !== first?.when.slice(0, 10) && <p>{formatLocalDate(e.when, lang)}</p>}<p>{e.place}{e.address && ` · ${e.address}`}</p></article>)}</div><div className={styles.eventActions}>{maps.map(e => <a className={styles.action} key={e.maps} href={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel}{maps.length > 1 ? ` · ${e.title}` : ''}</a>)}{first?.calendar && <a className={styles.calendar} href={first.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</div></div></section>;
}
export function StarryGallery({ title, photos, onPhoto, lang = 'id' }: { title: string; photos: string[]; onPhoto: (index: number) => void; lang?: Lang }) { return <section className={`${styles.gallery} wl-block`} aria-label={title}>{photos.map((src, i) => <figure className="wl-reveal" key={`${src}-${i}`}><button type="button" aria-label={`${lang === 'id' ? 'Foto' : 'Photo'} ${i + 1}`} onClick={() => onPhoto(i)}><Photo src={src} label="" /></button>{i === 0 && <figcaption>{lang === 'id' ? 'malam ini, milik kita' : 'tonight is ours'}</figcaption>}</figure>)}</section>; }
export function StarryClosing({ names, dateText, thanks, photo, children }: { names: string; dateText: string; thanks: string; photo?: string; children?: ReactNode }) { const en = thanks === 'Thank you'; return <div className={styles.closing}>{photo && <Photo src={photo} label={names} />}<h2>{thanks}</h2><p className={styles.closingNames}>{names}</p>{dateText && <p className={styles.closingDate}>{dateText.replace(/\s*[.·]\s*/gu, ' · ')}</p>}<StarryDivider /><p className={styles.caption}>{en ? 'see you under the same sky' : 'sampai bertemu di bawah langit yang sama'}</p><div className={styles.brand}>{children}</div></div>; }
