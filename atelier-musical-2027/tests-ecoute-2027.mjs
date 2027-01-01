import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const dsp=new Function(html.slice(html.indexOf('const AudioAnalysis='),html.indexOf('const WeeklyEngine='))+';return AudioAnalysis')();
const sr=24000;
const tone=(a,at,dur,hz,vol=1)=>{
 for(let k=0;k<Math.round(dur*sr);k++)a[Math.round(at*sr)+k]=.7*vol*Math.sin(k*2*Math.PI*hz/sr);
};
const config={mode:'note',instrument:'voice',a4:440,bpm:100,tolerance:50,notes:[60],beats:[]};
for(const split of [true,false]){
 const a=new Float32Array(4*sr);
 if(split){tone(a,.2,1.55,262);tone(a,2,1.55,262)}else tone(a,.2,3.2,262);
 const r=dsp.analyze(a,sr,config);
 assert.ok(r.metrics.voicedSec>=3);
 assert.equal(r.heldSeconds>=3,!split);
}
for(const wrong of [true,false]){
 const a=new Float32Array(3*sr);
 [262,330,392,330].forEach((hz,i)=>tone(a,.3+i*.6,.45,wrong?262:hz));
 const r=dsp.analyze(a,sr,{...config,mode:'melody',instrument:'keyboard',notes:[60,64,67,64]});
 assert.equal(r.metrics.matched,wrong?1:4);
}
for(const accent of [0,3]){
 const a=new Float32Array(3*sr);
 for(let i=0;i<4;i++)tone(a,.3+i*.6,.12,262,i===accent?1:.4);
 const r=dsp.analyze(a,sr,{...config,mode:'rhythm',instrument:'percussion',notes:[],beats:[0,1,2,3]});
 assert.equal(r.metrics.matched,4);
 assert.equal(r.levels.indexOf(Math.max(...r.levels)),accent);
}
console.log('Tenue continue, interruption, hauteurs et accents vérifiés.');
