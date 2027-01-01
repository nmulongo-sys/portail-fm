import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// Le premier rendu précède showModal. Aucun doigté n’est fourni en solfège.
const source=readFileSync(new URL('./pratique.js',import.meta.url),'utf8');
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const N=new Function(html.slice(html.indexOf('const Adaptive=(()=>'),html.indexOf('const AudioAnalysis='))+';return Adaptive')();
const fields={},doc={createElement:()=>({})};
const paint=new Function('$','Adaptive','doc',source.replace('const tag=document.createElement','const tag=doc.createElement').replace('return {range,isStudy','return {paint,range,isStudy')+'\nreturn Practice.paint;')(
  id=>fields[id]??={replaceChildren(){this.textContent=''},append(e){this.textContent+=e.textContent}}, {...N,renderMeasure:()=>'<svg/>',noteName:()=>'Do'},doc
);
const measures=[{number:1,events:[{start:0,duration:1,pitch:{}},{start:1,duration:1}]}];
const state={inst:'fm',carcassi:false,measures};
paint(state,0,0);
assert.equal(fields.playStaff.innerHTML,'<svg/>');
assert.equal(fields.playKey.textContent,'');
assert.equal(fields.playActions.textContent,'Jouer · Do');
paint(state,0,1);
assert.equal(fields.playActions.textContent,'Silence');
assert.equal(state.at,1);

const {Practice:P,Fragments:F}=new Function(source+';return {Practice,Fragments};')();
const bars=P.carcassi(N);
const part=F.score(bars,6,6,1,2).parts[0].view;
const views=[0,1/3,2/3].map(highlight=>N.renderMeasure(part,{instrument:'guitare',highlight,rhythm:false}));
for(const [i,svg] of views.entries()){
 assert.equal((svg.match(/data-cursor=/g)||[]).length,1);
 assert.equal((svg.match(/data-state="attack"/g)||[]).length,1);
 assert.equal((svg.match(/data-state="hold"/g)||[]).length,i?2:1);
 assert.equal((svg.match(/data-tuplet="3"/g)||[]).length,1);
 assert.match(svg,/data-tie="in"/);
 assert.doesNotMatch(svg,/NaN|undefined/);
}
assert.deepEqual(part.events.filter(e=>N.noteState(e,0)==='attack').map(e=>e.pitch.midi),[76]);
assert.deepEqual(part.events.filter(e=>N.noteState(e,0)==='hold').map(e=>e.pitch.midi),[59]);
const [poly]=P.technique(N,'gc.polyphonie');
assert.equal(poly[0].events.filter(e=>N.noteState(e,0)==='attack').length,2);
assert.equal(poly[0].events.filter(e=>N.noteState(e,1)==='hold').length,1);
assert.equal(N.noteState({pitch:{},start:1,duration:1},1),'attack');
assert.equal(N.noteState({pitch:{},start:1,duration:1,tieStop:true},1),'hold');
assert.equal(N.noteState({pitch:null,start:0,duration:1},0),'rest');
const embedded=JSON.parse(html.split('const NOTATION_ENGINE_HTML = ')[1].split('\n')[0].slice(0,-1));
const shared=s=>s.slice(s.indexOf('function noteState('),s.indexOf('\n}',s.indexOf('function renderMeasure('))+2);
assert.equal(shared(html),shared(embedded));
console.log('Attaques, tenues, liaisons, curseur, polyphonie et triolets OK');
