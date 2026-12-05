'use client';

import { useTemplateAssets } from './template-assets';

/* eslint-disable @next/next/no-img-element */
import { useState, type CSSProperties, type ReactNode } from 'react';
import type { CoverProps } from './raster-cover';
import { formatLocalDate, formatLocalTime, parseLocal } from '../../lib/format';
import { parseYearlyStory } from '../../lib/invitation-content';
import { FairyCountdown, fairyCountdownParts } from './fairytale';
import cover from './assets/senja-cover.webp';
import paper from './assets/senja-paper.webp';
import corner from './assets/senja-corner.webp';
import panel from './assets/senja-panel.webp';
import styles from './taman-senja.module.css';

type Lang = 'id' | 'en';
export const senjaRootClass = styles.root;
export const senjaVars = { '--p': '#552c48', '--s': '#edac7d', '--bg': '#fff3dd', '--tx': '#552c48', '--senja-cover': `url("${cover.src}")`, '--senja-paper': `url("${paper.src}")`, '--senja-corner': `url("${corner.src}")`, '--senja-panel': `url("${panel.src}")`, color: '#552c48', backgroundColor: '#fff3dd', fontFamily: 'var(--font-source), Arial, sans-serif' } as CSSProperties;
export function SenjaDivider() { return <div className={styles.divider} aria-hidden="true" />; }
function Photo({ src, label, className = '' }: { src?: string; label: string; className?: string }) {
  const [failed, setFailed] = useState<string>();
  return <div className={`${styles.photo} ${className}`}>{src && failed !== src ? <img src={src} alt={label} onError={() => setFailed(src)} /> : <div className={styles.initial} aria-label={label}>{label.split(/\s*&\s*/u).map(n => n.trim().charAt(0)).join(' & ')}</div>}</div>;
}
type Cover = Omit<CoverProps, 'kind' | 'artwork'> & { kind?: string; thumbnail?: boolean; lang?: Lang };
export function SenjaCover({ names, kicker, dateText, guest, photo, groom, bride, openLabel, onOpen, decorative, thumbnail, kind = 'ornamen', lang = 'id' }: Cover) {
  const { assetStyle } = useTemplateAssets();

  const parts = names.split(/\s*&\s*/u);
  return <div className={styles.coverHost} style={assetStyle(senjaVars)} data-thumbnail={thumbnail || undefined}><div className={styles.cover} data-kind={kind} data-thumbnail={thumbnail || undefined} data-long={names.length > 26 || undefined}>
    <p className={styles.kicker}>{kicker}</p>
    {kind !== 'ornamen' && <figure className={styles.coverFigure}>{kind === 'berdua' ? <><Photo src={groom ?? photo} label={parts[0] ?? names} /><Photo src={bride ?? photo} label={parts[1] ?? names} /></> : <Photo src={photo} label={names} />}</figure>}
    <h1 className={styles.names}>{parts.map((part,i)=><span key={i}>{i>0 && <em>{' & '}</em>}{part}</span>)}</h1>
    <p className={styles.caption}>{lang === 'id' ? 'Pesta kecil, cinta yang besar.' : 'A little celebration, a great love.'}</p><SenjaDivider />{dateText && <p className={styles.date}>{dateText.replace(/\s*[.·]\s*/gu, ' · ')}</p>}
    <div className={styles.recipient}>{guest && <><p>{guest.dear}</p><strong>{guest.name}</strong></>}{decorative ? <span className={styles.action}>{openLabel}</span> : <button type="button" className={styles.action} onClick={onOpen}>{openLabel}</button>}</div>
  </div></div>;
}
const headings: Record<string,string> = { Mempelai:'Bahagia, bersama.', 'The Couple':'Happier, together.', 'Cerita Kami':'Hal-hal kecil yang membawa kita ke sini.', 'Our Story':'The little things that brought us here.', Galeri:'Senyum yang ingin kami simpan.', Gallery:'Smiles we want to keep.', 'Konfirmasi Kehadiran':'Datang dan rayakan bersama kami.', RSVP:'Come and celebrate with us.' };
export function SenjaBlock({ title, children }: { title:string; children:ReactNode }) { return <section className={`${styles.section} wl-block`}><header className="wl-reveal"><h2>{headings[title] ?? title}</h2><SenjaDivider /></header><div className={styles.body}>{children}</div></section>; }
type Person = { nick:string; full:string; parents:string; photo?:string; role:string };
export function SenjaCouple({ title, people, photo, lang='id' }: { title:string; people:Person[]; photo?:string; lang?:Lang }) { return <section className={`${styles.intro} wl-block`}>
  {photo && <div className={styles.introFigure}><p className={styles.overline}>{lang==='id'?'BERSAMA ORANG-ORANG TERSAYANG':'TOGETHER WITH OUR LOVED ONES'}</p><Photo src={photo} label={people.map(p=>p.nick).join(' & ')} /></div>}
  <div className={styles.introCopy}><h2 className="wl-reveal">{headings[title] ?? title}</h2><p>{lang==='id'?'Dengan penuh rasa syukur, kami mengundang Anda merayakan hari pernikahan kami.':'With grateful hearts, we invite you to celebrate our wedding day.'}</p><div className={styles.people}>{people.filter(p=>p.nick).map(p=><article className="wl-reveal" key={p.role}><h3>{p.full || p.nick}</h3>{p.parents && <p>{p.parents}</p>}</article>)}</div></div>
  </section>; }
