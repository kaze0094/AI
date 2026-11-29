import {chromium} from '@playwright/test';import {existsSync}from'node:fs';import fs from'node:fs/promises';
const KEY='mission-greece-v4-final',base=process.env.QA_BASE_URL || 'http://127.0.0.1:4173';const r={version:'V7',base,started:new Date().toISOString(),checks:[],geometry:[],screenshots:[],errors:[],limits:['Screenshot capture and geometry checks do not establish human visual perfection.',process.env.QA_MP4?'Official MP4 is unavailable. Playback is verified using a synthetic test fixture.':'Official MP4 is unavailable. This run exercises the skip fallback.']};const check=(name,pass,detail='')=>{r.checks.push({name,pass,detail});};let b;
try{b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>r.errors.push(String(e)));const response=await p.goto(base);r.assets=await p.evaluate(()=>({entry:document.querySelector('script[type=module]').getAttribute('src'),css:document.querySelector('link[rel=stylesheet]').getAttribute('href')}));check('Fresh isolated context opens without app authentication',response.status()===200&&await p.locator('.experience').count()===1);const seed=async(index,mode='live',games={})=>{await p.evaluate(({KEY,index,mode,games})=>{localStorage.setItem(KEY,JSON.stringify({index,mode,games,completed:[]}));sessionStorage.clear()}, {KEY,index,mode,games});await p.reload();await p.waitForTimeout(1250)};const settledIndex=async i=>{await p.waitForFunction(({KEY,i})=>JSON.parse(localStorage.getItem(KEY)).index===i,{KEY,i});await p.locator(i===0?'.opening-video':'.live-stage .scene').waitFor();await p.waitForTimeout(1050)};const go=async i=>{const current=JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY)).index;if(current===i){await p.getByRole('button',{name:'Skip motion',exact:true}).click();return}await p.getByRole('button',{name:/Index \//}).click();await p.getByRole('combobox',{name:'Select slide'}).selectOption(String(i));await settledIndex(i)};const geo=async(name)=>{const g=await p.evaluate(()=>{const stage=document.querySelector('.live-stage').getBoundingClientRect();const body=document.querySelector('.live-stage .scene-body');const source=body.querySelector('.scene-source').getBoundingClientRect();const bounds=Array.from(body.querySelectorAll('button,input,.game-actions,.feedback,.scene-heading')).filter(e=>e.getBoundingClientRect().width>0).map(e=>{const z=e.getBoundingClientRect();return {tag:e.tagName,text:(e.textContent||'').slice(0,35),top:z.top,bottom:z.bottom,left:z.left,right:z.right}});return {stage:{top:stage.top,bottom:stage.bottom,left:stage.left,right:stage.right},source:{bottom:source.bottom,top:source.top},height:innerHeight,width:innerWidth,out:bounds.filter(z=>z.top<stage.top-3||z.bottom>stage.bottom+3||z.left<stage.left-3||z.right>stage.right+3)}});r.geometry.push({name,...g});if(g.out.length)check(name+' bounds',false,JSON.stringify(g.out));if(g.source.bottom>g.stage.bottom+2)check(name+' source within stage',false,`Overflow ${g.source.bottom-g.stage.bottom}px`);return g;};
const out = process.env.QA_OUT_DIR || '/tmp/mission-greece-v7-qa';
await fs.mkdir(out,{recursive:true});
if(process.env.QA_GAMES_ONLY==='1'){
  r.scope='games-and-navigation';
  await seed(2);
} else {
const button = name => p.getByRole('button',{name,exact:true});
await p.locator('.opening-video').waitFor();
await p.locator('.video-placeholder').waitFor();
check('Missing official MP4 offers local replacement and skip',await p.getByRole('status').isVisible()&&await button('Skip video').isVisible()&&await p.locator('input[type=file]').count()===1);
check('Opening blocks academic keyboard shortcuts',await (async()=>{await p.keyboard.press('ArrowRight');await p.keyboard.press('h');return await p.locator('.opening-video').count()===1})());
await p.screenshot({path:out+'/video-fallback.png'});
await button('Fullscreen').click();
await p.waitForFunction(()=>!!document.fullscreenElement);
await button('Exit fullscreen').waitFor();
check('Video view enters browser fullscreen',await button('Exit fullscreen').isVisible());
await p.evaluate(()=>{
  window.qaGreetingFrames=[];
  const observer=new MutationObserver(()=>{
    const heading=document.querySelector('.opening-briefing h1 > span');
    if(!heading)return;
    const value=heading.textContent.replace('▌','');
    if(value!==window.qaGreetingFrames.at(-1))window.qaGreetingFrames.push(value);
    if(value==='WELCOME, AGENT.')observer.disconnect();
  });
  observer.observe(document.body,{childList:true,subtree:true,characterData:true});
});
if(process.env.QA_MP4) {
  await p.locator('input[type=file]').setInputFiles(process.env.QA_MP4);
  await p.waitForFunction(()=>document.querySelector('video')?.currentTime>0.05);
  await button('Pause').click();
  check('Local MP4 plays and pauses',await p.locator('video').evaluate(v=>v.paused));
  await button('Replay').click();
  await p.locator('.opening-briefing').waitFor();
  check('MP4 ending enters briefing and retains fullscreen',await p.evaluate(()=>!!document.fullscreenElement));
} else await button('Skip video').click();
await p.locator('.opening-briefing').waitFor();
await p.waitForFunction(()=>window.qaGreetingFrames?.includes('WELCOME, AGENT.'));
const greetingFrames=await p.evaluate(()=>window.qaGreetingFrames.filter(Boolean));
check('Welcome Agent is typed incrementally',greetingFrames.join('|')===Array.from('WELCOME, AGENT.',(_,i)=>'WELCOME, AGENT.'.slice(0,i+1)).join('|'),JSON.stringify(greetingFrames));
check('Cursor has blinking animation',await p.locator('.v7-cursor').evaluate(e=>getComputedStyle(e).animationName)==='v7blink');
check('Accept waits for typed briefing',await button('Accept Mission').isDisabled());
await p.waitForFunction(()=>!document.querySelector('.opening-primary').disabled);
await p.screenshot({path:out+'/welcome.png'});
await button('Accept Mission').click();
await p.locator('.shader-frame iframe').waitFor();
const screen = await p.evaluate(()=>({w:innerWidth,h:innerHeight,frame:document.querySelector('.shader-frame').getBoundingClientRect().toJSON(),bars:document.querySelectorAll('progress,[role=progressbar]').length}));
check('Green Uplink occupies viewport and has no duplicate progress bar',screen.frame.width===screen.w&&screen.frame.height===screen.h&&screen.bars===0);
const loader = p.frameLocator('.shader-frame iframe');
check('Original Uplink contains a single progress track',await loader.locator('.bar').count()===1);
await loader.locator('.tick.on').nth(24).waitFor({state:"attached",timeout:8000});
await p.screenshot({path:out+'/uplink.png'});
await settledIndex(2);
check('Canonical activation completion enters Mission Control directly',await p.locator('.scene-H03').count()===1);
check('Opening loader unmounts before academic content',await p.locator('.shader-frame iframe').count()===0);
await p.evaluate(()=>document.exitFullscreen());
for (const [id,index] of [['H',2],['A',3],['ARCHIVE',4],['B',9],['C',17],['D',22]]) {
  await go(index);
  if(id==='H'){
    await p.mouse.move(0,0);
    await p.evaluate(()=>document.activeElement?.blur());
  }
  const canvas=p.locator(`[data-spatial-mission="${id}"][data-ready="true"] canvas`);
  await canvas.waitFor();
  check(`Mission ${id} renders a WebGL2 canvas`,await canvas.evaluate(e=>e.getContext('webgl2')?.drawingBufferWidth>0));
  await p.screenshot({path:out+'/mission-'+id+'.png'});
}
for(const [w,h,label] of [[1920,1080,'desktop'],[1366,768,'laptop'],[820,1180,'tablet']]) {
  await p.setViewportSize({width:w,height:h});
  await seed(0);
  check(label+' opening fits viewport',await p.locator('.opening-video').evaluate(e=>e.clientWidth===innerWidth&&e.clientHeight===innerHeight));
  const openingPath=out+'/'+label+'-01.png';
  await p.screenshot({path:openingPath});
  r.screenshots.push(openingPath);
  await button('Skip video').click();
  await button('Skip typing').click();
  await button('Accept Mission').click();
  await button('Skip activation').click();
  await settledIndex(2);
  for(let i=1;i<28;i++) {
    await go(i);
    await geo(label+'-'+(i+1));
    const path=out+'/'+label+'-'+String(i+1).padStart(2,'0')+'.png';
    await p.screenshot({path});
    r.screenshots.push(path);
  }
}
check('All 28 scenes captured at three viewports',r.screenshots.length===84);
const mobile=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const phone=await mobile.newPage();
phone.on('pageerror',e=>r.errors.push(String(e)));
await phone.goto(base);
const phoneButton=name=>phone.getByRole('button',{name,exact:true});
await phoneButton('Skip video').tap();
await phoneButton('Skip typing').tap();
await phoneButton('Accept Mission').tap();
await phone.locator('.opening-uplink').waitFor();
check('Phone can complete opening without horizontal overflow',await phone.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
await phoneButton('Skip activation').tap();
await phone.locator('.scene-H03').waitFor();
await mobile.close();

const fallback=await b.newContext({viewport:{width:1366,height:768}});
await fallback.addInitScript(key=>{
  const getContext=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,...args) {
    return type==='webgl2'?null:getContext.call(this,type,...args);
  };
  localStorage.setItem(key,JSON.stringify({index:3,mode:'live',games:{},completed:[]}));
},KEY);
const fallbackPage=await fallback.newPage();
fallbackPage.on('pageerror',e=>r.errors.push(String(e)));
await fallbackPage.goto(base);
await fallbackPage.locator('[data-spatial-mission="A"]').waitFor();
check('WebGL2 unavailable retains illustrated mission and controls',await fallbackPage.locator('.art-primary img').isVisible()&&await fallbackPage.locator('.next-control').isEnabled()&&await fallbackPage.locator('.spatial-field canvas').count()===0);
await fallback.close();
}
await p.setViewportSize({width:1920,height:1080});await go(4);for(const n of[2,0,3,1])await p.locator('.evidence-folder').nth(n).click();check('Evidence all4 folders any order',await p.locator('.feedback').innerText().then(x=>x.includes('EVIDENCE UNLOCKED')));await geo('evidence-revealed');await p.locator('.game').getByRole('button',{name:'Reset',exact:true}).click();check('Evidence reset',await p.locator('.file-progress').innerText().then(x=>x.startsWith('0')));
for(const i of[5,13]){await go(i);await p.locator('.prediction').first().click();await p.getByRole('button',{name:'Reveal shift',exact:true}).click();check(`Graph ${i} reveals computed shift`,await p.locator('.curve-reveal').count()===1);await geo('model-revealed-'+i);
const slider=p.locator('.model-scrub input');
await slider.focus();
await slider.press('Home');
for(let step=0;step<5;step++)await slider.press('PageUp');
const position=Number(await slider.inputValue());
const progress=position/100;
const expectedX=i===5?40-12.5*progress:(100-25*progress)/2;
await p.waitForFunction(x=>Math.abs(Number(document.querySelector('.moving-equilibrium')?.getAttribute('data-x'))-x)<0.001,expectedX);
const geometry=await p.locator('.curve-reveal').evaluate(line=>Array.from(line.points,p=>({x:p.x,y:p.y})));
check('Interactive shift responds to keyboard at intermediate position '+i,position>0&&position<100);
if(i===5)check('Saving shifts as a vertical curve',geometry.length===2&&geometry[0].x===geometry[1].x&&geometry[0].y!==geometry[1].y);
await p.getByRole('button',{name:'Reset',exact:true}).click();check(`Graph ${i} resets`,await p.locator('.curve-reveal').count()===0)}
await go(15);await p.getByRole('button',{name:'Recession',exact:true}).click();await p.getByRole('button',{name:'Reveal result',exact:true}).click();await p.waitForTimeout(1000);check('Debt ratio125%',await p.locator('.ratio-readout h2').innerText()==='125.00%');await geo('debt-revealed');await p.getByRole('spinbutton',{name:'Nominal GDP',exact:true}).fill('0');check('Debt rejects zeroGDP',await p.locator('.game [role=alert]').isVisible());
await go(18);await p.getByRole('button',{name:'Add Spend vote',exact:true}).click();await go(19);await p.getByRole('button',{name:'Add Save vote',exact:true}).click();await p.getByRole('button',{name:'Show comparison',exact:true}).click();await p.getByRole('button',{name:'Reveal theory',exact:true}).click();check('Household rounds share state',await p.locator('.vote-card').first().innerText().then(x=>x.includes('Round 1: 1 votes')));await geo('vote-theory-comparison');const persistedBeforeReload=JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY)).games;await p.reload();await p.waitForTimeout(1250);const persistedAfterReload=JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY)).games;check('Household stored votes and comparison persist',JSON.stringify(persistedBeforeReload.household)===JSON.stringify(persistedAfterReload.household)&&persistedAfterReload.C05?.comparison===true);check('Household persistence',await p.locator('.vote-card').first().innerText().then(x=>x.includes('Round 1: 1 votes')));
await go(20);for(const name of['Sovereign debt stress','Banking weakness','Credit contraction and recession','Weaker public finances'])await p.locator('.loop-pool').getByRole('button',{name,exact:true}).click();await p.getByRole('button',{name:'Check answer',exact:true}).click();check('Banking loop correct sequence',await p.locator('.feedback').innerText().then(x=>x.includes('RISK IDENTIFIED')));await geo('loop-revealed');
await go(25);check('Strategy submission initially disabled',await p.getByRole('button',{name:'Submit strategy',exact:true}).isDisabled());for(let i=0;i<4;i++)for(let j=0;j<5;j++)await p.locator('.policy-card').nth(i).getByRole('button',{name:'+5',exact:true}).click();await p.getByRole('button',{name:'Submit strategy',exact:true}).click();check('Strategy100 submitted',await p.locator('.feedback').innerText().then(x=>x.includes('STRATEGY SUBMITTED')));await geo('strategy-revealed');
const before=JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY));await p.getByRole('button',{name:'Cinematic exploration',exact:true}).click();await p.waitForTimeout(600);let after=JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY));check('Mode switch preserves game state',JSON.stringify(before.games)===JSON.stringify(after.games));check('Mode switch preserves active scene',before.index===after.index,`before ${before.index}; after ${after.index}`);check('Explore scene sticky pin',await p.locator('.chapter .scene').first().evaluate(e=>getComputedStyle(e).position)==='sticky');await p.locator('[data-scene="D05"]').scrollIntoViewIfNeeded();await p.waitForTimeout(1000);after=JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY));check('Explore scrolling updates active scene',after.index===26,`active ${after.index}`);await p.getByRole('button',{name:'Live presentation',exact:true}).click();await p.waitForTimeout(500);
await p.getByRole('button',{name:'Presenter',exact:true}).click();await p.getByRole('combobox',{name:'Presenter language'}).selectOption('en');const en=await p.locator('.script').innerText();await p.getByRole('combobox',{name:'Presenter language'}).selectOption('vi');const vi=await p.locator('.script').innerText();check('Presenter bilingual scripts',en.length>30&&vi.length>30&&en!==vi);await p.getByRole('button',{name:'Start new / reset session',exact:true}).click();check('Reset asks confirmation',await p.getByRole('heading',{name:'Start a new investigation?',exact:true}).isVisible());await p.getByRole('button',{name:'Cancel',exact:true}).click();await p.getByRole('button',{name:'Close presenter',exact:true}).click();await p.getByRole('button',{name:'Fullscreen',exact:true}).click();await p.getByRole('button',{name:'Presenter',exact:true}).click();check('Presenter blocked fullscreen',await p.locator('.presenter').count()===0);await p.evaluate(()=>document.exitFullscreen());
for(const i of[3,9,15,22]){await go(i);await p.getByRole('button',{name:'Back',exact:true}).click();await settledIndex(2);check('Mission'+i+' Back returns hub',JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY)).index===2)}for(const i of[8,14,21,26]){await go(i);await p.locator('.next-control').click();await settledIndex(2);check('Mission'+i+' final Next returns hub',JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY)).index===2)}await go(2);await p.locator('.next-control').click();check('Hub Next stays hub',JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY)).index===2);check('No runtime errors',r.errors.length===0,r.errors.join('\n'));await p.getByRole('button',{name:/Index \//}).click();const rapid=p.getByRole('combobox',{name:'Select slide'});await rapid.evaluate(select=>{
  // Send the second real change before a slow screenshot renderer can reach the masked midpoint.
  for(const index of ['9','15']) {
    select.value=index;
    select.dispatchEvent(new Event('change',{bubbles:true}));
  }
});await p.getByRole('button',{name:'Skip motion',exact:true}).click();await p.waitForTimeout(500);check('Rapid navigation retains latest destination',JSON.parse(await p.evaluate(k=>localStorage.getItem(k),KEY)).index===15);const reduced=await b.newContext({viewport:{width:1366,height:768},reducedMotion:'reduce'});const rp=await reduced.newPage();await rp.goto(base);await rp.evaluate(KEY=>localStorage.setItem(KEY,JSON.stringify({index:5,mode:'live',games:{},completed:[]})),KEY);await rp.reload();await rp.getByRole('button',{name:'Presenter override',exact:true}).click();await rp.waitForTimeout(80);check('Reduced-motion graph settles immediately',await rp.locator('.moving-equilibrium').getAttribute('data-x')==='27.5');const reducedTransforms=await rp.locator('.live-stage .art-element').evaluateAll(es=>es.map(e=>getComputedStyle(e).transform));await rp.waitForTimeout(150);check('Reduced-motion art remains stable',await rp.locator('.live-stage .art-element').evaluateAll((es,before)=>es.every((e,i)=>getComputedStyle(e).transform===before[i]),reducedTransforms));await reduced.close();
}catch(e){r.fatal=String(e);check('QA completed',false,String(e))}finally{if(b)await b.close();r.finished=new Date().toISOString();const out=process.env.QA_OUT_DIR||'/tmp/mission-greece-v7-qa';await fs.mkdir(out,{recursive:true});await fs.writeFile(out+'/report.json',JSON.stringify(r,null,2));if(r.checks.some(c=>!c.pass))process.exitCode=1;console.log(JSON.stringify({checks:r.checks,errors:r.errors,fatal:r.fatal,screenshots:r.screenshots.length},null,2))}
