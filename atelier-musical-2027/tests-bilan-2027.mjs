import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const {Baseline:B,REF,AXES}=new Function(html.slice(html.indexOf('const VERSION ='),html.indexOf('\n};',html.indexOf('const REF='))+3)+'return {Baseline,REF,AXES}')();
const date='2027-01-02';
assert.equal(B.tests.length,5);
for(const [i,[,skillId,axis]] of B.tests.entries()){
 assert(REF.competencies.some(c=>c.id===skillId)&&AXES[axis]);
 const baseline={test:i,a:0,b:4,bpm:i===1?null:60,context:'mesure 1'};
 assert(B.valid(baseline));
 for(const b of [null,undefined,'',5,-1,1.5])assert(!B.valid({...baseline,b}));
 assert(!B.comparable(baseline,{...baseline,context:'mesure 2'}));
 assert(!B.comparable(baseline,{...baseline,bpm:75}));
 assert(B.comparable(baseline,{...baseline,b:0}));
 const h={date,baseline,skillId};
 assert.deepEqual(B.series([{...h,date:'2027-01-03'},h,{date,skillId}],date,i),[h]);
}
const a={key:'A',label:'accords',completed:true,bpm:60,outcome:'difficult'};
const history=[{date,outcome:'success',attempts:[a,{...a,bpm:70,outcome:null},{...a,bpm:80,outcome:'success',completed:false},{...a,key:'B',outcome:'assisted',completed:false}]},
 {date,outcome:'difficult',attempts:[{...a,bpm:55,outcome:'success'}]},
 {date,outcome:'success',sequence:{key:'C',bpm:40}},
 {date,outcome:'success',attempts:[],sequence:{key:'D',bpm:42}},
 {date:'2027-02-01',attempts:[a]}];
const before=JSON.stringify(history);
const groups=B.transitions(history,date);
assert.equal(groups.length,3);
assert.deepEqual(groups[0].list.map(x=>[x.bpm,x.outcome]),[[60,'difficult'],[55,'success']]);
assert.equal(groups[1].list[0].complete,false);
assert.equal(groups[2].list[0].legacy,true);
assert.equal(JSON.stringify(history),before);
console.log('Bilan initial et lecture indépendante des essais OK');