export function SenjaStory({ title, story, quote, photo, lang='id' }: { title:string; story:string; quote:string; photo?:string; lang?:Lang }) { const entries=parseYearlyStory(story); return <section className={`${styles.story} wl-block`}>
  {photo && <figure className={styles.storyPhoto}><Photo src={photo} label={lang==='id'?'Kenangan kami':'Our memory'} /></figure>}<p className={styles.overline}>{lang==='id'?'SEBELUM HARI INI':'BEFORE TODAY'}</p><SenjaDivider /><h2 className="wl-reveal">{headings[title] ?? title}</h2>{quote && <blockquote className={styles.prose}>{quote}</blockquote>}
  {entries ? <ol className={styles.timeline}>{entries.map((e,i)=><li className="wl-reveal" key={i}><strong>{[e.year,e.title].filter(Boolean).join(' · ')}</strong>{e.text && <p>{e.text}</p>}</li>)}</ol> : <p className={styles.prose}>{story}</p>}
  <p className={styles.caption}>{lang==='id'?'dan yang terbaik, baru dimulai.':'and the best is yet to come.'}</p></section>; }
export const SenjaCountdown=FairyCountdown;
export const senjaCountdownParts=fairyCountdownParts;
type Event = { title:string; when:string; place:string; address:string; maps:string; calendar:string };
export function SenjaEvents({ events, lang, mapLabel, calendarLabel, countdownTarget }: { title:string; events:Event[]; lang:Lang; mapLabel:string; calendarLabel:string; countdownTarget?:string }) { const first=events[0],date=parseLocal(first?.when ?? '');return <section className={`${styles.events} wl-block`}>
  <h2 className="wl-reveal">{lang==='id'?'Satu hari, untuk dikenang.':'One day, to remember.'}</h2>{date && <div className={styles.dateRibbon}><strong>{date.getUTCDate()}</strong><span>{new Intl.DateTimeFormat(lang==='id'?'id-ID':'en-GB',{weekday:'long',timeZone:'UTC'}).format(date)}<br />{new Intl.DateTimeFormat(lang==='id'?'id-ID':'en-GB',{month:'long',year:'numeric',timeZone:'UTC'}).format(date)}</span></div>}{countdownTarget && <SenjaCountdown target={countdownTarget} lang={lang} />}
  <div className={styles.notes}>{events.map(e=><article className="wl-reveal" key={e.title}><h3>{e.title}</h3><p className={styles.time}>{formatLocalTime(e.when)}</p>{e.when.slice(0,10)!==first?.when.slice(0,10) && <p>{formatLocalDate(e.when,lang)}</p>}<p>{e.place}{e.address && ` · ${e.address}`}</p>{e.maps && <a className={styles.action} href={e.maps} target="_blank" rel="noopener noreferrer">{mapLabel}</a>}{e.calendar && <a className={styles.calendar} href={e.calendar} target="_blank" rel="noopener noreferrer">{calendarLabel}</a>}</article>)}</div><p className={styles.caption}>{lang==='id'?'kami menunggumu':'we cannot wait to see you'}</p></section>; }
export function SenjaGallery({ title, photos, onPhoto, lang='id' }: { title:string; photos:string[]; onPhoto:(index:number)=>void; lang?:Lang }) {return <section className={`${styles.gallery} wl-block`} aria-label={title}><p className={styles.overline}>{lang==='id'?'HAL-HAL YANG INGIN DIINGAT':'MOMENTS TO REMEMBER'}</p><SenjaDivider /><h2 className="wl-reveal">{headings[title] ?? title}</h2><div className={styles.galleryGrid}>{photos.map((src,i)=><figure className="wl-reveal" key={`${src}-${i}`}><button type="button" aria-label={`${lang==='id'?'Foto':'Photo'} ${i+1}`} onClick={()=>onPhoto(i)}><Photo src={src} label="" /></button></figure>)}</div><p className={styles.caption}>{lang==='id'?'tentang kita, dan hari-hari baik.':'about us, and the good days.'}</p></section>; }
export function SenjaClosing({ names,dateText,thanks,photo,children }: {names:string;dateText:string;thanks:string;photo?:string;children?:ReactNode}) { const en=thanks==='Thank you';return <div className={styles.closing}>{photo && <Photo src={photo} label={names} className={styles.closingPhoto} />}<div className={styles.closingCopy}><h2>{thanks},</h2><p className={styles.caption}>{en?'for your prayers and presence.':'untuk doa dan kehadiranmu.'}</p><SenjaDivider /><p className={styles.closingNames}>{names}</p>{dateText && <p className={styles.date}>{dateText.replace(/\s*[.·]\s*/gu,' · ')}</p>}<p className={styles.closingNote}>{en?'May this day begin many beautiful stories.':'Semoga hari ini menjadi awal dari banyak cerita baik.'}</p><div className={styles.brand}>{children}</div></div></div>; }
