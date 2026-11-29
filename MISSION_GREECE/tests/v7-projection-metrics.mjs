import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

const scenes=[
  [3,'.scene-heading h1','.editorial-list h2','.editorial-list p','.scene-question'],
  [5,'.prediction','.model-game svg text','.game .feedback','.scene-question'],
  [9,'.scene-heading h1','.scene-question','.editorial-list p'],
  [11,'.flow-strip strong','.scene-question','.scene-footnote'],
  [27,'.scene-heading h1','.final-lessons li p']
];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try {
 for(const [phase,url] of [['before',process.env.BEFORE_URL],['after',process.env.QA_BASE_URL]]){
  const page=await browser.newPage({viewport:{width:1920,height:1080},reducedMotion:'reduce'});
  // Text bounds do not depend on WebGL; use the illustrated fallback for repeatable measurements.
  await page.addInitScript(()=>{const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:orig.call(this,type,...args)}});
  await page.goto(url);
  for(const [index,...selectors] of scenes){
   await page.evaluate(index=>localStorage.setItem('mission-greece-v4-final',JSON.stringify({index,mode:'live',completed:[],games:{A03:{prediction:0,shift:true}}})),index);
   await page.reload();await page.locator('.live-stage').waitFor();
   results.push(...await page.evaluate(({phase,index,selectors})=>{
    const stage=document.querySelector('.live-stage');
    const factor=stage.getBoundingClientRect().width/stage.offsetWidth;
    return selectors.flatMap(selector=>{
     const el=stage.querySelector(selector);
     if(!el)return [];
     const ctm=el instanceof SVGGraphicsElement?el.getScreenCTM():null;
     const pixels=parseFloat(getComputedStyle(el).fontSize)*(ctm?Math.hypot(ctm.a,ctm.b):factor);
     return [{phase,slide:index+1,selector,pixels:Math.round(pixels*10)/10}];
    })
   },{phase,index,selectors}));
  }
  await page.close();
 }
 await fs.writeFile('review/v7/polish/type-samples.json',JSON.stringify(results,null,2));
}finally{await browser.close()}
