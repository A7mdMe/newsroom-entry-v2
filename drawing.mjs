export const paper='#f7eedb', ink='#182b28', red='#a33228', green='#214b3e';
export const navy='#294346', pale='#d9dfcb', rust='#b75942', sand='#dbc49c', water='#9ebbb3', milk='#fff5df';
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const r=(x,y,w,h,f,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
export const c=(x,y,rad,f,more='')=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${more}/>`;
export const p=(d,f='none',s='none',w=1,more='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const l=(x,y,u,v,s=ink,w=1,more='')=>p(`M${x} ${y}L${u} ${v}`,'none',s,w,more);
export const txt=(x,y,str,cl,more='')=>`<text x="${x}" y="${y}" class="${cl}" ${more}>${esc(str)}</text>`;
export const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export const group=(trans,body,more='')=>`<g transform="${trans}" ${more}>${body}</g>`;
export const frame=(x,y,w,h,vw,vh,body,number)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" overflow="hidden" aria-label="Story ${number} illustration" data-scene="${number}">${body}</svg>`;
export const label=(x,y,s,f=ink,a='start')=>txt(x,y,s,'art-label',`fill="${f}" text-anchor="${a}"`);

function gantry(x,y,s){
 return group(`translate(${x} ${y}) scale(${s})`,
 p('M0 61L13 12L40 15L48 61 M5 47H47 M10 26L43 50 M42 27L8 50','none',navy,3)+
 p('M-25 20L14 11L29-6L40 15L92 22L92 26L-25 26Z',rust,navy,1.7)+
 p('M-20 22L13 23L29-6L38 23H85 M28-5V-13','none',navy,1.2)+l(70,26,70,47,navy,1.2)+p('M66 47h8v5h-8z',navy)+r(-2,61,55,4,navy));
}
export function train(){
 let out=r(0,0,564,203,'#e9d8b6')+r(0,0,564,203,'url(#engrave)');
 out+=c(460,57,41,'#c36e51')+ p('M0 87Q40 70 94 80T187 83T278 86Q323 70 366 82T463 77T564 81V116H0Z','#cabc99');
 out+=times(8,i=>l(343+i*8,41+i*3,380+i*10,41+i*3,'#f4e8cc',1.1));
 out+=r(0,99,564,72,'#88a79a')+r(0,104,564,60,'url(#engrave)');
 out+=p('M239 105L265 95H535L564 102V112H265Z','#617a6a');
 out+=times(22,i=>{const x=258+i*14;return r(x,89+(i%3)*4,13,8,[sand,rust,green,'#a98d64'][i%4])+l(x+3,91+(i%3)*4,x+3,95+(i%3)*4,'#f0d6a7',.7);});
 out+=gantry(286,49,.74)+gantry(346,38,.91)+gantry(424,42,.87)+gantry(497,47,.81);
 out+=times(32,i=>{const y=112+(i*7%49),x=236+(i*73%304);return l(x,y,x+10+(i*13%37),y,i%3?'#e4ddbf':'#456e65',.7+(i%3)*.32);});
 out+=p('M0 110L165 107L263 127L564 199V203H0Z','#a88e67')+p('M0 134L171 114L222 124L348 203H0Z','#635f49')+p('M0 151L173 119L206 126L286 203H0Z','#998564');
 out+=times(13,i=>{const v=(i/12)**1.45,y=121+v*91;return l(165-v*180,y,212+v*165,y-3,ink,1+v*4);});
 out+=p('M155 118L3 203H25L163 119Z M195 117L282 203H304L201 117Z',ink)+p('M156 118L10 200 M197 118L290 200','none','#e7cf9b',2);
 out+=p('M115 76L275 91L293 105L289 135L162 166L105 148Z','#1b352d',ink,2);
 out+=p('M128 51L277 86Q289 89 294 102L282 106L133 82Z','#a4a183',ink,2);
 out+=p('M138 59L275 89Q288 93 289 103L286 132L144 169Z','#2d5946',ink,2.2);
 out+=p('M144 114L288 109L288 114L143 125Z','#d8b56a');
 out+=times(7,i=>{const x=157+i*17,y=72+i*3.9;return p(`M${x} ${y}l${14-i*.55} ${2+i*.05}v${13-i*.95}l${-14+i*.55} ${-.5-i*.29}z`,'#203630','#a4ab8c',1);});
 out+=p('M39 88Q44 55 77 48Q108 41 136 53Q152 62 154 79L153 155Q153 174 132 182L59 183Q30 174 30 157Z',green,ink,3);
 out+=p('M35 87Q43 50 78 47Q115 41 136 53Q149 59 153 76L141 79Q134 58 102 57Q64 54 49 88Z','#829272',ink,1.6);
 out+=p('M48 92Q50 74 68 69L128 69Q140 73 143 91L143 106L45 106Z','#142e29','#b4ae83',2);
 out+=p('M51 88L69 74H95L93 100H49Z M102 74H124Q135 77 138 91V100H100Z','#729a90');
 out+=p('M55 96L76 76 M70 99L94 78 M105 97L127 76','none','#aac5b4',1.4);
 out+=p('M33 118Q92 125 153 115V124Q92 135 32 126Z','#d5ae66');
 out+=p('M33 150Q88 162 153 145L150 168L135 179L58 183Q34 177 30 164Z','#18372e',ink,1.7);
 out+=c(95,138,11,'#14322b')+c(95,138,7.5,'#f7dc94')+c(95,138,3.2,milk)+c(49,147,3.8,'#c57b54')+c(137,144,3.8,'#c57b54');
 out+=p('M69 173H121L129 183L116 196H72L60 186Z',ink)+r(84,173,24,12,'#63614b','rx="3"')+p('M12 195L52 184 M132 187L178 197','none','#e0c393',1.3);
 out+=r(0,0,564,203,'url(#engrave)','opacity=".38"');
 return out;
}
export function pacific(land){
 let a=r(0,0,392,57,'#bcd2c6')+r(0,0,392,57,'url(#engrave)');
 a+=p(land,'#eee1be','#55796c',.65,'fill-rule="evenodd"')+l(0,32,390,32,'#536d63',.65,'stroke-dasharray="3 3"');
 a+=p('M90 32Q137 27 175 26Q212 24 260 26L291 30L288 34Q254 40 226 38L160 36Z','url(#heat)');
 a+=p('M288 34H324L333 28','none',red,1.5)+r(331,9,53,37,paper,`rx="3" stroke="${ink}" stroke-width="1.3"`)+r(332,10,51,8,red)+l(342,7,342,13,ink,2)+l(373,7,373,13,ink,2)+label(357,28,'MAR',ink,'middle')+label(357,40,'2027',ink,'middle');
 return a;
}
export function kyiv(){
 let a=r(0,0,392,57,'#d5d6c4')+r(0,0,392,57,'url(#engrave)');
 a+=p('M0 50V32L30 22L76 21V19H98V50Z','#adad96')+p('M79 48V12L210 9L222 21L229 14L240 19L246 12L273 11L281 17L289 13L327 15L350 25V51Z','#b9ab91',ink,1.4);
 a+=p('M80 35L116 32L217 31L224 22L237 27L247 22L252 31L322 32L350 39V51H80Z','#566b63');
 a+=times(17,i=>l(85+i*15,35,85+i*15,49,'#d7cdb2',1));
 a+=p('M200 10l12 14 8-4 4 13 13-4 9 11 4-14 11 3 6-13 9 12 15-13 M215 28l-5 14 14-5-3 11 M252 30l10 11 10-8 10 16','none',ink,1.4);
 a+=p('M194 50l17-6 19 5 29-5 19 5 18-3 19 4v7H194Z','#8c8874')+r(0,51,392,6,'#aea38a');
 a+=p('M22 45V29H72V34H91L102 43V52H19V45Z',rust,ink,1.4)+p('M77 36H89L96 43H77Z','#d9e0cc',ink,1)+r(29,33,39,11,'#e7caa1')+r(19,45,80,3,red)+p('M27 27L83 21 M27 25L83 19 M37 24v2m9-3v2m9-3v2m9-3v2m9-3v2','none',ink,1.15)+c(35,51,5,ink)+c(86,51,5,ink)+c(35,51,2,sand)+c(86,51,2,sand);
 a+=p('M301 47h39m10-3h15m-23 11h36','none','#736e5c',1);
 return a;
}

const plate=(fill,body)=>r(0,0,126,73,fill)+r(0,0,126,73,'url(#engrave)')+body;
function parliament(){
 let a=p('M6 60Q6 23 45 18Q84 14 92 57L78 58Q71 34 46 36Q24 36 20 61Z','#bac5a7')+p('M17 63Q17 31 46 28Q75 27 84 62 M30 64Q31 43 49 42Q65 43 70 64 M6 63Q7 10 53 10Q96 10 100 63','none',green,1.5);
 for(const [rad,n] of [[44,10],[32,8],[20,6]]) a+=times(n,i=>{let q=Math.PI*(.09+.82*i/(n-1));return c(52+rad*Math.cos(q),62-rad*Math.sin(q),2.35,rad===44?red:green);});
 a+=r(44,56,15,11,ink)+l(8,68,113,68,green,1.1)+p('M99 18l11-7m-7 1 7-1-2 6','none',red,1.5)+label(117,34,'UP TO',red,'end')+txt(119,51,'850','chart-number','text-anchor="end"');
 return plate('#e2d5ad',a);
}
function gaza(){
 let a=r(0,39,126,34,'#8baea8')+p('M0 43Q23 41 52 45T126 44','none',navy,1.2);
 const tent=(x,y,s)=>group(`translate(${x} ${y}) scale(${s})`,p('M0 27L16 3L46 5L59 29Z','#e0d1a7',navy,1.4)+p('M0 27L16 3L29 28Z','#eaddb8',navy,1.4)+p('M12 27l5-12 5 12z',navy)+p('M29 30L59 31L46 40L17 42L0 31Z','#6a9290')+l(16,3,30,28,'#b7a880',1));
 a+=tent(66,12,.78)+tent(8,16,1.12)+times(16,i=>{let x=i*8,y=1+i*11%31;return l(x+3,y,x,y+7,'#648584',.9);})+times(10,i=>{const y=53+i*7%19,x=i*33%110;return l(x,y,x+11+i%7,y,'#dce1c9',.9);});
 return plate('#c4cfbc',a);
}
function nepal(){
 let a=p('M0 34L17 16L26 21L44 2L65 25L78 13L97 31L107 20L126 34V73H0Z','#a4b3a1')+p('M30 19L44 2L58 17L48 14L44 16L40 11Z','#e8e3c6')+p('M0 38Q22 22 45 29L79 40L110 28L126 36V73H0Z','#687d64')+p('M126 36Q64 35 73 47Q86 57 46 61Q17 65 10 73H50Q64 69 88 65Q112 61 100 50Q89 44 126 43Z','#bacfc0')+p('M126 39Q78 39 86 48Q104 60 67 64L38 73','none',navy,1.3);
 a+=p('M8 52V38L19 33L28 42V54Z M34 45l1-14 9-5 9 8-2 5 8 3v6z','#d6c693',ink,1)+p('M5 42l14-13 12 12 M33 35l11-12 8 7 M14 46v6m26-15v7','none',ink,2)+p('M7 58L22 57L29 61 M38 49l6 3 5-2','none',sand,1.2);
 return plate('#d5d4af',a);
}
function congo(){
 let a=p('M0 42Q21 31 45 43Q62 30 85 39Q110 28 126 37V73H0Z','#a8b79b')+p('M31 73L78 47L101 44L81 55L72 73Z','#e8d4a9')+p('M90 17H119V37H90Z',paper,green,1.15)+l(104,37,104,55,green,2)+p('M94 27H114m-5-4 5 4-5 4','none',red,1.6)+label(117,13,'BURUNDI',ink,'end');
 const person=(x,y,s,jacket)=>group(`translate(${x} ${y}) scale(${s})`,c(0,-24,4,ink)+p('M-4-18Q0-21 4-17L6-6H-4Z',jacket,ink,1.2)+p('M-1-6L-6 4M2-6L8 2M4-15L9-10','none',ink,2.6)+p('M-8-17l5-2v12l-6 1z',sand,ink,1));
 a+=person(25,67,1.15,green)+person(51,63,1.3,'#9e553d')+person(71,59,.88,green)+person(85,55,.67,'#8c503c');
 return plate('#d8d7ae',a);
}
function brasil(){
 let a=p('M0 59L49 45L70 56L126 44V73H0Z','#99b0a0')+p('M0 67L52 51L65 55L15 73H0Z','#b75d43')+p('M24 73L74 55L126 60V73Z','#516e63')+r(49,8,12,45,'#eae0bd',`stroke="${ink}" stroke-width="1.4"`)+r(64,10,11,43,'#c2ccad',`stroke="${ink}" stroke-width="1.4"`)+times(10,i=>l(51,13+i*3.2,59,13+i*3.2,'#6c8270',.65)+l(66,15+i*3.2,73,15+i*3.2,'#6c8270',.65));
 a+=p('M5 51Q20 27 39 51Z',milk,ink,1.4)+p('M87 50Q84 48 82 40H122Q120 47 114 50Z',milk,ink,1.4)+r(4,51,119,6,ivoryShadow)+l(4,51,123,51,ink,1.2)+l(4,57,123,57,ink,1.6);
 return plate('#d7dfc5',a);
}
const ivoryShadow='#d8d0a9';
function chips(){
 let a=p('M0 61L33 34H104L126 49V73H0Z','#929c80')+p('M8 63L40 39H99L120 53','none','#d8d9b8',1.2)+p('M27 44Q30 20 48 15 M100 44Q96 18 77 14','none',ink,2.7)+p('M44 16l12-6 M80 15l-12-6','none',ink,6)+p('M15 43H37m52 0h21','none',ink,3);
 a+=group('translate(64 52) skewX(-18)',r(-19,-13,38,25,ink,`stroke="${milk}" stroke-width="1.3"`)+r(-11,-7,22,13,'#6a9685',`stroke="${sand}"`)+times(6,i=>l(-14+i*5.5,-18,-14+i*5.5,-13,milk,1.4)+l(-14+i*5.5,12,-14+i*5.5,17,milk,1.4))+times(4,i=>l(-24,-8+i*5,-19,-8+i*5,milk,1.4)+l(19,-8+i*5,24,-8+i*5,milk,1.4)));
 return plate('#e0d2aa',a);
}
function claims(){
 const bars=[{x:23,n:191000,fill:green},{x:75,n:181000,fill:rust}];
 let a=bars.map(({x,n,fill})=>{let h=n/4600;return r(x,59-h,29,h,fill)+r(x,59-h,29,h,'url(#engrave)')+label(x+14.5,55-h,`${n/1000}K`,ink,'middle');}).join('');
 a+=p('M13 15V59H116','none',ink,1.3)+label(10,58,'0',ink,'end')+label(38,70,'PRIOR',ink,'middle')+label(90,70,'LATEST',ink,'middle');
 return plate('#ddd6b3',a);
}
function clipper(){
 let a=c(13,102,65,'#8fb4a4',`stroke="${milk}" stroke-width="2.3"`)+p('M0 42Q15 46 26 44L29 53L42 54L49 62L44 73H31L17 65L0 69Z','#bfc9a3')+p('M9 62Q48 79 81 56Q106 38 115 14m-7 4 7-4 1 8','none','#e3b979',1.5);
 a+=times(13,i=>c((i*37+3)%126,(i*11+1)%53,i%3===0?1.15:.58,'#e9dea8'));
 a+=group('translate(71 33) rotate(-24)',l(-36,0,36,0,milk,2)+r(-38,-5,29,10,'#6e9ca0',`stroke="${milk}"`)+r(9,-5,29,10,'#6e9ca0',`stroke="${milk}"`)+times(5,i=>l(-34+i*5,-5,-34+i*5,5,navy,.8)+l(13+i*5,-5,13+i*5,5,navy,.8))+r(-8,-6,16,12,sand,`stroke="${ink}"`)+p('M-8-8q9 8 16 0l-3-5h-10z',milk,ink,.8)+l(0,-8,0,-17,milk,1));
 return plate(navy,a);
}
function quake(){
 let a=p('M0 0H39L45 9L51 12L51 24L57 28L61 37L74 43L72 50L84 58L92 73H0Z','#d1c69b',green,1.7)+p('M0 47L16 39L38 47L50 43L62 52L65 62L53 73H0Z','#bbc29b')+p('M61 26l4 3-2 4m8 5 2-3 4 2','none',green,1.2)+c(70,47,2,green);
 a+=c(84,36,11,'none',`stroke="${red}" stroke-width="1" opacity=".75"`)+c(84,36,6,'none',`stroke="${red}" stroke-width="1.3"`)+c(84,36,2.5,red)+p('M80 15H88l3-3 3 8 4-13 4 12 3-4h13','none',red,1.3)+label(59,59,'MACKAY',ink,'end');
 return plate('#a9c4b8',a);
}
function haiti(){
 let a=p('M0 30L18 20L31 23L57 11L75 23L100 18L126 27V46H0Z','#a6b39b')+p('M0 45L70 42L126 54V73H0Z','#89ada1')+p('M0 43L70 41L111 48L83 53L53 49L0 52Z','#d2bd8b')+p('M9 42V29L24 23V29L37 23V29L49 25V43Z',sand,ink,1.3)+p('M40 28V8H47V27 M15 33v5m9-5v5m8-5v5','none',ink,2)+p('M52 41V34H68V41 M54 34L60 28L70 34Z','#ebddad',ink,1.2)+p('M68 46L86 58L113 58V63H84L64 49Z','#8c7858',ink,1.2)+p('M92 48h8v5h13l-3 5H93l-6-5h5z',milk,ink,1.25)+p('M105 51l4 2 M30 59H53m-13 7h25m43 3h15','none',milk,1.15);
 return plate('#e0d5ad',a);
}
export const scenes=[parliament,gaza,nepal,congo,brasil,chips,claims,clipper,quake,haiti];
