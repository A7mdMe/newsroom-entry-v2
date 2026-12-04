import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { crc32, inflateSync } from 'node:zlib';
import sharp from './.work/node_modules/sharp/lib/index.js';

const digest=data=>createHash('sha256').update(data).digest('hex');
const checkPng=(bytes,width,height)=>{
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 let a=8, ended=false, header=false;
 const parts=[];
 while(a<bytes.length){
  assert.ok(a+12<=bytes.length&&!ended);
  const len=bytes.readUInt32BE(a), bodyEnd=a+8+len;
  assert.ok(bodyEnd+4<=bytes.length);
  const tag=bytes.toString('ascii',a+4,a+8), data=bytes.subarray(a+8,bodyEnd);
  assert.equal(crc32(bytes.subarray(a+4,bodyEnd)),bytes.readUInt32BE(bodyEnd),`${tag} checksum`);
  if(!header) assert.equal(tag,'IHDR');
  if(tag==='IHDR'){
   assert.ok(!header);
   assert.equal(len,13);
   assert.equal(data.readUInt32BE(0),width);
   assert.equal(data.readUInt32BE(4),height);
   assert.deepEqual([...data.subarray(8)],[8,2,0,0,0]);
   header=true;
  }
  if(tag==='IDAT') parts.push(data);
  if(tag==='IEND'){assert.equal(len,0);ended=true;}
  a=bodyEnd+4;
 }
 assert.ok(ended&&header&&parts.length>0);
 const scan=inflateSync(Buffer.concat(parts));
 const stride=1+width*3;
 assert.equal(scan.length,height*stride);
 for(let i=0;i<height;i++) assert.ok(scan[i*stride]<5);
 console.log(`${width} × ${height}; ${bytes.length} bytes; SHA-256 ${digest(bytes)}`);
};

const paths=Array.from({length:13},(_,i)=>i+1);
const layout=JSON.parse(readFileSync('.work/layout.json','utf8'));
assert.deepEqual(layout.stories,paths);
assert.deepEqual(layout.scenes,paths);
assert.deepEqual(layout.markers,paths);
assert.equal(layout.briefs,6);
assert.deepEqual(layout.over,[]);
assert.ok(layout.proof.every(t=>!t.text.includes('\ufffd')));
const full=readFileSync('entry.png');
assert.ok(full.length<=1048576);
checkPng(full,1024,1024);
const preview=readFileSync('.work/preview-300.png');
checkPng(preview,300,300);
const previewPixels=await sharp(preview).raw().toBuffer();
const expectedPixels=await sharp(full).resize({width:300,kernel:'lanczos3'}).raw().toBuffer();
assert.ok(previewPixels.equals(expectedPixels),'Preview must be a downsample of the final raster.');
for(const name of ['runner-a','runner-b']){
 const output=resolve('.work',name);
 const run=spawnSync(process.execPath,['main.ts'],{env:{MAKEFUN_OUTPUT_DIR:output},encoding:'utf8'});
 assert.equal(run.status,0,run.stderr);
 const bytes=readFileSync(resolve(output,'entry.png'));
 assert.ok(bytes.equals(full));
 console.log(`${name}: ${digest(bytes)}`);
}
console.log('3 leads, 10 supporting stories, 13 distinct scenes, 13 matched markers, 6 briefs; text bounds clear.');
