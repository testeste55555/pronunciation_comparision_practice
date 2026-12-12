import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
const read=path=>readFile(new URL('../site/'+path,import.meta.url));
import {anatomy,glb,projection,raster} from '../site/assets/articulation.js';
function check(anatomy,glb) {
let count=0;
for (const cut of [true,false])for(const sound of ['shi','fu','ra'])for(const phase of [0,.25,.5,.75,1]){
 const meshes=anatomy(sound,phase,cut);
 for(const {name,p,norm,idx,cap} of meshes) {
  const edges=new Map(),fail=msg=>{throw Error([cut,sound,phase,name,msg].join(' '))};
  if(!p.every(Number.isFinite)||!norm.every(Number.isFinite))fail('non-finite');
  for(let j=0;j<norm.length;j+=3)if(Math.abs(Math.hypot(...norm.subarray(j,j+3))-1)>.0001)fail('normal');
  for(const f of [idx,cap])for(let i=0;i<f.length;i+=3){
    const a=f[i],b=f[i+1],c=f[i+2];
    if(Math.max(a,b,c)>=p.length/3)fail('index');
    const dx=d=>p[3*b+d]-p[3*a+d],dy=d=>p[3*c+d]-p[3*a+d];
    if([0,1,2].every(d=>Math.abs(dx(d)*dy((d+1)%3)-dx((d+1)%3)*dy(d))<1e-9))fail('degenerate');
    for(const [s,t] of [[a,b],[b,c],[c,a]]){
      const id=s*65536+t;if(edges.has(id))fail('duplicate');edges.set(id,true);
    }
  }
  for(const id of edges.keys())if(!edges.has((id%65536)*65536+Math.floor(id/65536)))fail('open sweep');
 }
 const bytes=glb(meshes),v=new DataView(bytes.buffer),len=v.getUint32(12,true);
 if(v.getUint32(0,true)!==0x46546c67||v.getUint32(8,true)!==bytes.length||v.getUint32(20+len,true)+len+28!==bytes.length)throw Error('header');
 let json='';for(let i=0;i<len;i++)json+=String.fromCharCode(bytes[20+i]);
 const doc=JSON.parse(json);if(doc.nodes.length!==meshes.length||doc.bufferViews.some(a=>a.byteOffset%4||a.byteOffset+a.byteLength>doc.buffers[0].byteLength))throw Error('data');
 count++;
}
return count;
}
test('30 configurations have closed oriented meshes and valid GLB bounds',()=>{
  assert.equal(check(anatomy,glb),30);
});
test('Six published models match generated geometry and render',async()=>{
  for(const sound of ['shi','fu','ra'])for(const cut of [true,false]){
    const bytes=await read('models/'+sound+(cut?'-section':'')+'.glb');
    const meshes=anatomy(sound,.5,cut),out=glb(meshes);
    assert.equal(bytes.length,out.length);
    const offset=bytes.readUInt32LE(12)+28;
    const json=JSON.parse(bytes.subarray(20,offset-8).toString());
    const produced=JSON.parse(Buffer.from(out.subarray(20,offset-8)).toString());
    assert.deepEqual(produced,json);
    for(const v of json.bufferViews){
      const off=offset+v.byteOffset;
      if(v.target===34963)assert.ok(bytes.subarray(off,off+v.byteLength).equals(out.subarray(off,off+v.byteLength)));
      else for(let j=off;j<off+v.byteLength;j+=4)assert.ok(Math.abs(bytes.readFloatLE(j)-new DataView(out.buffer).getFloat32(j,true))<1e-5);
    }
    const ids=raster(meshes,projection(300,240,-.3,.16,1),300,240,new Uint8ClampedArray(300*240*4));
    assert.ok(ids.filter(x=>x>0).length>9000);
  }
});
