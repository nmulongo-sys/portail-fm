import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const {REF,generatePlan,newState,coachTargets,untouchedSession}=new Function(
 html.slice(html.indexOf('const VERSION ='),html.indexOf('\n};',html.indexOf('const REF='))+3)+
 html.slice(html.indexOf('function coachTargets'),html.indexOf('let coachRow'))+
 'return {REF,generatePlan,newState,coachTargets,untouchedSession}')();
const history=[{eventId:'a'}],row={source_event:'a',source_count:1,published_at:new Date().toISOString(),targets:[{taskId:'fm.notes.continu',weight:36,cue:'Garde le fil.'}]};
const coach=coachTargets(row,history);
assert.equal(coach.length,1);
for(const bad of [{source_count:2},{source_event:'b'},{published_at:'2026-01-01'},{targets:[{...coach[0],weight:500}]}])assert.deepEqual(coachTargets({...row,...bad},history),[]);
for(const k of ['results','timers','drafts'])assert(!untouchedSession({[k]:{0:{}}}));
const opts={minutes:60,date:'2027-01-03'};
const plan=options=>generatePlan(REF,newState(),options);
assert.deepEqual(plan(opts),plan({...opts,coach:[]}));
const p=plan({...opts,coach});
assert(p.blocks.some(b=>b.coachCue===coach[0].cue));
assert(p.blocks.findIndex(b=>b.coachCue)<plan(opts).blocks.findIndex(b=>b.taskId===coach[0].taskId));
assert(p.plannedMinutes<=60);
assert(!plan({...opts,coach,availableDomains:['Chant']}).blocks.some(b=>b.coachCue));
console.log('Coach OK');