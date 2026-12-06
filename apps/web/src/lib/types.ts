// Bentuk data dari API (lihat apps/api). Hanya field yang dipakai UI.

import type { TemplateSamplePhotos } from './template-sample-photos';

export type FieldType = 'text' | 'textarea' | 'datetime' | 'url' | 'image' | 'gallery' | 'videos' | 'song' | 'coverlayout';

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  required: boolean;
  maxLength?: number;
  placeholder?: string;
}

export interface SectionDef {
  id: string;
  title: string;
  fields: FieldDef[];
}

export type FxLevel = 'none' | 'standard' | 'premium';
// Gerbang pembuka undangan Premium (apps/web/.../gates.tsx). Sama dengan GATE_LABEL di API.
export const GATE_LABEL = {
  portal: 'Portal sihir',
  ring: 'Kotak cincin',
  leaves: 'Surat daun gugur',
  taman: 'Surat daun hijau',
  frost: 'Surat kristal es',
  sakura: 'Surat kelopak sakura',
  twine: 'Surat bertali goni',
  bouquet: 'Lempar buket',
  kayon: 'Kayon Sekar Keraton',
  gonjong: 'Gonjong Pusako Minang',
  ulos: 'Simpul ulos Horas Nauli',
  paras: 'Kembar Bentar Pawiwahan Agung',
  lentera: 'Lentera Hong Xi',
  jali: 'Jali Noor-e-Nikah',
  toran: 'Toran Vivaha Rani',
} as const;
export type GateKind = keyof typeof GATE_LABEL;
export type GateSetting = GateKind | 'none';
export type HeadingFont = 'script' | 'serif' | 'sans' | 'display' | 'cinzel' | 'pixel' | 'round' | 'playfair' | 'libre';
export type BodyFont = 'serif' | 'sans' | 'round' | 'montserrat' | 'source';

export interface Theme {
  preset: string;
  // Kunci paket motif visual (ornamen, partikel, bingkai, dst.) di components/invitation/motifs.ts.
  motif: string;
  fx: FxLevel;
  // Kosong / 'none' = tanpa gerbang (undangan lama sebelum fitur ini).
  gate?: GateSetting;
  primary: string;
  secondary: string;
  background: string;
  text: string;
  headingFont: HeadingFont;
  bodyFont: BodyFont;
}

