import { createTemplateAssetResolver } from './design-assets';
import type { DesignAssets } from './types';
import marigoldSample from '../../public/samples/marigold/manifest.json';
import wisteriaSample from '../../public/samples/wisteria/manifest.json';
import gardenSample from '../../public/samples/garden/manifest.json';
import hortensiaSample from '../../public/samples/hortensia/manifest.json';
import lavenderSample from '../../public/samples/lavender/manifest.json';
import sekarKeraton from '../../public/samples/sekar-keraton/manifest.json';
import pusakoMinang from '../../public/samples/pusako-minang/manifest.json';
import horasNauli from '../../public/samples/horas-nauli/manifest.json';
import pawiwahanAgung from '../../public/samples/pawiwahan-agung/manifest.json';
import hongXi from '../../public/samples/hong-xi/manifest.json';
import noorENikah from '../../public/samples/noor-e-nikah/manifest.json';
import vivahaRani from '../../public/samples/vivaha-rani/manifest.json';
import catatanCover from '../components/invitation/assets/catatan-demo-cover.webp';
import catatanGroom from '../components/invitation/assets/catatan-demo-groom.webp';
import catatanBride from '../components/invitation/assets/catatan-demo-bride.webp';
import catatanMemory from '../components/invitation/assets/catatan-demo-memory.webp';
import catatanClosing from '../components/invitation/assets/catatan-demo-closing.webp';
import sepucukCover from '../components/invitation/assets/sepucuk-demo-cover.webp';
import sepucukGroom from '../components/invitation/assets/sepucuk-demo-groom.webp';
import sepucukBride from '../components/invitation/assets/sepucuk-demo-bride.webp';
import sepucukGallery from '../components/invitation/assets/sepucuk-demo-gallery.webp';
import frekuensiCover from '../components/invitation/assets/frekuensi-demo-1.webp';
import frekuensiGroom from '../components/invitation/assets/frekuensi-demo-groom.webp';
import frekuensiBride from '../components/invitation/assets/frekuensi-demo-bride.webp';
import frekuensi2 from '../components/invitation/assets/frekuensi-demo-2.webp';
import frekuensi3 from '../components/invitation/assets/frekuensi-demo-3.webp';
import frekuensi4 from '../components/invitation/assets/frekuensi-demo-4.webp';
import frekuensi5 from '../components/invitation/assets/frekuensi-demo-5.webp';
import simpulCover from '../components/invitation/assets/simpul-demo-cover.webp';
import simpulGroom from '../components/invitation/assets/simpul-demo-groom.webp';
import simpulBride from '../components/invitation/assets/simpul-demo-bride.webp';
import simpulMemory from '../components/invitation/assets/simpul-demo-memory.webp';
import ruangCover from '../components/invitation/assets/ruang-demo-cover.webp';
import starryCover from '../components/invitation/assets/starry-demo-cover.webp';
import coffeeCover from '../components/invitation/assets/coffee-demo-cover.webp';
import fairyCover from '../components/invitation/assets/fairy-demo-cover.webp';
import senjaCover from '../components/invitation/assets/senja-demo-cover.webp';
import mejaCover from '../components/invitation/assets/meja-demo-cover.webp';
import beritaCover from '../components/invitation/assets/berita-demo-cover.webp';
import tujuanCover from '../components/invitation/assets/tujuan-demo-cover.webp';
import sisiCover from '../components/invitation/assets/sisi-demo-cover.webp';
import sketsaCover from '../components/invitation/assets/sketsa-demo-cover.webp';
import rendaCover from '../components/invitation/assets/renda-demo-cover.webp';
import pitaCover from '../components/invitation/assets/pita-demo-cover.webp';
import satinCover from '../components/invitation/assets/satin-demo-cover.webp';
import ruangGroom from '../components/invitation/assets/ruang-demo-groom.webp';
import starryGroom from '../components/invitation/assets/starry-demo-groom.webp';
import coffeeGroom from '../components/invitation/assets/coffee-demo-groom.webp';
import fairyGroom from '../components/invitation/assets/fairy-demo-groom.webp';
import senjaGroom from '../components/invitation/assets/senja-demo-groom.webp';
import mejaGroom from '../components/invitation/assets/meja-demo-groom.webp';
import beritaGroom from '../components/invitation/assets/berita-demo-groom.webp';
import tujuanGroom from '../components/invitation/assets/tujuan-demo-groom.webp';
import sisiGroom from '../components/invitation/assets/sisi-demo-groom.webp';
import sketsaGroom from '../components/invitation/assets/sketsa-demo-groom.webp';
import rendaGroom from '../components/invitation/assets/renda-demo-groom.webp';
import pitaGroom from '../components/invitation/assets/pita-demo-groom.webp';
import satinGroom from '../components/invitation/assets/satin-demo-groom.webp';
import ruangBride from '../components/invitation/assets/ruang-demo-bride.webp';
import starryBride from '../components/invitation/assets/starry-demo-bride.webp';
import coffeeBride from '../components/invitation/assets/coffee-demo-bride.webp';
import fairyBride from '../components/invitation/assets/fairy-demo-bride.webp';
import senjaBride from '../components/invitation/assets/senja-demo-bride.webp';
import mejaBride from '../components/invitation/assets/meja-demo-bride.webp';
import beritaBride from '../components/invitation/assets/berita-demo-bride.webp';
import tujuanBride from '../components/invitation/assets/tujuan-demo-bride.webp';
import sisiBride from '../components/invitation/assets/sisi-demo-bride.webp';
import sketsaBride from '../components/invitation/assets/sketsa-demo-bride.webp';
import rendaBride from '../components/invitation/assets/renda-demo-bride.webp';
import pitaBride from '../components/invitation/assets/pita-demo-bride.webp';
import satinBride from '../components/invitation/assets/satin-demo-bride.webp';
import ruangMemory from '../components/invitation/assets/ruang-demo-memory.webp';
import starryMemory from '../components/invitation/assets/starry-demo-memory.webp';
import coffeeMemory from '../components/invitation/assets/coffee-demo-memory.webp';
import fairyMemory from '../components/invitation/assets/fairy-demo-memory.webp';
import senjaMemory from '../components/invitation/assets/senja-demo-memory.webp';
import mejaMemory from '../components/invitation/assets/meja-demo-memory.webp';
import beritaMemory from '../components/invitation/assets/berita-demo-memory.webp';
import tujuanMemory from '../components/invitation/assets/tujuan-demo-memory.webp';
import sisiMemory from '../components/invitation/assets/sisi-demo-memory.webp';
import sketsaMemory from '../components/invitation/assets/sketsa-demo-memory.webp';
import rendaMemory from '../components/invitation/assets/renda-demo-memory.webp';
import pitaMemory from '../components/invitation/assets/pita-demo-memory.webp';
import satinMemory from '../components/invitation/assets/satin-demo-memory.webp';
import coffeeClosing from '../components/invitation/assets/coffee-demo-closing.webp';
import fairyClosing from '../components/invitation/assets/fairy-demo-closing.webp';
import coffeeConversation from '../components/invitation/assets/coffee-demo-conversation.webp';
import fairyConversation from '../components/invitation/assets/fairy-demo-conversation.webp';
import senjaConversation from '../components/invitation/assets/senja-demo-conversation.webp';
import mejaClosing from '../components/invitation/assets/meja-demo-closing.webp';
import beritaClosing from '../components/invitation/assets/berita-demo-closing.webp';
import tujuanClosing from '../components/invitation/assets/tujuan-demo-closing.webp';
import sisiClosing from '../components/invitation/assets/sisi-demo-closing.webp';
import sketsaClosing from '../components/invitation/assets/sketsa-demo-closing.webp';
import rendaClosing from '../components/invitation/assets/renda-demo-closing.webp';
import pitaClosing from '../components/invitation/assets/pita-demo-closing.webp';
import satinClosing from '../components/invitation/assets/satin-demo-closing.webp';
import beritaDetail from '../components/invitation/assets/berita-demo-detail.webp';
import tujuanDetail from '../components/invitation/assets/tujuan-demo-detail.webp';
import sisiDetail from '../components/invitation/assets/sisi-demo-detail.webp';
import sketsaDetail from '../components/invitation/assets/sketsa-demo-detail.webp';
import rendaDetail from '../components/invitation/assets/renda-demo-detail.webp';
import pitaDetail from '../components/invitation/assets/pita-demo-detail.webp';
import satinDetail from '../components/invitation/assets/satin-demo-detail.webp';

