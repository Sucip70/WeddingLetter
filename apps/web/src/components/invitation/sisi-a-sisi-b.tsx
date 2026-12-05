'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, localToInstant } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import record from './assets/sisi-record.webp';
import styles from './sisi-a-sisi-b.module.css';

type Lang = 'id' | 'en';
export const sisiRootClass = styles.root;
export const sisiVars = { '--p': '#272422', '--s': '#a34132', '--bg': '#f7f0e1', '--tx': '#272422', color: '#272422', backgroundColor: '#f7f0e1', fontFamily: 'var(--font-source), Arial, sans-serif' } as CSSProperties;
function Photo({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>{src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}</div>;
}
function Names({ names }: { names: string }) { return <span className={styles.names}>{names.split(/\s*&\s*/u).map((name, i) => <span key={i}>{i > 0 && <em>{' & '}</em>}{name}</span>)}</span>; }
function Record({ className = '' }: { className?: string }) {
  const { assetUrl } = useTemplateAssets();
 return <img className={`${styles.record} ${className}`} src={assetUrl(record.src)} alt="" aria-hidden="true" />; }
export function SisiDivider() { return <div className={styles.divider} aria-hidden="true"><span>●</span><span>●</span><span>●</span></div>; }
type Cover = Omit<CoverProps, 'kind' | 'artwork'> & { kind?: string; thumbnail?: boolean; lang?: Lang };
export function SisiCover({ names, kicker, dateText, guest, photo, groom, bride, openLabel, onOpen, decorative, thumbnail, kind = 'bingkai', lang = 'id' }: Cover) {
  const { assetStyle } = useTemplateAssets();

  const parts = names.split(/\s*&\s*/u), initials = parts.map(n => n.trim().charAt(0)).join(' + ');
  return <div className={styles.coverHost} style={assetStyle(sisiVars)} data-thumbnail={thumbnail || undefined}><div className={styles.cover} data-kind={kind} data-thumbnail={thumbnail || undefined} data-long={names.length > 26 || undefined}>
    <div className={styles.sides}><span>SISI A / SISI B</span><span>THE WEDDING ALBUM</span></div><p className={styles.kicker}>{kicker}</p><h1><Names names={names} /></h1><p className={styles.dek}>{lang === 'id' ? 'Dua cerita. Satu irama.' : 'Two stories. One rhythm.'}</p>
    <div className={styles.albumStage}><Record /><figure className={styles.album}>
      {kind === 'ornamen' ? <div className={styles.albumType}><span>SIDE A</span><strong>{initials}</strong><i>our favourite<br />kind of love.</i></div> : <div className={styles.photoRow}>{kind === 'berdua' ? <><Photo src={groom ?? photo} label={parts[0] ?? names} /><Photo src={bride ?? photo} label={parts[1] ?? names} /></> : <Photo src={photo} label={names} />}</div>}
      <figcaption><span>{lang === 'id' ? 'CERITA KITA' : 'OUR STORY'}</span><span>VOL. 01</span></figcaption></figure><div className={styles.stageCaption}><span>SIDE A — OUR STORY</span><span>SIDE B — OUR CELEBRATION</span></div>
    </div>
    <div className={styles.release}><span>{lang === 'id' ? 'HARI BAHAGIA' : 'OUR WEDDING DAY'}</span><strong>{dateText?.replace(/\s*[.·]\s*/gu, ' · ')}</strong></div>
    <div className={styles.dispatch}>{guest && <div className={styles.recipient}><p>{guest.dear}</p><strong>{guest.name}</strong></div>}{decorative ? <span className={styles.action}>{openLabel} ↗</span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel} ↗</button>}</div><p className={styles.coverNote}>{lang === 'id' ? 'Putar cerita baru bersama kami.' : 'Join us for our next chapter.'}</p>
  </div></div>;
}
const headings: Record<string, string> = { 'Konfirmasi Kehadiran': 'Masuk daftar tamu?', RSVP: 'On the guest list?', 'Cerita Kami': 'Tracklist cerita kita.', 'Our Story': 'The story tracklist.', Galeri: 'Liner notes.', Gallery: 'Liner notes.' };
function SectionHead({ label, title }: { label: string; title: string }) { return <header className={styles.sectionHead}><span className={styles.overline}>{label}</span><h2>{headings[title] ?? title}</h2></header>; }
export function SisiBlock({ title, children }: { title: string; children: ReactNode }) { return <section className={`${styles.section} wl-block`}><SectionHead label="SIDE B / GUEST LIST" title={title} /><div className={styles.body}>{children}</div></section>; }
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function SisiCouple({ title, people, lang = 'id' }: { title: string; people: Person[]; lang?: Lang }) {
  return <section className={`${styles.couple} wl-block`} aria-label={title}><SectionHead label="SIDE A / THE DUO" title={lang === 'id' ? 'Pasangan paling seirama.' : 'Our favourite duet.'} /><p className={styles.intro}>{lang === 'id' ? 'Dengan penuh sukacita, kami mengundang Anda untuk hadir dan merayakan hari pernikahan kami.' : 'With joyful hearts, we invite you to join us in celebrating our wedding day.'}</p><div className={styles.people}>{people.filter(p => p.nick).map((p, i) => <article className="wl-reveal" key={p.role}><span className={styles.overline}>0{i + 1} / {p.role}</span>{p.photo && <Photo src={p.photo} label={p.full || p.nick} />}<h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</article>)}</div><SisiDivider /></section>;
}
export function SisiStory({ title, story, quote }: { title: string; story: string; quote: string }) {
  const entries = parseYearlyStory(story);
  return <section className={`${styles.story} wl-block`}><SectionHead label="SIDE A / THE TRACKLIST" title={title} />{quote && <blockquote>{quote}</blockquote>}{entries ? <ol className={styles.tracklist}>{entries.map((e, i) => <li className="wl-reveal" key={i}><span className={styles.track}>{String(i + 1).padStart(2, '0')}</span><div><span className={styles.overline}>{e.year}</span><h3>{e.title || e.year}</h3>{e.text && <p>{e.text}</p>}</div></li>)}</ol> : <p className={styles.prose}>{story}</p>}</section>;
}
export function sisiCountdownParts(target: string, now: number) { const end = localToInstant(target); if (!Number.isFinite(end)) return null; const diff = Math.max(0, end - now); return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60]; }
export function SisiCountdown({ target, lang = 'id' }: { target: string; lang?: Lang }) {
  const [now, setNow] = useState<number | null>(null); useEffect(() => { const tick = () => setNow(Date.now()); const first = setTimeout(tick, 0), id = setInterval(tick, 1000); return () => { clearTimeout(first); clearInterval(id); }; }, []);
  const parts = now === null ? null : sisiCountdownParts(target, now), labels = lang === 'id' ? ['Hari', 'Jam', 'Menit', 'Detik'] : ['Days', 'Hours', 'Minutes', 'Seconds']; return <div className={styles.timer} role="timer" aria-live="off">{labels.map((label, i) => <span key={label}><strong>{parts ? String(parts[i]).padStart(2, '0') : '--'}</strong>{label}</span>)}</div>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function SisiEvents({ title, events, lang, mapLabel, calendarLabel, countdownTarget }: { title: string; events: Event[]; lang: Lang; mapLabel: string; calendarLabel: string; countdownTarget?: string }) {
  return <section className={`${styles.events} wl-block`} aria-label={title}><SectionHead label="SIDE B / THE CELEBRATION" title={lang === 'id' ? 'Hari paling ditunggu.' : 'Our most-awaited day.'} />{countdownTarget && <SisiCountdown target={countdownTarget} lang={lang} />}<div className={styles.eventList}>{events.map((e, i) => <article className={`${styles.ticket} wl-reveal`} key={e.title}><header><span>WEDDING / ADMIT WITH LOVE</span><span>0{i + 1}</span></header><div className={styles.ticketBody}><h3>{e.title}</h3><p className={styles.eventDate}>{formatLocalDate(e.when, lang)}</p><p className={styles.time}>{formatLocalTime(e.when)}</p><div className={styles.venue}><span className={styles.overline}>{lang === 'id' ? 'TEMPAT' : 'VENUE'}</span><h4>{e.place}</h4>{e.address && <p>{e.address}</p>}</div></div><div className={styles.ticketStub}>{e.maps && <a className={styles.action} href={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel} ↗</a>}{e.calendar && <a className={styles.calendar} href={e.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</div></article>)}</div></section>;
}
export function SisiGallery({ title, photos, onPhoto, lang = 'id' }: { title: string; photos: string[]; onPhoto: (index: number) => void; lang?: Lang }) {
  return <section className={`${styles.gallery} wl-block`} aria-label={title}><SectionHead label="SIDE B / PHOTO SESSIONS" title={title} /><div className={styles.galleryGrid}>{photos.map((src, i) => <figure className="wl-reveal" key={`${src}-${i}`}><button type="button" aria-label={`${lang === 'id' ? 'Foto' : 'Photo'} ${i + 1}`} onClick={() => onPhoto(i)}><Photo src={src} label="" /></button><figcaption>FRAME / {String(i + 1).padStart(2, '0')}</figcaption></figure>)}</div></section>;
}
export function SisiClosing({ names, dateText, thanks, photo, children }: { names: string; dateText: string; thanks: string; photo?: string; children?: ReactNode }) {
  const en = thanks === 'Thank you'; return <div className={styles.closing}><span className={styles.overline}>THE NEXT TRACK STARTS HERE</span><h2>{thanks}<i>!</i></h2><div className={styles.closingStage}><Record />{photo && <Photo src={photo} label={names} className={styles.closingPhoto} />}</div><p className={styles.closingNames}>{names}</p><p className={styles.closingNote}>{en ? 'Thank you for being part of our story. We cannot wait to celebrate with you.' : 'Terima kasih telah menjadi bagian dari cerita kami. Sampai bertemu di hari bahagia.'}</p><p className={styles.date}>{dateText?.replace(/\s*[.·]\s*/gu, ' · ')}</p><div className={styles.brand}>{children}</div></div>;
}
