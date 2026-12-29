// node atelier-musical-2027/tests-metronome-2027.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi))new Function(m[1]);
const source=html.slice(html.indexOf('const PulseClock='),html.indexOf('const MetroUI='));
let time=0,timers=new Map(),seq=0,events=[],audioClosed=0;
class FakeAudio{
 constructor(){this.destination={};}get currentTime(){return time/1000;}async resume(){}async close(){audioClosed++;}
 createOscillator(){return {frequency:{},connect(){},start(t){events.push(t)},stop(){}}}
 createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}
}
const pulse=new Function('performance','window','setInterval','clearInterval',source+'\nreturn PulseClock;')({now:()=>time},{AudioContext:FakeAudio},fn=>{timers.set(++seq,fn);return seq},id=>timers.delete(id));
const c={bpm:60,beats:4,div:2,mode:'gap',limit:0,countIn:1,startAt:null,count:8};
assert(pulse.valid(c));assert(!pulse.valid({...c,bpm:0}));assert(!pulse.valid({...c,bpm:60.5}));
assert(pulse.step(c,1).audible);assert(pulse.step(c,8).audible);assert(!pulse.step(c,9).audible);
assert(!pulse.step(c,24).audible);assert(pulse.step(c,40).audible);
assert(pulse.step({...c,mode:'sub'},9).audible);assert(!pulse.step({...c,mode:'visual'},8).audible);
const advance=steps=>{for(let i=0;i<steps;i++){time+=25;for(const tick of timers.values())tick();}};
let seen=[],ended=[];
await pulse.start(c,{step:p=>seen.push(p),end:r=>ended.push(r)});
assert.equal(timers.size,1);advance(200);assert(seen.some(p=>!p.isCount&&p.bar===0));assert(events.length>0);
const b={...c,mode:'visual',limit:1,countIn:0};await pulse.start(b,{end:r=>ended.push(r)});
assert.equal(ended[0],'Métronome remplacé.');assert.equal(timers.size,1);assert.equal(audioClosed,1);
const prev=events.length;advance(50);assert.equal(timers.size,0);assert.equal(ended[1],'Durée terminée.');assert.equal(events.length,prev);
assert(html.includes('MetroUI.mount(b,repMatch,draft)'));
assert.equal((html.match(/PulseClock\.start\(/g)||[]).length,2);
assert(!html.includes('github.io/metronome/'));assert(!html.includes('pages.dev/comping/'));
assert(!html.includes('studyMetronome'));console.log('Métronome partagé : contrôles syntaxiques et tests de parcours réussis.');
