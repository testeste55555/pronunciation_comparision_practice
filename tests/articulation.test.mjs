import {createHash} from 'node:crypto';
import {kana,order,asKatakana} from '../site/assets/kana.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
const read=path=>readFile(new URL('../site/'+path,import.meta.url));
import {anatomy,glb,projection,raster,lipGuide} from '../site/assets/articulation.js';
function check(anatomy,glb) {
let count=0;
for (const cut of [true,false])for(const sound of order)for(const preview of [false,true])
for(const phase of kana[sound].affricate?[0,.25,.5,.7,.75,1]:[0,.25,.5,.75,1]){
 const meshes=anatomy(sound,phase,cut,preview);
 if(!['chi','tsu'].includes(sound))assert.deepEqual(insideTeeth(meshes),[],[sound,cut,phase,preview].join(' '));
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
test('2864 configurations have closed oriented meshes and valid GLB bounds',()=>{
  assert.equal(check(anatomy,glb),2864);
});
test('278 published models match generated geometry and render',async()=>{
  for(const sound of order)for(const cut of [true,false]){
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
        assert.notEqual(meshes[ids[i]-1]?.part,'lip');
        area++;
      }
      if(!cut)assert.ok(area>30,'visible gap in '+[preview,cut,yaw,onlyLips]);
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


// Shoot a vertical ray from each candidate tongue vertex. This checks sampled
// penetration, not complete triangle/triangle intersection or tissue mechanics.
function insideTeeth(group){
 const p=group.find(m=>m.part==='tongue').p,hits=[];
 for(const {p:q,idx,name} of group.filter(m=>m.part==='teeth')){
   const bounds=[0,1,2].map(axis=>{const v=q.filter((_,i)=>i%3===axis);return [Math.min(...v),Math.max(...v)]});
   for(let j=0;j<p.length;j+=3){
     if(bounds.some(([lo,hi],d)=>p[j+d]<=lo||p[j+d]>=hi))continue;
     let n=0;
     for(let k=0;k<idx.length;k+=3){
       const a=idx[k]*3,b=idx[k+1]*3,c=idx[k+2]*3;
       const dx=q[b]-q[a],dz=q[b+2]-q[a+2],ex=q[c]-q[a],ez=q[c+2]-q[a+2],det=dx*ez-ex*dz;
       if(Math.abs(det)<1e-9)continue;
       const x=p[j]-q[a],z=p[j+2]-q[a+2],u=(x*ez-z*ex)/det,v=(dx*z-dz*x)/det;
       if(u>=0&&v>=0&&u+v<=1&&q[a+1]+u*(q[b+1]-q[a+1])+v*(q[c+1]-q[a+1])>p[j+1])n++;
     }
     if(n%2)hits.push([name,...p.subarray(j,j+3)]);
   }
 }
 return hits;
}
test('tongue samples clear dental solids and the upper arch stays fixed',()=>{
 for(const preview of [false,true])for(const cut of [false,true]){
   const fixed=g=>g.filter(m=>m.part==='roof'||m.name.startsWith('上歯')).map(m=>m.p);
   const ref=fixed(anatomy('chi',.5,cut,preview));
   for(const id of ['chi','tsu'])for(let i=0;i<=20;i++){
     const group=anatomy(id,i/20,cut,preview);
     assert.deepEqual(fixed(group),ref);
     assert.deepEqual(insideTeeth(group),[],[id,cut,preview,i].join(' '));
   }
 }
});
test('front rendering without guide preserves the central slit, seal and vowel opening',()=>{
 for(const preview of [false,true])for(const [w,h] of [[360,280],[820,448],[1280,600]]){
   function gap(id){
     const mesh=anatomy(id,.5,false,preview).filter(m=>m.part==='lip');
     const cam=projection(w,h,-Math.PI/2,0,1,[-9,-1,0,58]);
     const ids=raster(mesh,cam,w,h,new Uint8ClampedArray(4*w*h),preview);
     const column=ids.filter((_,i)=>i%w===w/2);
     const top=column.lastIndexOf(1),bottom=column.indexOf(2);
     assert.ok(top>0&&bottom>top);
     return bottom-top-1;
   }
   assert.equal(gap('ma'),0);assert.ok(gap('fu')>8);assert.ok(gap('o')>gap('u'));
 }
});

test('the comparison view separates midline closure and release without a marker',()=>{
 for(const [id,x] of [['chi',19],['tsu',11.5]])for(const quick of [false,true]){
   const w=420,h=280,cam=projection(w,h,0,0,1,[19,5,0,58]);
   const col=Math.round(cam.point(x,0,0)[0]);
   const separation=phase=>{
     const meshes=anatomy(id,phase,true,quick).filter(m=>['tongue','teeth','roof'].includes(m.part));
     const buf=new Uint8ClampedArray(4*w*h);
     raster(meshes,cam,w,h,buf,quick);
     // Count the dark band between the light hard palate and the red cut.
     let upper=-1;
     for(let y=0;y<h;y++){
       const j=4*(w*y+col);
       if(buf[j]>180&&buf[j+1]>120)upper=y;
       if(upper>=0&&buf[j]>105&&buf[j+1]<100)return y-upper-1;
     }
     throw Error('missing cut');
   };
   assert.ok(separation(.5)<=3,id+' closure');
   assert.ok(separation(.7)>6,id+' release');
 }
});

test('kana coverage, unique scripts and verifiable example words',async()=>{
  assert.equal(order.length,139);
  assert.deepEqual([0,1,2,3,4].map(i=>order.filter(id=>kana[id].group===i).length),[46,25,33,3,32]);
  assert.equal(new Set(order.map(id=>asKatakana(kana[id].label))).size,139);
  assert.equal(order.map(id=>kana[id].label).join(''),'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽきゃきゅきょしゃしゅしょちゃちゅちょにゃにゅにょひゃひゅひょみゃみゅみょりゃりゅりょぎゃぎゅぎょじゃじゅじょびゃびゅびょぴゃぴゅぴょっーゔしぇじぇちぇつぁつぇつぉてぃでぃふぁふぃふぇふぉでゅいぇうぃうぇうぉくぁくぃくぇくぉぐぁつぃとぅどぅゔぁゔぃゔぇゔぉてゅふゅゔゅ');
  const ledger=(await read('../sources/WORDS.md')).toString().split('\n');
  assert.equal(order.filter(id=>kana[id].recorded).length,101);
  for(const id of order){
    const {label,word,recorded}=kana[id];
    assert.ok(word.includes(label),id);
    const path='assets/audio/public/'+id+'.mp3';
    const evidence=ledger.filter(s=>s.includes('site/'+path+')'));
    assert.equal(evidence.length,Number(recorded),id);
    if(recorded){
      const bytes=await read(path);
      assert.ok(bytes.length>1000,id);
      const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
      assert.ok(evidence[0].includes(sha),id+' changed recording');
    }
  }
});
const minimum=g=>{
 let edge=(part,select)=>{const {p,cap}=g.find(m=>m.part===part),points=[];for(let k=0;k<cap.length;k+=6){const j=3*cap[k],other=3*cap[k+1];points.push([p[j],select(p[j+1],p[other+1])])}return points};
 const roof=edge('roof',Math.min).concat(edge('soft',Math.min));
 let d=edge('tongue',Math.max).filter(([x])=>x<68).map(([x,y])=>{const k=roof.findIndex(p=>p[0]>=x);const [x0,y0]=roof[k-1],[x1,y1]=roof[k];return [x,y0+(x-x0)*(y1-y0)/(x1-x0)-y]});return d.sort((a,b)=>a[1]-b[1])[0]};
test('oral targets, nasal route, release and context-dependent holds',()=>{
 for(const preview of [false,true]){
  const pose=(id,t=.5)=>anatomy(id,t,true,preview);
  const fixed=g=>g.filter(m=>m.part==='roof'||m.name.startsWith('上歯')).map(m=>m.p);
  const ref=fixed(pose('a'));
  const uvula=g=>Math.min(...g.find(m=>m.name==='口蓋垂').p.filter((_,j)=>j%3===1));
  const lipGap=g=>{
    const [a,b]=g.filter(m=>m.part==='lip').map(m=>m.p.filter((_,j,p)=>j%3===1&&Math.abs(p[j+1])<.2));
    return Math.min(...a)-Math.max(...b);
  };
  const tongue=g=>g.find(m=>m.part==='tongue').p;
  for(const id of order){
    const {type,v,affricate,nasal,back}=kana[id];
    const g=pose(id),[x,gap]=minimum(g);
    assert.deepEqual(fixed(g),ref,id);
    assert.equal(uvula(g)<uvula(pose('a'))-5,nasal,id+' velum');
    assert.equal(Math.abs(lipGap(g))<.01,['b','p','B','m'].includes(type),id+' seal');
    if(affricate||back||['t','d','Q','n','ny','r'].includes(type)){
      assert.ok(Math.abs(gap)<.16,id+' pressure-free closure '+gap);
      if(back)assert.ok(x>38,id+' dorsal closure');
    }else assert.ok(gap>.4,id+' open');
    if(affricate)assert.ok(minimum(pose(id,.7))[1]>.5,id+' release');
    if(!['a','i','u','e','o','wo','shi','ra','fu'].includes(id))assert.deepEqual(tongue(pose(id,1)),tongue(pose(v)),id+' vowel');
  }
  for(const [x,y] of [['o','wo'],['ji','di'],['zu','du'],['ba','pa'],['ka','ga'],['vu','bu']]){
    for(const t of [0,.5,.7,1])assert.deepEqual(pose(x,t).map(m=>m.p),pose(y,t).map(m=>m.p),x+y);
  }
  assert.deepEqual(tongue(pose('long',.35)),tongue(pose('long',.94)));
  assert.ok(minimum(pose('q',.69))[1]<.16&&minimum(pose('te',.69))[1]>.3);
  assert.ok(uvula(pose('n',.75))>uvula(pose('n',.5))+5);
 }
});
