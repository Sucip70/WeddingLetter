import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const output = path.join(root, 'output/marketing-outro');
await mkdir(output, { recursive: true });
const uri = async (file, mime) => `data:${mime};base64,${(await readFile(path.join(root, file))).toString('base64')}`;
let html = await readFile(path.join(root, 'marketing/outro/outro.html'), 'utf8');
html = html.replace('__LOGO__', await uri('apps/web/public/brand/logo-mark.png', 'image/png'))
  .replace('__FRAUNCES__', await uri('apps/web/src/app/fonts/fraunces-normal-0.woff2', 'font/woff2'))
  .replace('__JAKARTA__', await uri('apps/web/src/app/fonts/jakarta-normal-0.woff2', 'font/woff2'));
await writeFile(path.join(output, 'weddingletter-outro-preview.html'), html);

const require = createRequire(process.env.PLAYWRIGHT_PACKAGE_JSON || path.join(root, 'node_modules/playwright/package.json'));
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_EXECUTABLE ? { executablePath: process.env.CHROME_EXECUTABLE } : {}) });
try {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto(`file:///${path.join(output, 'weddingletter-outro-preview.html').replaceAll('\\', '/')}?export`);
  await page.evaluate(async () => { document.body.classList.add('export'); await window.ready; });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const [name, time] of [['opening', .65], ['reveal', 1.5], ['final', 4.5]]) {
    await page.evaluate(t => window.renderFrame(t), time);
    await page.screenshot({ path: path.join(output, `weddingletter-outro-${name}.png`) });
  }
  const layout = await page.evaluate(() => {
    const ids = ['eyebrow', 'logo', 'wordmark', 'tagline', 'cta', 'url', 'bottom'];
    return ids.map(id => { const e = document.getElementById(id); const b=e.getBoundingClientRect(); return { id, top:b.top, bottom:b.bottom, width:b.width, overflowing:e.scrollWidth>e.clientWidth }; });
  });
  if (errors.length || layout.some(b => b.overflowing || b.top < 0 || b.bottom > 1920)) throw new Error(JSON.stringify({ errors, layout }));
  await writeFile(path.join(output, 'layout-check.json'), JSON.stringify({ width:1080, height:1920, duration:5.5, fps:30, layout, errors }, null, 2));
  if (process.argv.includes('--stills')) { console.log(`Preview and checked stills: ${output}`); }
  else {
    if (!process.env.FFMPEG_PATH) throw new Error('Set FFMPEG_PATH to an FFmpeg binary with libx264.');
    const frames = path.join(output, 'frames'); await mkdir(frames, { recursive: true });
    for (let frame = 0; frame < 165; frame++) {
      const target = path.join(frames, `${String(frame).padStart(4, '0')}.png`);
      // All animation settles by 3.1s. Reuse that exact frame for the final hold.
      if (frame > 93) await copyFile(path.join(frames, '0093.png'), target);
      else {
        await page.evaluate(t => window.renderFrame(t), frame / 30);
        await page.screenshot({ path: target });
      }
      if (frame % 30 === 0) console.log(`Rendered ${frame}/165 frames`);
    }
    await new Promise((resolve, reject) => {
      const ff = spawn(process.env.FFMPEG_PATH, ['-y','-framerate','30','-i',path.join(frames,'%04d.png'),'-an','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',path.join(output,'weddingletter-outro-clean.mp4')], { stdio:'inherit', windowsHide:true });
      ff.on('error', reject); ff.on('close', code => code === 0 ? resolve() : reject(new Error(`FFmpeg exited ${code}`)));
    });
    console.log(`Finished MP4: ${output}`);
  }
} finally { await browser.close(); }
