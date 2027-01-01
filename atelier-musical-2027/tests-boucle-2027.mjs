import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const F=new Function(read('pratique.js')+'\nreturn Fragments;')();
const html=read('index.html');
const clock=new Function('Fragments',html.slice(html.indexOf('const PulseClock='),html.indexOf('const MetroUI='))+'\nreturn PulseClock;')(F);
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' ≠ '+b);
for(const [beats,beatType,pulses,unit,div] of [[4,4,4,1,3],[3,4,3,1,2],[6,8,2,1.5,3],[9,8,3,1.5,3]]){
 const measure={number:1,beats,beatType,length:pulses*unit,events:Array.from({length:pulses*div},(_,i)=>({start:i*unit/div,duration:unit/div,pitch:{midi:60}}))};
 const loop=F.score([measure,{...measure,number:2}],0,1,measure.length-unit,unit,3);
 assert.equal(loop.length,2);
 assert.equal(loop.steps.length,2*div);
 assert.deepEqual(loop.parts.map(m=>m.view.events.length),[div,div]);
 assert.equal(F.attacks(loop).length,6*div);
 const c=F.configure({beats:pulses,div,count:pulses*div,countIn:1,mode:'sub',bpm:120,limit:300},loop);
 const plan=F.schedule(c);
 assert.equal(c.limit,3);
 const steps=Array.from({length:(pulses-1+6)*div},(_,i)=>plan.event(i)).filter(p=>!p.isCount&&p.main);
 assert.deepEqual(steps.map(p=>p.inside/div+1),[pulses,1,pulses,1,pulses,1]);
 assert.deepEqual(steps.map(p=>p.accent),[false,true,false,true,false,true]);
 assert.deepEqual(steps.map(p=>p.turn),[0,0,1,1,2,2]);
 assert.equal(clock.step(c,c.count).inside,0);
 const one=F.score([measure],0,0,unit/div,unit*2/div,5);
 const grid=F.schedule(F.configure({...c,limit:0},one));
 near(one.length,1/div);near(grid.lead,1/div);
 for(let j=0;j<5;j++){const p=grid.event(grid.index(grid.lead+(j+.1)/div));assert.equal(p.turn,j);assert.equal(p.inside,1);near(p.time,(1+j)/div);}
}
const tied={beats:4,beatType:4,length:4,events:[{start:0,duration:2,pitch:{}},{start:2,duration:1,pitch:null},{start:3,duration:1,pitch:{}},{start:3,duration:1,pitch:{}}]};
const slice=F.score([tied],0,0,1,4,2);
assert.deepEqual(F.attacks(slice),[2,5]);
assert.equal(slice.parts[0].view.events[0].tieStop,true);
assert.equal(slice.parts[0].view.events[0].duration,1);
assert.throws(()=>F.score([tied],0,0,3,3));
const seq=['C','C','Dm','Dm','G','G','C','C'].map((sym,i)=>({bar:1+Math.floor(i/4),beat:i%4,accord:{sym}}));
const pair=F.pair(seq,1);
assert.deepEqual(pair.map(r=>r.accord.sym),['Dm','Dm','G','G']);
assert.deepEqual(F.grid(F.rows(pair),1).map(p=>p.inside),[2,3,0,1]);
assert.deepEqual(F.pair(seq.slice(0,2),0),[]);
console.log('Fragments, accents, triolets, notes tenues, silences, accords et limites OK');
