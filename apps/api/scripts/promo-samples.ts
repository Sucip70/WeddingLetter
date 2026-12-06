import 'dotenv/config';
import { createHash, randomBytes } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { StorageService } from '../src/storage/storage.service.js';
import { normalizeLayout, withCoverLayouts, validateInvitationData } from '../src/templates/layout.js';
import type { TemplateLayout } from '../src/templates/layout.js';
import { withPromoMusic } from '../src/templates/promo-music.js';
import { MusicService } from '../src/music/music.service.js';
import type { PrismaService } from '../src/prisma/prisma.service.js';
import { assertPromoStaging, promoIdentity, promoPhotoKeys, promoSampleData, PROMO_DURATION_MS, PROMO_ORIGIN, PROMO_PROVIDER } from '../src/templates/promo-sample.js';

const args = process.argv.slice(2);
const option = (name: string) => { const index = args.indexOf(name); return index >= 0 ? args[index + 1] : undefined; };
const apply = args.includes('--apply');
const repairMusic = args.includes('--repair-music');
assertPromoStaging(process.env, apply, option('--confirm-staging'));
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const storage = new StorageService();
const now = new Date();
const expiresAt = new Date(now.getTime() + PROMO_DURATION_MS);
const report: object[] = [];
let failures = 0;
try {
  const owner = await prisma.user.findFirst({ where: { role: 'ADMIN', ...(option('--owner-email') ? { email: option('--owner-email')!.toLowerCase() } : {}) }, orderBy: { createdAt: 'asc' } });
  if (!owner) throw new Error('An existing staging admin is required (optionally specify --owner-email)');
  const templates = await prisma.template.findMany({ where: { status: 'PUBLISHED' }, orderBy: [{ name: 'asc' }, { tier: 'asc' }] });
  if (!templates.length) throw new Error('Publish the template catalog to staging first');
  const demos = Object.fromEntries((await prisma.demoPhoto.findMany()).map(row => [row.slot, row.storageKey]));
  const libraries = await new MusicService(prisma as unknown as PrismaService, storage).libraryByTier();
  const sourceHeads = new Map<string, { sizeBytes: number }>();
  let processed = 0;
  for (const template of templates) {
    console.error(`[${++processed}/${templates.length}] ${apply ? 'Preparing' : 'Checking'} ${template.name}`);
    try {
      const layout = withPromoMusic(withCoverLayouts(normalizeLayout(template.layoutSchema, template.category), template.tier), libraries[template.tier]);
      const identity = promoIdentity(template.id, layout.theme.motif, template.tier);
      const url = `${PROMO_ORIGIN}/u/${identity.slug}`;
      const existing = await prisma.invitation.findFirst({ where: { OR: [{ id: identity.invitationId }, { slug: identity.slug }] }, include: { order: true } });
      if (existing) {
        if (existing.id !== identity.invitationId || existing.orderId !== identity.orderId || existing.order.paymentProvider !== PROMO_PROVIDER
          || existing.order.userId !== owner.id || existing.templateId !== template.id) throw new Error('Sample identity collision; refusing to modify existing data');
        if (repairMusic && ['DRAFT', 'ACTIVE', 'PAUSED'].includes(existing.status)) {
          const snapshot = existing.layout as unknown as TemplateLayout;
          const repaired = withPromoMusic(snapshot, libraries[template.tier]);
          const changed = !isDeepStrictEqual(snapshot, repaired);
          if (changed && apply) {
            const updated = await prisma.invitation.updateMany({
              where: { id: existing.id, updatedAt: existing.updatedAt, order: { userId: owner.id, paymentProvider: PROMO_PROVIDER } },
              data: { layout: repaired as object },
            });
            if (updated.count !== 1) throw new Error('Sample changed concurrently; rerun the repair instead of overwriting edits');
          }
          report.push({ template: template.name, tier: template.tier, url, result: changed ? apply ? 'music-repaired' : 'music-repair-planned' : 'music-unchanged',
            presets: repaired.musik.presets.length, status: existing.status, expiresAt: existing.expiresAt });
          continue;
        }
        report.push({ template: template.name, tier: template.tier, url, result: 'existing-unchanged', status: existing.status, expiresAt: existing.expiresAt });
        continue;
      }
      if (repairMusic) {
        report.push({ template: template.name, tier: template.tier, url, result: 'no-existing-sample-skipped' });
        continue;
      }
      const photoKeys = promoPhotoKeys(layout, demos, process.env.R2_PUBLIC_URL!);
      const media = [];
      const photoIds: Record<string, string> = {};
      for (const [slot, sourceKey] of Object.entries(photoKeys)) {
        if (!['cover', 'groom', 'bride'].includes(slot) && !/^gallery\d+$/.test(slot)) continue;
        if (/^gallery\d+$/.test(slot) && Number(slot.slice(7)) > layout.galeri.maxPhotos) continue;
        const ext = sourceKey.split('.').pop()?.toLowerCase();
        const contentType = ({ webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', avif: 'image/avif' } as Record<string, string>)[ext ?? ''];
        if (!contentType) throw new Error(`Sample photo ${slot} must be a published raster photo`);
        const head = sourceHeads.get(sourceKey) ?? await storage.head(sourceKey);
        if (!head?.sizeBytes) throw new Error(`Sample photo missing in R2: ${sourceKey}`);
        sourceHeads.set(sourceKey, head);
        const id = `promo-media-${createHash('sha256').update(`${template.id}:${slot}`).digest('hex').slice(0, 24)}`;
        photoIds[slot] = id;
        if (!apply) continue;
        const body = await storage.read(sourceKey);
        if (!body || body.length !== head.sizeBytes) throw new Error(`Source photo changed: ${sourceKey}`);
        const digest = createHash('sha256').update(body).digest('hex').slice(0, 12);
        // Independent copies: expiry cleanup must NEVER delete shared catalog/sample assets.
        const key = `invitations/${identity.invitationId}/photos/${id}-${digest}.${ext}`;
        const target = await storage.head(key);
        if (!target) await storage.put(key, body, contentType, 'public, max-age=31536000, immutable');
        else if (target.sizeBytes !== body.length) throw new Error(`Immutable media conflict: ${key}`);
        const verified = await storage.head(key);
        if (verified?.sizeBytes !== body.length) throw new Error(`Photo copy verification failed: ${key}`);
        media.push({ id, type: 'PHOTO' as const, storageKey: key, url: storage.publicUrl(key), contentType,
          sizeBytes: body.length, sizeMb: body.length / (1024 * 1024), included: true, rentedWeeks: 4, rentalPrice: 0, status: 'ACTIVE' as const, expiresAt });
      }
      const data = promoSampleData(layout, photoIds, now);
      const validated = validateInvitationData(layout.sections, layout, data, id => id, { lenient: false });
      if (apply) {
        await prisma.order.create({ data: {
          id: identity.orderId, userId: owner.id, templateId: template.id, activeWeeks: 4,
          subtotal: 0, totalAmount: 0, status: 'PAID', paymentProvider: PROMO_PROVIDER, paymentRef: identity.orderId, paidAt: now,
          invitation: { create: {
            id: identity.invitationId, templateId: template.id, slug: identity.slug, status: 'ACTIVE', publishedAt: now, expiresAt,
            data: validated.data, layout: layout as object, features: { promotionSample: true }, mediaFiles: { create: media },
            ...(layout.sections.some(section => section.id === 'buku_tamu') ? { guests: { create: [
              { name: 'Rina (contoh)', message: 'Selamat menempuh hidup baru. Semoga selalu bahagia!', attending: true, guestCount: 2 },
              { name: 'Dimas (contoh)', message: 'Semoga perjalanan kalian selalu dipenuhi cinta dan kebaikan.', attending: true, guestCount: 1 },
            ] } } : {}),
            invitedGuests: { create: [{ name: 'Keluarga Rina (contoh)', partySize: 2, token: randomBytes(32).toString('hex') }] },
          } },
        } });
      }
      report.push({ template: template.name, tier: template.tier, url, result: apply ? 'published' : 'planned', expiresAt });
    } catch (error) {
      failures++;
      report.push({ template: template.name, result: 'failed', message: error instanceof Error ? error.message : 'Unknown error' });
    }
  }
  console.log(JSON.stringify({ apply, repairMusic, owner: owner.email, durationWeeks: 4, templates: templates.length, failures, invitations: report }, null, 2));
  if (failures) process.exitCode = 1;
} finally { await prisma.$disconnect(); }
