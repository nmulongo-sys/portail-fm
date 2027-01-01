import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8'),html=read('index.html');
const N=new Function(html.slice(html.indexOf('const Adaptive=(()=>'),html.indexOf('const AudioAnalysis='))+';return Adaptive')();
const P=new Function(read('pratique.js')+';return Practice')();
assert.deepEqual(P.range('m. 3–8',24),[3,8]);
assert(P.isStudy({piece:{category:'classique',title:'Andantino',author:'Carcassi'}}));
assert(!P.isStudy({piece:{category:'classique',title:'Carcassi op.60 n°13'}}));
const ms=P.carcassi(N);
assert.equal(ms.length,24);
for(const [i,t,s,f] of [[3,0,6,0],[4,0,5,0],[4,2,3,6],[4,4,2,5],[5,20,3,2],[5,22,2,2],[6,0,5,1],[6,2,3,0],[6,4,2,2],[7,6,2,5],[7,18,2,4]]){
 const e=ms[i-1].events.find(e=>e.start===t/6);
 assert.deepEqual(e.placement,{string:s,fret:f});
}
assert.equal(ms[7].events.at(-1).pitch,null);
assert.deepEqual(P.gesture(5,9)[1][1],P.gesture(6,0)[1][0]);
assert.equal(P.gesture(4,0)[2],true);
for(const m of ms){
 for(const t of P.times(m)){
 const g=P.gesture(m.number,Math.round(t*3));
 assert.doesNotMatch(P.neck(m.events.filter(e=>e.start===t),'guitare',g),/undefined|NaN/);
 assert.doesNotMatch(N.renderMeasure(m,{instrument:'guitare',highlight:t}),/undefined|NaN/);
 }
}
for(const ex of N.EXERCISES){
 const score=N.generateExercise(ex.id,{count:4});
 assert.equal(score.measures.length,4);
 N.annotate(score,score.instrument);
}
console.log('Pratique OK • 24 mesures, déplacements, doigtés et exercices');
for(const code of ['main_droite','main_gauche','barres','gammes','arpeges','polyphonie']){
 const [ms]=P.technique(N,'gc.'+code);
 for(const m of ms)for(const e of m.events){
  if(e.pitch)assert.equal(e.placementSource,'import');
  assert.doesNotMatch(P.fingerGuide([{...e,attack:true}],m.events)[0],/undefined/);
 }
}
// Simule ouverture, décompte, animation, pause et fermeture avec une horloge contrôlée.
const no=()=>{},ui={},element=()=>({style:{},options:[],onchange:no,insertAdjacentHTML:no,classList:{add:no},setAttribute:no,prepend:no,append:no,after:no,before:no,remove:no,replaceChildren:no,addEventListener:no,querySelectorAll:()=>[],querySelector:()=>element(),closest:()=>element(),parentElement:{after:no},reportValidity:()=>true,click(){this.onclick?.()}});
const $=id=>ui[id]??=element();
const doc={addEventListener:no,createElement:element};
const stop={stop:no,draw:no};
let now=1000;
const practice=new Function('document','$','Adaptive','MutationObserver','Option','window','MetroUI','JazzUI','ChantMemoryUI','CompingUI','updateClock','save','Date','remaining','Guide',read('pratique.js')+';return Practice')(doc,$,N,class{observe(){}},class{},{},stop,stop,stop,stop,no,no,{now:()=>now},t=>Math.ceil((t.ends-now)/1000),{tips:{}});
$('metroBpm').value=36;
const state={remaining:300,ends:null};
practice.mount({skillId:'gc.pieces.chantier',minutes:5},{piece:{category:'classique',title:'Andantino',author:'Carcassi'},part:{study:{range:'m. 3–8'}}},state);
assert.deepEqual(practice.fragment().parts.map(p=>[p.number,p.from,p.to]),[[3,3,4],[4,0,1]]);
assert.equal(practice.fragment().repeats,3);
assert.match($('playBar').textContent,/Dernier temps → premier temps/);
$('nextMove').click();assert.match($('playMoment').textContent,/2\/6/);
$('timerToggle').click();
practice.step({isCount:true});assert.equal(state.ends,null);
practice.step({isCount:false},{startAt:Infinity});assert.equal(state.ends,301000);
practice.elapsed(1.7,{bpm:36,beats:4,unit:'noire'});
assert.match($('playCue').textContent,/case 5/);
now+=7000;practice.pause();assert.equal(state.remaining,293);assert.equal(state.ends,null);
$('timerToggle').click();practice.step({isCount:false},{startAt:Infinity});now+=3000;
practice.close();assert.equal(state.remaining,290);assert.equal(state.ends,null);
console.log('Décompte, geste suivant, pause et fermeture OK');
