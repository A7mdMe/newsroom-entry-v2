import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { paper, ink, red, green, navy, r, c, p, l, txt, group, frame, times, train, pacific, kyiv, scenes } from './drawing.mjs';

const rules='#b3a88d';
const land=JSON.parse(gunzipSync(readFileSync(new URL('./land.json.gz',import.meta.url))));
const fixed=n=>+n.toFixed(2);
function coast(project){
 return land.filter(ring=>Math.max(...ring.map(pt=>pt[1]))>-60).map(ring=>ring.map((pt,i)=>{
  const [x,y]=project(...pt); return `${i?'L':'M'}${fixed(x)} ${fixed(y)}`;
 }).join('')+'Z').join('');
}
const sidePacific=(lon,lat)=>[(lon-99)*1.96,(54-lat)*.695];
const pacificLand=coast(sidePacific)+coast((lon,lat)=>sidePacific(lon+360,lat));

const leads=[
 {n:1,tag:'TIANJIN  /  DIPLOMACY',h:['Kim Ends China','Visit in Tianjin'],d:['His final stop put a port and local industry on the diplomatic itinerary.']},
 {n:2,tag:'TROPICAL PACIFIC  /  CLIMATE',h:['Record El Niño Likely','Through March'],d:['Strongest since 1950. WMO puts the odds','of lasting through March near 100%.']},
 {n:3,tag:'KYIV  /  UKRAINE',h:['Russian Strike Kills','Four at Kyiv Mall'],d:['Kyiv’s military administration reported','four civilians killed at the mall.']},
];
const support=[
 {n:4,h:['India Clears Lower-House','Expansion'],d:['Up to 850 seats. The amendment still','needs state ratification.']},
 {n:5,h:['Gaza Flooding Affects','4,902 Families'],d:['The Winter Emergency Committee reported','damage at 67 displacement sites.']},
 {n:6,h:['Nepal Declares 3,915','Missing People Dead'],d:['Missing since August’s floods. Families','can now seek death certificates.']},
 {n:7,h:['1,725+ Flee Congo','Into Burundi'],d:['The IRC counted arrivals since Nov. 30.','Most were children.']},
 {n:8,h:['Brazil Enacts Security','Amendment'],d:['Federal and state agencies get a common','framework. Implementation comes next.']},
 {n:9,h:['U.S. Senate Questions','Nvidia Chief on Chips'],d:['A tiny chip. A big export question. Jensen','Huang testified on U.S. controls.']},
 {n:10,h:['U.S. Jobless Claims','Fall to 181,000'],d:['Initial claims fell by 10,000.','That’s a weekly reading.']},
 {n:11,h:['Europa Clipper Swings','Past Earth'],d:['Gravity did the steering. The probe','is headed to Jupiter.']},
 {n:12,h:['M5.3 Quake Off','Queensland'],d:['Geoscience Australia recorded a shallow','offshore quake near Mackay.']},
 {n:13,h:['Haiti Confirms Key','Sites Retaken'],d:['Thursday’s confirmation covered a power','plant and Coast Guard headquarters.']},
];
const shorts=[
 ['Riyadh','Missile debris injures four, Saudi Civil Defense says.'],
 ['EU','Commission cites Meta in preliminary scam-ad findings.'],
 ['France and Denmark','Agree a framework on nuclear deterrence.'],
 ['Darfur','Drone strike damages aid workers’ lodging in Nyala.'],
 ['Markets','Bitcoin falls to a two-year low.'],
 ['World chess','Game 8 drawn. Sindarov leads 5–3.'],
];
const pictos=[
 'M1 1l4 4m2 2 3 3M1 8h3m4-5v3m3-5v2M5 10v2',
 'M1 2h11v9H1zM1 4h11M4 7h5m-5 2h2',
 'M1 4l3-2 4 5 4-2m-11 4 3 2 4-5 4 2',
 'M1 6l6-4 5 4M2 6v5h9V6M5 11V8h3v3',
 'M1 2l4 4 3-1 4 6m-4-1 4 1v-4',
 'M3 2v4m3-4v4m3-4v4M2 2h8v4L8 8v3H4V8L2 6zM2 12h8',
];
const loc={
 1:{lon:117.20,lat:39.12,dx:11,dy:-12},
 2:{lon:-142,lat:0,dx:0,dy:12},
 3:{lon:30.52,lat:50.45,dx:-5,dy:-13},
 4:{lon:77.21,lat:28.61,dx:-10,dy:15},
 5:{lon:34.46,lat:31.50,dx:-15,dy:5},
 6:{lon:85.20,lat:27.94,dx:13,dy:-10},
 7:{lon:29.16,lat:-3.31,dx:14,dy:10},
 8:{lon:-47.88,lat:-15.79,dx:13,dy:12},
 9:{lon:-77.04,lat:38.91,dx:15,dy:-8},
 11:{lon:-25,lat:12,dx:-13,dy:-9},
 12:{lon:149.3496,lat:-20.6352,dx:15,dy:9},
 13:{lon:-72.40,lat:18.54,dx:-9,dy:10},
};
const def=`<defs>
 <pattern id="engrave" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 .5H4" stroke="#243d36" stroke-opacity=".13" stroke-width=".65"/><path d="M1 3h1" stroke="#fff5d8" stroke-opacity=".65" stroke-width=".8"/></pattern>
 <linearGradient id="heat"><stop stop-color="#335b56"/><stop offset=".55" stop-color="#b36649"/><stop offset="1" stop-color="#dd8b53"/></linearGradient>
</defs>`;
const S=`<style>
svg { font-family: Arial, sans-serif; color:${ink}; }
text { fill:${ink}; }
.mast { font: bold 66px Georgia, serif; letter-spacing:-3.7px; }
.mast-slash { font: bold 64px Georgia, serif; fill:${red}; }
.edition { font-size:13px; font-weight:700; letter-spacing:2.3px; fill:${red}; }
.date { font: bold 32px 'Arial Narrow', Arial, sans-serif; letter-spacing:.25px; }
.slug { font-size:10.7px; font-weight:700; letter-spacing:1.15px; fill:${red}; }
.cover { font: bold 51px Arial, sans-serif; letter-spacing:-2.4px; }
.lead { font: bold 32px Arial, sans-serif; letter-spacing:-1.05px; }
.cover-deck { font-size:16.8px; }
.lead-deck { font-size:15.7px; }
.support { font: bold 26px Arial, sans-serif; letter-spacing:-.55px; }
.deck { font-size:14px; }
.footer-title { font: bold 24px 'Arial Narrow', Arial, sans-serif; letter-spacing:.85px; }
.footer-copy { font-size:14px; }
.brief-lead { fill:${ink}; font-weight:bold; }
.map-tag { font: bold 11px Arial, sans-serif; }
.n { fill:${paper}; font: bold 10.6px Arial, sans-serif; }
.art-label { font: bold 9px Arial,sans-serif; letter-spacing:.24px; }
.chart-number { font: bold 16px Arial,sans-serif; fill:${red}; }
.art-label[fill="${ink}"] {fill:${ink};}
.art-label[fill="${red}"] {fill:${red};}
</style>`;

