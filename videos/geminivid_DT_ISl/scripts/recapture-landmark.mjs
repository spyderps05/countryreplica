import { chromium } from 'file:///D:/SWDEV/dtv2/countryreplica/node_modules/playwright/index.mjs';
import { spawn } from 'node:child_process';
import { join } from 'node:path';

const URL = 'http://localhost:5173/';
const ROOT = 'D:\\SWDEV\\dtv2\\geminivid_DT_ISl';
const FOOTAGE = join(ROOT, 'assets', 'footage');
const SCREENS = join(ROOT, 'assets', 'screens');
const smooth = (t) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };

async function main() {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: false,
    args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--no-sandbox', '--window-size=1920,1080'],
  });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.addInitScript(() => {
    localStorage.setItem('lb.met', 'true');
    localStorage.setItem('lb.quality', '"high"');
    sessionStorage.setItem('lb.force', '1');
  });
  await page.goto(URL, { waitUntil: 'commit' });
  await page.waitForFunction(() => Boolean(window.lb?.e && !document.querySelector('.boot')), null, { timeout: 90000 });
  await page.waitForTimeout(3000);
  await page.evaluate(() => {
    lb.e.manual = true;
    lb.e.city.budget = 350e6;
    lb.e.rig.drift = 0;
    lb.e.rig.follow = null;
    document.querySelector('.card')?.remove();
    document.body.classList.add('bare');
  });

  const waitTiles = async (maxMs = 6000) => {
    const start = Date.now();
    while (Date.now() - start < maxMs) {
      const busy = await page.evaluate(() => {
        lb.e.frame(0.05, performance.now());
        return lb.e.city.pending + lb.e.city.stats().queue;
      });
      if (busy === 0) break;
      await page.waitForTimeout(50);
    }
  };

  // Re-record clip_faisal_mosque.mp4 looking from South-East toward Margalla Hills (az: 315 -> 345)
  const outPath = join(FOOTAGE, 'clip_faisal_mosque.mp4');
  const fps = 30, total = 165;
  await page.evaluate(() => {
    lb.clock.preview = 'summer';
    lb.clock.setLight(15.2);
    lb.e.rig.snap({ x: -8403, z: -3945, dist: 1400, az: 315, tilt: 24 });
  });
  await waitTiles(6000);

  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '19', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', outPath,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => { ff.on('error', rej); ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg ${c}`)))); });

  for (let i = 0; i < total; i++) {
    const t = smooth(i / (total - 1));
    await page.evaluate((t) => {
      lb.e.rig.snap({ x: -8403, z: -3945, dist: 1400 - 300 * t, az: 315 + 30 * t, tilt: 24 + 4 * t });
      lb.e.frame(1 / 30, performance.now());
    }, t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await done;
  console.log('Re-wrote clip_faisal_mosque.mp4');

  // Re-capture ui_landmark_faisal.png from az: 325
  await page.evaluate(() => {
    document.body.classList.remove('bare');
    lb.clock.preview = 'summer';
    lb.clock.setLight(14.5);
    lb.e.rig.snap({ x: -8403, z: -3945, dist: 1200, az: 325, tilt: 26 });
    const h = lb.e.city.height(-8403, -3945);
    lb.app.select({ t: 'building', name: 'Faisal Mosque', x: -8403, z: -3945, top: h + 90, base: h, kick: 'Landmark', prov: 'Model: © OpenStreetMap contributors' });
  });
  await waitTiles(4000);
  await page.waitForTimeout(300);
  await page.evaluate(() => lb.e.frame(1 / 30, performance.now()));
  await page.screenshot({ path: join(SCREENS, 'ui_landmark_faisal.png'), type: 'png' });
  console.log('Re-wrote ui_landmark_faisal.png');

  await browser.close();
}

main().catch((e) => { console.error(e); process.exit(1); });
