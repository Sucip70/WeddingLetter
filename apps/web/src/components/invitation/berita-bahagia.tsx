'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, localToInstant, parseLocal } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import { planEditorialStory, storyWordCount } from '../../lib/story-presentation';
import styles from './berita-bahagia.module.css';

type Lang = 'id' | 'en';
export const beritaRootClass = styles.root;
export const beritaVars = { '--p': '#27241f', '--s': '#a33528', '--bg': '#f5f0e6', '--tx': '#27241f', color: '#27241f', backgroundColor: '#f5f0e6', fontFamily: 'var(--font-source), Arial, sans-serif' } as CSSProperties;

function Photo({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>
    {src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}
  </div>;
}
function Names({ names }: { names: string }) {
  return <span className={styles.names}>{names.split(/\s*&\s*/u).map((name, i) => <span key={i}>{i > 0 && <em>{' & '}</em>}{name}</span>)}</span>;
}
function Masthead({ lang = 'id', dateText }: { lang?: Lang; dateText?: string }) {
  return <header className={styles.masthead}>
    <p>{lang === 'id' ? 'KABAR BAIK UNTUK ORANG-ORANG TERBAIK' : 'GOOD NEWS FOR OUR FAVOURITE PEOPLE'}</p>
    <div className={styles.brandName}>Berita Bahagia</div>
    <div className={styles.edition}><span>{lang === 'id' ? 'EDISI PERNIKAHAN' : 'WEDDING EDITION'}</span><span>{dateText || (lang === 'id' ? 'EDISI ISTIMEWA' : 'SPECIAL EDITION')}</span></div>
  </header>;
}
export function BeritaDivider() { return <div className={styles.divider} aria-hidden="true"><span>✦</span></div>; }

type Cover = Omit<CoverProps, 'kind' | 'artwork'> & { kind?: string; thumbnail?: boolean; lang?: Lang };
export function BeritaCover({ names, kicker, dateText, guest, photo, groom, bride, openLabel, onOpen, decorative, thumbnail, kind = 'bingkai', lang = 'id' }: Cover) {
  const { assetStyle } = useTemplateAssets();

  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={assetStyle(beritaVars)} data-thumbnail={thumbnail || undefined}>
    <div className={styles.cover} data-kind={kind} data-thumbnail={thumbnail || undefined} data-long={names.length > 26 || undefined}>
      <Masthead lang={lang} dateText={dateText?.replace(/\s*[.·]\s*/gu, ' · ')} />
      <p className={styles.kicker}>{kicker}</p>
      <h1><Names names={names} /></h1>
      <p className={styles.dek}>{lang === 'id' ? 'Dua hati. Satu halaman baru.' : 'Two hearts. A new chapter.'}</p>
      {kind === 'ornamen' ? <div className={styles.typePoster} aria-hidden="true"><span>THE</span><strong>best<br /><i>is yet</i><br />to come.</strong><span>OUR NEXT CHAPTER STARTS HERE</span></div> : <figure className={styles.coverFigure}>
        {kind === 'berdua' ? <><Photo src={groom ?? photo} label={parts[0] ?? names} /><Photo src={bride ?? photo} label={parts[1] ?? names} /></> : <Photo src={photo} label={names} />}
        <figcaption>{lang === 'id' ? 'DENGAN DOA DAN RESTU, KAMI MEMULAI CERITA BARU.' : 'WITH LOVE AND BLESSINGS, OUR NEW CHAPTER BEGINS.'}</figcaption>
      </figure>}
      <div className={styles.dispatch}><span className={styles.dispatchLabel}>{lang === 'id' ? 'UNDANGAN KHUSUS' : 'PERSONAL INVITATION'}</span>{guest && <div className={styles.recipient}><p>{guest.dear}</p><strong>{guest.name}</strong></div>}
        {decorative ? <span className={styles.action}>{openLabel}<span aria-hidden="true"> ↗</span></span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel}<span aria-hidden="true"> ↗</span></button>}
      </div>
      <div className={styles.folio}><span>{lang === 'id' ? 'UNTUK DISIMPAN DI HATI' : 'A KEEPSAKE FOR THE HEART'}</span><span>01</span></div>
    </div>
  </div>;
}

