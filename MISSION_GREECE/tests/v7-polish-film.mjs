import fs from 'node:fs/promises';
import {existsSync} from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const target=process.env.QA_BASE_URL||'http://127.0.0.1:4173';
const out=process.env.QA_OUT_DIR||'/tmp/greece-polish-film';
await fs.mkdir(out,{recursive:true});
if(existsSync('/usr/bin/ffmpeg')&&!process.env.PLAYWRIGHT_BROWSERS_PATH){
  const registry=JSON.parse(await fs.readFile(path.join(path.dirname(require.resolve('playwright-core/package.json')),'browsers.json'),'utf8'));
  const revision=registry.browsers.find(r=>r.name==='ffmpeg').revision;
  process.env.PLAYWRIGHT_BROWSERS_PATH=await fs.mkdtemp(path.join(os.tmpdir(),'greece-capture-'));
  const ffdir=path.join(process.env.PLAYWRIGHT_BROWSERS_PATH,'ffmpeg-'+revision);
  await fs.mkdir(ffdir,{recursive:true});await fs.symlink('/usr/bin/ffmpeg',path.join(ffdir,'ffmpeg-linux'));
}
const {chromium}=await import('@playwright/test');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
const routes=[['opening',0,null],['control',1,'H03'],['mission-A',2,'A01'],['mission-B',2,'B01'],['mission-C',2,'C01'],['mission-D',2,'D01'],['verdict',26,'END']];
const report={base:target,browser:browser.version(),viewport:'1920x1080',scenes:[],errors:[]};
try{
  for(const [name,seed,destination] of routes){
    const context=await browser.newContext({viewport:{width:1920,height:1080},recordVideo:{dir:out,size:{width:1920,height:1080}}});
    await context.addInitScript(i=>{if(window!==top)return;localStorage.setItem('mission-greece-v4-final',JSON.stringify({index:i,mode:'live',games:{},completed:[]}))},seed);
    const page=await context.newPage();
    page.on('pageerror',e=>report.errors.push(e.message));
    await page.goto(target);
    if(!report.assets)report.assets=await page.locator('script[type=module]').getAttribute('src');
    const btn=name=>page.getByRole('button',{name,exact:true});
    if(name==='opening'){
      await page.locator('.video-placeholder').waitFor();
      await page.waitForTimeout(550);await btn('Skip video').click();
      await page.locator('.opening-briefing').waitFor();
      await page.waitForTimeout(1900);await page.screenshot({path:path.join(out,name+'.jpg'),type:'jpeg',quality:91});
      await btn('Skip typing').click();await btn('Accept Mission').click();
      await page.frameLocator('.shader-frame iframe').locator('.tick.on').nth(14).waitFor({state:'attached',timeout:20000});
      await page.waitForTimeout(900);await btn('Skip activation').click();
      await page.locator('.scene-H03').waitFor();await page.waitForTimeout(1000);
    }else{
      await page.locator('.live-stage .scene').waitFor();await page.waitForTimeout(950);
      if(name==='control')await btn('Next').click();
      else if(name==='verdict')await page.locator('.scene-D05').getByRole('button',{name:'Final Economic Verdict',exact:true}).click();
      else await page.locator('.region-'+name.at(-1)).click();
      await page.locator('.live-stage .scene-'+destination).waitFor();await page.waitForTimeout(2100);
      await page.mouse.move(7,349);await page.waitForTimeout(250);
      await page.screenshot({path:path.join(out,name+'.jpg'),type:'jpeg',quality:91});
      if(name.startsWith('mission-')){
        await page.waitForTimeout(400);
        await page.locator('.film-controls').getByRole('button',{name:'Mission Control',exact:true}).click();
        await page.locator('.scene-H03').waitFor();await page.waitForTimeout(950);
      }
    }
    const video=page.video();await context.close();
    await fs.rename(await video.path(),path.join(out,name+'.webm'));
    report.scenes.push(name);console.log(name);
  }
}finally{await browser.close();await fs.writeFile(path.join(out,'capture.json'),JSON.stringify(report,null,2))}
if(report.errors.length)process.exitCode=1;
