import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { imageImports, proposedKey, NEW_DESIGNS } from './audit-template-assets.mjs';

test('collects actual image imports but not comments, strings or code modules', () => {
  const file = path.resolve('src/example.tsx');
  assert.deepEqual(imageImports(`import photo from './assets/photo.webp';
    // import fake from './assets/fake.webp';
    const text = "import fake from './assets/string.webp'";
    import { thing } from './code';`, file), [path.resolve('src/assets/photo.webp')]);
});
test('keys retain template identity and content fingerprint without a provider URL', () => {
  assert.equal(proposedKey('catatan-kita', 'catatan-paper.webp', 'catatan', 'a'.repeat(64)), 'templates/catatan-kita/v1/paper-aaaaaaaaaaaa.webp');
  assert.throws(() => proposedKey('../unsafe', 'catatan-paper.webp', 'catatan', 'a'.repeat(64)));
  assert.notEqual(proposedKey('catatan-kita', 'catatan-paper.webp', 'catatan', 'a'.repeat(64)), proposedKey('catatan-kita', 'catatan-paper.webp', 'catatan', 'b'.repeat(64)));
});
test('contains exactly the seventeen new designs with unique prefixes', () => {
  assert.equal(NEW_DESIGNS.length, 17);
  assert.equal(new Set(NEW_DESIGNS.map(row => row[0])).size, 17);
  assert.equal(new Set(NEW_DESIGNS.map(row => row[2])).size, 17);
});
