import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { packageUpdatePlan } from '../src/templates/package-policy.js';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const apply = process.argv.includes('--apply');
const database = new URL(process.env.DATABASE_URL ?? '');
if (!['localhost', '127.0.0.1', '[::1]'].includes(database.hostname)) {
  throw new Error('This migration is for the local source database only. Publish a scoped catalog release to remote environments.');
}
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: database.href }) });
try {
  await prisma.$transaction(async tx => {
    const rows = await tx.template.findMany();
    const plan = packageUpdatePlan(rows);
    console.log(JSON.stringify({ apply, priceUpdates: plan.prices.length, newStandards: plan.standards.map(row => ({ id: row.id, name: row.name, price: row.price })) }, null, 2));
    if (!apply) { console.log('Dry-run only. Use --apply to update the local catalog.'); return; }
    if (plan.prices.length || plan.standards.length) {
      const directory = new URL('../../../output/template-package-migration/', import.meta.url);
      await mkdir(directory, { recursive: true });
      const backup = new URL(`before-${Date.now()}.json`, directory);
      await writeFile(backup, JSON.stringify({ prices: rows.map(({ id, price }) => ({ id, price })), newTemplateIds: plan.standards.map(row => row.id) }, null, 2), { flag: 'wx' });
      console.log(`Previous prices saved: ${fileURLToPath(backup)}`);
    }
    for (const row of plan.prices) await tx.template.update({ where: { id: row.id }, data: { price: row.price } });
    for (const row of plan.standards) await tx.template.create({ data: row });
    console.log(`Updated ${plan.prices.length} prices; created ${plan.standards.length} Standard offerings. Orders and invitation snapshots were not modified.`);
  }, { isolationLevel: 'Serializable' });
} finally { await prisma.$disconnect(); }
