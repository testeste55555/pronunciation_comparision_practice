// One teaching cycle in milliseconds, including a pause for observing the
// constriction. These durations are deliberately unrelated to speech timing.
const approach=1400,hold=650,release=1400;
export const end=approach+hold+release;
export const flowEnd=approach+release;
export const cycle=end+550;
// Keep the same cycle length. Pause briefly at the narrow release
// of ち and つ so it can be seen separately from closure.
const frictionStart=approach+hold+360,frictionEnd=frictionStart+400;
export function phaseAt(ms,affricate=false,flow=false){
 if(flow)return Math.min(1,Math.max(0,ms/flowEnd));
 if(ms<=0)return 0;
 if(ms<approach)return .5*ms/approach;
 if(ms<=approach+hold)return .5;
 if(affricate){
   if(ms<frictionStart)return .5+.2*(ms-approach-hold)/360;
   if(ms<=frictionEnd)return .7;
   return Math.min(1,.7+.3*(ms-frictionEnd)/(end-frictionEnd));
 }
 return Math.min(1,.5+.5*(ms-approach-hold)/release);
}
export function timeAt(phase,affricate=false,flow=false){
 if(flow)return phase*flowEnd;
 if(affricate&&phase>.5){
   return phase<=.7?approach+hold+360*(phase-.5)/.2:frictionEnd+(end-frictionEnd)*(phase-.7)/.3;
 }
 return phase<=.5 ? 2*phase*approach : approach+hold+(phase-.5)*2*release;
}
export function nextTime(ms,elapsed,speed,repeat,affricate=false,flow=false){
 const t=ms+elapsed*speed;
 if(flow){
   // Cross each landmark in a single frame, with no instructional hold.
   if(ms<approach&&t>=approach)return approach;
   const narrow=.7*flowEnd;
   if(affricate&&ms<narrow&&t>=narrow)return narrow;
   return repeat?t%flowEnd:Math.min(t,flowEnd);
 }
 // Never lose the entire contact when a frame stalls. Otherwise follow
 // wall time, so the speed control works even on a low frame rate display.
 if(ms<approach && t>approach+hold)return approach;
 if(affricate&&ms<frictionStart&&t>frictionEnd)return frictionStart;
 return repeat?t%cycle:Math.min(t,end);
}
export function visibleParts(group,enabled,view){
 return group.filter(m=>enabled.has(m.part)&&
  !(view==='lower'&&(m.part==='teeth'||m.part==='gum')&&m.name.startsWith('上')));
}
