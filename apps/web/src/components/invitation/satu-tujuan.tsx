'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, localToInstant } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import cloth from './assets/tujuan-cloth.webp';
import styles from './satu-tujuan.module.css';

type Lang = 'id' | 'en';
export const tujuanRootClass = styles.root;
export const tujuanVars = { '--p': '#173e40', '--s': '#b99a63', '--bg': '#f7f2e8', '--tx': '#173e40', '--tujuan-cloth': `url("${cloth.src}")`, color: '#173e40', backgroundColor: '#f7f2e8', fontFamily: 'var(--font-source), Arial, sans-serif' } as CSSProperties;

function Photo({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>
    {src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}
  </div>;
}
function Names({ names }: { names: string }) {
  return <span className={styles.names}>{names.split(/\s*&\s*/u).map((name, i) => <span key={i}>{i > 0 && <em>{' & '}</em>}{name}</span>)}</span>;
}
function JourneyMark({ names }: { names: string }) {
  const initials = names.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' / ');
  return <div className={styles.journeyMark} aria-hidden="true"><span>OUR NEXT CHAPTER</span><strong>{initials}</strong><i>✦</i><span>TOGETHER, ALWAYS</span></div>;
}
export function TujuanDivider() { return <div className={styles.divider} aria-hidden="true"><span>✈︎</span></div>; }
type Cover = Omit<CoverProps, 'kind' | 'artwork'> & { kind?: string; thumbnail?: boolean; lang?: Lang };
export function TujuanCover({ names, kicker, dateText, guest, photo, groom, bride, openLabel, onOpen, decorative, thumbnail, kind = 'bingkai', lang = 'id' }: Cover) {
  const { assetStyle } = useTemplateAssets();

  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={assetStyle(tujuanVars)} data-thumbnail={thumbnail || undefined}>
    <div className={styles.cover} data-kind={kind} data-thumbnail={thumbnail || undefined} data-long={names.length > 26 || undefined}>
      <header className={styles.coverHeader}><p>{kicker}</p><div className={styles.title}>Satu <i>Tujuan</i></div><span>{lang === 'id' ? 'DUA HATI / SATU PERJALANAN' : 'TWO HEARTS / ONE JOURNEY'}</span></header>
      {kind === 'ornamen' ? <JourneyMark names={names} /> : <figure className={styles.coverFigure}><div className={styles.photoRow}>{kind === 'berdua' ? <><Photo src={groom ?? photo} label={parts[0] ?? names} /><Photo src={bride ?? photo} label={parts[1] ?? names} /></> : <Photo src={photo} label={names} />}</div><figcaption>{lang === 'id' ? 'CATATAN PERJALANAN KAMI' : 'FROM OUR TRAVEL JOURNAL'}<span>01</span></figcaption></figure>}
      <h1><Names names={names} /></h1>
      <div className={styles.coverDate}><span>{lang === 'id' ? 'HARI BAHAGIA' : 'OUR WEDDING DAY'}</span><strong>{dateText?.replace(/\s*[.·]\s*/gu, ' · ')}</strong></div>
      <div className={styles.dispatch}><span className={styles.overline}>{lang === 'id' ? 'UNDANGAN PERJALANAN BARU' : 'AN INVITATION TO OUR NEXT CHAPTER'}</span>{guest && <div className={styles.recipient}><p>{guest.dear}</p><strong>{guest.name}</strong></div>}
        {decorative ? <span className={styles.action}>{openLabel} ↗</span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel} ↗</button>}
      </div><p className={styles.coverNote}>{lang === 'id' ? 'Bersama, ke mana pun cerita membawa.' : 'Together, wherever our story takes us.'}</p>
    </div>
  </div>;
}

