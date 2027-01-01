// Données de jeu déjà publiques du carnet Andantino-jeu (ANDA, édition Mutopia).
const Practice=(()=>{
const bars=[[[0,18,57,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,78,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,6,76,"c"],[14,2,69,"a"],[16,2,73,"a"],[18,6,57,"b"],[20,2,69,"a"],[22,2,73,"a"]],[[0,18,56,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,78,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,76,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,56,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,18,52,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,81,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,80,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,52,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,18,57,"b"],[2,2,73,"a"],[4,2,76,"a"],[6,6,83,"c"],[8,2,73,"a"],[10,2,76,"a"],[12,6,81,"c"],[14,2,73,"a"],[16,2,76,"a"],[18,6,57,"b"],[20,2,73,"a"],[22,2,76,"a"]],[[0,18,57,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,80,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,6,78,"c"],[14,2,69,"a"],[16,2,73,"a"],[18,6,57,"b"],[20,2,69,"a"],[22,2,73,"a"]],[[0,18,58,"b"],[2,2,67,"a"],[4,2,73,"a"],[6,6,78,"c"],[8,2,67,"a"],[10,2,73,"a"],[12,6,76,"c"],[14,2,67,"a"],[16,2,73,"a"],[18,6,58,"b"],[20,2,67,"a"],[22,2,73,"a"]],[[0,12,59,"b"],[2,2,66,"a"],[4,2,69,"a"],[6,6,76,"c"],[8,2,66,"a"],[10,2,69,"a"],[12,12,59,"b"],[14,2,66,"a"],[16,2,69,"a"],[18,6,75,"c"],[20,2,66,"a"],[22,2,69,"a"]],[[0,18,52,"b"],[2,2,68,"a"],[4,2,71,"a"],[6,2,76,"c"],[8,2,68,"a"],[10,2,71,"a"],[12,6,64,"c"]],[[0,18,52,"b"],[2,2,68,"a"],[4,2,71,"a"],[6,6,78,"c"],[8,2,68,"a"],[10,2,71,"a"],[12,6,76,"c"],[14,2,68,"a"],[16,2,71,"a"],[18,6,64,"b"],[20,2,68,"a"],[22,2,71,"a"]],[[0,18,52,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,80,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,6,78,"c"],[14,2,69,"a"],[16,2,73,"a"],[18,6,64,"b"],[20,2,69,"a"],[22,2,73,"a"]],[[0,18,52,"b"],[2,2,70,"a"],[4,2,73,"a"],[6,6,79,"c"],[8,2,70,"a"],[10,2,73,"a"],[12,6,78,"c"],[14,2,70,"a"],[16,2,73,"a"],[18,6,64,"b"],[20,2,70,"a"],[22,2,73,"a"]],[[0,18,52,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,81,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,80,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,64,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,18,65,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,81,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,80,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,65,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,12,66,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,81,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,12,66,"b"],[14,2,69,"a"],[16,2,73,"a"],[18,6,81,"c"],[20,2,69,"a"],[22,2,73,"a"]],[[0,12,62,"b"],[2,2,74,"a"],[4,2,78,"a"],[6,6,83,"c"],[8,2,74,"a"],[10,2,78,"a"],[12,12,62,"b"],[14,2,74,"a"],[16,2,78,"a"],[18,6,84,"c"],[20,2,74,"a"],[22,2,78,"a"]],[[0,18,61,"b"],[2,2,77,"a"],[4,2,80,"a"],[6,6,85,"c"],[8,2,77,"a"],[10,2,80,"a"],[12,3,73,"c"],[15,3,74,"c"],[18,3,71,"c"],[21,3,76,"c"]],[[0,18,57,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,78,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,6,76,"c"],[14,2,69,"a"],[16,2,73,"a"],[18,6,57,"b"],[20,2,69,"a"],[22,2,73,"a"]],[[0,18,57,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,81,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,80,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,57,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,18,57,"b"],[2,2,68,"a"],[4,2,71,"a"],[6,6,78,"c"],[8,2,68,"a"],[10,2,71,"a"],[12,6,76,"c"],[14,2,68,"a"],[16,2,71,"a"],[18,6,57,"b"],[20,2,68,"a"],[22,2,71,"a"]],[[0,18,57,"b"],[2,2,73,"a"],[4,2,76,"a"],[6,6,83,"c"],[8,2,73,"a"],[10,2,76,"a"],[12,6,81,"c"],[14,2,73,"a"],[16,2,76,"a"],[18,6,69,"b"],[20,2,73,"a"],[22,2,76,"a"]],[[0,18,66,"b"],[2,2,73,"a"],[4,2,76,"a"],[6,6,83,"c"],[8,2,73,"a"],[10,2,76,"a"],[12,6,82,"c"],[14,2,73,"a"],[16,2,76,"a"],[18,6,66,"b"],[20,2,73,"a"],[22,2,76,"a"]],[[0,24,62,"b"],[2,2,74,"a"],[4,2,78,"a"],[6,6,85,"c"],[8,2,74,"a"],[10,2,78,"a"],[12,6,83,"c"],[14,2,74,"a"],[16,2,78,"a"],[18,6,86,"c"],[20,2,74,"a"],[22,2,78,"a"]],[[0,12,63,"b"],[2,2,69,"a"],[4,2,71,"a"],[6,6,77,"c"],[8,2,69,"a"],[10,2,71,"a"],[12,12,64,"b"],[14,2,68,"a"],[16,2,74,"a"],[18,6,76,"c"],[20,2,68,"a"],[22,2,74,"a"]],[[0,12,57,"b"],[2,2,73,"a"],[4,2,76,"a"],[6,6,81,"c"],[8,2,73,"a"],[10,2,76,"a"],[12,6,69,"c"]]];
const tuning=[64,59,55,50,45,40];
function carcassi(N){
 const raw=bars.map((bar,i)=>{
  const events=bar.map(([t,d,n,part])=>{
   const pc=n%12,step='CCDDEFFGGAAB'[pc],alter=[1,3,6,8,10].includes(pc)?1:0;
   const string=i<8?(part==='b'?(n<57?6:5):part==='c'?(n===64?4:i===6?2:1):i===6?(n===66?4:3):n===73&&i===3?3:n<=71&&!(i===7&&n===71)?3:2):null;
   const fret=string?n-12-tuning[string-1]:null;
   return {pitch:N.pitch(step,Math.floor(n/12)-1,alter),start:t/6,duration:d/6,voice:part==='b'?2:1,
    type:d>=24?'whole':d>=12?'half':d>=6?'quarter':d>=2?'eighth':'16th',dots:d===18?1:0,
    technical:string&&fret>=0?{string,fret}:{},tuplet:d===2?{actual:3}:null};
  });
  if(i===7)events.push({pitch:null,start:3,duration:1,type:'quarter',voice:1,dots:0});
  return {number:i+1,beats:4,beatType:4,length:4,clef:'G',fifths:3,events};
 });
 return N.annotate({measures:raw},'guitare').measures;
}
function range(text,total){
 const m=String(text).match(/(?:^|\b(?:m|mesures?)\.?\s*)(\d+)\s*(?:[-–—à]\s*(\d+))?/i);
 const a=Number(m?.[1]),b=Number(m?.[2]||a);
 return a>=1&&b>=a&&b<=total?[a,b]:[1,total];
}
function isStudy(match){
 const p=match?.piece;
 if(p?.category!=='classique')return false;
 const notes=JSON.stringify(match.part?.study||p.study||{});
 if(/andantino|carcassi/i.test(p.title)&&/la♯/i.test(notes)&&/do♯/i.test(notes)&&/III→V/.test(notes))return true;
 return /carcassi/i.test(p.title+' '+p.author)&&/andantino|60\D{1,15}0?3\b|(?:nº|n°|no\.?|étude)\s*3\b/i.test(p.title);
}
const fingers=['à vide','index','majeur','annulaire','auriculaire'];
// [corde, case, doigt]. On montre également les appuis préparés entre deux attaques.
function gesture(n,k){
 const pair=(s,f,g)=>[[3,s,f],[2,g,1]];
 if(n===3||n===4){
  const next=n===3?5:2,shape=n===3?pair(4,2,3):pair(6,2,5);
  if(n===4&&k===0)return ['Joue le la à vide au pouce. Déplace la main vers la case 5.',shape,true];
  if(k>=9)return ['Termine le triolet. Garde ces deux doigts et regarde la case '+next+'.',shape];
  return ['Garde le majeur sur la corde 3 et l’index sur la corde 2.',shape];
 }
 if(n===5){
  if(k===0)return ['Joue le la à vide. Ramène l’index vers la case 2.',[[3,2,1],[2,2,1]],true];
  if(k>=9)return ['Relâche le barré sur le la à vide. Pose le majeur sur la corde 3 et l’annulaire sur la 2.',[[3,2,2],[2,2,3]]];
  return ['Avec l’index, couvre les cordes aiguës en case 2. Relâche la pression au 4ᵉ temps.',[[3,2,1],[2,2,1]]];
 }
 if(n===6)return ['Garde l’annulaire sur do♯. Lève le majeur pour le sol à vide. Pose l’index sur le la♯.',[[2,2,3],[5,1,1]]];
 if(n===7)return [k<3?'Joue la basse au pouce, puis les cordes 4 et 3 avec index et majeur droits.':k<9?'Auriculaire en case 5 sur la corde 2 pour le mi.':'Ramène l’auriculaire en case 4 sur la même corde pour le ré♯.',k<3?[]:[[2,k<9?5:4,4]]];
 if(n===8&&k>=9)return ['Étouffe les cordes. Compte le 4ᵉ temps entier avant de reprendre.',[]];
}
// Courtes études originales. Chaque geste donne corde, case et doigt gauche.
function technique(N,id){
 const open=[[5,0,0],[3,0,0],[2,0,0],[1,0,0]];
 const doMaj=[[5,3,3],[4,2,2],[3,0,0],[2,1,1]];
 const scale=[[5,3,3],[4,0,0],[4,2,2],[4,3,3],[3,0,0],[3,2,2],[2,0,0],[2,1,1]];
 const plans={
 'gc.main_droite':['Cordes à vide · pouce, index, majeur, annulaire',[open]],
 'gc.arpeges':['Do majeur · laisse résonner les notes de l’accord',[doMaj]],
 'gc.main_gauche':['Déplacement de l’index pendant le mi à vide',[[[2,3,1],[1,0,0],[2,5,1],[1,0,0]]]],
 'gc.barres':['Petit barré · couvre les cordes 1 et 2, relâche au silence',[[[2,2,1],[1,2,1],null,null]]],
 'gc.gammes':['Do majeur · une octave, aller et retour',[scale.slice(0,4),scale.slice(4),scale.slice(3,7).reverse(),[...scale.slice(0,3).reverse(),null]]],
 'gc.polyphonie':['Tiens la basse et fais ressortir la mélodie',[[[1,0,0],[1,1,1],[1,3,3],[1,0,0]]]]
 };
 const plan=plans[id];if(!plan)return;
 function note(v,start,duration=1){
  const [string,fret,f]=v||[],n=tuning[string-1]+12+fret,pc=n%12;
  return {start,duration,voice:duration===4?2:1,type:duration===4?'whole':'quarter',dots:0,
   pitch:v?N.pitch('CCDDEFFGGAAB'[pc],Math.floor(n/12)-1,[1,3,6,8,10].includes(pc)?1:0):null,
   technical:v?{string,fret,fingering:String(f)}:{}};
 }
 const measures=plan[1].map((row,i)=>{
  const events=row.map((v,k)=>note(v,k));
  if(id==='gc.polyphonie')events.unshift(note([5,0,0],0,4));
  return {number:i+1,beats:4,beatType:4,length:4,clef:'G',fifths:0,events};
 });
 return [N.annotate({measures},'guitare').measures,plan[0]];
}
function fingerGuide(active,next){
 const marks=[],actions=[];
 for(const e of active){
  const v=e.placement;if(!v)continue;
  const f=e.technical?.fingering;
  if(v.fret&&/^[1-4]$/.test(f)){
   marks.push([v.string,v.fret,Number(f)]);
   actions.push((e.attack?'Pose':'Garde')+' '+(['','l’index','le majeur','l’annulaire','l’auriculaire'][f])+' sur la corde '+v.string+', case '+v.fret);
  }else if(e.attack)actions.push('Joue la corde '+v.string+(v.fret?', case '+v.fret:' à vide'));
 }
 const after=next.filter(e=>e.placement).map(e=>{
  const v=e.placement,f=e.technical?.fingering;
  return (v.fret&&/^[1-4]$/.test(f)?fingers[f]+' · ':'')+'corde '+v.string+(v.fret?' case '+v.fret:' à vide');
 });
 return [(actions.join(' + ')||(!active.length?'Silence':'Voir la portée'))+(after.length?' → '+after.join(' + '):''),marks];
}
function times(m){return [...new Set(m.events.map(e=>e.start))].sort((a,b)=>a-b);}

function neck(events,inst,guide){
 const marks=guide?.[1]||[];

 const strings=inst==='guitare'?tuning:[43,38,33,28], frets=events.map(e=>e.placement?.fret).filter(Boolean);
 const low=Math.max(1,Math.min(5,...frets)-1),high=Math.max(7,...frets),w=300/(high-low+1);
 let s='<svg role="img" aria-label="Manche animé" viewBox="0 0 360 '+(strings.length*15+30)+'">';
 for(let f=low;f<=high;f++){
  const x=48+(f-low)*w;
  s+='<path stroke="#b3bfb4" d="M'+x+' 20v'+(strings.length*15)+'"/><text x="'+(x+w/2)+'" y="13" text-anchor="middle" font-size="11">'+f+'</text>';
 }
 strings.forEach((v,i)=>{
  const y=28+i*15;
  s+='<text x="1" y="'+(y+4)+'" font-size="11">'+['Mi','Si','Sol','Ré','La','Mi'][i+6-strings.length]+'</text><path stroke="#788d81" d="M48 '+y+'h300"/>';
 });
 for(const e of events){
  if(!e.placement)continue;
  const {string,fret}=e.placement;
  if(marks.some(v=>v[0]===string&&v[1]===fret))continue;
  const x=fret?48+(fret-low+.5)*w:34,y=28+(string-1)*15;
  s+='<circle cx="'+x+'" cy="'+y+'" r="7.5" fill="'+(e.attack?'#b45014':'#204d3d')+'"/><text x="'+x+'" y="'+(y+3.5)+'" text-anchor="middle" font-size="10" fill="white"> '+(marks.length?(fret?'•':'0'):fret)+'</text>';
 }
 for(const [string,fret,finger] of marks){
  const x=48+(fret-low+.5)*w,y=28+(string-1)*15;
  const hit=events.some(e=>e.attack&&e.placement?.string===string&&e.placement.fret===fret);
  s+='<circle cx="'+x+'" cy="'+y+'" r="7.5" stroke="'+(guide[2]?'#2864b0':'white')+'" fill="'+(guide[2]?'#eff6ff':hit?'#b45014':'#204d3d')+'"/><text x="'+x+'" y="'+(y+3.5)+'" text-anchor="middle" font-size="11" fill="'+(guide[2]?'#164e8e':'white')+'">'+finger+'</text>';
 }
 return s+'</svg>';
}
function transitionActive(){return !!current?.loop;}
function transition(ms,i){
 const m=ms[i],next=ms[i+1];
 if(!m||!next||m.beats!==next.beats||m.beatType!==next.beatType)return null;
 const meter=m.beats+'/'+m.beatType;
 if(!['2/4','3/4','4/4','6/4','6/8','9/8','12/8'].includes(meter))return null;
 const unit=m.beatType===8?1.5:1,start=m.length-unit;
 if(start<0||next.length<unit)return null;
 const parts=[m,next].map((bar,k)=>{
  const offset=k?0:start;
  const events=bar.events.filter(e=>e.start<offset+unit-1e-6&&e.start+e.duration>offset+1e-6)
   .map(e=>({...e,start:Math.max(0,e.start-offset),tieStop:e.tieStop||e.start<offset-1e-6,duration:Math.min(e.start+e.duration,offset+unit)-Math.max(offset,e.start)}));
  return {...bar,length:unit,events};
 });
 const steps=parts.flatMap((part,k)=>[...new Set([0,...times(part)])].map(t=>({index:i+k,at:t+(k?0:start),beat:k+t/unit})));
 return {i,meter,unit,start,parts,steps};
}
function paintTransition(z,index,at,options){
 const {parts,i,start,unit}=z.loop;
 const k=index-i;
 const strip=document.createElement('div');
 strip.style.cssText='display:flex;gap:4px;align-items:stretch';
 parts.forEach((part,j)=>{
  const cell=document.createElement('div');
  cell.style.cssText='flex:1;min-width:0;text-align:center;border-radius:8px;padding:3px;background:'+(j===k?'#e4f2e7':'#f6f7f5');
  const label=document.createElement('b');
  label.textContent='M. '+part.number+' · temps '+(j?1:Math.round(start/unit)+1);
  cell.append(label);
  cell.insertAdjacentHTML('beforeend',Adaptive.renderMeasure(part,{...options,highlight:j===k?at-(j?0:start):null}));
  strip.append(cell);
 });
 $('playStaff').replaceChildren(strip);
 $('playBar').textContent='Dernier temps → premier temps · × 3';
 const steps=z.loop.steps,pos=steps.findIndex(s=>s.index===index&&Math.abs(s.at-at)<1e-6);
 $('playMoment').textContent='Geste '+(pos+1)+'/'+steps.length;
}
if(typeof document==='undefined')return {range,isStudy,transition,carcassi,neck,gesture,times,technique,fingerGuide};
let current;
function pause(){
 const z=current;if(!z)return;
 if(z.t.ends){z.t.remaining=remaining(z.t);z.t.ends=null;save();}
 z.pending=false;z.playing=false;
 MetroUI.stop();JazzUI.stop();CompingUI.stop();ChantMemoryUI.stop();
 updateClock();
}
function paint(z,index,at){
 const m=z.measures[index];if(!m)return;
 const active=m.events.filter(e=>e.pitch&&e.start<=at+.00001&&e.start+e.duration>at+.00001).map(e=>({...e,attack:!e.tieStop&&Math.abs(e.start-at)<.00001}));
 const str=z.inst!=='fm';
 let guide=z.carcassi&&gesture(m.number,Math.round(at*3));
 const list=times(m),pos=list.indexOf(at);
 if(!guide&&z.inst==='guitare'){
  const steps=z.loop?.steps;
  const next=steps?.[(steps.findIndex(s=>s.index===index&&Math.abs(s.at-at)<1e-6)+1)%steps.length];
  const dest=next?z.measures[next.index]:pos===list.length-1?z.measures[index+1<+$('playTo').value?index+1:+$('playFrom').value-1]:m;
  const nextAt=next?next.at:dest===m&&pos<list.length-1?list[pos+1]:times(dest)[0];
  guide=fingerGuide(active,dest.events.filter(e=>e.start===nextAt&&!e.tieStop));
  if(m.cue)guide[0]=m.cue;
 }
 z.at=at;
 $('playCue').textContent=guide?guide[0]:'';
 $('playKey').textContent=guide?.[1]?.length?'Doigts · 1 index · 2 majeur · 3 annulaire · 4 auriculaire · 0 à vide'+(guide[2]?' · bleu = à préparer':''):str?'Orange = jouer · vert = tenir · chiffres = cases ou positions':'';
 $('playMoment').textContent='Temps '+(1+Math.floor(at))+(z.carcassi?' · '+(Math.round(at*3)%3+1)+'/3':' · geste '+(pos+1)+'/'+list.length);
 
 $('playBar').textContent='Mesure '+m.number+' · '+(index+1)+'/'+z.measures.length;
 const options={instrument:z.inst,showTab:str&&$('playTab').checked,showNames:false,showFingers:false,rhythm:false,highlight:at};
 if(z.loop)paintTransition(z,index,at,options);else $('playStaff').innerHTML=Adaptive.renderMeasure(m,options);
 $('playNeck').innerHTML=str?neck(active,z.inst,guide):'';
 $('playNotes').textContent=active.map(e=>Adaptive.noteName(e.pitch)+(str&&e.placement?' · corde '+e.placement.string+' '+(e.placement.fret?(z.inst==='guitare'?'case ':'+ ')+e.placement.fret:'à vide'):'')).join('  /  ')||'Silence';
 z.index=index;
}
function step(p,c){
 const z=current;if(!z||!z.playing||p.isCount)return;
 if(z.pending){z.pending=false;z.t.ends=Date.now()+z.t.remaining*1000;save();updateClock();}
 }
function elapsed(seconds,c){
 const z=current;if(!z?.playing||!z.measures.length||z.pending)return;
 const beat=seconds*c.bpm/60;
 if(z.loop){
  const phase=beat%2;
  const s=z.loop.steps.filter(s=>s.beat<=phase+1e-6).pop();
  if(z.index!==s.index||z.at!==s.at)paint(z,s.index,s.at);
  return;
 }
 const a=+$('playFrom').value-1,b=+$('playTo').value;
 const i=a+Math.floor(beat/c.beats)%(b-a);
 const at=beat%c.beats*(c.unit==='noire pointée'?1.5:1);
 const moment=times(z.measures[i]).filter(t=>t<=at+1e-6).pop()??0;
 if(z.index!==i||z.at!==moment)paint(z,i,moment);
}
function begin(){if(current){current.pending=current.playing=true;updateClock();}}
function stopped(){if(current?.playing){current.playing=false;pause();}}
function clock(n){
 if(!current)return;
 if(!n&&current.playing&&!current.pending){pause();return;}
 $('timerToggle').textContent=current.playing||current.t.ends?'Pause':n===0?'Recommencer':current.t.remaining<current.b.minutes*60?'Reprendre':'Démarrer';
}
function mount(b,match,t){
 const host=$('workContent'),timer=host.querySelector('.timer'),metro=$('metroPanel');
 if(!timer)return;
 const z=current={b,t,measures:[],inst:b.skillId?.startsWith('gc.')?'guitare':b.skillId?.startsWith('cb.')?'contrebasse':'fm',index:0};
 if(t.ends){t.remaining=remaining(t);t.ends=null;save();}
 host.prepend(timer);timer.classList.add('practiceDock');
 $('timerReset').textContent='↺';$('timerReset').setAttribute('aria-label','Réinitialiser le temps du bloc');
 const reset=$('timerReset').onclick;$('timerReset').onclick=()=>{pause();reset();};
 if(!metro){
  const sub=$('jazzStart')||$('cpStart');
  if(sub){
   sub.hidden=true;
   $('timerToggle').onclick=()=>{
    if(z.playing||t.ends){pause();return;}
    if(sub.disabled){$('jazzGridStatus')?.scrollIntoView({block:'center'});return;}
    if(!t.remaining)t.remaining=b.minutes*60;
    sub.click();
   };
  }
  return;
 }
 const x=match?.part?.study??(!match?.part?match?.piece?.study:null);
 const tools=host.querySelector('section.tool-panel:not(.chant-memory)');
 if(tools&&tools.querySelector('#showNotation,button[onclick*="openAudioBlock"]')){
  const d=document.createElement('details');d.innerHTML='<summary>Autres exercices et analyse audio</summary>';tools.before(d);d.append(tools);
  tools.querySelectorAll('a,small,p,b').forEach(e=>e.remove());
 }
 const settings=document.createElement('details');settings.innerHTML='<summary>Réglages du clic et paliers</summary>';
 const fields=metro.querySelector('.metro-fields'),ladder=metro.querySelector('.metro-ladder');
 metro.open=true;metro.querySelector('summary').hidden=true;
 metro.prepend(settings);settings.append(fields);if(ladder)settings.append(ladder);
 const tempo=$('metroBpm').closest('label');timer.append(tempo);tempo.classList.add('dockTempo');
 $('metroStart').hidden=true;
 metro.querySelector('.study-actions').hidden=true;
 $('metroReport').textContent='Reporter le tempo au bilan';$('metroReport').parentElement.after($('metroReport'));
 const panel=document.createElement('section');panel.className='practiceScore';
 timer.after(metro);metro.after(panel);
 panel.innerHTML='<div id="playHint"></div><div id="playView" hidden><div class="playStrip"><b id="playBar"></b><label>De <select id="playFrom"></select></label><label>à <select id="playTo"></select></label><label><input id="playTab" type="checkbox"> TAB</label></div><div id="playStaff"></div><div class="playStrip"><button type="button" class="secondary" id="prevMove" aria-label="Geste précédent">←</button><b id="playMoment"></b><button type="button" class="secondary" id="nextMove">Suivant →</button></div><div id="playCue"></div><div id="playNeck"></div><div id="playKey"></div><div id="playNotes"></div></div><details id="playImport"><summary>Partition personnelle · MusicXML</summary><input type="file" id="playFile" accept=".xml,.musicxml"><p class="muted">Première partie, première portée. Le fichier reste sur cet appareil.</p><div id="playError" role="status"></div></details>';
 const hint=$('playHint'),view=$('playView');
 const isCar=isStudy(match);
 const chantier=b.skillId==='gc.pieces.chantier';
 const picker=document.createElement('select'),toggle=document.createElement('button');
 const loopRow=document.createElement('div');loopRow.className='playStrip';
 picker.setAttribute('aria-label','Changement de mesure');toggle.type='button';toggle.className='secondary';
 loopRow.append(picker,toggle);
 if(chantier)view.prepend(loopRow);
 function selectLoop(i){
  pause();
  const loop=z.loop=transition(z.measures,i);
  picker.hidden=!loop;
  toggle.textContent=loop?'Mesures entières':'Dernier → premier temps × 3';
  for(const key of ['playFrom','playTo'])$(key).parentElement.hidden=!!loop;
  for(const key of ['moves','passageLinks'])if($(key))$(key).hidden=!!loop;
  $('metroMeter').disabled=!!loop;
  if(loop){
   picker.value=i;
   $('metroMeter').value=loop.meter;$('metroMeter').onchange();
   $('metroStatus').textContent='Après le décompte, joue les deux temps trois fois. Arrêt automatique.';
   paint(z,i,loop.start);
  }else{
   $('metroStatus').textContent='Lecture continue des mesures sélectionnées.';
   paint(z,+$('playFrom').value-1,0);
  }
 }
 picker.onchange=()=>selectLoop(+picker.value);
 toggle.onclick=()=>selectLoop(z.loop?-1:+picker.value);
 function setupLoop(a){
  const ms=z.measures,options=[];
  for(let i=0;i<ms.length-1;i++){
   if(transition(ms,i))options.push(new Option('Mesures '+ms[i].number+' → '+ms[i+1].number,i));
  }
  picker.replaceChildren(...options);
  loopRow.hidden=!options.length;
  if(!options.length){selectLoop(-1);$('metroStatus').textContent='Il faut deux mesures consécutives de même métrique pour cette boucle.';return;}
  const target=options.find(o=>+o.value>=a-1)||options.at(-1);
  selectLoop(+target.value);
 }
 function move(dir){
  pause();
  if(z.loop){
   const steps=z.loop.steps,pos=steps.findIndex(s=>s.index===z.index&&Math.abs(s.at-z.at)<1e-6);
   const s=steps[(pos+dir+steps.length)%steps.length];paint(z,s.index,s.at);return;
  }
  const a=+$('playFrom').value-1,b=+$('playTo').value-1;
  let i=z.index,list=times(z.measures[i]),pos=list.indexOf(z.at)+dir;
  if(pos<0||pos>=list.length){
   i=dir<0?(i===a?b:i-1):(i===b?a:i+1);
   list=times(z.measures[i]);pos=dir<0?list.length-1:0;
  }
  paint(z,i,list[pos]??0);
 }
 $('prevMove').onclick=()=>move(-1);$('nextMove').onclick=()=>move(1);
 $('metroStatus').textContent='Explore les gestes sans minuterie. Démarrer lance une mesure de décompte puis le passage.';
 
 if(isCar&&!x){$('metroDiv').value='3';$('metroDiv').onchange();if(!$('workBpm')?.value)$('metroBpm').value=36;}
 const passage=x?.range||match?.part?.label||'';
 function load(measures,label){
  if(!measures.length)return;
  z.carcassi=isCar&&label.startsWith('Andantino');z.measures=measures;hint.textContent=label;view.hidden=false;$('playImport').open=false;
  const [a,last]=range(passage,measures.length);
  for(const id of ['playFrom','playTo'])$(id).replaceChildren(...measures.map((m,i)=>new Option(m.number,i+1)));
  $('playFrom').value=a;$('playTo').value=last;
  z.loop=null;
  if(!chantier)paint(z,a-1,0);
  $('moves')?.remove();
  $('passageLinks')?.remove();
  const spans=[...passage.matchAll(/(\d+)\s*[-–—à]\s*(\d+)/g)].map(m=>[+m[1],+m[2]]).filter(([a,b])=>a>=1&&a<=b&&b<=measures.length);
  if(spans.length>1){
   const links=document.createElement('div');links.id='passageLinks';links.className='playStrip';
   for(const [from,to] of spans){
    const btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.textContent='Mesures '+from+'–'+to;
    btn.onclick=()=>{pause();$('playFrom').value=from;$('playTo').value=to;paint(z,from-1,0);};links.append(btn);
   }
   $('playStaff').before(links);
  }
  if(z.carcassi){
   const links=document.createElement('div');links.id='moves';links.className='playStrip';
   for(const [n,k,label] of [[3,9,'3 → 4'],[4,9,'4 → 5'],[5,9,'5 → 6'],[7,3,'7 · auriculaire'],[8,9,'8 · silence']]){
    if(n<a||n>last)continue;
    const btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.textContent=label;
    btn.onclick=()=>{pause();$('playFrom').value=a;$('playTo').value=last;paint(z,n-1,k/3);};
    links.append(btn);
   }
   $('playStaff').before(links);
  }
  if(chantier)setupLoop(a);
 }
 function xml(raw){
  const score=Adaptive.parseMusicXML(raw),ms=Adaptive.annotate(score,z.inst).measures;
  const doc=new DOMParser().parseFromString(raw,'application/xml');
  doc.querySelectorAll('part:first-of-type > measure').forEach((m,i)=>{
   const cue=[...m.querySelectorAll('direction-type > words')].find(w=>w.textContent.startsWith('Geste · '));
   if(cue&&ms[i])ms[i].cue=cue.textContent.slice(8,400);
  });
  const [a]=range(passage,ms.length),m=ms[a-1],meter=m.beats+'/'+m.beatType;
  if([...$('metroMeter').options].some(o=>o.value===meter)){
    $('metroMeter').value=meter;$('metroMeter').onchange();
    $('metroDiv').value=x?.subdivision??(ms.some(m=>m.events.some(e=>e.tuplet?.actual===3))?3:4);$('metroDiv').onchange();
  }
  load(ms,ms.some(m=>m.cue)?'Partition guidée · doigtés proposés':'Partition personnelle · positions indicatives');
 }
 const key=match?.piece?.id||(!match&&z.inst==='guitare'?'technique:'+b.skillId:null);
 async function local(raw){
  if(!key||!window.indexedDB)return;
  const req=indexedDB.open('atelier-partitions-locales',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('xml');
  req.onsuccess=()=>{
   const base=req.result,tx=base.transaction('xml',raw?'readwrite':'readonly'),store=tx.objectStore('xml');
   if(raw)store.put(raw,key);
   else{const read=store.get(key);read.onsuccess=()=>{if(current===z&&!z.imported&&!z.playing&&read.result)try{xml(read.result);}catch{}};}
   tx.oncomplete=()=>base.close();
  };
 }
 if(isCar)load(carcassi(Adaptive),'Andantino · réduction de travail · doigtés proposés');
 else if(!match&&z.inst==='guitare'&&technique(Adaptive,b.skillId)){
  const [ms,title]=technique(Adaptive,b.skillId);
  load(ms,title);
 }
 else if(!match&&Adaptive.EXERCISES.some(q=>q.id===b.skillId)&&!['gc.main_gauche','cb.positions','fm.rythme.mesures'].includes(b.skillId)){
  const score=Adaptive.generateExercise(b.skillId,{count:4});
  z.inst=score.instrument;
  if(score.measures[0].beatType===8){$('metroMeter').value='6/8';$('metroMeter').onchange();}
  else if(!x){$('metroDiv').value=b.skillId==='fm.rythme.syncopes'?'4':'2';$('metroDiv').onchange();}
  load(Adaptive.annotate(score,z.inst).measures,'Exercice de lecture · 4 mesures');
 }else{hint.textContent=match?'Associe ta partition une fois sur cet appareil.':'Utilise ton support ou ouvre un fichier MusicXML.';$('playImport').open=true;}
 if(chantier&&!z.measures.length)hint.textContent='Importe la partition MusicXML pour afficher les deux temps et les répéter trois fois. Sans partition, Démarrer lance le métronome seul.';
 if(key)local().catch(()=>{});
 $('playFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;pause();try{if(f.size>8000000)throw Error('8 Mo maximum');const raw=await f.text();if(current!==z)return;xml(raw);z.imported=true;local(raw).catch(()=>{});}catch(err){$('playError').textContent=err.message;}};
 for(const id of ['playFrom','playTo','playTab'])$(id).onchange=()=>{
  pause();if(z.loop){paint(z,z.index,z.at);return;}if(+$('playFrom').value>+$('playTo').value)$(id==='playFrom'?'playTo':'playFrom').value=$(id).value;
  paint(z,+$('playFrom').value-1,0);
 };
 $('timerToggle').onclick=()=>{
  if(z.playing||t.ends){pause();return;}
  if(!$('metroBpm').reportValidity()||!$('metroBpm').value)return;
  if(!t.remaining)t.remaining=b.minutes*60;
  if(z.loop)paint(z,z.loop.i,z.loop.start);
  z.playing=z.pending=true;updateClock();$('metroStart').click();
 };
 if(x&&host.querySelector('.study-panel')){
  const study=host.querySelector('.study-panel');
  const help=document.createElement('details');help.innerHTML='<summary>Comment travailler ce passage</summary>';
  study.before(help);help.append(study);panel.after(help);
  const goal=document.createElement('p');goal.textContent=x.goal;panel.append(goal);
  if(isCar&&/3\s*[-–—à]\s*8/.test(passage)){
   const guide=document.createElement('p');guide.textContent='Commence par les mesures 3 et 4. Termine le triolet de la mesure 3. Au premier temps de la 4, joue le la à vide avec le pouce et déplace la main vers la case 5 avant la note suivante. Recommence de 4 à 5 vers la case 2. À la mesure 8, compte le quatrième temps en silence.';study.prepend(guide);
  }
 }
}
function close(){pause();current=null;}
$('workDialog').addEventListener('close',close);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
new MutationObserver(()=>{if(current&&document.querySelector('dialog[open]:not(#workDialog)'))pause();}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
return {transitionActive,mount,clock,begin,step,elapsed,stopped,close,pause};
})();
