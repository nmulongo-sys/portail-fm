// Régression : équilibre des longues séances et garde-fous de charge.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi))new Function(m[1]);
const {generatePlan,REF,newState}=new Function(html.slice(html.indexOf('const VERSION ='),html.indexOf('/* === INTERFACE === */'))+'return {generatePlan,REF,newState}')();
const date='2026-12-29';
const run=(minutes,extra={},state=newState())=>generatePlan(REF,state,{minutes,date,...extra});
const time=(p,d)=>p.blocks.filter(b=>b.domain===d).reduce((n,b)=>n+b.minutes,0);
const bass='Contrebasse';
const plans=[30,60,90,120,180,240].map(m=>run(m));
for(const p of plans){
 assert.equal(p.blocks.reduce((n,b)=>n+b.minutes,0)+p.freeMinutes,p.requestedMinutes);
 assert.equal(p.exerciseMinutes,p.blocks.filter(b=>b.type==='exercise').reduce((n,b)=>n+b.minutes,0));
 for(const k of Object.keys(p.caps))assert((p.sessionLoad[k]??0)+(p.dayLoad[k]??0)<=p.caps[k]);
 assert(p.blocks.filter(b=>b.skillId==='gc.barres'||b.skillId==='ga.accords.barres').every(b=>b.minutes===3));
 assert(p.blocks.filter(b=>b.type==='exercise').length===new Set(p.blocks.filter(b=>b.type==='exercise').map(b=>b.taskId)).size);
 let continuous=0;for(const b of p.blocks){continuous=b.type==='pause'?0:continuous+b.minutes;assert(continuous<=25);}
}
assert(time(plans[2],bass)>=12);assert(time(plans[3],bass)>=20);assert(time(plans[4],bass)>=28);assert(time(plans[5],bass)>=time(plans[4],bass));
assert(time(plans[4],'Formation musicale')>=35);assert(time(plans[4],'Guitare classique')>=35);
assert(plans[4].freeMinutes<=12);
const tire=run(180,{fatigue:{leftHand:'tired',rightHand:'tired'}}),court=run(60,{fatigue:{leftHand:'tired',rightHand:'tired'}});
assert.equal(tire.caps.leftHand,court.caps.leftHand);assert.equal(tire.caps.rightHand,court.caps.rightHand);
const low=run(180,{energy:'low'});assert.equal(low.caps.leftHand,run(60,{energy:'low'}).caps.leftHand);
const no=run(180,{availableDomains: ['Formation musicale','Guitare classique']});assert.equal(time(no,bass),0);
const inaccessible=run(180,{fatigue:{leftHand:'unavailable',rightHand:'unavailable'}});assert.equal(time(inaccessible,bass),0);
const state=newState();state.history.push({date,taskId:'gc.arpeges',skillId:'gc.arpeges',domain:'Guitare classique',minutes:20,loads:{rightHand:20},outcome:'success'});
const later=run(120,{},state);assert.equal(later.dayLoad.rightHand,20);assert((later.sessionLoad.rightHand??0)+20<=later.caps.rightHand);
const saved=newState();for(const c of REF.competencies)saved.skills[c.id]={mastery:3,lastPractice:'2026-12-28',nextReview:'2027-01-02'};
const early=run(180,{},saved);assert(time(early,bass)>=25);
const hint=run(180,{weeklyHint:{projectedMinutes:{Contrebasse:120},taskCounts:{'cb.archet':2}}});assert(time(hint,bass)>=25);
console.log('Planification : six durées, équilibre, priorités, fatigue, indisponibilité, historique et révisions anticipées OK.');