export interface Palette {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export type ArtworkSlot = 'coverBackground' | 'coverForeground' | 'pageBackground' | 'sectionBackground' | 'topDecoration' | 'bottomDecoration' | 'cornerTopLeft' | 'cornerTopRight' | 'cornerBottomLeft' | 'cornerBottomRight' | 'divider' | 'photoFrame' | 'texture' | 'thumbnail' | 'gateBackground' | 'gateForeground' | 'gateTransition' | 'gateInteractive' | 'cardFrame' | 'coverPaper' | 'coverCanopy' | 'coverFooter' | 'coverFrame' | 'coverDivider' | 'stationeryBackground' | 'stationeryDivider' | 'gateCloth' | 'gateLattice' | 'gateDoors' | 'gateCta';
export interface ArtworkSource { url: string; storageKey?: string; contentType: 'image/webp' | 'image/png' | 'image/avif'; width: number; height: number; sizeBytes: number }
export interface ArtworkLayer { default?: ArtworkSource; mobile?: ArtworkSource; desktop?: ArtworkSource }
export interface ArtworkManifest {
  schemaVersion: 1;
  designId: string;
  artworkVersion: number;
  assets: Partial<Record<ArtworkSlot, ArtworkLayer>>;
  presentation: {
    backgroundFit: 'cover' | 'contain' | 'fill';
    backgroundPosition: 'center' | 'center-top' | 'center-bottom' | 'left-top' | 'right-top' | 'left-bottom' | 'right-bottom';
    foregroundPosition: 'top-center' | 'bottom-center' | 'center' | 'left-center' | 'right-center';
    foregroundMotion: 'none' | 'breathe' | 'float';
    opacity: number; scale: number; backgroundLayer: number; decorationLayer: number; foregroundLayer: number;
    showOnOrnamentCover: boolean; showOnPhotoCover: boolean;
  };
  fallback: {
    ornament?: 'vine' | 'geo' | 'star8' | 'lotus' | 'sparkle' | 'snow' | 'twig' | 'deco' | 'lily' | 'flora' | 'romantic' | 'botani' | 'keraton' | 'sakura' | 'autumn' | 'winter' | 'lavender' | 'hortensia' | 'marigold';
    coverEffect?: 'none' | 'aurora' | 'rays' | 'curtain' | 'scanlines' | 'spotlight' | 'clouds' | 'halo' | 'sky' | 'bloom';
    particle?: 'petal' | 'leaf' | 'maple' | 'snow' | 'heart' | 'star' | 'sparkle' | 'confetti' | 'bubble' | 'firefly' | 'pixel' | 'lantern' | 'bat' | 'coin' | 'dust' | 'feather' | 'blossom' | 'bloomflower';
  };
}

export type ThemeGroup = 'klasik' | 'suku' | 'film' | 'musim';

export interface DesignInfo {
  id: string;
  name: string;
  group: ThemeGroup;
  blurb: string;
}

// Lagu bawaan dari pustaka (id = rujukan stabil "preset:<id>"). `credit` wajib tampil di undangan bila ada.
export interface MusicPreset {
  id?: string;
  name: string;
  url: string;
  credit?: string;
}

export interface DesignAssets {
  schemaVersion: 1;
  designId: string;
  assets: Record<string, { url: string; storageKey: string; contentType: 'image/webp' | 'image/png' | 'image/avif'; width: number; height: number; sizeBytes: number; sha256: string }>;
}

export interface Layout {
  theme: Theme;
  sections: SectionDef[];
  galeri: { maxPhotos: number; maxVideos: number };
  // `count` hanya ada di daftar katalog (presets dikosongkan supaya ringan).
  musik: { allowed: boolean; presets: MusicPreset[]; count?: number };
  palettes: Palette[];
  // Tata letak sampul yang boleh dipilih pembeli (kosong = Basic / tanpa pilihan).
  coverLayouts?: string[];
  // Tata letak sampul bawaan pilihan admin (kosong = otomatis: khusus tema / Foto berbingkai).
  coverDefault?: string;
  artwork?: ArtworkManifest;
  designAssets?: DesignAssets;
  // Foto contoh khusus template; slot kosong jatuh ke foto demo global.
  samplePhotos?: TemplateSamplePhotos;
}

export type Tier = 'BASIC' | 'STANDARD' | 'PREMIUM';

export interface Template {
  catalogOrder?: number | null;
  showOnHome?: boolean;
  homeOrder?: number;
  id: string;
  name: string;
  category: string;
  tier: Tier;
  price: number;
  includedWeeks: number;
  status: string;
  thumbnailUrl: string | null;
  design: DesignInfo | null;
  layout: Layout;
}

export interface TemplateDetail extends Template {
  addOnSections: Record<string, SectionDef>;
}

export interface AddOn {
  id?: string;
  code: string;
  name: string;
  type: 'FLAT' | 'PER_UNIT';
  price: number;
  unit: string | null;
}

export type InvitationData = Record<string, Record<string, string | string[]>>;

export interface InvitationFeatures {
  guestbook?: boolean;
  rsvp?: boolean;
  envelope?: boolean;
  english?: boolean;
  palette?: string;
}

export interface MediaRef {
  url: string;
  type: string;
}

// Tampilan undangan (publik & pratinjau pemilik).
export interface InvitationViewData {
  id?: string;
  slug: string;
  status?: string;
  templateName?: string;
  layout: { theme: Theme; sections: SectionDef[]; musik: { presets: MusicPreset[] }; coverLayouts?: string[]; artwork?: ArtworkManifest; designAssets?: DesignAssets };
  features: InvitationFeatures;
  data: InvitationData;
  media: Record<string, MediaRef>;
  rsvpEnabled: boolean;
  guestbook: { name: string; message: string; attending: boolean | null; createdAt: string }[];
}

export interface QuoteLine {
  code: string;
  label: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface MediaCharge {
  clientId: string;
  included: boolean;
  rentedWeeks: number;
  billableMb: number;
  price: number;
  reason: 'field' | 'quota' | 'pack' | 'rental' | 'song';
}

export type CouponCheck = { code: string; valid: true; couponId: string; discount: number } | { code: string; valid: false; reason: string };

export interface Quote {
  weeks: number;
  includedWeeks: number;
  lines: QuoteLine[];
  subtotal: number;
  discount: number;
  total: number;
  coupon: CouponCheck | null;
  media: MediaCharge[];
}

export type OrderStatus = 'PENDING' | 'PAID' | 'EXPIRED' | 'CANCELLED' | 'REFUNDED';
export type InvitationStatus = 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'EXPIRED_GRACE' | 'DELETED';

export interface OrderSummary {
  id: string;
  kind: 'NEW' | 'EXTENSION';
  status: OrderStatus;
  templateName: string;
  activeWeeks: number;
  subtotal: number;
  addOnTotal: number;
  couponDiscount: number;
  totalAmount: number;
  paymentProvider: string | null;
  paidAt: string | null;
  createdAt: string;
  invitation: { id: string; slug: string; status?: string } | null;
}

export interface OrderDetail extends OrderSummary {
  agreement?: { acceptedAt: string; version: string; policy: import('./legal').LegalPolicy } | null;
  draftExpiresAt?: string | null;
  coupon: string | null;
  lines: QuoteLine[];
  media: { id: string; type: string; status: string; sizeBytes: number }[];
}

export interface Upload {
  clientId: string;
  mediaId: string;
  uploadUrl: string;
  method: 'PUT';
  headers: Record<string, string>;
  expiresInSeconds: number;
}

export interface InvitationListItem {
  id: string;
  slug: string;
  status: InvitationStatus;
  templateName: string;
  orderId: string;
  orderStatus: OrderStatus;
  publishedAt: string | null;
  expiresAt: string | null;
  remainingDays: number | null;
  viewCount: number;
  rsvpCount: number;
  createdAt: string;
}

export interface InvitationMedia {
  id: string;
  type: 'PHOTO' | 'VIDEO' | 'SONG';
  url: string;
  status: string;
  sizeBytes: number;
  included: boolean;
  rentedWeeks: number;
  expiresAt: string | null;
  remainingDays: number | null;
}

export interface InvitationDetail {
  id: string;
  slug: string;
  status: InvitationStatus;
  templateName: string;
  data: InvitationData;
  features: InvitationFeatures;
  layout: Layout;
  publishedAt: string | null;
  expiresAt: string | null;
  pausedAt: string | null;
  remainingDays: number | null;
  viewCount: number;
  order: { id: string; status: OrderStatus; paidAt: string | null; activeWeeks: number; totalAmount: number; draftExpiresAt?: string | null };
  refundEligible: boolean;
  media: InvitationMedia[];
}

export interface RsvpSummary {
  total: number;
  attendingCount: number;
  attendingPeople: number;
  declinedCount: number;
  guests: { id: string; name: string; attending: boolean | null; guestCount: number; message: string | null; createdAt: string }[];
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: 'USER' | 'ADMIN';
}
