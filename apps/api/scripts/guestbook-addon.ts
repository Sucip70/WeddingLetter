import 'dotenv/config';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { GUESTBOOK_ADDON, GUESTBOOK_RELEASE } from '../src/pricing/guestbook-addon.js';

const output = new URL('../../../output/template-asset-migration/guestbook-addon.json', import.meta.url);
await mkdir(new URL('.', output), { recursive: true });
await writeFile(output, JSON.stringify(GUESTBOOK_RELEASE, null, 2));
console.log(`Prepared Buku Tamu + QR Scan Rp30.000: ${fileURLToPath(output)}`);
if (process.argv.includes('--apply')) {
  const database = new URL(process.env.DATABASE_URL ?? '');
  if (!['localhost', '127.0.0.1', '[::1]'].includes(database.hostname)) throw new Error('Use the local source database; publish the packet to staging/production separately');
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: database.href }) });
  try {
    await prisma.addOn.upsert({ where: { code: GUESTBOOK_ADDON.code }, create: GUESTBOOK_ADDON, update: GUESTBOOK_ADDON });
    console.log('Local add-on installed. Existing orders and invitation snapshots were not changed.');
  } finally { await prisma.$disconnect(); }
}
