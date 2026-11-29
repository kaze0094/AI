import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';

const base = process.env.QA_BASE_URL || 'http://127.0.0.1:4173';
const out = process.env.QA_OUT_DIR || '/tmp/mission-greece-v7-qa';
const executablePath = process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
const checks = [];
const errors = [];
const unexpectedHttp = [];
page.on('pageerror', error => errors.push(error.message));
page.on('response', response => {
  if (response.status() >= 400 && !response.url().endsWith('/media/opening.mp4')) {
    unexpectedHttp.push([response.status(), response.url()]);
  }
});

const button = name => page.getByRole('button', { name, exact: true });
const scene = id => page.locator('.live-stage .scene-' + id);
const curtain = page.locator('.transition-curtain.is-moving');
const settled = () => curtain.waitFor({ state: 'hidden' });

try {
  await page.goto(base);
  await page.locator('.video-placeholder').waitFor();
  await button('Fullscreen').click();
  await button('Exit fullscreen').waitFor();
  assert(await page.evaluate(() => document.fullscreenElement === document.documentElement));
  await button('Exit fullscreen').click();
  await button('Fullscreen').waitFor();
  assert.equal(await page.evaluate(() => document.fullscreenElement), null);
  await button('Skip video').click();
  await button('Skip typing').click();
  await button('Accept Mission').click();
  await page.locator('.opening-uplink').waitFor();
  await button('Skip activation').click();
  await scene('H03').waitFor();
  checks.push('Fullscreen enter and exit, video fallback then briefing, accept, activation and Mission Control');
  await settled();
  for (const [mission, first] of [['A', 'A01'], ['B', 'B01'], ['C', 'C01'], ['D', 'D01']]) {
    await page.locator('.region-' + mission).click();
    await curtain.waitFor();
    await scene(first).waitFor();
    await settled();
    if (mission === 'C') {
      for (const id of ['C02', 'C03']) {
        await button('Next').click();
        await scene(id).waitFor();
        await settled();
      }
    }

    const canvas = scene(mission === 'C' ? 'C03' : first).locator('canvas');
    await canvas.waitFor();
    const before = await canvas.screenshot();
    await page.mouse.move(1280, 165);
    await page.waitForTimeout(420);
    assert.notDeepEqual(await canvas.screenshot(), before);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForTimeout(100);
    const still = await canvas.screenshot();
    await page.mouse.move(90, 660);
    assert.deepEqual(await canvas.screenshot(), still);
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    await page.locator('.film-controls').getByRole('button', { name: 'Mission Control', exact: true }).click();
    await scene('H03').waitFor();
    await settled();
    checks.push('Mission ' + mission + ' entrance, GSAP curtain, animated 3D and stable reduced-motion frame');
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(unexpectedHttp, []);
  const report = { base, browser: browser.version(), checks, errors, unexpectedHttp };
  await fs.mkdir(out, { recursive: true });
  await fs.writeFile(out + '/interaction.json', JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
