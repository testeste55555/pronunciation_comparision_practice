import {kana,order} from './kana.js?v=12';
// All dimensions are illustrative model units. X posterior, Y superior, Z lateral.
// See docs/ARTICULATION_3D.md. These coordinates are not traced patient data.
const pi=Math.PI, {sin,cos,abs,exp,sqrt,min,max}=Math;
const pow=(x,k)=>Math.sign(x)*Math.pow(abs(x),k);
const bump=(x,c,r)=>exp(-(((x-c)/r)**2));
const mix=(a,b,t)=>a+(b-a)*t;
function curve(rows,t) {
  const n=rows.length-1, i=min(n-1,Math.floor(t*n)), u=t*n-i;
  return rows[i].map((b,j)=>{
    const a=rows[max(i-1,0)][j], c=rows[i+1][j], d=rows[min(i+2,n)][j];
    return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));
  });
}
const palette={
  tongue:['舌','db5964','a3394d'], lip:['唇','bf4653','873346'],
  teeth:['歯','fff3d8','e0cdb1'], gum:['歯ぐき','d3857c','ae635e'],
  roof:['硬口蓋','ebac82','f4cca4'], soft:['軟口蓋・口蓋垂','ce7879','a44a58'],
  throat:['咽頭後壁','ac6168','814456'], floor:['口腔底','b86671','8b4555']
};
// Closed sweeps. Each station has a contour, and two additional triangles
// per interval seal the midline of a sectioned structure.
function solid(part,name,n,m,fn,cut=false) {
  const pos=[],tri=[],caps=[];
  const k=cut?m+1:m;
  for(let i=0;i<=n;i++){
    for(let j=0;j<k;j++){
      let v=fn(i/n,j/m*(cut?pi:2*pi));
      if(cut&&(j===0||j===m))v[2]=({floor:-.19,throat:-.24,tongue:0,roof:0,soft:name==='口蓋垂'?-.13:0})[part]||0;
      pos.push(...v);
      if(i===0||j===m)continue;
      const a=(i-1)*k+j,b=(i-1)*k+(j+1)%k;
      tri.push(a,b,b+k,a,b+k,a+k);
    }
    if(i>0&&cut){const a=(i-1)*k;caps.push(a+m,a,a+k,a+m,a+k,a+m+k)}
  }
  for(const i of [0,n]){
    const center=pos.length/3;
    for(let d=0;d<3;d++){
      let sum=0;for(let j=0;j<k;j++)sum+=pos[3*(i*k+j)+d];
      pos.push(sum/k);
    }
    for(let j=0;j<k;j++){
      const a=i*k+j,b=i*k+(j+1)%k;
      if(i===n)tri.push(center,a,b);else tri.push(center,b,a);
    }
  }
  const p=new Float32Array(pos),norm=new Float32Array(p.length);
  const face=(a,b,c)=>{
    const u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[b+2]-p[a+2];
    const x=p[c]-p[a],y=p[c+1]-p[a+1],z=p[c+2]-p[a+2];
    return [v*z-w*y,w*x-u*z,u*y-v*x];
  };
  let volume=0;
  for(const f of [tri,caps])for(let i=0;i<f.length;i+=3){
    const a=3*f[i],v=face(a,3*f[i+1],3*f[i+2]);
    volume+=v[0]*p[a]+v[1]*p[a+1]+v[2]*p[a+2];
  }
  if(volume<0)for(const f of [tri,caps])for(let i=0;i<f.length;i+=3)[f[i],f[i+1]]=[f[i+1],f[i]];
  for(let i=0;i<tri.length;i+=3){
    const a=3*tri[i],b=3*tri[i+1],c=3*tri[i+2],f=face(a,b,c);
    for(const h of [a,b,c])for(let j=0;j<3;j++)norm[h+j]+=f[j];
  }
  for(let h=0;h<norm.length;h+=3){
    let l=Math.hypot(norm[h],norm[h+1],norm[h+2])||1;
    for(let j=0;j<3;j++)norm[h+j]/=l;
  }
  return {part,name,p,norm,idx:new Uint16Array(tri),cap:new Uint16Array(caps)};
}
const vault=[[2,11.3,26,6],[6,10.5,29,12],[11,11.8,31,16],[19,16,33,20],[30,19.6,34,23],[42,20,33,25],[52,18.7,30,23]];
const veil=[[52,18.7,30,23],[58,17,27,21],[66,15,24,19],[73,13,22,16],[79,10,20,13],[85,8,18,10],[88,10,17,6]];
const back=[[83,32,11,15],[85,20,11,18],[86,10,10,19],[87,-2,10,19],[88,-20,10,17],[87,-36,11,15],[85,-49,11,13]];
const arch=[[.6,0],[.96,4],[3.3,11.3],[8.2,16.7],[15,20],[22,22],[31,24],[41.4,25.1],[48,25.4]];
const crowns=[[7.9,5.6],[6.7,6.1],[7.3,7],[7,8.5],[6.9,9.2],[10,10.4],[10.1,10.3]];
const keys={
  shi:{start:[5,-3,0,5,12,15,13,8],hold:[6.8,-2.6,2.3,9.4,14.5,16,13,7],end:[6,-2,2,7,11.6,15.5,13.5,9],gaps:[7,5,7],jaw:[4,3,5]},
  fu:{start:[7,-4,-2,1,4,8,11,10],hold:[7,-4,-2,2,5,9,12,10],end:[7,-4,-1,3,6,10,13,11],gaps:[6,2.9,5],jaw:[6,5,6]},
  ra:{start:[9,3,5,5,3,3,5,6],hold:[8.4,9.4,11.79,8,4,3,5,6],end:[7,-8,-6,-4,-3,-2,1,4],gaps:[10,10,17],jaw:[7,7,13]}
};
// Tongue tip (x,y), then dorsal heights along the sagittal curve.
// Vowels move from rest to the target and back. Stops and fricatives
// resolve into a shared vowel. Affricates have a separate narrow release.
const rest={shape:[7,-4,-2,1,4,7,8,7],gap:4,jaw:4};
const vowels={
  a:{shape:keys.ra.end,gap:17,jaw:13},
  i:{shape:keys.shi.end,gap:7,jaw:5,spread:3},
  u:{shape:keys.fu.end,gap:5,jaw:6},
  e:{shape:[6.5,-5,-1,3,6,9,7,5],gap:11,jaw:9,spread:2},
  o:{shape:[7,-6,-4,-2,0,4,9,10],gap:11,jaw:9,round:1.7}
};
const consonants={
  ta:[{shape:[7,10.75,12.2,11,8,5,4,5],gap:8,jaw:4},vowels.a],
  chi:[{shape:[6,-1,8,14.6,17.6,16,13,8],gap:5,jaw:3,spread:2},vowels.i,
       {shape:keys.shi.hold,gap:5,jaw:3,spread:2,groove:2.1}],
  tsu:[{shape:[6,-1,12.6,14.2,11,9,10,9],gap:5,jaw:3},vowels.u,
       {shape:[6,-2,10,10.8,9,8,10,9],gap:5,jaw:3,groove:1.8}],
  hi:[{shape:[6,-3,1,6,12,18.35,16,9],gap:7,jaw:5,spread:3},vowels.i],
  ma:[{shape:[7,-5,-3,-1,1,3,5,4],gap:0,jaw:3,nasal:1},vowels.a]
};
// Each consonant targets an oral posture and resolves to its following
// vowel. Voicing is deliberately not encoded as extra tongue displacement.
const contact={
 k:{shape:[7,-4,-1,3,7,13,18,20.6],gap:8,jaw:6},
 ky:{shape:[6.6,-3,1,6,10,17.5,20.4,18.6],gap:7,jaw:5},
 s:{shape:[6.8,-2,9.6,10.1,9,8,9,8],gap:5,jaw:3,groove:1.8},
 n:{...consonants.ta[0],nasal:1},
 ny:{shape:[6.8,-1,6,12,17.8,19.9,13,7],gap:6,jaw:4,nasal:1},
 y:{shape:[6.5,-2,2,7,12,17.7,14,8],gap:6,jaw:5,spread:2},
 w:{...vowels.u,gap:4,round:.6},
 r:{shape:keys.ra.hold,gap:10,jaw:7},
 sh:{shape:keys.shi.hold,gap:5,jaw:3,spread:2,groove:2.1},
 stop:{shape:[7,-5,-3,-1,1,3,5,4],gap:0,jaw:3,seal:1},
 N:{shape:[7,-4,-1,3,7,13,18.3,20.6],gap:7,jaw:5,nasal:1}
};
function buildTargets({type,pal,v}){
  const vowel=vowels[v];
  let target={
    k:pal?contact.ky:contact.k,g:pal?contact.ky:contact.k,
    kw:{...contact.k,gap:4,round:.85},gw:{...contact.k,gap:4,round:.85},
    f:{shape:keys.fu.hold,gap:2.9,jaw:5,round:1},
    s:contact.s,sh:contact.sh,n:contact.n,ny:contact.ny,
    t:consonants.ta[0],d:consonants.ta[0],m:consonants.ma[0],
    p:contact.stop,b:contact.stop,B:contact.stop,y:contact.y,w:contact.w,r:contact.r,
    hy:consonants.hi[0],N:contact.N,Q:consonants.ta[0],L:vowels.i,
    V:vowel,h:vowel
  }[type];
  if(['ch','j','ts','z'].includes(type)){
    const [seal,,release]=consonants[['ch','j'].includes(type)?'chi':'tsu'];
    return [seal,vowel,release];
  }
  if(pal&&['r','m','b','p','t','d','f'].includes(type)){
    const high=contact.y.shape;
    target={...target,shape:target.shape.map((x,i)=>i<4&&['r','t','d'].includes(type)?x:high[i])};
  }
  return [target,type==='V'?rest:vowel];
}
for(const sound of order){
  if(!keys[sound]&&!vowels[sound]&&!consonants[sound])consonants[sound]=buildTargets(kana[sound]);
}
function between(a,b,weight){
  const pose={shape:a.shape.map((v,i)=>mix(v,b.shape[i],weight))};
  for(const key of ['gap','jaw','round','spread','nasal','groove','seal']){
    pose[key]=mix(a[key]??0,b[key]??0,weight);
  }
  return pose;
}
function sequence(sound,t){
  const [target,end,release]=consonants[sound]||[vowels[sound],rest];
  // Only these word contexts are shown: てんき, きって, ビーだま.
  // A plateau here represents a sustained gesture even without a viewing pause.
  if(sound==='q')return t<.3?between(vowels.i,target,t/.3):t<=.72?target:between(target,end,(t-.72)/.28);
  if(sound==='long')return t<.25?between({...contact.stop,shape:vowels.i.shape},vowels.i,t/.25):vowels.i;
  if(sound==='n')return t<=.5?between(vowels.e,target,t*2):t<.75?between(target,contact.ky,(t-.5)*4):between(contact.ky,end,(t-.75)*4);
  const [a,b,start,stop]=t<=.5?[rest,target,0,.5]:!release?[target,end,.5,1]:
    t<=.7?[target,release,.5,.7]:[release,end,.7,1];
  return between(a,b,(1-cos(pi*(t-start)/(stop-start)))/2);
}
function posture(sound,t){
  if(!keys[sound])return sequence(sound,t);
  const k=keys[sound],idx=t<=.5?0:1,u=(1-cos(2*pi*t))/2;
  const blend=(a,b,c)=>mix(t<=.5?a:c,b,u);
  return {shape:k.hold.map((v,i)=>blend(k.start[i],v,k.end[i])),gap:blend(...k.gaps),jaw:blend(...k.jaw),u};
}
// Optional contrasts used only by the comparison atlas. No learner scans.
function contrastPose(sound,t,variant){
  if(variant==='si'||variant==='za-fricative'){
    const right=variant==='si'?vowels.i:vowels.a;
    return t<.5?between(rest,contact.s,(1-cos(2*pi*t))/2):
      between(contact.s,right,(1+cos(2*pi*t))/2);
  }
  if(variant==='trill'){
    // Three illustrative touches; neither frequency nor duration is measured.
    const p=t<=.35?t/.7:t>=.65?.5+(t-.65)/.7:
      .5-.19*sin((t-.35)*pi/.15)**2;
    return posture('ra',p);
  }
  return posture(sound,t);
}
function anatomy(sound='shi',t=.5,cut=true,preview=false,variant=''){
  const out=[],M=cut?24:48;
  // Keep the same pose and closed contours, with fewer samples during motion.
  function add(part,name,n,m,fn,section=false){
    if(preview){
      n=Math.ceil(n/2);
      m=4*Math.ceil(m/8);
    }
    out.push(solid(part,name,n,m,fn,section));
  }
  const {shape:q,gap,jaw,u,round=0,spread=0,nasal=0,groove=0,seal=0}=contrastPose(sound,t,variant);
  // Hinge the velum at the back of the hard palate. The nasal cavity
  // itself is outside this model.
  function velum(x,y,z){
    const k=nasal*max(0,(x-52)/36);
    return [x-9*k,y-12*k,z];
  }
  const down=x=>jaw*(1-x/93);
  for(const [part,label,rows] of [['roof','硬口蓋',vault],['soft','軟口蓋',veil]]){
    add(part,label,36,M,(t,a)=>{
      const [x,b,h,w]=curve(rows,t),s=sin(a),c=pow(cos(a),.64);
      const dip=part==='roof'?(b-8.8)*s*s:3*s*s;
      const y=mix(b,h,.5+.5*c)-dip*(1-.28*c);
      return part==='soft'?velum(x,y,-w*s):[x,y,-w*s];
    },cut);
  }
  add('soft','口蓋垂',18,M,(t,a)=>{
    const [x,y,r]=curve([[75,15,3.8],[76,10,3.6],[77,6,3.1],[77,3,2],[77,2,.35]],t);
    return velum(x+r*cos(a),y,-r*sin(a));
  },cut);
  add('throat','咽頭後壁',26,M,(t,a)=>{
    let [x,y,d,w]=curve(back,t);
    return [x+d*(1+cos(a))*.5-4*sin(a)**2,y,-w*sin(a)];
  },cut);
  add('floor','口腔底',30,M,(t,a)=>{
    const [x,b,h,w]=curve([[3,-20,-14,5],[10,-27,-13,15],[26,-34,-13,22],[45,-40,-16,22],[60,-46,-23,16],[68,-48,-35,8]],t);
    return [x,mix(b,h,(1+cos(a))/2)-down(x)*.6,-w*sin(a)];
  },cut);
  // Bound the raised tongue by the same palate section used in the mesh.
  const roofLine=Array.from({length:37},(_,i)=>curve(vault,i/36));
  // Extend the constraint over the velum for dorsal stops and the nasal
  // before /k/. The moving palate and tongue use the same hinge.
  if(kana[sound].back)for(let i=1;i<=36;i++){
    const [x,lo,hi,w]=curve(veil,i/36);
    const [X,Y]=velum(x,lo,0);
    roofLine.push([X,Y,hi+Y-lo,w]);
  }
  function ceiling(x,z){
    const i=roofLine.findIndex(row=>row[0]>=x);
    if(i<1)return Infinity;
    const a=roofLine[i-1],b=roofLine[i],u=(x-a[0])/(b[0]-a[0]);
    function height([,lo,hi,w]){
      const s=min(1,abs(z)/w),c=-Math.pow(1-s*s,.32);
      return mix(lo,hi,.5+.5*c)-(x>52?3:lo-8.8)*s*s*(1-.28*c);
    }
    return mix(height(a),height(b),u);
  }
  // Keep the underside independent of the raised blade. A height tied
  // to q[2] made a deep notch under つ. Ease into the shared vowel.
  const blade=kana[sound].affricate||['ny','s'].includes(kana[sound].type)?sin(pi*min(1,t/.5)/2)**2*(t<.7?1:cos((t-.7)*pi/.6)**2):0;
  const rows=[[q[0]+.35*blade,q[1]-.7-blade,q[1]+.6*blade,1.7],[(q[0]+11)/2,q[1]-3.1,mix(q[1],q[2],.7)+.23,6.6],[11,mix(q[2]-8,q[1]-6.4,blade),q[2],9],[15,-12,q[3],12],[21,-16,q[4],13.8],[32,-22,q[5],16.1],[44,-26,q[6],17.4],[53,-30,q[7],19],[62,-38,q[7]-7,17],[70,-47,-14,14],[74,-48,-25,10],[73,-48.5,-40,6]];
  add('tongue','舌',64,M,(t,a)=>{
    const [x,b,h,w]=curve(rows,t),s=sin(a),c=cos(a);
    const channel=sound==='shi'?2.1*u*bump(x,19,11):groove*bump(x,['ts','z','s'].includes(kana[sound].type)?12:19,11);
    let y=mix(b,h,(1+pow(c,.78))/2);
    if(c>0)y+=(channel*(1-exp(-s*s*13))+.45*(1-exp(-s*s*45)))*c;
    // Round the tip back slightly at its lower edge to clear the incisors.
    const tip=blade*max(0,1-(x-q[0])/6);
    const limit=ceiling(x,w*s);
    if(y>limit-.45 && abs(s)<.96)y=min(y,limit);
    return [x+tip*(.6-.58*c+.85*c*c),y,-w*s];
  },cut);
  for(const up of [true,false]){
    let sign=up?1:-1,lab=up?'上':'下';
    for(const side of cut?[-1]:[-1,1]){
      const at=t=>{let [x,z]=curve(arch,t);return [x+(up?0:2.6-x*.039),z*(up?1:.92)]};
      function angle(t){
        const a=at(max(0,t-.001)),b=at(min(1,t+.001));return Math.atan2(b[1]-a[1],b[0]-a[0]);
      }
      add('gum',lab+'歯肉'+side,50,20,(t,a)=>{
        let [x,z]=at(t),an=angle(t),r=(4.4+2*t)*cos(a);
        return [x-r*sin(an)-(cut?.02:0),sign*(17+8.3*sin(a))-(up?0:down(x)),side*(z+r*cos(an)*min(1,t*9)+(cut?.10:0))];
      });
      crowns.forEach(([width,depth],i)=>{
        let f=(i+1)/8,[x,z]=at(f),ang=angle(f),mol=i>=3;
        add('teeth',lab+'歯 '+side+' / '+(i+1),12,20,(t,a)=>{
          const [b,r]=curve([[0,.58],[.055,.94],[.25,1],[.7,.91],[1,.65]],t);
          const s=pow(sin(a),.64),c=pow(cos(a),.64);
          const v=.49*width*r*c*(up?1:.91),w=.49*depth*r*s*(mol?1:.54+.5*t);
          const cusp=mol?.84*sin(a*2)**2:i===2?1.5*(1-abs(c)):0;
          return [x+v*cos(ang)-w*sin(ang)+(.5-b)*(mol?0:-1),
          sign*(1.3+12.7*b-.045*x-cusp*(1-b)**5)-(up?0:down(x)),
          side*(z+v*sin(ang)+w*cos(ang))];
        });
      });
    }
    const dental=variant==='labiodental'?u:0;
    const rounded=sound==='fu'?u:round, w=27-3*rounded+spread;
    add('gum',lab+'口腔前庭',cut?24:48,24,(t,a)=>{
      const v=cut?t:t*2-1, z=-v*(25-2*rounded)-(cut?.06:0),f=abs(v),r=sqrt(1-.96*v*v);
      const y=mix(9.5+gap*.25,21,(1+sin(a))/2)*r;
      return [-6+18*f*f+3.2*r*cos(a)+.42*(y-13)+(up?0:1.5),sign*y-(up?0:gap*.37),z];
    });
    add('lip',lab+'唇',cut?32:64,28,(t,a)=>{
      const v=cut?t:t*2-1,z=-v*w+(cut?.05:0),f=abs(v),r=sqrt(max(.005,1-f*f)),p=bump(f,.21,.19);
      const mid=-.8-gap*.11,dy=(up?4.8+.98*p:5.6)*r;
      // Keep an open central slit in the teaching model, including the
      // reduced-detail playback mesh. The corners may meet.
      const h=sound==='fu'||!keys[sound]
        ? (gap/2)*max(0,1-(v/(.89-.22*rounded))**2)+.58*f*f
        : (gap/2)*max(0,1-(v/(.89-.24*rounded))**2);
      const x=-9.5-1.4*rounded+19*f*f+(6.5-2*f)*r*pow(cos(a),.83)+(up?0:1.3*(1-nasal-seal))+2*sin(a);
      const y=mid+sign*(h+dy*(1+sin(a))+.92*max(0,cos(a))**2-.58*f*f);
      if(!dental)return [x,y,z];
      const center=dental*exp(-((f/.48)**4));
      if(up)return [x-.65*center,y+4.5*center,z];
      // Roll the lower lip toward the incisal edge. Keep its posterior
      // surface below the teeth as the lower lip rises.
      const inward=1/(1+exp((x+3)*.33));
      const shifted=x+center*inward*9.7;
      return [shifted,y+center*(3.75-1.25*max(0,shifted+1.6)),z];
    });
  }
  return out;
}
// Orthographic projection, depth buffer and short-range ambient occlusion.
// No GPU feature or external viewer is required.
function projection(w,h,yaw,pitch,zoom,focus){
  const co=cos(yaw),sn=sin(yaw),cp=cos(pitch),sp=sin(pitch);
  const [cx,cy,cz,span]=focus||[39,-7,0,131];
  const scale=min(w/span,h/(span*.81))*zoom;
  function point(x,y,z){
    x-=cx;y-=cy;z-=cz;
    const v=x*sn+z*co;
    return [w*.5+(x*co-z*sn)*scale,h*.5-(y*cp-v*sp)*scale,(y*sp+v*cp)*scale];
  }
  function light(x,y,z){
    const a=x*co-z*sn,b=x*sn+z*co,c=y*cp-b*sp,d=y*sp+b*cp;
    const key=max(0,-.47*a+.65*c+.59*d),rim=max(0,.8*a+.6*c);
    return [.65+.42*key+.13*rim+.09*c,29*max(0,-.26*a+.36*c+.897*d)**24];
  }
  // Only the true side view clearly separates midline and far surfaces.
  const profile=max(0,1-5*(abs(yaw)+abs(pitch)));
  return {point,light,scale,profile};
}
function raster(meshes,cam,w,h,buf,fast=false){
  const depth=new Float32Array(w*h).fill(-1e5),ids=new Uint8Array(w*h);
  buf.fill(0);
  const sectioned=meshes.some(m=>m.cap.length);
  const faces=sectioned?new Uint8Array(w*h):null;
  let id=0;
  for(const {p,norm,part,idx,cap,name} of meshes){
    const far=sectioned&&part==='teeth'&&!name.endsWith('/ 1');
    id++;
    const v=new Float32Array(p.length/3*5);
    for(let i=0,j=0;i<p.length;i+=3,j+=5){
      v.set(cam.point(p[i],p[i+1],p[i+2]),j);
      v.set(cam.light(norm[i],norm[i+1],norm[i+2]),j+3);
    }
    for(const f of [idx,cap]){
      const section=f===cap,col=parseInt(palette[part][section?2:1],16),R=col>>16,G=(col>>8)&255,B=col&255;
      for(let i=0;i<f.length;i+=3){
        const a=f[i]*5,b=f[i+1]*5,c=f[i+2]*5;
        const x=v[a],y=v[a+1],x1=v[b],y1=v[b+1],x2=v[c],y2=v[c+1];
        const dx=x1-x,dy=y1-y,ex=x2-x,ey=y2-y,den=dx*ey-dy*ex;
        if(abs(den)<.00001)continue;
        const x0=max(0,Math.ceil(min(x,x1,x2))),x3=min(w-1,Math.floor(max(x,x1,x2)));
        const y0=max(0,Math.ceil(min(y,y1,y2))),y3=min(h-1,Math.floor(max(y,y1,y2)));
        for(let iy=y0;iy<=y3;iy++){
          let u=((x0-x)*ey-(iy-y)*ex)/den,r=((iy-y)*dx-(x0-x)*dy)/den;
          for(let ix=x0;ix<=x3;ix++,u+=ey/den,r-=dy/den){
            const s=1-r-u;
            if(s<-.0001||u<-.0001||r<-.0001)continue;
            const j=iy*w+ix,z=s*v[a+2]+u*v[b+2]+r*v[c+2];
            if(z<=depth[j])continue;
            depth[j]=z;ids[j]=id;
            if(faces)faces[j]=section?1:0;
            const level=(iy-h*.5)/cam.scale;
            const l=section?(1.012-.0038*level+.023*sin(ix*.05+iy*.028)+.009*cos(ix*.51-iy*.7)):s*v[a+3]+u*v[b+3]+r*v[c+3];
            const g=section?0:s*v[a+4]+u*v[b+4]+r*v[c+4];
            const q=j*4;
            buf[q]=R*l+g;buf[q+1]=G*l+g;buf[q+2]=B*l+g;buf[q+3]=255;
            if(far)for(let c=0;c<3;c++)buf[q+c]=.38*buf[q+c]+45;
            if(sectioned&&!section&&(part==='tongue'||part==='roof')&&z<0){
              const shade=max(.45,1+z/(cam.scale*9));
              // Preserve the full section, subdue tissue behind it. No
              // artificial opening is drawn between touching contours.
              const fade=.87*cam.profile;
              buf[q]=mix(buf[q]*shade,22,fade);
              buf[q+1]=mix(buf[q+1]*shade,35,fade);
              buf[q+2]=mix(buf[q+2]*shade,46,fade);
            }
          }
        }
      }
    }
  }
  if(!fast){
    const offsets=[];
    for(let i=0;i<20;i++){
      const r=1+cam.scale*(i/20)**1.5*3.9;
      offsets.push([Math.round(r*cos(i*2.4))+Math.round(r*sin(i*2.4))*w,r]);
    }
    for(let j=0;j<w*h;j++){
      if(!ids[j])continue;
      let shade=0;
      for(let n=0;n<20;n++){
        const d=depth[j+offsets[n][0]]-depth[j],r=offsets[n][1];
        if(d>r*.42)shade+=min(1,d/r-.42)*max(0,1-d/(cam.scale*36));
      }
      const edge=ids[j+1]!==ids[j]||ids[j+w]!==ids[j];
      const k=max(.6,1-shade*.036)*(edge?.90:1);
      buf[4*j]*=k;buf[4*j+1]*=k*k**.16;buf[4*j+2]*=k;
    }
  }
  // Trace the actual exposed cut and the visible lip edges, even in motion.
  const lips=new Set(meshes.flatMap((m,i)=>m.part==='lip'?[i+1]:[]));
  for(let j=w+1;j<w*h-w-1;j++){
    const id=ids[j];
    if(!id)continue;
    if(faces?.[j]&&(!faces[j-w]||!faces[j+w]||ids[j-w]!==id||ids[j+w]!==id||ids[j+1]!==id||ids[j-1]!==id)){
      for(let c=0;c<3;c++)buf[4*j+c]*=.52;
    }else if(lips.has(id)&&(ids[j-w]!==id||ids[j+w]!==id)){
      buf[4*j]+=60;buf[4*j+1]+=50;buf[4*j+2]+=35;
    }
  }
  return ids;
}
// Export the visible geometry as glTF 2.0 binary with named components.
function glb(meshes){
  const doc={asset:{version:'2.0',generator:'Articulation Lab · schematic / unreviewed'},
    scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],accessors:[],materials:[],buffers:[],bufferViews:[]};
  let bytes=0; const chunks=[],mats=new Map();
  const align=n=>Math.ceil(n/4)*4;
  function acc(array,stride,range=false){
    const view=doc.bufferViews.length;
    doc.bufferViews.push({buffer:0,byteOffset:bytes,byteLength:array.byteLength,target:stride===1?34963:34962});
    chunks.push([bytes,new Uint8Array(array.buffer,array.byteOffset,array.byteLength)]);
    bytes+=align(array.byteLength);
    const a={bufferView:view,componentType:stride===1?5123:5126,count:array.length/stride,type:stride===1?'SCALAR':'VEC3'};
    if(range){
      a.min=[Infinity,Infinity,Infinity];a.max=[-Infinity,-Infinity,-Infinity];
      for(let j=0;j<array.length;j++){
        const d=j%3;a.min[d]=min(a.min[d],array[j]);a.max[d]=max(a.max[d],array[j]);
      }
    }
    return doc.accessors.push(a)-1;
  }
  function mat(key,section){
    const [name,color,cap]=palette[key],hex=section?cap:color;
    if(!mats.has(hex)){
      const rgb=hex.match(/../g).map(h=>Math.pow(parseInt(h,16)/255,2.2));
      mats.set(hex,doc.materials.push({name:name+(section?' 断面':''),doubleSided:true,
        pbrMetallicRoughness:{baseColorFactor:[...rgb,1],metallicFactor:0,roughnessFactor:.65}})-1);
    }
    return mats.get(hex);
  }
  for(const {name,part,p,norm,idx,cap} of meshes){
    const POSITION=acc(p.map(x=>x*.001),3,true);
    const primitives=[{attributes:{POSITION,NORMAL:acc(norm,3)},indices:acc(idx,1),material:mat(part,false)}];
    if(cap.length)primitives.push({attributes:{POSITION},indices:acc(cap,1),material:mat(part,true)});
    const mesh=doc.meshes.push({name,primitives})-1;
    doc.scenes[0].nodes.push(doc.nodes.push({name,mesh})-1);
  }
  doc.buffers.push({byteLength:bytes});
  const json=encodeURIComponent(JSON.stringify(doc)).replace(/%([0-9a-f]{2})/gi,(_,hex)=>String.fromCharCode(parseInt(hex,16)));
  const size=align(json.length),buf=new Uint8Array(28+size+bytes),v=new DataView(buf.buffer);
  [0x46546c67,2,buf.length,size,0x4e4f534a].forEach((x,i)=>v.setUint32(4*i,x,true));
  buf.fill(32,20,20+size);
  for(let i=0;i<json.length;i++)buf[20+i]=json.charCodeAt(i);
  v.setUint32(20+size,bytes,true);v.setUint32(24+size,0x004e4942,true);
  for(const [off,array] of chunks)buf.set(array,28+size+off);
  return buf;
}