const headings: Record<string, string> = { 'Konfirmasi Kehadiran': 'Kabar dari Anda', RSVP: 'Your reply', 'Cerita Kami': 'Di balik kabar bahagia', 'Our Story': 'Behind the happy news', Galeri: 'Dalam bingkai kenangan', Gallery: 'A photo essay' };
function SectionHead({ label, title }: { label: string; title: string }) { return <header className={styles.sectionHead}><span className={styles.overline}>{label}</span><h2>{headings[title] ?? title}</h2></header>; }
export function BeritaBlock({ title, children }: { title: string; children: ReactNode }) {
  return <section className={`${styles.section} wl-block`}><SectionHead label="BERITA BAHAGIA / KOLOM KHUSUS" title={title} /><div className={styles.body}>{children}</div></section>;
}
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function BeritaCouple({ title, people, lang = 'id' }: { title: string; people: Person[]; lang?: Lang }) {
  return <section className={`${styles.couple} wl-block`} aria-label={title}>
    <SectionHead label={lang === 'id' ? '02 / TOKOH UTAMA' : '02 / THE COUPLE'} title={lang === 'id' ? 'Dua nama, satu cerita.' : 'Two names, one story.'} />
    <p className={styles.intro}>{lang === 'id' ? 'Dengan penuh sukacita, kami mengundang Anda untuk hadir dan menjadi bagian dari hari pernikahan kami.' : 'With joyful hearts, we invite you to be part of our wedding day.'}</p>
    <div className={styles.people}>{people.filter(p => p.nick).map((p, i) => <article className="wl-reveal" key={p.role}>
      <span className={styles.overline}>{p.role}</span>{p.photo && <Photo src={p.photo} label={p.full || p.nick} />}
      <span className={styles.byline}>0{i + 1} / {lang === 'id' ? 'MEMPELAI' : 'PORTRAIT'}</span><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}
    </article>)}</div><BeritaDivider />
  </section>;
}
export function BeritaStory({ title, story, quote }: { title: string; story: string; quote: string }) {
  const entries = parseYearlyStory(story);
  const articles = entries ? planEditorialStory(entries) : null;
  if (!quote.trim() && (articles ? !articles.length : !story.trim())) return null;
  return <section className={`${styles.story} wl-block`}><SectionHead label="03 / FEATURE" title={title} />
    {quote && <blockquote>{quote}</blockquote>}
    {articles ? <ol className={styles.articles}>{articles.map(({ entry: e, sourceIndex, layout, dropCap }, i) => <li className="wl-reveal" key={sourceIndex} data-story-layout={layout} data-title-length={e.title.trim().length > 90 ? 'extended' : e.title.trim().length > 50 ? 'long' : undefined} data-dropcap={dropCap || undefined}><span className={styles.byline}>{[e.year, String(i + 1).padStart(2, '0')].filter(Boolean).join(' / ')}</span>{(e.title || e.year) && <h3>{e.title || e.year}</h3>}{e.text && <p>{e.text}</p>}</li>)}</ol> : story.trim() && <p className={styles.prose} data-dropcap={storyWordCount(story) >= 8 || undefined}>{story}</p>}
  </section>;
}
export function beritaCountdownParts(target: string, now: number) {
  const end = localToInstant(target); if (!Number.isFinite(end)) return null;
  const diff = Math.max(0, end - now); return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
}
export function BeritaCountdown({ target, lang = 'id' }: { target: string; lang?: Lang }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const tick = () => setNow(Date.now()); const first = setTimeout(tick, 0), id = setInterval(tick, 1000); return () => { clearTimeout(first); clearInterval(id); }; }, []);
  const parts = now === null ? null : beritaCountdownParts(target, now), labels = lang === 'id' ? ['Hari', 'Jam', 'Menit', 'Detik'] : ['Days', 'Hours', 'Minutes', 'Seconds'];
  return <div className={styles.timer} role="timer" aria-live="off">{labels.map((label, i) => <span key={label}><strong>{parts ? String(parts[i]).padStart(2, '0') : '--'}</strong>{label}</span>)}</div>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function BeritaEvents({ title, events, lang, mapLabel, calendarLabel, countdownTarget }: { title: string; events: Event[]; lang: Lang; mapLabel: string; calendarLabel: string; countdownTarget?: string }) {
  const date = parseLocal(events[0]?.when ?? '');
  return <section className={`${styles.events} wl-block`}><SectionHead label={lang === 'id' ? '04 / AGENDA ISTIMEWA' : '04 / SPECIAL ANNOUNCEMENT'} title={title} />
    {date && <div className={styles.dateRibbon}><strong>{date.getUTCDate()}</strong><span>{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(date)}<br />{new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)}</span></div>}
    {countdownTarget && <BeritaCountdown target={countdownTarget} lang={lang} />}
    <div className={styles.eventList}>{events.map((e, i) => <article className="wl-reveal" key={e.title}><div className={styles.eventNumber}>0{i + 1}</div><div><h3>{e.title}</h3><p className={styles.eventDate}>{formatLocalDate(e.when, lang)} · {formatLocalTime(e.when)}</p><h4>{e.place}</h4>{e.address && <p>{e.address}</p>}<div className={styles.eventActions}>{e.maps && <a className={styles.action} href={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel} ↗</a>}{e.calendar && <a className={styles.calendar} href={e.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</div></div></article>)}</div>
  </section>;
}
export function BeritaGallery({ title, photos, onPhoto, lang = 'id' }: { title: string; photos: string[]; onPhoto: (index: number) => void; lang?: Lang }) {
  return <section className={`${styles.gallery} wl-block`} aria-label={title}><SectionHead label="05 / PHOTO ESSAY" title={title} /><div className={styles.galleryGrid}>{photos.map((src, i) => <figure className="wl-reveal" key={`${src}-${i}`}><button type="button" aria-label={`${lang === 'id' ? 'Foto' : 'Photo'} ${i + 1}`} onClick={() => onPhoto(i)}><Photo src={src} label="" /></button><figcaption>{lang === 'id' ? 'Arsip bahagia' : 'Our happy archive'} / {String(i + 1).padStart(2, '0')}</figcaption></figure>)}</div></section>;
}
export function BeritaClosing({ names, dateText, thanks, photo, children }: { names: string; dateText: string; thanks: string; photo?: string; children?: ReactNode }) {
  const en = thanks === 'Thank you';
  return <div className={styles.closing}><p className={styles.overline}>{en ? 'THE LAST PAGE. THE NEXT CHAPTER.' : 'HALAMAN TERAKHIR. CERITA BARU.'}</p><h2>{thanks}<i>.</i></h2>
    {photo && <Photo src={photo} label={names} className={styles.closingPhoto} />}<p className={styles.closingNames}>{names}</p>
    <p className={styles.closingNote}>{en ? 'Thank you for being part of our story. We cannot wait to celebrate with you.' : 'Terima kasih telah menjadi bagian dari cerita kami. Sampai bertemu di hari bahagia.'}</p>
    <Masthead dateText={dateText} lang={en ? 'en' : 'id'} /><div className={styles.brand}>{children}</div>
  </div>;
}