export type TemplateSamplePhotoSlot = 'cover' | 'groom' | 'bride' | 'gallery1' | 'gallery2' | 'gallery3' | 'gallery4';
export type TemplateSamplePhotos = Partial<Record<TemplateSamplePhotoSlot, string>>;

export const PUSAKO_MINANG_SAMPLE_PHOTOS: Readonly<TemplateSamplePhotos> = pusakoMinang.samplePhotos;
export const SEKAR_KERATON_SAMPLE_PHOTOS: Readonly<TemplateSamplePhotos> = sekarKeraton.samplePhotos;

const SAMPLE_PHOTOS: Record<string, Readonly<TemplateSamplePhotos>> = Object.fromEntries(
  [sekarKeraton, pusakoMinang, horasNauli, pawiwahanAgung, hongXi, noorENikah, vivahaRani, lavenderSample, hortensiaSample, gardenSample, wisteriaSample, marigoldSample]
    .map((manifest) => [manifest.designId, manifest.samplePhotos]),
);

type SamplePhotoLayout = {
  designAssets?: DesignAssets;
  artwork?: { designId: string };
  theme?: { motif?: string; preset: string };
  samplePhotos?: TemplateSamplePhotos;
};

/** Resolve preview-only photos without changing customer invitation media. */
export function resolveTemplateSamplePhotos(
  layout: SamplePhotoLayout,
  globalPhotos: Record<string, string> = {},
): Record<string, string> {
  const designId = layout.artwork?.designId ?? layout.theme?.motif ?? layout.theme?.preset;
  const builtIn = designId === 'sepucuk-cerita' ? { cover: sepucukCover.src, groom: sepucukGroom.src, bride: sepucukBride.src, gallery1: sepucukGallery.src, gallery2: '', gallery3: '', gallery4: '' } : designId === 'catatan-kita' ? { cover: catatanCover.src, groom: catatanGroom.src, bride: catatanBride.src, gallery1: catatanMemory.src, gallery2: catatanGroom.src, gallery3: catatanBride.src, gallery4: catatanClosing.src } : SAMPLE_PHOTOS[designId ?? ''] ?? {};
  const booth = designId === 'satu-frekuensi' ? { cover: frekuensiCover.src, groom: frekuensiGroom.src, bride: frekuensiBride.src, gallery1: frekuensi2.src, gallery2: frekuensi3.src, gallery3: frekuensi4.src, gallery4: frekuensi5.src } : {};
  const simpul: Record<string, string> = designId === 'simpul-bahagia' ? { cover: simpulCover.src, groom: simpulGroom.src, bride: simpulBride.src, gallery1: simpulCover.src, gallery2: simpulGroom.src, gallery3: simpulBride.src, gallery4: simpulMemory.src, gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const ruang: Record<string, string> = designId === 'ruang-temu' ? { cover: ruangCover.src, groom: ruangGroom.src, bride: ruangBride.src, gallery1: ruangMemory.src, gallery2: '', gallery3: '', gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const starry: Record<string, string> = designId === 'starry-night' ? { cover: starryCover.src, groom: starryGroom.src, bride: starryBride.src, gallery1: starryMemory.src, gallery2: '', gallery3: '', gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const coffee: Record<string, string> = designId === 'coffee-books' ? { cover: coffeeCover.src, groom: coffeeGroom.src, bride: coffeeBride.src, gallery1: coffeeMemory.src, gallery2: coffeeConversation.src, gallery3: coffeeClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const fairy: Record<string, string> = designId === 'fairytale' ? { cover: fairyCover.src, groom: fairyGroom.src, bride: fairyBride.src, gallery1: fairyMemory.src, gallery2: fairyConversation.src, gallery3: fairyClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const senja: Record<string, string> = designId === 'taman-senja' ? { cover: senjaCover.src, groom: senjaGroom.src, bride: senjaBride.src, gallery1: senjaMemory.src, gallery2: senjaGroom.src, gallery3: senjaBride.src, gallery4: senjaConversation.src, gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const meja: Record<string, string> = designId === 'meja-kita' ? { cover: mejaCover.src, groom: mejaGroom.src, bride: mejaBride.src, gallery1: mejaMemory.src, gallery2: mejaGroom.src, gallery3: mejaBride.src, gallery4: mejaClosing.src, gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const berita: Record<string, string> = designId === 'berita-bahagia' ? { cover: beritaCover.src, groom: beritaGroom.src, bride: beritaBride.src, gallery1: beritaMemory.src, gallery2: beritaDetail.src, gallery3: beritaClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const tujuan: Record<string, string> = designId === 'satu-tujuan' ? { cover: tujuanCover.src, groom: tujuanGroom.src, bride: tujuanBride.src, gallery1: tujuanMemory.src, gallery2: tujuanDetail.src, gallery3: tujuanClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const sisi: Record<string, string> = designId === 'sisi-a-sisi-b' ? { cover: sisiCover.src, groom: sisiGroom.src, bride: sisiBride.src, gallery1: sisiMemory.src, gallery2: sisiDetail.src, gallery3: sisiClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const sketsa: Record<string, string> = designId === 'sketsa-janji' ? { cover: sketsaCover.src, groom: sketsaGroom.src, bride: sketsaBride.src, gallery1: sketsaMemory.src, gallery2: sketsaDetail.src, gallery3: sketsaClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const renda: Record<string, string> = designId === 'renda-hening' ? { cover: rendaCover.src, groom: rendaGroom.src, bride: rendaBride.src, gallery1: rendaMemory.src, gallery2: rendaDetail.src, gallery3: rendaClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const pita: Record<string, string> = designId === 'pita-merah' ? { cover: pitaCover.src, groom: pitaGroom.src, bride: pitaBride.src, gallery1: pitaMemory.src, gallery2: pitaDetail.src, gallery3: pitaClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const satin: Record<string, string> = designId === 'satin-serenade' ? { cover: satinCover.src, groom: satinGroom.src, bride: satinBride.src, gallery1: satinMemory.src, gallery2: satinDetail.src, gallery3: satinClosing.src, gallery4: '', gallery5: '', gallery6: '', gallery7: '', gallery8: '' } : {};
  const { assetUrl } = createTemplateAssetResolver(layout.designAssets);
  return Object.fromEntries(Object.entries({ ...globalPhotos, ...builtIn, ...booth, ...simpul, ...ruang, ...starry, ...coffee, ...fairy, ...senja, ...meja, ...berita, ...tujuan, ...sisi, ...sketsa, ...renda, ...pita, ...satin, ...layout.samplePhotos }).map(([slot, url]) => [slot, url ? assetUrl(url) : url]));
}
