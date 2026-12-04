import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { editorial } from './render.mjs';
import puppeteer from './.work/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
import sharp from './.work/node_modules/sharp/lib/index.js';

const [png='entry.png',preview='.work/preview-300.png']=process.argv.slice(2);
const chrome=process.env.EDITORIAL_CHROME;
if(!chrome) throw new Error('Set EDITORIAL_CHROME to a Chromium executable.');
for(const file of [png,preview]) mkdirSync(dirname(resolve(file)),{recursive:true});
const svg=editorial();
writeFileSync('.work/page.svg',svg,'utf8');
const browser=await puppeteer.launch({executablePath:chrome,tmpdir:tmpdir(),headless:true,args:[
 '--disable-gpu','--disable-background-networking','--disable-extensions',
 '--force-color-profile=srgb','--no-first-run','--no-default-browser-check',
]});
try{
 const page=await browser.newPage();
 await page.setViewport({width:1024,height:1024,deviceScaleFactor:2});
 await page.setRequestInterception(true);
 page.on('request',req=>req.abort());
 await page.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0}svg{display:block}</style>${svg}`);
 await page.evaluate(()=>document.fonts.ready);
 const audit=await page.evaluate(()=>{
  const details=[...document.querySelectorAll('[data-right]')].map(t=>{
   const box=t.getBBox();
   return {text:t.textContent,right:Math.round((box.x+box.width)*10)/10,edge:+t.dataset.right,bottom:Math.round((box.y+box.height)*10)/10,floor:+t.dataset.floor};
  });
  return {
   over:details.filter(a=>a.right>a.edge+.5||a.bottom>a.floor+.5),
   proof:details,
   stories:[...document.querySelectorAll('[data-story]')].map(n=>+n.dataset.story),
   scenes:[...document.querySelectorAll('[data-scene]')].map(n=>+n.dataset.scene),
   markers:[...document.querySelectorAll('[data-marker]')].map(n=>+n.dataset.marker).sort((a,b)=>a-b),
   briefs:document.querySelectorAll('[data-brief]').length,
  };
 });
 writeFileSync('.work/layout.json',JSON.stringify(audit,null,2)+'\n');
 console.log(JSON.stringify({...audit,proof:undefined}));
 const hi=await page.screenshot({type:'png',captureBeyondViewport:false});
 await sharp(hi).resize(1024,1024,{kernel:'lanczos3'}).removeAlpha().png({compressionLevel:9,adaptiveFiltering:true}).toFile(png);
 await sharp(png).resize({width:300,kernel:'lanczos3'}).png({compressionLevel:9}).toFile(preview);
 if(audit.over.length) process.exitCode=1;
}finally{await browser.close();}
