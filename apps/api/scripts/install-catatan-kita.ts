import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { CATATAN_KITA_TEMPLATE } from '../src/templates/catatan-kita.js';

// Deliberately never run the global seed or overwrite existing templates.
const db = new URL(process.env.DATABASE_URL ?? '');
if (!['localhost', '127.0.0.1', '[::1]'].includes(db.hostname)) throw new Error('Only a local database is supported. Use catalog publishing for remote environments.');
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: db.toString() }) });
try {
  const existing = await prisma.template.findMany({ where: { name: CATATAN_KITA_TEMPLATE.name }, select: { id: true, tier: true, layoutSchema: true } });
  if (existing.length > 1) throw new Error('Duplicate names: review manually; no changes made.');
  if (existing.length) {
    console.log(JSON.stringify({ action: 'unchanged', id: existing[0]!.id }));
  } else if (!process.argv.includes('--apply')) {
    console.log(JSON.stringify({ action: 'dry-run', template: CATATAN_KITA_TEMPLATE }));
  } else {
    const result = await prisma.template.create({ data: { ...CATATAN_KITA_TEMPLATE, status: 'PUBLISHED' } });
    console.log(JSON.stringify({ action: 'created-local', id: result.id }));
  }
} finally { await prisma.$disconnect(); }