const headings: Record<string, string> = { 'Konfirmasi Kehadiran': 'Sampai jumpa di sana.', RSVP: 'See you there.', 'Cerita Kami': 'Perjalanan menuju kita.', 'Our Story': 'The journey to us.', Galeri: 'Kartu pos kenangan.', Gallery: 'Postcards to remember.' };
function SectionHead({ number, label, title }: { number: string; label: string; title: string }) { return <header className={styles.sectionHead}><span className={styles.overline}>{number} / {label}</span><h2>{headings[title] ?? title}</h2></header>; }
export function TujuanBlock({ title, children }: { title: string; children: ReactNode }) { return <section className={`${styles.section} wl-block`}><SectionHead number="06" label="REPLY CARD" title={title} /><div className={styles.body}>{children}</div></section>; }
type Person = { nick: string; full: string; parents: string; photo?: string; role: string };
export function TujuanCouple({ title, people, lang = 'id' }: { title: string; people: Person[]; lang?: Lang }) {
  return <section className={`${styles.couple} wl-block`} aria-label={title}><SectionHead number="02" label={lang === 'id' ? 'TEMAN PERJALANAN' : 'TRAVEL COMPANIONS'} title={lang === 'id' ? 'Menemukan arah yang sama.' : 'Finding the same direction.'} />
    <p className={styles.intro}>{lang === 'id' ? 'Dengan doa dan restu keluarga, kami mengundang Anda untuk hadir dalam awal perjalanan pernikahan kami.' : 'With the blessings of our families, we invite you to join us as we begin our married life.'}</p>
    <div className={styles.people}>{people.filter(p => p.nick).map((p, i) => <article className="wl-reveal" key={p.role}><div className={styles.personCard}><span className={styles.overline}>{p.role}</span>{p.photo && <Photo src={p.photo} label={p.full || p.nick} />}<span className={styles.cardIndex}>COMPANION / 0{i + 1}</span></div><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</article>)}</div><TujuanDivider />
  </section>;
}
export function TujuanStory({ title, story, quote }: { title: string; story: string; quote: string }) {
  const entries = parseYearlyStory(story);
  return <section className={`${styles.story} wl-block`}><SectionHead number="03" label="TRAVEL NOTES" title={title} />{quote && <blockquote>{quote}</blockquote>}
    {entries ? <ol className={styles.timeline}>{entries.map((e, i) => <li className="wl-reveal" key={i}><span className={styles.stop}>{String(i + 1).padStart(2, '0')}</span><div><span className={styles.overline}>{e.year}</span><h3>{e.title || e.year}</h3>{e.text && <p>{e.text}</p>}</div></li>)}</ol> : <p className={styles.prose}>{story}</p>}
  </section>;
}
export function tujuanCountdownParts(target: string, now: number) { const end = localToInstant(target); if (!Number.isFinite(end)) return null; const diff = Math.max(0, end - now); return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60]; }
export function TujuanCountdown({ target, lang = 'id' }: { target: string; lang?: Lang }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const tick = () => setNow(Date.now()); const first = setTimeout(tick, 0), id = setInterval(tick, 1000); return () => { clearTimeout(first); clearInterval(id); }; }, []);
  const parts = now === null ? null : tujuanCountdownParts(target, now), labels = lang === 'id' ? ['Hari', 'Jam', 'Menit', 'Detik'] : ['Days', 'Hours', 'Minutes', 'Seconds'];
  return <div className={styles.timer} role="timer" aria-live="off">{labels.map((label, i) => <span key={label}><strong>{parts ? String(parts[i]).padStart(2, '0') : '--'}</strong>{label}</span>)}</div>;
}
type Event = { title: string; when: string; place: string; address: string; maps: string; calendar: string };
export function TujuanEvents({ title, events, lang, mapLabel, calendarLabel, countdownTarget }: { title: string; events: Event[]; lang: Lang; mapLabel: string; calendarLabel: string; countdownTarget?: string }) {
  return <section className={`${styles.events} wl-block`} aria-label={title}><SectionHead number="04" label={lang === 'id' ? 'JADWAL PERJALANAN' : 'THE ITINERARY'} title={lang === 'id' ? 'Tujuan: hari bahagia.' : 'Destination: our happy day.'} />
    {countdownTarget && <TujuanCountdown target={countdownTarget} lang={lang} />}<div className={styles.eventList}>{events.map((e, i) => <article className={`${styles.ticket} wl-reveal`} key={e.title}><header><span>WEDDING INVITATION</span><span>0{i + 1}</span></header><div className={styles.ticketBody}><p className={styles.overline}>{lang === 'id' ? 'ACARA' : 'OCCASION'}</p><h3>{e.title}</h3><div className={styles.schedule}><div><span>{lang === 'id' ? 'TANGGAL' : 'DATE'}</span><strong>{formatLocalDate(e.when, lang)}</strong></div><div><span>{lang === 'id' ? 'WAKTU' : 'TIME'}</span><strong>{formatLocalTime(e.when)}</strong></div></div><div className={styles.destination}><span className={styles.overline}>{lang === 'id' ? 'TUJUAN' : 'DESTINATION'}</span><h4>{e.place}</h4>{e.address && <p>{e.address}</p>}</div></div><div className={styles.ticketStub}>{e.maps && <a className={styles.action} href={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel} ↗</a>}{e.calendar && <a className={styles.calendar} href={e.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</div></article>)}</div>
  </section>;
}
export function TujuanGallery({ title, photos, onPhoto, lang = 'id' }: { title: string; photos: string[]; onPhoto: (index: number) => void; lang?: Lang }) {
  return <section className={`${styles.gallery} wl-block`} aria-label={title}><SectionHead number="05" label="POSTCARDS" title={title} /><div className={styles.galleryGrid}>{photos.map((src, i) => <figure className="wl-reveal" key={`${src}-${i}`}><button type="button" aria-label={`${lang === 'id' ? 'Foto' : 'Photo'} ${i + 1}`} onClick={() => onPhoto(i)}><Photo src={src} label="" /></button><figcaption><span>{lang === 'id' ? 'Catatan bahagia' : 'Happy memories'}</span><span>NO. {String(i + 1).padStart(2, '0')}</span></figcaption></figure>)}</div></section>;
}
export function TujuanClosing({ names, dateText, thanks, photo, children }: { names: string; dateText: string; thanks: string; photo?: string; children?: ReactNode }) {
  const en = thanks === 'Thank you';
  return <div className={styles.closing}><span className={styles.overline}>{en ? 'OUR JOURNEY CONTINUES' : 'PERJALANAN BARU DIMULAI'}</span><h2>{thanks}<i>.</i></h2>{photo && <Photo src={photo} label={names} className={styles.closingPhoto} />}<p className={styles.closingNames}>{names}</p><p className={styles.closingNote}>{en ? 'Thank you for being part of our journey. We cannot wait to celebrate with you.' : 'Terima kasih telah menjadi bagian dari perjalanan kami. Sampai bertemu di hari bahagia.'}</p><TujuanDivider /><p className={styles.date}>{dateText?.replace(/\s*[.·]\s*/gu, ' · ')}</p><div className={styles.brand}>{children}</div></div>;
}
