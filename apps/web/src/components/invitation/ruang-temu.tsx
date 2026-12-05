'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, localToInstant, parseLocal } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import styles from './ruang-temu.module.css';

type Lang = 'id' | 'en';
export const ruangRootClass = styles.root;
export const ruangVars = { '--p': '#641c2c', '--s': '#b66b76', '--bg': '#faf7f1', '--tx': '#242323', color: '#242323', backgroundColor: '#faf7f1', fontFamily: 'var(--font-source), Arial, sans-serif' } as CSSProperties;
export function RuangDivider({ className = '' }: { className?: string }) { return <div className={`${styles.divider} ${className}`} aria-hidden="true" />; }
function Photo({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>{src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}</div>;
}
type Cover = Omit<CoverProps, 'kind' | 'artwork'> & { kind?: string; thumbnail?: boolean; lang?: Lang };
export function RuangCover({ names, kicker, dateText, guest, photo, groom, bride, openLabel, onOpen, decorative, thumbnail, kind = 'bingkai', lang = 'id' }: Cover) {
  const { assetStyle } = useTemplateAssets();

  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={assetStyle(ruangVars)} data-thumbnail={thumbnail || undefined}><div className={styles.cover} data-thumbnail={thumbnail || undefined} data-kind={kind} data-long={names.length > 26 || undefined}>
    <header className={styles.coverHeader}><div className={styles.overline}><p>{kicker}</p>{dateText && <p>{dateText.replace(/\s*[.·]\s*/gu, '.')}</p>}</div><h1 className={styles.names} aria-label={names}>{parts.map((n, i) => <span key={i}>{i ? '& ' : ''}{n}</span>)}</h1></header>
    {kind !== 'ornamen' && <figure className={styles.coverFigure}>{kind === 'berdua' ? <><Photo src={groom ?? photo} label={parts[0] ?? names} /><Photo src={bride ?? photo} label={parts[1] ?? names} /></> : <Photo src={photo} label={names} />}</figure>}
    <p className={styles.coverCaption}>{lang === 'id' ? 'akhirnya, kita.' : 'finally, us.'}</p>
    <div className={styles.coverBottom}>{guest && <div className={styles.recipient}><p>{guest.dear}</p><strong>{guest.name}</strong></div>}{decorative ? <span className={styles.action}>{openLabel}<span aria-hidden="true">→</span></span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel}<span aria-hidden="true">→</span></button>}</div>
  </div></div>;
}
const headings: Record<string, string> = { Mempelai: 'Dua orang.\nSatu arah.', 'Cerita Kami': 'Dari obrolan kecil,\nmenuju selamanya.', 'Konfirmasi Kehadiran': 'Datang, ya.', Galeri: 'Momen yang tinggal.' };
export function RuangBlock({ title, children }: { title: string; children: ReactNode }) { return <section className={`${styles.section} wl-block`}><header className="wl-reveal"><h2>{headings[title] ?? title}</h2></header><div className={styles.body}>{children}</div></section>; }
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function RuangCouple({ title, people }: { title: string; people: Person[] }) {
  return <RuangBlock title={title}><div className={styles.chapter}><span>01 / {title.toUpperCase()}</span><RuangDivider /></div><div className={styles.people}>{people.filter(p => p.nick).map(p => <article className="wl-reveal" key={p.role}><Photo src={p.photo} label={p.full || p.nick} /><div><h3>{p.full || p.nick}</h3><RuangDivider />{p.parents && <p>{p.parents}</p>}</div></article>)}</div></RuangBlock>;
}
export function RuangStory({ title, story, quote }: { title: string; story: string; quote: string }) {
  const entries = parseYearlyStory(story);
  return <section className={`${styles.story} wl-block`}><h2 className="wl-reveal">{headings[title] ?? title}</h2>{quote && <blockquote>{quote}</blockquote>}{entries ? <ol className={styles.timeline} data-detailed={entries.some(e => e.text) || undefined}>{entries.map((e, i) => <li className="wl-reveal" key={i}><div>{e.year && <strong>{e.year}</strong>}{e.title && <span>{e.year ? ' · ' : ''}{e.title}</span>}</div>{e.text && <p>{e.text}</p>}</li>)}</ol> : <p className={styles.prose}>{story}</p>}</section>;
}
export function ruangCountdownParts(target: string, now: number) {
  const end = localToInstant(target);
  if (!Number.isFinite(end)) return null;
  const diff = Math.max(0, end - now);
  return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
}
export function RuangCountdown({ target, lang = 'id' }: { target: string; lang?: Lang }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const tick = () => setNow(Date.now()); const first = setTimeout(tick, 0); const id = setInterval(tick, 1000); return () => { clearTimeout(first); clearInterval(id); }; }, []);
  const parts = now === null ? null : ruangCountdownParts(target, now);
  const labels = lang === 'id' ? ['Hari', 'Jam', 'Menit', 'Detik'] : ['Days', 'Hours', 'Minutes', 'Seconds'];
  return <div className={styles.timer} role="timer" aria-live="off">{labels.map((label, i) => <span key={label}><strong>{parts ? String(parts[i]).padStart(2, '0') : '--'}</strong> {label}</span>)}</div>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function RuangEvents({ title, events, lang, mapLabel, calendarLabel, countdownTarget }: { title: string; events: Event[]; lang: Lang; mapLabel: string; calendarLabel: string; countdownTarget?: string }) {
  const first = events[0], date = parseLocal(first?.when ?? '');
  const maps = events.filter((e, i) => e.maps && events.findIndex(x => x.maps === e.maps) === i);
  return <section className={`${styles.events} wl-block`}><div className={styles.dateArea}><div className={styles.chapter}><span>02 / {title.toUpperCase()}</span><RuangDivider /></div>{date && <div className={`${styles.eventDate} wl-reveal`}><strong>{date.getUTCDate()}</strong><div><p>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'long', timeZone: 'UTC' }).format(date)}</p><p>{date.getUTCFullYear()}</p><p>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(date)}</p></div></div>}{countdownTarget && <RuangCountdown target={countdownTarget} lang={lang} />}</div><div className={styles.eventCard}>{events.map(e => <article className="wl-reveal" key={e.title}><div><h3>{e.title}</h3><p>{formatLocalTime(e.when)}</p></div>{e.when.slice(0, 10) !== first?.when.slice(0, 10) && <p>{formatLocalDate(e.when, lang)}</p>}<p>{e.place}{e.address && ` · ${e.address}`}</p></article>)}<div className={styles.eventActions}>{maps.map(e => <a className={styles.action} key={e.maps} href={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel}{maps.length > 1 ? ` · ${e.title}` : ''}<span aria-hidden="true">→</span></a>)}{first?.calendar && <a className={styles.calendar} href={first.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</div></div></section>;
}
export function RuangGallery({ title, photos, onPhoto, lang = 'id' }: { title: string; photos: string[]; onPhoto: (index: number) => void; lang?: Lang }) {
  return <section className={`${styles.gallery} wl-block`} aria-label={title}>{photos.map((src, i) => <figure className="wl-reveal" key={`${src}-${i}`}><button type="button" aria-label={`${lang === 'id' ? 'Foto' : 'Photo'} ${i + 1}`} onClick={() => onPhoto(i)}><Photo src={src} label="" /></button>{i === 0 && <figcaption>{lang === 'id' ? 'hari yang ingin kami rayakan bersamamu' : 'a day to celebrate with you'}</figcaption>}</figure>)}</section>;
}
export function RuangClosing({ names, dateText, thanks, photo, children }: { names: string; dateText: string; thanks: string; photo?: string; children?: ReactNode }) { const en = thanks === 'Thank you'; return <div className={styles.closing}><div className={styles.closingTop}>{photo && <Photo src={photo} label={names} />}<div><h2>{en ? 'SEE YOU THERE.' : 'SAMPAI BERTEMU.'}</h2><p className={styles.withLove}>{en ? 'with love,' : 'dengan cinta,'}</p><p className={styles.closingNames}>{names}</p>{dateText && <p className={styles.closingDate}>{dateText}</p>}</div></div><div className={styles.brand}><RuangDivider />{children}</div></div>; }