// In the front view, mark only pixels bounded by the two visible lips.
// In the cutaway, the far lip can fill the opening in projection. Use
// intersections of the two cut contours with vertical screen lines instead.
function lipGuide(meshes,cam,ids,w,h,buf,phase,cut,yaw,pitch){
 const strength=Math.max(0,1-Math.abs(phase-.5)*5);
 if(!strength||Math.abs(pitch)>.34||(cut?Math.cos(yaw)<.8:-Math.sin(yaw)<.76))return;
 const top=meshes.findIndex(m=>m.name==='上唇')+1;
 const bottom=meshes.findIndex(m=>m.name==='下唇')+1;
 if(!top||!bottom)return;
 const [cx,cy]=cam.point(-12.25,-1.1,0);
 const r=cam.scale*(cut?4.5:13.4);
 function contour(id){
   const {p,idx}=meshes[id-1];
   // The end caps use two additional center vertices in a closed sweep.
   const center=p.length/3-2;
   const line=[];
   for(let i=idx.length-3;i>=0;i-=3){
     const face=idx.subarray(i,i+3);
     if(face.includes(center+1))continue;
     if(!face.includes(center))break;
     line.push(Array.from(face).filter(j=>j!==center).map(j=>cam.point(...p.subarray(j*3,j*3+3))));
   }
   return line;
 }
 function crossing(edges,x,pick,initial){
   let y=initial;
   for(const [[x0,y0],[x1,y1]] of edges){
     if((x0<=x)===(x1<=x))continue;
     y=pick(y,y0+(x-x0)*(y1-y0)/(x1-x0));
   }
   return y;
 }
 const upper=cut&&contour(top),lower=cut&&contour(bottom);
 for(let x=Math.max(0,Math.ceil(cx-r));x<=Math.min(w-1,cx+r);x++){
   let a=-Infinity,b=Infinity;
   if(cut){
     a=crossing(upper,x,Math.max,a);b=crossing(lower,x,Math.min,b);
   }else{
     for(let y=Math.max(0,Math.floor(cy-8*cam.scale));y<Math.min(h,cy+8*cam.scale);y++){
       const id=ids[y*w+x];
       if(id===top)a=y;
       if(id===bottom){b=y;break}
     }
   }
   if(!(b>a&&b-a<cam.scale*7))continue;
   const strengthX=strength*Math.min(1,(1-Math.abs((x-cx)/r))*(cut?1.8:4));
   for(let y=Math.max(0,Math.floor(a)+1);y<Math.min(h,b);y++){
     if(ids[y*w+x]===top||ids[y*w+x]===bottom)continue;
     const j=4*(y*w+x);
     const t=.86*strengthX;
     buf[j]=buf[j]*(1-t)+66*t;
     buf[j+1]=buf[j+1]*(1-t)+211*t;
     buf[j+2]=buf[j+2]*(1-t)+246*t;
     buf[j+3]+=t*(255-buf[j+3]);
   }
 }
}
export {anatomy, projection, raster, palette, glb, lipGuide};
