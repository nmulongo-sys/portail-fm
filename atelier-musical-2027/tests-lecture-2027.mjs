import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// Le premier rendu précède showModal. Aucun doigté n’est fourni en solfège.
const source=readFileSync(new URL('./pratique.js',import.meta.url),'utf8');
const fields={};
const paint=new Function('$','Adaptive',source.replace('return {range,isStudy','return {paint,range,isStudy')+'\nreturn Practice.paint;')(
  id=>fields[id]??={}, {renderMeasure:()=>'<svg/>',noteName:()=>'Do'}
);
const measures=[{number:1,events:[{start:0,duration:1,pitch:{}},{start:1,duration:1}]}];
const state={inst:'fm',carcassi:false,measures};
paint(state,0,0);
assert.equal(fields.playStaff.innerHTML,'<svg/>');
assert.equal(fields.playKey.textContent,'');
assert.equal(fields.playNotes.textContent,'Do');
paint(state,0,1);
assert.equal(fields.playNotes.textContent,'Silence');
assert.equal(state.at,1);
