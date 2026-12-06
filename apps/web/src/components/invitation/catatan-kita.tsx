'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import paper from './assets/catatan-paper.webp';
import styles from './catatan-kita.module.css';
import heart from './assets/catatan-heart.webp';
import rays from './assets/catatan-rays.webp';
import underline from './assets/catatan-underline.webp';
import camera from './assets/catatan-camera.webp';
import arrow from './assets/catatan-arrow.webp';
import hearts from './assets/catatan-hearts.webp';
import tapeBlue from './assets/catatan-tape-blue.webp';
import tapeGold from './assets/catatan-tape-gold.webp';
import clip from './assets/catatan-clip.webp';
import note from './assets/catatan-note.webp';
import { parseLocal, formatLocalDate, formatLocalTime } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';

export const catatanRootClass = styles.root;
export const catatanVars = { '--p': '#234e7b', '--s': '#d66850', '--tx': '#234e7b', '--bg': '#fbf7ef', '--catatan-paper': `url("${paper.src}")`, '--catatan-note': `url("${note.src}")`, '--catatan-tape-blue': `url("${tapeBlue.src}")`, '--catatan-tape-gold': `url("${tapeGold.src}")`, '--catatan-clip': `url("${clip.src}")`, '--catatan-rays': `url("${rays.src}")`, backgroundColor: '#fbf7ef', color: '#234e7b' } as CSSProperties;

const marks = { heart, rays, underline, camera, arrow, hearts };
export function CatatanMark({ kind, className = '' }: { kind: keyof typeof marks; className?: string }) {
  const { assetUrl } = useTemplateAssets();

  return <span className={`${styles.mark} ${className}`} style={{ backgroundImage: `url("${assetUrl(marks[kind].src)}")` }} aria-hidden="true" />;
}

export function CatatanDivider({ className = '' }: { className?: string }) {
  return <div className={`${styles.rule} ${className}`} aria-hidden="true"><CatatanMark kind="underline" /></div>;
}

export function CatatanPortrait({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <figure className={`${styles.print} ${className}`}>
    {src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initials} aria-label={label}>{label.split(/\s*&\s*/u).map(p => p.trim().charAt(0)).join(' & ')}</div>}
  </figure>;
}

export function CatatanCover({ names, kicker, dateText, guest, photo, secondary, openLabel, onOpen, thumbnail, decorative }: Omit<CoverProps, 'kind' | 'artwork'> & { thumbnail?: boolean; secondary?: string }) {
  const { assetStyle } = useTemplateAssets();

  const dateParts = dateText.match(/^(\d{1,2})\s*[.·]\s*(\d{1,2})\s*[.·]\s*(\d{4})$/u);
  const displayDate = dateParts && Number(dateParts[2]) >= 1 && Number(dateParts[2]) <= 12 ? `${dateParts[1]} ${new Intl.DateTimeFormat('id-ID', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, Number(dateParts[2]) - 1, 1)))} ${dateParts[3]}`.toUpperCase() : dateText;
  return <div className={styles.host} data-thumbnail={thumbnail || undefined} style={assetStyle(catatanVars)}>
    <div className={styles.cover} data-long={names.length > 25 || undefined}>
      <div className={styles.intro}><p className={styles.kicker}>{kicker}</p><CatatanMark kind="underline" /><CatatanMark kind="rays" /></div>
      <h1 className={styles.names}>{names}<CatatanMark kind="heart" /></h1>
      <div className={styles.collage} data-secondary={!!secondary}>
        <CatatanPortrait src={photo} label={names} />
        {secondary && <CatatanPortrait className={styles.secondary} src={secondary} label={`Kenangan ${names}`} />}
        <CatatanMark kind="heart" className={styles.heart} /><CatatanMark kind="rays" className={styles.photoRays} />
      </div>
      {dateText && <p className={styles.date}>{displayDate}<CatatanMark kind="underline" /></p>}
      {guest && <div className={styles.recipient}><p>{guest.dear}</p><p>{guest.name}</p></div>}
      {decorative ? <span className={styles.action}>{openLabel} <CatatanMark kind="arrow" /></span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel} <CatatanMark kind="arrow" /></button>}
    </div>
  </div>;
}

