import { chromium } from 'file:///D:/SWDEV/dtv2/countryreplica/node_modules/playwright/index.mjs';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const URL = 'http://localhost:5173/';
const ROOT = 'D:\\SWDEV\\dtv2\\geminivid_DT_ISl';
const FOOTAGE = join(ROOT, 'assets', 'footage');
const SCREENS = join(ROOT, 'assets', 'screens');

mkdirSync(FOOTAGE, { recursive: true });
mkdirSync(SCREENS, { recursive: true });

const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

async function main() {
  const up = await fetch(URL).then((r) => r.ok, () => false);
  if (!up) {
    throw new Error(`Living Islamabad server is not running at ${URL}`);
  }

  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: false,
    args: [
      '--use-angle=d3d11',
      '--ignore-gpu-blocklist',
      '--no-sandbox',
      '--window-size=1920,1080',
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();
  page.on('pageerror', (e) => console.log('PAGEERR:', e.message));

  await page.addInitScript(() => {
    localStorage.setItem('lb.met', 'true');
    localStorage.setItem('lb.quality', '"high"');
    localStorage.removeItem('lb.layers');
    sessionStorage.setItem('lb.force', '1');
  });

  console.log('Navigating to', URL);
  await page.goto(URL, { waitUntil: 'commit' });
  await page.waitForFunction(
    () => Boolean(window.lb?.e && !document.querySelector('.boot')),
    null,
    { timeout: 90000 }
  );
  await page.waitForTimeout(4000);

  await page.evaluate(() => {
    lb.e.manual = true;
    lb.e.city.budget = 350e6;
    lb.e.rig.drift = 0;
    lb.e.rig.follow = null;
    document.querySelector('.card')?.remove();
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

  const recordClip = async (filename, seconds, onFrame, preSteps = 0) => {
    const outPath = join(FOOTAGE, filename);
    const fps = 30;
    const total = Math.round(seconds * fps);
    console.log(`Recording ${filename} (${seconds}s, ${total} frames)...`);

    await onFrame(0, total);
    await waitTiles(6000);
    for (let p = 0; p < preSteps; p++) {
      await page.evaluate(() => lb.e.frame(1 / 30, performance.now()));
    }

    const ff = spawn(
      'ffmpeg',
      [
        '-y',
        '-loglevel',
        'error',
        '-f',
        'image2pipe',
        '-framerate',
        String(fps),
        '-c:v',
        'mjpeg',
        '-i',
        '-',
        '-c:v',
        'libx264',
        '-preset',
        'fast',
        '-crf',
        '19',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        outPath,
      ],
      { stdio: ['pipe', 'inherit', 'inherit'] }
    );
    const done = new Promise((res, rej) => {
      ff.on('error', rej);
      ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exit ${c}`))));
    });

    for (let i = 0; i < total; i++) {
      await onFrame(i, total);
      await page.evaluate(() => lb.e.frame(1 / 30, performance.now()));
      for (let k = 0; k < 15; k++) {
        const q = await page.evaluate(() => lb.e.city.pending + lb.e.city.stats().queue);
        if (q === 0) break;
        await page.waitForTimeout(25);
        await page.evaluate(() => lb.e.frame(0, performance.now()));
      }
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) {
        await new Promise((r) => ff.stdin.once('drain', r));
      }
    }
    ff.stdin.end();
    await done;
    console.log(`  Wrote ${filename}`);
  };

  // Hide UI for 3D footage clips
  await page.evaluate(() => {
    document.body.classList.add('bare');
  });

  // 1. Hero overview (6.0s)
  await recordClip('clip_hero_overview.mp4', 6.0, async (i, N) => {
    const t = smooth(i / (N - 1));
    await page.evaluate((t) => {
      lb.clock.preview = 'summer';
      lb.clock.setLight(14.5);
      lb.e.rig.snap({
        x: 400 + (200 - 400) * t,
        z: 200 + (-300 - 200) * t,
        dist: 6800 + (4800 - 6800) * t,
        az: 205 + (225 - 205) * t,
        tilt: 27 + (24 - 27) * t,
      });
    }, t);
  });

  // 2. Whole city pull-back (6.0s)
  await recordClip('clip_whole_city.mp4', 6.0, async (i, N) => {
    const t = smooth(i / (N - 1));
    await page.evaluate((t) => {
      lb.clock.preview = 'summer';
      lb.clock.setLight(14.8);
      lb.e.rig.snap({
        x: -1200 + (-2000 - -1200) * t,
        z: 600 + (2000 - 600) * t,
        dist: 8500 + (24000 - 8500) * t,
        az: 22 + (44 - 22) * t,
        tilt: 34 + (48 - 34) * t,
      });
    }, t);
  });

  // 3. Faisal Mosque orbit (5.5s)
  await recordClip('clip_faisal_mosque.mp4', 5.5, async (i, N) => {
    const t = smooth(i / (N - 1));
    await page.evaluate((t) => {
      lb.clock.preview = 'summer';
      lb.clock.setLight(15.2);
      lb.e.rig.snap({
        x: -8403,
        z: -3945,
        dist: 1250 + (950 - 1250) * t,
        az: 138 + (172 - 138) * t,
        tilt: 25 + (28 - 25) * t,
      });
    }, t);
  });

  // 4. Blue Area & Centaurus orbit (5.5s)
  await recordClip('clip_monument_bluearea.mp4', 5.5, async (i, N) => {
    const t = smooth(i / (N - 1));
    await page.evaluate((t) => {
      lb.clock.preview = 'summer';
      lb.clock.setLight(15.0);
      lb.e.rig.snap({
        x: -945,
        z: -2343,
        dist: 2100 + (1550 - 2100) * t,
        az: 35 + (68 - 35) * t,
        tilt: 34 + (29 - 34) * t,
      });
    }, t);
  });

  // 5. Weather: Summer (3.0s)
  await recordClip('clip_weather_summer.mp4', 3.0, async (i, N) => {
    const t = i / (N - 1);
    await page.evaluate((t) => {
      lb.clock.preview = 'summer';
      lb.clock.setLight(14.5);
      lb.e.rig.snap({
        x: 200,
        z: -400,
        dist: 3400,
        az: 240 + 10 * t,
        tilt: 26,
      });
    }, t);
  }, 10);

  // 6. Weather: Rain (3.5s)
  await recordClip('clip_weather_rain.mp4', 3.5, async (i, N) => {
    const t = i / (N - 1);
    await page.evaluate((t) => {
      lb.clock.preview = 'rain';
      lb.clock.setLight(14.5);
      lb.e.rig.snap({
        x: 200,
        z: -400,
        dist: 3400,
        az: 245 + 10 * t,
        tilt: 26,
      });
    }, t);
  }, 25);

  // 7. Weather: Fog (3.5s)
  await recordClip('clip_weather_fog.mp4', 3.5, async (i, N) => {
    const t = i / (N - 1);
    await page.evaluate((t) => {
      lb.clock.preview = 'fog';
      lb.clock.setLight(9.0);
      lb.e.rig.snap({
        x: 200,
        z: -400,
        dist: 3400,
        az: 250 + 10 * t,
        tilt: 26,
      });
    }, t);
  }, 25);

  // 8. Wireframe mode (3.5s)
  await recordClip('clip_wireframe_mode.mp4', 3.5, async (i, N) => {
    const t = i / (N - 1);
    await page.evaluate((t) => {
      lb.clock.preview = 'summer';
      lb.clock.setLight(14.5);
      if (lb.e.mode !== 'wireframe') lb.e.setMode('wireframe');
      lb.e.rig.snap({
        x: 200,
        z: -400,
        dist: 3400,
        az: 255 + 11 * t,
        tilt: 26,
      });
    }, t);
  }, 30);

  await page.evaluate(() => {
    lb.e.setMode('default');
    lb.clock.preview = null;
  });

  // 9. Sunset Day-to-Night Payoff (10.5s)
  await recordClip('clip_sunset_day_to_night.mp4', 10.5, async (i, N) => {
    const t = i / (N - 1);
    const s = smooth(t);
    await page.evaluate(([t, s]) => {
      lb.clock.preview = 'summer';
      lb.clock.setLight(16.6 + t * 4.4);
      lb.e.rig.snap({
        x: 200,
        z: -400,
        dist: 4100 + (3500 - 4100) * s,
        az: 242 + (262 - 242) * s,
        tilt: 24 + (22 - 24) * s,
      });
    }, [t, s]);
  }, 15);

  // Restore UI for PNG screens
  await page.evaluate(() => {
    document.body.classList.remove('bare');
    lb.e.setMode('default');
    lb.clock.preview = 'summer';
    lb.clock.setLight(14.5);
    lb.app.close();
    lb.app.select(null);
    lb.e.rig.snap({ x: 400, z: 200, dist: 5600, az: 210, tilt: 28 });
  });
  await waitTiles(5000);
  for (let i = 0; i < 8; i++) {
    await page.evaluate(() => lb.e.frame(1 / 30, performance.now()));
  }

  const snapPng = async (name) => {
    await page.evaluate(() => lb.e.frame(1 / 30, performance.now()));
    await page.screenshot({ path: join(SCREENS, name), type: 'png' });
    console.log(`  Wrote ${name}`);
  };

  // 1. Full workspace
  await snapPng('ui_full_workspace.png');

  // 2. Landmark Faisal Mosque card
  await page.evaluate(() => {
    lb.e.rig.snap({ x: -8403, z: -3945, dist: 1400, az: 150, tilt: 26 });
    const h = lb.e.city.height(-8403, -3945);
    lb.app.select({
      t: 'building',
      name: 'Faisal Mosque',
      x: -8403,
      z: -3945,
      top: h + 90,
      base: h,
      kick: 'Landmark',
      prov: 'Model: © OpenStreetMap contributors',
    });
  });
  await waitTiles(4000);
  await page.waitForTimeout(300);
  await snapPng('ui_landmark_faisal.png');

  // Reset camera & close panel
  await page.evaluate(() => {
    lb.app.select(null);
    lb.e.rig.snap({ x: 400, z: 200, dist: 5600, az: 210, tilt: 28 });
  });
  await waitTiles(3000);

  // 3. Search drawer
  await page.evaluate(() => {
    lb.app.toggle('search');
  });
  await page.waitForTimeout(250);
  await page.fill('.drawer input[type="search"], .drawer input', 'Faisal');
  await page.waitForTimeout(300);
  await snapPng('ui_search_drawer.png');

  // 4. Layers drawer
  await page.evaluate(() => {
    lb.app.toggle('layers');
  });
  await page.waitForTimeout(250);
  await snapPng('ui_layers_drawer.png');

  // 5. Places drawer
  await page.evaluate(() => {
    lb.app.toggle('places');
  });
  await page.waitForTimeout(250);
  await snapPng('ui_places_drawer.png');

  // 6. Sources drawer (async fetch)
  await page.evaluate(() => {
    lb.app.toggle('sources');
  });
  await page.waitForTimeout(1200);
  await snapPng('ui_sources_drawer.png');

  // 7. Time drawer
  await page.evaluate(() => {
    lb.app.toggle('time');
  });
  await page.waitForTimeout(250);
  await snapPng('ui_time_drawer.png');

  await browser.close();
  console.log('All captures complete!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
