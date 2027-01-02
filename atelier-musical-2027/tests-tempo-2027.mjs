import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const from=html.indexOf('const SequenceTempo=(()=>'),T=new Function(html.slice(from,html.indexOf('const CompingUI=',from))+';return SequenceTempo')();
const A='Am→F',B='C→F';
const x=(key,bpm,outcome,completed=outcome==='success')=>({key,bpm,outcome,completed});
const next=(list,key=A,target)=>T.suggest([{outcome:'not_assessed',attempts:list}],key,60,target).value;
// Échec interrompu : on revient à la dernière vitesse réussie.
assert.equal(next([x(A,48,'success')]),50);
assert.equal(next([x(A,48,'success'),x(A,50,'difficult')]),48);
// T2 : jamais vers une vitesse ratée depuis.
assert.equal(next([x(A,48,'success'),x(A,48,'difficult'),x(A,50,'difficult')]),46);
assert.equal(next([x(A,48,'success'),x(A,46,'difficult'),x(A,50,'difficult')]),44);
// Un vieil échec dépassé ne compte plus.
assert.equal(next([x(A,40,'difficult'),x(A,48,'success'),x(A,50,'difficult')]),48);
// T1 : deux transitions dans un bloc noté « difficile », dans les deux ordres.
for(const list of [[x(A,50,'difficult'),x(B,50,null,true)],[x(B,50,null,true),x(A,50,'difficult')]]){
 const h=[{outcome:'success',attempts:[x(A,48,'success'),x(B,50,'success')]},{outcome:'difficult',attempts:list}];
 assert.equal(T.suggest(h,A,60).value,48);
 assert.equal(T.suggest(h,B,60).value,53);
}
// T3 : sans évaluation, un essai est neutre, complet ou non.
assert.equal(next([x(A,48,'success'),x(A,50,null,false),x(A,50,null,true)]),50);
assert.deepEqual(T.suggest([{outcome:'difficult',attempts:[x(A,50,null,false)]}],A,60),{value:60,info:''});
// Une série incomplète ne peut pas être une réussite.
assert.equal(next([x(A,48,'success',false)]),60);
assert.equal(next([x(A,48,'assisted')]),48);
assert.equal(next([x(A,58,'success')],A,60),60);
assert.equal(next([x(A,20,'difficult')]),20);
// Ancien journal v16.11 à v16.13.
assert.equal(T.suggest([{outcome:'success',sequence:{key:A,bpm:48}}],A,60).value,50);
assert.equal(T.suggest([{outcome:'success',sequence:{key:A,bpm:48}},{outcome:'not_assessed',attempts:[x(A,50,'difficult')]}],A,60).value,48);
assert.equal(T.restore({sequence:{key:A,bpm:48}})[0].outcome,null);
assert.deepEqual(T.restore({attempts:'abîmé'}),[]);
assert.equal(T.suggest([null,{attempts:[null,{key:A,bpm:'48',outcome:'success'}]}],A,60).value,60);
// Liste bornée, essais évalués gardés en priorité.
let list=[x(A,48,'success')];for(let i=0;i<60;i++)list=T.add(list,x(A,50,null,false));
assert.equal(list.length,30);assert.equal(list[0].outcome,'success');
// Le journal garde les essais et n'écrit plus la séquence unique.
const {recordResult,newState}=new Function(html.slice(html.indexOf('const VERSION ='),html.indexOf('\n};',html.indexOf('const REF='))+3)+'return {recordResult,newState}')();
const block={type:'exercise',taskId:'t',skillId:'ga.accords.barres',domain:'Accompagnement guitare',group:'g',minutes:5,loads:{}};
const h=recordResult(newState(),block,{date:'2027-01-02',minutes:5,outcome:'difficult',attempts:[x(A,50,null,false)]}).history[0];
assert.equal(h.attempts[0].outcome,null);assert(!('sequence' in h));
// Une seule réponse : le bilan du bloc est prérempli par le dernier essai évalué de chaque enchaînement.
assert.equal(T.blockOutcome([]),'not_assessed');
assert.equal(T.blockOutcome([x(A,50,null,true)]),'not_assessed');
assert.equal(T.blockOutcome([x(A,50,'difficult'),x(A,48,'success')]),'success');
assert.equal(T.blockOutcome([x(A,50,'difficult'),x(B,50,'success')]),'difficult');
console.log('Tempo par enchaînement : échec, neutralité, deux transitions, ancien journal et limites OK');
