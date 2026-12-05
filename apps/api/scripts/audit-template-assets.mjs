import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import ts from 'typescript';
import sharp from 'sharp';

export const NEW_DESIGNS = [
  ['catatan-kita', 'Catatan Kita', 'catatan'], ['sepucuk-cerita', 'Sepucuk Cerita', 'sepucuk'],
  ['satu-frekuensi', 'Satu Frekuensi', 'frekuensi'], ['simpul-bahagia', 'Simpul Bahagia', 'simpul'],
  ['ruang-temu', 'Ruang Temu', 'ruang'], ['starry-night', 'Starry Night', 'starry'],
  ['coffee-books', 'Coffee & Books', 'coffee'], ['fairytale', 'Fairytale', 'fairy'],
  ['taman-senja', 'Taman Senja', 'senja'], ['meja-kita', 'Meja Kita', 'meja'],
  ['berita-bahagia', 'Berita Bahagia', 'berita'], ['satu-tujuan', 'Satu Tujuan', 'tujuan'],
  ['sisi-a-sisi-b', 'Sisi A, Sisi B', 'sisi'], ['sketsa-janji', 'Sketsa Janji', 'sketsa'],
  ['renda-hening', 'Renda Hening', 'renda'], ['pita-merah', 'Pita Merah', 'pita'],
  ['satin-serenade', 'Satin Serenade', 'satin'],
];

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const sourceDir = path.join(root, 'apps/web/src');
const assetsDir = path.join(sourceDir, 'components/invitation/assets');
const relative = file => path.relative(root, file).replaceAll('\\', '/');
const image = /\.(webp|png|avif|jpe?g)$/i;

export function imageImports(source, filename) {
  const parsed = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
  return parsed.statements.filter(ts.isImportDeclaration)
    .filter(node => ts.isStringLiteral(node.moduleSpecifier))
    .map(node => node.moduleSpecifier.text)
    .filter(specifier => specifier.startsWith('.') && image.test(specifier))
    .map(specifier => path.resolve(path.dirname(filename), specifier));
}

export function proposedKey(designId, filename, prefix, digest) {
  const extension = path.extname(filename).toLowerCase();
  const slot = path.basename(filename, path.extname(filename)).replace(new RegExp(`^${prefix}-`), '');
  if (!/^[a-z0-9-]+$/.test(designId) || !/^[a-z0-9-]+$/.test(slot) || !/^[a-f0-9]{64}$/.test(digest)) throw new Error('Unsafe asset identity');
  return `templates/${designId}/v1/${slot}-${digest.slice(0, 12)}${extension}`;
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]))).flat();
}

export async function audit() {
  const references = new Map();
  for (const file of await walk(sourceDir)) {
    if (!/\.(ts|tsx)$/.test(file) || /\.(spec|test|generated)\./.test(file)) continue;
    for (const imported of imageImports(await readFile(file, 'utf8'), file)) {
      if (!imported.startsWith(`${assetsDir}${path.sep}`)) continue;
      const list = references.get(imported) ?? new Set(); list.add(relative(file)); references.set(imported, list);
    }
  }
  const diskFiles = await readdir(assetsDir);
  const templates = [];
  const missing = [];
  for (const [designId, name, prefix] of NEW_DESIGNS) {
    const files = [];
    const candidates = new Set([
      ...diskFiles.filter(file => file.startsWith(`${prefix}-`) && image.test(file)).map(file => path.join(assetsDir, file)),
      ...[...references.keys()].filter(file => path.basename(file).startsWith(`${prefix}-`)),
      ...[...references].filter(([, users]) => users.has(`apps/web/src/components/invitation/${designId}.tsx`)).map(([file]) => file),
    ]);
    for (const file of [...candidates].sort()) {
      const referencedBy = [...(references.get(file) ?? [])].sort();
      if (!referencedBy.length) continue; // Do not migrate unused concepts/old exports.
      let body;
      try { body = await readFile(file); } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        missing.push({ designId, file: relative(file), referencedBy }); continue;
      }
      const sha256 = createHash('sha256').update(body).digest('hex');
      const metadata = await sharp(body).metadata();
      files.push({ file: relative(file), role: path.basename(file).includes('-demo-') ? 'samplePhoto' : 'decoration',
        sizeBytes: body.length, sha256, width: metadata.width, height: metadata.height,
        proposedStorageKey: proposedKey(designId, file, prefix, sha256), referencedBy });
    }
    templates.push({ designId, name, assetCount: files.length, sizeBytes: files.reduce((sum, file) => sum + file.sizeBytes, 0), files });
  }
  return { schemaVersion: 1, auditOnly: true, cloudVerified: false,
    note: 'Preparation inventory, NOT a catalog packet. No database, bucket, or renderer has been changed. Import-based assets are currently shipped by Next.js.',
    templates, missing,
    totals: { templates: templates.length, assets: templates.reduce((sum, template) => sum + template.assetCount, 0), uniqueFiles: new Set(templates.flatMap(template => template.files.map(file => file.file))).size, sizeBytes: templates.reduce((sum, template) => sum + template.sizeBytes, 0) } };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await audit();
  const destination = path.join(root, 'output/template-asset-migration/inventory.json');
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, JSON.stringify(report, null, 2));
  console.table(report.templates.map(({ name, assetCount, sizeBytes }) => ({ name, assets: assetCount, MiB: (sizeBytes / 1048576).toFixed(2) })));
  console.log(JSON.stringify({ ...report.totals, missing: report.missing.length, inventory: destination }));
  if (report.missing.length || report.templates.some(template => !template.assetCount)) process.exitCode = 1;
}
