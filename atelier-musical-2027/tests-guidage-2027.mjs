import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
function section(name,until){
 const code=html.slice(html.indexOf('const '+name+'=(()=>'),html.indexOf(until,html.indexOf('const '+name+'=(()=>')));
 return new Function(code+';return '+name)();
}
const Guide=section('Guide','const $=id=>'),Duo=section('Duo','const CompingUI=');
const ids=[...html.matchAll(/"id": "([a-z]+\.[^"]+)",\s+"domain":/g)].map(m=>m[1]);
assert(ids.length>=46);
for(const id of ids){
 assert.ok(Guide.tips[id]?.[1],id);
 assert(!/couture/i.test(Guide.tips[id][1]));
}
const study={steps:[{instruction:'Am (x02210), Am7 (x02010), Em (022000), Em7 (020000), Dm7 (xx0211)'}]};
// Une simple liste d'accords n'est pas une transition : seule une flèche ou un tiret en déclare une.
assert(Duo.pairs('ouverts',study).every(p=>p.free));
assert.deepEqual(Duo.pairs('ouverts',{goal:'Am (x02210) → Em (022000)'}),[['Am','Em']]);
assert(Duo.pairs('septiemes',study).every(p=>p.some(n=>n.includes('7'))));
assert(Duo.pairs('barres',study).every(p=>p.free));
assert(Duo.pairs('ouverts',null)[0].free);
assert.match(Duo.cue('Am','Em'),/majeur sur la corde 4/);
assert.match(Duo.cue('Em','Am'),/annulaire sur la corde 3/);
for(const [n,[f,d]] of Object.entries(Duo.shapes)){
 assert.equal(f.length,6);assert.equal(d.length,6);
 [...f].forEach((v,i)=>assert.equal(+v>0,+d[i]>0,n));
 assert.doesNotMatch(Duo.diagram(n,'Am'),/NaN|undefined/);
}
assert.equal(Guide.label({taskId:'x::rep-p',skillId:'gc.pieces.filage',label:'Valse'}),'Valse');
console.log(ids.length+' compétences, sélection des accords, doigtés et titres OK');