const lines=(x,y,text,cls,step,edge,from)=>text.map((s,i)=>txt(x,y+i*step,s,cls,`data-right="${edge}" data-floor="${from}"`)).join('');
function badge(x,y,n,compact=false){
 const size=compact?8:9.5;
 return c(x,y,size,red,`stroke="${paper}" stroke-width="${compact?.8:0}"`)+txt(x,y+3.6,n,'n','text-anchor="middle"');
}
function sourceTag(x,y,n,tag){
 return badge(x+9,y-3,n)+txt(x+26,y,tag,'slug');
}
function renderLeads(){
 const [a,b,d]=leads;
 return `<g data-story="1">${frame(26,115,564,203,564,203,train(),1)}${sourceTag(31,338,1,a.tag)}${lines(26,379,a.h,'cover',43,590,434)}${lines(29,444,a.d,'cover-deck',18,590,450)}</g>`+
 l(601,114,601,449,rules,1)+
 [b,d].map((s,i)=>{
   const y=115+169*i;
   return `<g data-story="${s.n}">${frame(612,y,386,56,392,57,i===0?pacific(pacificLand):kyiv(),s.n)}${sourceTag(614,y+70,s.n,s.tag)}${lines(612,y+99,s.h,'lead',29,998,y+136)}${lines(614,y+145,s.d,'lead-deck',15,998,y+165)}</g>`;
 }).join('')+l(612,280,998,280,rules,1);
}
function renderSupporting(){
 return l(512,463,512,846,rules,1)+support.map(({n,h,d},i)=>{
  const row=i%5,x=i<5?26:524,y=463+77*row;
  const start=x+129;
  const tx=lines(start,y+19.5,h,'support',23,x+474,y+49);
  const de=lines(start+1,y+56.5,d,'deck',14,x+474,y+74.5);
  return `<g data-story="${n}">${frame(x,y+2,119,69,126,73,scenes[i](),n)}${badge(x+10,y+12,n,true)}${tx}${de}</g>`+(row<4?l(x,y+75,x+474,y+75,rules,.8):'');
 }).join('');
}
function renderMap(){
 const project=(lon,lat)=>[237+lon*1.178,73-lat*.795];
 const darkGreen='#355c51';
 let world=r(0,0,474,122,'#e8e6cf')+r(0,0,474,122,'url(#engrave)');
 world+=times(5,i=>l(25,10+i*24,450,10+i*24,'#c3cbb4',.6,'stroke-dasharray="2 3"'));
 world+=p(coast(project),'#aebca2','#6e8775',.68,'fill-rule="evenodd"');
 const [bandX,bandY]=project(-175,0),[bandEnd]=project(-96,0);
 world+=r(bandX,bandY-2.8,bandEnd-bandX,5.6,'url(#heat)','rx="2.8" opacity=".86"');
 const [crossX,crossY]=project(29.16,-3.31);
 world+=p(`M${crossX-5} ${crossY-5}l5 5 3.6 2.7m-.5-3.7 .5 3.7-3.8-.1`,'none',red,1.35);
 world+=Object.entries(loc).map(([id,{lon,lat,dx,dy}])=>{
  const [x,y]=project(lon,lat);
  return `<g data-marker="${id}">${l(x,y,x+dx,y+dy,darkGreen,1.05)}${c(x,y,1.7,darkGreen,`stroke="${paper}" stroke-width=".58"`)}${badge(x+dx,y+dy,id,true)}</g>`;
 }).join('');
 world+=`<g data-marker="10">${p('M122 45L106 32H21','none',darkGreen,1.05)}${r(7,14,112,19,paper,'rx="3"')}${badge(16,23.5,10,true)}${txt(28,27,'U.S. nationwide','map-tag')}</g>`;
 return world;
}
function footer(){
 return l(512,859,512,1006,rules,1)+txt(26,879,'THE DAY ON THE MAP','footer-title')+txt(524,879,'ALSO ON 3 DECEMBER','footer-title')+
 group('translate(26 886)',renderMap())+shorts.map(([key,msg],i)=>{
  const y=904+i*19;
  return `<g data-brief="${i+1}">${group(`translate(525 ${y-11})`,p(pictos[i],'none',red,1.05))}<text x="547" y="${y}" class="footer-copy" data-right="998" data-floor="${y+4}"><tspan class="brief-lead">${key}</tspan><tspan> — ${msg}</tspan></text></g>`+(i===5?'':l(524,y+5,998,y+5,rules,.6));
 }).join('');
}

export function editorial(){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" role="img" aria-label="World Brief, Thursday 3 December 2026">${def}${S}${r(0,0,1024,1024,paper)}
 ${l(26,18,998,18,ink,3)}<g aria-label="WORLD / BRIEF">${txt(26,82,'WORLD','mast')}${txt(288,81,'/','mast-slash')}${txt(323,82,'BRIEF','mast')}</g>
 ${txt(998,45,'THE ILLUSTRATED DAILY','edition','text-anchor="end"')}${txt(998,80,'THURSDAY 3 DECEMBER 2026','date','text-anchor="end" data-right="998" data-floor="88"')}
 ${l(26,101,998,101,ink,2.3)}${l(26,106,998,106,rules,.8)}
 ${renderLeads()}${l(26,454,998,454,ink,2)}${renderSupporting()}${l(26,851,998,851,ink,2.4)}${footer()}${l(26,1011,998,1011,ink,1.65)}
 </svg>`;
}
