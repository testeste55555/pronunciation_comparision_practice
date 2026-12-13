import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
const read=path=>readFile(new URL('../site/'+path,import.meta.url));
import {anatomy,glb,projection,raster,lipGuide} from '../site/assets/articulation.js';
function check(anatomy,glb) {
let count=0;
for (const cut of [true,false])for(const sound of ["a","i","u","e","o","ta","chi","tsu","hi","ma","shi","fu","ra"])for(const phase of [0,.25,.5,.75,1]){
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
test('130 configurations have closed oriented meshes and valid GLB bounds',()=>{
  assert.equal(check(anatomy,glb),130);
});
test('26 published models match generated geometry and render',async()=>{
  for(const sound of ["a","i","u","e","o","ta","chi","tsu","hi","ma","shi","fu","ra"])for(const cut of [true,false]){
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

test('ふ has an open central slit in both meshes and the guide follows its projection',()=>{
  for(const preview of [false,true])for(const cut of [true,false]){
    const group=anatomy('fu',.5,cut,preview);
    const lips=group.filter(m=>m.part==='lip');
    const heights=({p})=>{
      const y=[];
      for(let j=0;j<p.length;j+=3)if(Math.abs(p[j+2])<4)y.push(p[j+1]);
      assert.ok(y.length>10);
      return y;
    };
    const gap=Math.min(...heights(lips[0]))-Math.max(...heights(lips[1]));
    assert.ok(gap>2.4&&gap<3.4);
    const w=360,h=280;
    for(const [yaw,pitch,focus,onlyLips] of cut?[[-.17,.025,[39,-8,0,125]]]:
       [[-1.29,.04,[38,-8,0,118]],[-Math.PI/2,0,[36,-8,0,116]],[-Math.PI/2,0,[-9,-1,0,58],true]]){
      const cam=projection(w,h,yaw,pitch,1,focus);
      const meshes=onlyLips?lips:group;
      const buf=new Uint8ClampedArray(w*h*4);
      const ids=raster(meshes,cam,w,h,buf,preview);
      const before=buf.slice();
      lipGuide(meshes,cam,ids,w,h,buf,0,cut,yaw,pitch);
      assert.deepEqual(buf,before);
      lipGuide(meshes,cam,ids,w,h,buf,.5,cut,yaw,pitch);
      let area=0;
      for(let i=0;i<ids.length;i++){
        if(buf[i*4]===before[i*4])continue;
        if(!cut)assert.notEqual(meshes[ids[i]-1]?.part,'lip');
        area++;
      }
      assert.ok(area>30,'visible gap in '+[preview,cut,yaw,onlyLips]);
    }
  }
});

test('vowels differ, ま closes both lips and lowers the velum, and ち・つ release before the vowel',()=>{
  for(const preview of [true,false]){
    const pose=(id,phase=.5)=>anatomy(id,phase,true,preview);
    const gap=g=>{
      const [upper,lower]=g.filter(m=>m.part==='lip')
        .map(m=>m.p.filter((v,i,p)=>i%3===1&&Math.abs(p[i+1])<.2));
      return Math.min(...upper)-Math.max(...lower);
    };
    const [a,i,u,e,o]=['a','i','u','e','o'].map(id=>pose(id));
    assert.ok(gap(a)>gap(e)&&gap(e)>gap(i)&&gap(o)>gap(u));
    const tongue=g=>g.find(m=>m.part==='tongue').p;
    assert.equal(new Set([a,i,u,e,o].map(g=>Math.max(...tongue(g).filter((v,i)=>i%3===1)))).size,5);
    const ma=pose('ma');
    const uvula=g=>Math.min(...g.find(m=>m.name==='口蓋垂').p.filter((v,i)=>i%3===1));
    assert.ok(Math.abs(gap(ma))<.001&&uvula(ma)<uvula(a)-5);
    const clearance=g=>{
      const edge=(part,select)=>{
        const {p,cap}=g.find(m=>m.part===part),points=[];
        for(let k=0;k<cap.length;k+=6){
          const j=3*cap[k],other=3*cap[k+1];
          points.push([p[j],select(p[j+1],p[other+1])]);
        }
        return points;
      };
      const roof=edge('roof',Math.min);
      return Math.min(...edge('tongue',Math.max).filter(([x])=>x<45).map(([x,y])=>{
        const k=roof.findIndex(p=>p[0]>=x);
        const [x0,y0]=roof[k-1],[x1,y1]=roof[k];
        return y0+(x-x0)*(y1-y0)/(x1-x0)-y;
      }));
    };
    for(const id of ['ta','chi','tsu'])assert.ok(Math.abs(clearance(pose(id)))<.15,id);
    for(const id of ['chi','tsu']){
      const narrow=clearance(pose(id,.7));
      assert.ok(narrow>.5&&narrow<clearance(pose(id,1)),id);
    }
    assert.ok(clearance(pose('hi'))>.5&&clearance(pose('hi'))<clearance(i));
    for(const [id,vowel] of Object.entries({ma:a,ta:a,chi:i,tsu:u,hi:i}))assert.deepEqual(tongue(pose(id,1)),tongue(vowel));
  }
});
