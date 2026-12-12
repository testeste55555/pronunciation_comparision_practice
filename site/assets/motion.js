// One teaching cycle in milliseconds, including a pause for observing the
// constriction. These durations are deliberately unrelated to speech timing.
const approach=1400,hold=650,release=1400;
export const end=approach+hold+release;
export const cycle=end+550;
export function phaseAt(ms){
 if(ms<=0)return 0;
 if(ms<approach)return .5*ms/approach;
 if(ms<=approach+hold)return .5;
 return Math.min(1,.5+.5*(ms-approach-hold)/release);
}
export function timeAt(phase){
 return phase<=.5 ? 2*phase*approach : approach+hold+(phase-.5)*2*release;
}
export function nextTime(ms,elapsed,speed,repeat){
 const t=ms+elapsed*speed;
 // Never lose the entire contact when a frame stalls. Otherwise follow
 // wall time, so the speed control works even on a low frame rate display.
 if(ms<approach && t>approach+hold)return approach;
 return repeat?t%cycle:Math.min(t,end);
}
export function visibleParts(group,enabled,view){
 return group.filter(m=>enabled.has(m.part)&&
  !(view==='lower'&&(m.part==='teeth'||m.part==='gum')&&m.name.startsWith('上')));
}
