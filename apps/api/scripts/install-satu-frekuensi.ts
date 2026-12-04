import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { SATU_FREKUENSI_TEMPLATE } from '../src/templates/satu-frekuensi.js';

const db = new URL(process.env.DATABASE_URL ?? '');
if (!['localhost', '127.0.0.1', '[::1]'].includes(db.hostname)) throw new Error('Local databases only; use normal catalog publishing for remote environments.');
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: db.toString() }) });
try {
  const existing = await prisma.template.findMany({ where: { name: SATU_FREKUENSI_TEMPLATE.name }, select: { id: true } });
  if (existing.length > 1) throw new Error('Duplicate names: review manually. No changes made.');
  if (existing.length) console.log(JSON.stringify({ action: 'unchanged', id: existing[0]!.id }));
  else if (!process.argv.includes('--apply')) console.log(JSON.stringify({ action: 'dry-run', template: SATU_FREKUENSI_TEMPLATE }));
  else {
    const result = await prisma.template.create({ data: { ...SATU_FREKUENSI_TEMPLATE, status: 'PUBLISHED' } });
    console.log(JSON.stringify({ action: 'created-local', id: result.id }));
  }
} finally { await prisma.$disconnect(); }
