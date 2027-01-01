import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const {transition}=new Function(read('pratique.js')+'\nreturn Practice;')();
const html=read('index.html');
const clock=new Function(html.slice(html.indexOf('const PulseClock='),html.indexOf('const MetroUI='))+'\nreturn PulseClock;')();
for(const [beats,beatType,pulses,unit,div] of [[4,4,4,1,3],[3,4,3,1,2],[6,8,2,1.5,3]]){
 const measure={beats,beatType,length:pulses*unit,events:Array.from({length:pulses*div},(_,i)=>({start:i*unit/div,duration:unit/div}))};
 const loop=transition([measure,measure],0);
 assert.equal(loop.start,(pulses-1)*unit);
 assert.equal(loop.steps.length,2*div);
 assert.deepEqual(loop.parts.map(m=>m.events.length),[div,div]);
 assert.equal(transition([measure],0),null);
 const c={beats:pulses,div,count:pulses*div,countIn:1,transition:true,mode:'sub'};
 const steps=Array.from({length:(pulses-1+6)*div},(_,i)=>clock.step(c,i)).filter(p=>!p.isCount&&p.main);
 assert.deepEqual(steps.map(p=>p.inside/div+1),[pulses,1,pulses,1,pulses,1]);
 assert.deepEqual(steps.map(p=>p.accent),[false,true,false,true,false,true]);
 assert.deepEqual(steps.map(p=>p.bar),[0,0,1,1,2,2]);
 assert.equal(clock.step({...c,transition:false},c.count).inside,0);
}
