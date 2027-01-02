import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const {REF,AXES,AXIS_LINKS,validPath,generatePlan,newState,recordResult}=new Function(
 html.slice(html.indexOf('const VERSION ='),html.indexOf('\n};',html.indexOf('const REF='))+3)+
 'return {REF,AXES,AXIS_LINKS,validPath,generatePlan,newState,recordResult}')();
const goals=Array(5).fill('');
assert(validPath(undefined));
assert(validPath({focus:['C01','C02','C03'],goals}));
for(const focus of [['C01','C01'],['C01','C02','C03','C04'],['C13'],['constructor']])assert(!validPath({focus,goals}));
assert.deepEqual(Object.keys(AXIS_LINKS).sort(),REF.competencies.map(c=>c.id).sort());
assert.deepEqual(new Set(Object.values(AXIS_LINKS).flat()),new Set(Object.keys(AXES)));
const date='2027-01-02';
let changed=0;
for(const minutes of [5,15,30,60,90,120,180])for(const energy of ['low','normal','high']){
 const opts={minutes,date,energy},plan=path=>generatePlan(REF,newState(),{...opts,path}).blocks;
 const orig=plan(undefined);
 assert.deepEqual(orig,plan({focus:[],goals}));
 for(const axis of Object.keys(AXES)){
  const blocks=plan({focus:[axis],goals});
  assert(blocks.reduce((n,b)=>n+b.minutes,0)<=minutes);
  if(blocks.map(b=>b.taskId).join()!=orig.map(b=>b.taskId).join())changed++;
 }
}
assert(changed>0);
const b=generatePlan(REF,newState(),{date,minutes:60}).blocks.find(b=>b.type==='exercise');
const axis=AXIS_LINKS[b.skillId][0],r={date,minutes:b.minutes,outcome:'not_assessed',eventId:'test'};
const marked=recordResult(newState(),b,{...r,axis,axisMark:'alone'});
assert.equal(marked.history[0].axis,axis);
assert.deepEqual(marked.skills,recordResult(newState(),b,r).skills);
assert.equal(recordResult(marked,b,r).history.length,1);
console.log('Profil, 12 axes, 46 compétences et 252 scénarios validés');
