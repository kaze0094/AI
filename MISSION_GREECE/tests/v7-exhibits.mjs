import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const base=process.env.QA_BASE_URL||'http://127.0.0.1:4173';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1366,height:768}});
const errors=[], checks=[];
page.on('pageerror',e=>errors.push(e.message));
async function seed(index) {
  await page.goto(base);
  await page.evaluate(i=>localStorage.setItem('mission-greece-v4-final',JSON.stringify({index:i,games:{},completed:[],mode:'live'})),index);
  await page.reload();
}
try{
  await seed(2);
  let ready=page.locator('.art-scene-H03 .spatial-field[data-ready="true"]');
  await ready.waitFor();
  assert.equal(await ready.getAttribute('data-exhibit'),'parthenon');
  for (const [route,subject] of [['A','philosopher-bust'],['B','euro-coin'],['C','fractured-column'],['D','restored-columns']]) {
    const button=page.locator('.region-'+route);
    await button.focus();
    await page.locator('.art-scene-H03 [data-ready=true][data-exhibit="'+subject+'"]').waitFor();
    checks.push('Mission Control keyboard focus previews '+subject);
  }
  await page.route('**/assets/models/euro-coin.glb',route=>route.abort('failed'));
  const failedRequest=page.waitForEvent('requestfailed',request=>request.url().endsWith('/assets/models/euro-coin.glb'));
  await seed(9);
  await failedRequest;
  await page.waitForFunction(()=>document.querySelector('.art-scene-B01 .spatial-field') && getComputedStyle(document.querySelector('.art-scene-B01 .art-primary')).visibility==='visible' && !document.querySelector('.art-scene-B01 [data-ready=true]'));
  await page.locator('.next-control').click();
  await page.locator('.scene-B02').waitFor();
  checks.push('Missing euro GLB retains illustrated B01 and Next reaches B02');
  assert.deepEqual(errors,[]);
  const out=process.env.QA_OUT_DIR||'/tmp/mission-greece-v7-qa';
  await fs.mkdir(out,{recursive:true});
  await fs.writeFile(out+'/exhibits.json',JSON.stringify({base,browser:browser.version(),checks,errors},null,2));
} finally{await browser.close()}