const headings: Record<string, string> = {
  'Mempelai': 'Dua nama, satu cerita', 'Mempelai Berdua': 'Dua nama, satu cerita',
  'Tanggal & Lokasi': 'Catat hari bahagia kami', 'Waktu & Tempat': 'Catat hari bahagia kami',
  'Galeri': 'Potongan bahagia', 'Galeri Foto': 'Potongan bahagia',
  'Cerita Kami': 'Cerita kecil kami',
  'Konfirmasi Kehadiran': 'Sampai bertemu!',
};
export function CatatanBlock({ title, children }: { title: string; children: ReactNode }) {
  return <section className={`${styles.section} wl-block`}><header><CatatanMark kind="rays" /><h2>{headings[title] ?? title}</h2><CatatanMark kind="heart" /></header><div className={styles.body}>{children}</div></section>;
}

export function CatatanCouple({ title, people, intro }: { title: string; intro?: string; people: { nick: string; full: string; parents: string; photo?: string; role: string }[] }) {
  return <CatatanBlock title={title}>{intro && <p className={styles.coupleIntro}>{intro}<CatatanMark kind="underline" /></p>}<div className={styles.people}>{people.filter(p => p.nick).map((p, i) => <article key={p.role} className={styles.person}>
    {i > 0 && <span className={styles.amp} aria-hidden="true">&amp;</span>}
    <CatatanPortrait src={p.photo} label={p.full || p.nick} /><div><p className={styles.role}>{p.role}</p><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</div>
  </article>)}</div></CatatanBlock>;
}

export function CatatanClosing({ names, dateText, thanks, children, photo }: { names: string; dateText: string; thanks: string; children?: ReactNode; photo?: string }) {
  return <div className={styles.closing}>{photo && <CatatanPortrait src={photo} label={names} />}<div className={styles.thanks}><CatatanMark kind="rays" /><h2>{thanks}</h2><CatatanMark kind="underline" /><CatatanMark kind="hearts" /></div><p className={styles.closingNames}>{names}</p>{dateText && <p className={styles.closingDate}>{dateText}</p>}{children}</div>;
}

export function CatatanStory({ title, story, quote, photo }: { title: string; story: string; quote: string; photo?: string }) {
  const entries = parseYearlyStory(story);
  return <CatatanBlock title={title}><div className={styles.story}>
    {quote && <blockquote>{quote}</blockquote>}
    {entries ? <ol>{entries.map((e, i) => <li key={i}><span>{e.year}</span><div>{e.title && <strong>{e.title}</strong>}{e.text && <p>{e.text}</p>}</div></li>)}</ol> : <p>{story}</p>}
    <CatatanMark kind="camera" />{photo && <CatatanPortrait src={photo} label="Kenangan bersama" />}
  </div></CatatanBlock>;
}

export function CatatanEvents({ title, events, lang, mapLabel, calendarLabel }: { title: string; lang: 'id' | 'en'; mapLabel: string; calendarLabel: string; events: { title: string; when: string; place: string; address: string; maps: string; calendar: string }[] }) {
  const first = events[0], date = parseLocal(first?.when ?? '');
  const maps = events.filter((e, i) => e.maps && events.findIndex(x => x.maps === e.maps) === i);
  return <CatatanBlock title={title}>
    {date && <div className={styles.eventDate}><p>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(date)} · {new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)}</p><div><CatatanMark kind="rays" /><strong>{date.getUTCDate()}</strong><CatatanMark kind="rays" /></div></div>}
    <div className={styles.tickets}>{events.map(e => <article key={e.title} className={styles.ticket}><h3>{e.title}</h3><span className={styles.punch} aria-hidden="true" />
      <p><span aria-hidden="true">◷</span>{formatLocalTime(e.when)}</p><p><span aria-hidden="true">⌖</span><span>{e.place}{e.address && <small>{e.address}</small>}</span></p>
      {e.when.slice(0, 10) !== first?.when.slice(0, 10) && <p>{formatLocalDate(e.when, lang)}</p>}
    </article>)}</div>
    <div className={styles.eventActions}>{maps.map(e => <a className={styles.action} key={e.maps} href={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel}{maps.length > 1 ? ` · ${e.title}` : ''}</a>)}{first?.calendar && <a className={styles.calendar} href={first.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</div>
  </CatatanBlock>;
}
