import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Match Next's application alias when testing the complete invitation renderer.
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
