// Bornes inclusives au départ, exclusives à la fin. Les durées communes sont en pulsations.
const Fragments=(()=>{
 const eps=1e-6,round=x=>Math.round(x*1e8)/1e8;
 function make(parts,repeats=0){
  if(!parts.length||!Number.isInteger(repeats)||repeats<0)throw Error('Fragment vide ou répétitions invalides.');
  let length=0;
  parts=parts.map(p=>{
   if(!(p.to>p.from+eps&&p.from>=0&&Number.isFinite(p.to)))throw Error('Limites du fragment invalides.');
   const part={...p,offset:round(length)};length+=p.to-p.from;return part;
  });
  return {parts,length:round(length),repeats};
 }
 function unit(m){return m.beatType===8&&m.beats%3===0?1.5:4/m.beatType;}
 function score(ms,a,b,start=0,end=ms[b]?.length,repeats=0){
  const spans=[];
  for(let i=a;i<=b;i++){
   const m=ms[i],u=unit(m),left=i===a?start:0,right=i===b?end:m.length;
   if(left<0||right>m.length+eps||right<=left)throw Error('Limites hors de la partition.');
   const events=m.events.filter(e=>e.start<right-eps&&e.start+e.duration>left+eps).map(e=>{
    const t=Math.max(left,e.start);
    const duration=Math.min(right,e.start+e.duration)-t;
    const clipped=duration<e.duration-eps;
    const shape=clipped&&[[4,'whole'],[3,'half',1],[2,'half'],[1.5,'quarter',1],[1,'quarter'],[.75,'eighth',1],[.5,'eighth'],[.25,'16th'],[.125,'32nd']].find(([d])=>Math.abs(d-duration)<eps);
    return {...e,...(shape?{type:shape[1],dots:shape[2]||0,tuplet:null}:{}),start:round(t-left),duration,tieStop:e.tieStop||e.start<left-eps};
   });
   spans.push({index:i,number:m.number,from:left/u,to:right/u,unit:u,view:{...m,length:right-left,events}});
  }
  const f=make(spans,repeats);
  f.steps=f.parts.flatMap(p=>[...new Set([0,...p.view.events.map(e=>e.start)])].sort((a,b)=>a-b).map(t=>({
   index:p.index,at:p.from*p.unit+t,beat:round(p.offset+t/p.unit),events:p.view.events.filter(e=>Math.abs(e.start-t)<eps&&e.pitch&&!e.tieStop)
  })));
  return f;
 }
 function rows(seq,repeats=0){
  const parts=[];
  seq.forEach((r,i)=>{
   const p=parts.at(-1);
   if(p&&p.number===r.bar&&p.to===r.beat)p.to++;
   else parts.push({index:i,number:r.bar,from:r.beat,to:r.beat+1});
  });
  return make(parts,repeats);
 }
 function pairStarts(seq){
  return seq.flatMap((r,i)=>!i||r.accord.sym!==seq[i-1].accord.sym?[i]:[]);
 }
 function pair(seq,i){
  const starts=pairStarts(seq);
  return i>=0&&i+1<starts.length?seq.slice(starts[i],starts[i+2]??seq.length):[];
 }
 function attacks(f){
  const hits=f.steps.filter(s=>s.events.length).map(s=>s.beat);
  if(hits.length*(f.repeats||1)>64)return [];
  return Array.from({length:f.repeats||1},(_,i)=>hits.map(t=>round(t+i*f.length))).flat();
 }
 // Chaque clic conserve son numéro de temps et son accent dans la mesure source.
 function grid(f,div){
  const out=[];
  f.parts.forEach((p,k)=>{
   const points=[p.from];
   for(let j=Math.floor(p.from*div)+1;j/div<p.to-eps;j++)if(j/div>p.from+eps)points.push(j/div);
   for(const at of points){
    const x=at*div,inside=Math.floor(x+eps);
    out.push({time:round(p.offset+at-p.from),inside,part:k,main:Math.abs(at-Math.round(at))<eps,accent:at===0,onGrid:Math.abs(x-Math.round(x))<eps});
   }
  });
  return out;
 }
 function configure(c,f){
  c.fragment=f;
  if(f.repeats){c.series=f.length*f.repeats*60/c.bpm;c.limit=c.limit?Math.min(c.limit,c.series):c.series;}
  return c;
 }
 function schedule(c){
  const f=c.fragment,div=c.div,cycle=grid(f,div);
  const lead=c.countIn?(f.parts[0].from||c.beats):0;
  const before=lead?grid(make([{from:0,to:lead}]),div):[];
  function event(n){
   const isCount=n<before.length,j=n-before.length,turn=isCount?-1:Math.floor(j/cycle.length);
   const p=isCount?before[n]:cycle[j%cycle.length],bar=isCount?-1:turn*f.parts.length+p.part;
   return {...p,isCount,bar,turn,time:isCount?p.time:lead+turn*f.length+p.time,
    audible:c.mode!=='visual'&&(isCount||c.mode!=='gap'||bar%4<2)&&(p.main||c.mode==='sub'||isCount||p.time===0)};
  }
  function index(t){
   if(t<0)return -1;
   const pre=t<lead,turn=pre?0:Math.floor((t-lead)/f.length),phase=pre?t:t-lead-turn*f.length,list=pre?before:cycle;
   let lo=0,hi=list.length;
   while(lo<hi){const m=(lo+hi)>>1;if(list[m].time<=phase+eps)lo=m+1;else hi=m;}
   return (pre?0:before.length+turn*cycle.length)+lo-1;
  }
  return {lead,event,index};
 }
 return {unit,score,make,rows,pairStarts,pair,grid,configure,schedule,attacks};
})();
// Données de jeu déjà publiques du carnet Andantino-jeu (ANDA, édition Mutopia).
const Practice=(()=>{
const bars=[[[0,18,57,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,78,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,6,76,"c"],[14,2,69,"a"],[16,2,73,"a"],[18,6,57,"b"],[20,2,69,"a"],[22,2,73,"a"]],[[0,18,56,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,78,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,76,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,56,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,18,52,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,81,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,80,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,52,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,18,57,"b"],[2,2,73,"a"],[4,2,76,"a"],[6,6,83,"c"],[8,2,73,"a"],[10,2,76,"a"],[12,6,81,"c"],[14,2,73,"a"],[16,2,76,"a"],[18,6,57,"b"],[20,2,73,"a"],[22,2,76,"a"]],[[0,18,57,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,80,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,6,78,"c"],[14,2,69,"a"],[16,2,73,"a"],[18,6,57,"b"],[20,2,69,"a"],[22,2,73,"a"]],[[0,18,58,"b"],[2,2,67,"a"],[4,2,73,"a"],[6,6,78,"c"],[8,2,67,"a"],[10,2,73,"a"],[12,6,76,"c"],[14,2,67,"a"],[16,2,73,"a"],[18,6,58,"b"],[20,2,67,"a"],[22,2,73,"a"]],[[0,12,59,"b"],[2,2,66,"a"],[4,2,69,"a"],[6,6,76,"c"],[8,2,66,"a"],[10,2,69,"a"],[12,12,59,"b"],[14,2,66,"a"],[16,2,69,"a"],[18,6,75,"c"],[20,2,66,"a"],[22,2,69,"a"]],[[0,18,52,"b"],[2,2,68,"a"],[4,2,71,"a"],[6,2,76,"c"],[8,2,68,"a"],[10,2,71,"a"],[12,6,64,"c"]],[[0,18,52,"b"],[2,2,68,"a"],[4,2,71,"a"],[6,6,78,"c"],[8,2,68,"a"],[10,2,71,"a"],[12,6,76,"c"],[14,2,68,"a"],[16,2,71,"a"],[18,6,64,"b"],[20,2,68,"a"],[22,2,71,"a"]],[[0,18,52,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,80,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,6,78,"c"],[14,2,69,"a"],[16,2,73,"a"],[18,6,64,"b"],[20,2,69,"a"],[22,2,73,"a"]],[[0,18,52,"b"],[2,2,70,"a"],[4,2,73,"a"],[6,6,79,"c"],[8,2,70,"a"],[10,2,73,"a"],[12,6,78,"c"],[14,2,70,"a"],[16,2,73,"a"],[18,6,64,"b"],[20,2,70,"a"],[22,2,73,"a"]],[[0,18,52,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,81,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,80,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,64,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,18,65,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,81,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,80,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,65,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,12,66,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,81,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,12,66,"b"],[14,2,69,"a"],[16,2,73,"a"],[18,6,81,"c"],[20,2,69,"a"],[22,2,73,"a"]],[[0,12,62,"b"],[2,2,74,"a"],[4,2,78,"a"],[6,6,83,"c"],[8,2,74,"a"],[10,2,78,"a"],[12,12,62,"b"],[14,2,74,"a"],[16,2,78,"a"],[18,6,84,"c"],[20,2,74,"a"],[22,2,78,"a"]],[[0,18,61,"b"],[2,2,77,"a"],[4,2,80,"a"],[6,6,85,"c"],[8,2,77,"a"],[10,2,80,"a"],[12,3,73,"c"],[15,3,74,"c"],[18,3,71,"c"],[21,3,76,"c"]],[[0,18,57,"b"],[2,2,69,"a"],[4,2,73,"a"],[6,6,78,"c"],[8,2,69,"a"],[10,2,73,"a"],[12,6,76,"c"],[14,2,69,"a"],[16,2,73,"a"],[18,6,57,"b"],[20,2,69,"a"],[22,2,73,"a"]],[[0,18,57,"b"],[2,2,71,"a"],[4,2,74,"a"],[6,6,81,"c"],[8,2,71,"a"],[10,2,74,"a"],[12,6,80,"c"],[14,2,71,"a"],[16,2,74,"a"],[18,6,57,"b"],[20,2,71,"a"],[22,2,74,"a"]],[[0,18,57,"b"],[2,2,68,"a"],[4,2,71,"a"],[6,6,78,"c"],[8,2,68,"a"],[10,2,71,"a"],[12,6,76,"c"],[14,2,68,"a"],[16,2,71,"a"],[18,6,57,"b"],[20,2,68,"a"],[22,2,71,"a"]],[[0,18,57,"b"],[2,2,73,"a"],[4,2,76,"a"],[6,6,83,"c"],[8,2,73,"a"],[10,2,76,"a"],[12,6,81,"c"],[14,2,73,"a"],[16,2,76,"a"],[18,6,69,"b"],[20,2,73,"a"],[22,2,76,"a"]],[[0,18,66,"b"],[2,2,73,"a"],[4,2,76,"a"],[6,6,83,"c"],[8,2,73,"a"],[10,2,76,"a"],[12,6,82,"c"],[14,2,73,"a"],[16,2,76,"a"],[18,6,66,"b"],[20,2,73,"a"],[22,2,76,"a"]],[[0,24,62,"b"],[2,2,74,"a"],[4,2,78,"a"],[6,6,85,"c"],[8,2,74,"a"],[10,2,78,"a"],[12,6,83,"c"],[14,2,74,"a"],[16,2,78,"a"],[18,6,86,"c"],[20,2,74,"a"],[22,2,78,"a"]],[[0,12,63,"b"],[2,2,69,"a"],[4,2,71,"a"],[6,6,77,"c"],[8,2,69,"a"],[10,2,71,"a"],[12,12,64,"b"],[14,2,68,"a"],[16,2,74,"a"],[18,6,76,"c"],[20,2,68,"a"],[22,2,74,"a"]],[[0,12,57,"b"],[2,2,73,"a"],[4,2,76,"a"],[6,6,81,"c"],[8,2,73,"a"],[10,2,76,"a"],[12,6,69,"c"]]];
const tuning=[64,59,55,50,45,40];
function carcassi(N){
 const raw=bars.map((bar,i)=>{
  const events=bar.map(([t,d,n,part])=>{
   const pc=n%12,step='CCDDEFFGGAAB'[pc],alter=[1,3,6,8,10].includes(pc)?1:0;
   // Préparer la VIIe position sur les cordes à vide, avant la mélodie aiguë.
   const string=i===20&&t>=18?({18:4,20:2,22:1})[t]:i===21?(part==='b'?4:part==='c'?1:n===74?3:2):i<8?(part==='b'?(n<57?6:5):part==='c'?(n===64?4:i===6?2:1):i===6?(n===66?4:3):n===73&&i===3?3:n<=71&&!(i===7&&n===71)?3:2):null;
   const fret=string?n-12-tuning[string-1]:null;
   return {pitch:N.pitch(step,Math.floor(n/12)-1,alter),start:t/6,duration:d/6,voice:part==='b'?2:1,
    type:d>=24?'whole':d>=12?'half':d>=6?'quarter':d>=2?'eighth':'16th',dots:d===18?1:0,
    technical:string&&fret>=0?{string,fret}:{},tuplet:d===2?{actual:3}:null};
  });
  // Le triolet décrit les trois attaques, même quand la première résonne sur une autre voix.
  for(const e of events)if(events.some(v=>v.tuplet?.actual===3&&Math.floor(v.start)===Math.floor(e.start)))e.pulseTuplet=3;
  if(i===7)events.push({pitch:null,start:3,duration:1,type:'quarter',voice:1,dots:0});
  return {number:i+1,beats:4,beatType:4,length:4,clef:'G',fifths:3,events};
 });
 const ms=N.annotate({measures:raw},'guitare').measures;
 for(const m of ms)for(const e of m.events)if(e.placement)e.placementSource='suggestion';
 return ms;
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
 if(n===21&&k>=9&&k<=11)return [
  ['Pose l’annulaire sur la corde 4, case 4. Prépare l’index en case 2 sur la corde 2.',[[4,4,3],[2,2,1]],true],
  ['Joue le do♯ avec l’index. Garde le fa♯ grave jusqu’à la fin du temps.',[[4,4,3],[2,2,1]]],
  ['Joue le mi aigu à vide. Regarde la case 7. Garde le fa♯ jusqu’au ré grave.',[[4,4,3]]]
 ][k-9];
 if(n===22&&k>=0&&k<6){
  const barre=[[3,7,1],[2,7,1]];
  return [
   ['Joue le ré à vide avec le pouce. Déplace la main vers la case 7 pendant que le ré sonne.',barre,true],
   ['Ré sur la corde 3. Fais un petit barré avec l’index en case 7 sur les cordes 3 et 2.',barre,true],
   ['Joue le fa♯ sur la corde 2, sous le même index. Prépare l’annulaire en case 9.',[...barre,[1,9,3]],true],
   ['Joue le do♯ aigu avec l’annulaire, corde 1, case 9. Garde le petit barré.',[...barre,[1,9,3]]],
   ['Joue le ré sous le barré. Laisse sonner le do♯ aigu.',[...barre,[1,9,3]]],
   ['Joue le fa♯ sous le barré. Garde le ré grave à vide.',[...barre,[1,9,3]]]
  ][k];
 }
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
 frets.push(...marks.map(v=>v[1]));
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
  s+='<circle cx="'+x+'" cy="'+y+'" r="7.5" fill="'+(e.attack?'#b45014':'#167052')+'"/><text x="'+x+'" y="'+(y+3.5)+'" text-anchor="middle" font-size="10" fill="white"> '+(marks.length?(fret?'•':'0'):fret)+'</text>';
 }
 for(const [string,fret,finger] of marks){
  const x=48+(fret-low+.5)*w,y=28+(string-1)*15;
  const sounding=events.find(e=>e.placement?.string===string&&e.placement.fret===fret);
  const hit=sounding?.attack,prepare=guide[2]&&!sounding;
  s+='<circle cx="'+x+'" cy="'+y+'" r="7.5" stroke="'+(prepare?'#2864b0':'white')+'" fill="'+(prepare?'#eff6ff':hit?'#b45014':sounding?'#167052':'#59635f')+'"/><text x="'+x+'" y="'+(y+3.5)+'" text-anchor="middle" font-size="11" fill="'+(prepare?'#164e8e':'white')+'">'+finger+'</text>';
 }
 return s+'</svg>';
}
function fragment(){return current?.loop??null;}
function audioTarget(validateOnly=false){
 const f=fragment(),z=current;
 if(f&&!f.steps&&['bonus.akai','cb.justesse'].includes(z.b.skillId)){
  const bass=z.b.skillId==='cb.justesse',seq=bass?[38,40,38,40]:[60,64,67,64];
  const {from,to}=f.parts[0],slice=seq.slice(from,to);
  const notes=Array.from({length:f.repeats||1},()=>slice).flat();
  return {label:f.label+' · hauteur, une note à la fois',opts:{mode:notes.length===1?'note':'melody',instrument:bass?'bass':'keyboard',tolerance:bass?30:35,notes:notes.map(AudioAnalysis.midiLabel).join(' ')}};
 }
 if(f&&!f.steps&&z.b.skillId.startsWith('bonus.')){
  const bpm=+$('metroBpm').value;
  if(bpm<35||bpm>200)return {error:'Analyse rythmique disponible entre 35 et 200 BPM.'};
  const hits=Array.from({length:f.repeats||1},(_,i)=>Fragments.grid(f,1).map(p=>i*f.length+p.time)).flat();
  if(hits.length<2)return {error:'Choisis au moins deux frappes pour mesurer le rythme.'};
  return {label:f.label,opts:{mode:'rhythm',instrument:'percussion',bpm,beats:hits.join(' '),accents:z.b.skillId==='bonus.percu'?hits.map((_,i)=>f.parts[0].from+i%f.length===0):null}};
 }
 if(!f?.steps)return null;
 const bpm=+$('metroBpm').value;
 const label=f.repeats?f.label:f.label.replace('en continu','1 tour');
 const beats=Fragments.attacks(f);
 const rhythm=beats.length>=2&&beats.at(-1)<=120&&bpm>=35&&bpm<=200;
 const notes=f.steps.flatMap(s=>s.events.map(e=>e.pitch.midi-(z.inst==='fm'?0:12)));
 const single=f.steps.every(s=>s.events.length<=1);
 const pitches=Array.from({length:f.repeats||1},()=>notes).flat();
 const pitched=single&&pitches.length&&pitches.length<=32&&pitches.every(m=>m>=24&&m<=87)&&!z.b.skillId.startsWith('fm.rythme');
 if(!rhythm&&!pitched){
  if(bpm<35||bpm>200)return {error:'Règle le tempo entre 35 et 200 BPM pour mesurer le rythme.'};
  if(f.steps.filter(s=>s.events.length).length*(f.repeats||1)<2)return {error:'Étends la sélection à deux attaques au moins. Les silences et les notes déjà tenues ne comptent pas.'};
  return {error:'Passage trop long pour une seule analyse. Sélectionne moins de mesures ou réduis les tours (64 attaques et 60 secondes maximum). Le filage reste disponible.'};
 }
 if(rhythm&&beats.at(-1)*60/bpm>=60)return {error:'La dernière attaque dépasse une minute. Réduis le nombre de mesures ou de tours.'};
 if(validateOnly)return null;
 const mode=rhythm&&(!pitched||z.inst==='guitare'||z.b.skillId.startsWith('fm.rythme'))?'rhythm':pitches.length===1?'note':'melody';
 return {label:label+(mode==='rhythm'?' · rythme des attaques':' · justesse'),opts:{mode,bpm:rhythm?bpm:60,instrument:mode==='rhythm'?'percussion':z.inst==='contrebasse'?'bass':z.inst==='guitare'?'guitar':'voice',notes:pitched?pitches.map(AudioAnalysis.midiLabel).join(' '):'',beats:rhythm?beats.join(' '):''}};
}
function paintFragment(z,index,at,options){
 const f=z.loop;
 const strip=document.createElement('div');
 strip.style.cssText='display:flex;gap:4px;align-items:stretch';
 const both=f.parts.length===2&&f.length<=4;
 for(const p of f.parts){
  if(!both&&p.index!==index)continue;
  const cell=document.createElement('div');
  cell.style.cssText='flex:1;min-width:0;text-align:center;border-radius:8px;padding:3px;background:'+(p.index===index?'#e4f2e7':'#f6f7f5');
  const label=document.createElement('b'),a=Math.floor(p.from+1e-6)+1,b=Math.ceil(p.to-1e-6);
  label.textContent='M. '+p.number+' · temps '+a+(a===b?'':'–'+b);
  cell.append(label);
  const initial=p.view.events.filter(e=>e.pitch&&e.tieStop&&e.start===0);
  if(initial.length){
   const held=document.createElement('small');held.style.display='block';held.textContent='Liaison entrante · '+initial.map(e=>Adaptive.noteName(e.pitch)).join(' + ')+' déjà en résonance';cell.append(held);
  }
  cell.insertAdjacentHTML('beforeend',Adaptive.renderMeasure(p.view,{...options,highlight:p.index===index?at-p.from*p.unit:null}));
  strip.append(cell);
 }
 $('playStaff').replaceChildren(strip);
 $('playBar').textContent=f.label;
 const pos=f.steps.findIndex(s=>s.index===index&&Math.abs(s.at-at)<1e-6);
 $('playMoment').textContent='Geste '+(pos+1)+'/'+f.steps.length;
}
if(typeof document==='undefined')return {range,isStudy,carcassi,neck,gesture,times,technique,fingerGuide};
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
 const active=m.events.filter(e=>e.pitch&&Adaptive.noteState(e,at)!=='idle').map(e=>({...e,attack:Adaptive.noteState(e,at)==='attack'}));
 const str=z.inst!=='fm';
 let guide=z.carcassi&&gesture(m.number,Math.round(at*3));
 const list=times(m),pos=list.indexOf(at);
 if(!guide&&z.inst==='guitare'){
  const steps=z.loop?.steps;
  const next=steps?.[(steps.findIndex(s=>s.index===index&&Math.abs(s.at-at)<1e-6)+1)%steps.length];
  const dest=next?z.measures[next.index]:pos===list.length-1?z.measures[index+1<+$('playTo').value?index+1:+$('playFrom').value-1]:m;
  const nextAt=next?next.at:dest===m&&pos<list.length-1?list[pos+1]:times(dest)[0];
  guide=fingerGuide(active,dest.events.filter(e=>Math.abs(e.start-nextAt)<1e-6&&!e.tieStop));
  if(m.cue&&at===0&&(!z.loop||z.loop.parts.find(p=>p.index===index)?.from===0))guide[0]=m.cue;
 }
 z.at=at;
 const actions=$('playActions');
 actions.replaceChildren();
 for(const attack of [true,false]){
  const notes=active.filter(e=>e.attack===attack);
  if(!notes.length)continue;
  const tag=document.createElement('span');tag.className=attack?'attack':'hold';
  const label=attack?(notes.length>1?'Jouer ensemble':'Jouer'):'Laisser sonner';
  const reading=z.b?.skillId?.startsWith('fm.notes.');
  tag.textContent=reading?(attack?'Lire':'Tenir'):label+' · '+notes.map(e=>Adaptive.noteName(e.pitch)).join(' + ');
  actions.append(tag);
 }
 if(!active.length)actions.textContent='Silence';
 $('playCue').textContent=guide?guide[0]:'';
 $('playKey').textContent=guide?.[1]?.length?'Doigts · 1 index · 2 majeur · 3 annulaire · 4 auriculaire · 0 à vide'+(guide[2]?' · bleu = à préparer':''):str?'Orange = jouer · vert = tenir · chiffres = cases ou positions':'';
 $('playMoment').textContent='Temps '+(1+Math.floor(at))+(z.carcassi?' · '+(Math.round(at*3)%3+1)+'/3':' · geste '+(pos+1)+'/'+list.length);
 
 $('playBar').textContent='Mesure '+m.number+' · '+(index+1)+'/'+z.measures.length;
 const options={instrument:z.inst,showTab:str&&$('playTab').checked,showNames:false,showFingers:false,rhythm:false,highlight:at};
 if(z.loop)paintFragment(z,index,at,options);else $('playStaff').innerHTML=Adaptive.renderMeasure(m,options);
 $('playNeck').innerHTML=str?neck(active,z.inst,guide):'';
 $('playNotes').textContent=str?active.map(e=>(z.inst==='guitare'?'Écrit '+Adaptive.noteName(e.pitch)+' · son réel '+Adaptive.noteName({...e.pitch,octave:e.pitch.octave-1}):Adaptive.noteName(e.pitch))+(str&&e.placement?' · corde '+e.placement.string+' '+(e.placement.fret?(z.inst==='guitare'?'case ':'+ ')+e.placement.fret:'à vide'):'')).join('  /  '):'';
 z.index=index;
}
function step(p,c){
 const z=current;if(!z||!z.playing||p.isCount)return;
 if(z.pending){z.pending=false;z.t.ends=Date.now()+z.t.remaining*1000-Math.max(0,performance.now()-c.startAt);save();updateClock();}
 }
function elapsed(seconds,c){
 const z=current;if(!z?.playing||!z.measures.length||z.pending)return;
 const beat=seconds*c.bpm/60;
 const phase=beat%z.loop.length,steps=z.loop.steps;
 let lo=0,hi=steps.length;
 while(lo<hi){const mid=(lo+hi)>>1;if(steps[mid].beat<=phase+1e-6)lo=mid+1;else hi=mid;}
 const s=steps[Math.max(0,lo-1)];
 if(z.index!==s.index||z.at!==s.at)paint(z,s.index,s.at);
}
function begin(){if(current){current.pending=current.playing=true;updateClock();}}
function stopped(){if(current?.playing){current.playing=false;pause();}}
function clock(n){
 if(!current)return;
 if(!n&&current.playing&&!current.pending){pause();return;}
 $('timerToggle').textContent=current.playing||current.t.ends?'Pause':n===0?'Recommencer':current.loop?.repeats&&current.t.remaining<current.b.minutes*60?'Relancer la série':current.t.remaining<current.b.minutes*60?'Reprendre':'Démarrer';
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
 panel.innerHTML='<div id="playHint"></div><div id="playView" hidden><div class="playStrip"><b id="playBar"></b><label>De <select id="playFrom"></select></label><label>à <select id="playTo"></select></label><label><input id="playTab" type="checkbox"> TAB</label></div><div id="playActions"></div><div id="playStaff"></div><div class="playStrip"><button type="button" class="secondary" id="prevMove" aria-label="Geste précédent">←</button><b id="playMoment"></b><button type="button" class="secondary" id="nextMove">Suivant →</button></div><div id="playCue"></div><div id="playNeck"></div><div id="playKey"></div><div id="playNotes"></div></div><details id="playImport"><summary>Partition personnelle · MusicXML</summary><input type="file" id="playFile" accept=".xml,.musicxml"><p class="muted">Première partie, première portée. Le fichier reste sur cet appareil.</p><div id="playError" role="status"></div></details>';
 const hint=$('playHint'),view=$('playView');
 const isCar=isStudy(match);
 const chantier=b.skillId==='gc.pieces.chantier';
 const row=document.createElement('div');row.className='playStrip';
 row.innerHTML='<label>Travail <select id="fragMode"><option value="full">Mesures entières</option><option value="join">Dernier → premier temps</option><option value="beat">Un temps</option><option value="one">Un geste</option><option value="two">Deux gestes</option><option value="custom">De geste à geste</option></select></label><label>Début <select id="fragA"></select></label><label>Fin incluse <select id="fragB"></select></label><label>Tours <select id="fragN"><option value="0">En continu</option><option>1</option><option>2</option><option>3</option><option>5</option></select></label>';
 view.prepend(row);
 const mode=$('fragMode'),first=$('fragA'),lastStep=$('fragB'),turns=$('fragN'),from=$('playFrom'),to=$('playTo');
 const hide=(node,value)=>node.parentElement.hidden=value;
 let points=[];
 function choices(index,at=0){
  const ms=z.measures,m=mode.value;
  points=[];
  ms.forEach((bar,i)=>{
   const u=Fragments.unit(bar);
   const timesIn=m==='join'?(ms[i+1]&&bar.length>=u&&ms[i+1].length>=Fragments.unit(ms[i+1])?[bar.length-u]:[]):m==='beat'?Array.from({length:Math.ceil(bar.length/u-1e-6)},(_,k)=>k*u):m==='full'?[]:[...new Set([0,...times(bar)])].filter(t=>t<bar.length-1e-6);
   timesIn.forEach((t,k)=>points.push({i,t,end:timesIn[k+1]??bar.length,name:m==='join'?bar.number+' → '+ms[i+1].number:'M. '+bar.number+' · '+(m==='beat'?'temps ':'geste ')+(k+1)}));
  });
  const options=()=>points.map((p,j)=>new Option(p.name,j));
  first.replaceChildren(...options());lastStep.replaceChildren(...(m==='custom'?options():[]));
  let j=points.findIndex(p=>p.i>index||(p.i===index&&p.t>=at-1e-6));
  if(j<0)j=points.length-1;
  if(m==='two'&&j===points.length-1)j--;
  first.selectedIndex=j;lastStep.selectedIndex=Math.min(j+1,points.length-1);
  hide(first,m==='full');hide(lastStep,m!=='custom');hide(from,m!=='full');hide(to,m!=='full');
 }
 function select(){
  pause();
  const ms=z.measures,m=mode.value,j=first.selectedIndex;
  let a=+from.value-1,b=+to.value-1,start=0,end=ms[b].length;
  if(m!=='full'){
   const p=points[j],q=points[m==='custom'?lastStep.selectedIndex:m==='two'?j+1:j];
   if(!p||!q){mode.value='full';choices(a);select();return;}
   a=p.i;start=p.t;b=m==='join'?a+1:q.i;end=m==='join'?Fragments.unit(ms[b]):q.end;
  }
  const f=z.loop=Fragments.score(ms,a,b,start,end,+turns.value);
  const title=m==='full'?'M. '+ms[a].number+(b===a?'':'–'+ms[b].number):m==='join'?'Dernier temps → premier temps':m==='custom'?points[j].name+' → '+points[lastStep.selectedIndex].name:m==='two'?points[j].name+' + suivant':points[j].name;
  f.label=title+(f.repeats?' · × '+f.repeats:' · en continu');
  const meter=ms[a].beats+'/'+ms[a].beatType;
  if([...$('metroMeter').options].some(o=>o.value===meter))$('metroMeter').value=meter;
  $('metroMeter').disabled=true;MetroUI.draw();
  const compact=m!=='full';
  const base=Guide.tips[z.b.skillId]?.[1]||'';
  z.instruction=(compact?'Travaille uniquement le fragment affiché.':chantier||z.b.skillId==='cb.pieces'?'Enchaîne les mesures sélectionnées.':base)+' '+(f.repeats?'Après le décompte, joue '+f.repeats+' fois.':'Reprends en boucle après le décompte.');
  if(m==='join')z.instruction='Joue le dernier temps de la mesure '+ms[a].number+' puis le premier de la mesure '+ms[b].number+(f.repeats?', '+f.repeats+' fois.':' en boucle.');
  if(m==='full'&&(a>0||b<ms.length-1)&&['gc.pieces.filage','fm.chants.dechiffrage','gc.gammes'].includes(z.b.skillId))z.instruction='Travaille les mesures sélectionnées · '+f.label;
  if(z.carcassi&&a===20&&b===21&&start===3&&end===2){
   f.label='M. 21, temps 4 → M. 22, temps 1 et 2'+(f.repeats?' · × '+f.repeats:' · en continu');
   z.instruction='Démanché proposé de II à VII. Sur le ré grave à vide, amène l’index en case 7. Fais entendre le do♯ aigu sur le deuxième temps sans retarder le triolet.';
  }
  if($('guideAction'))$('guideAction').textContent=z.instruction;
  if($('guideBeats'))$('guideBeats').hidden=true;
  if($('guidedFragment'))$('guidedFragment').hidden=true;
  if($('freeFragment'))$('freeFragment').hidden=true;
  $('metroStatus').textContent=f.label;showLimits();
  $('metroReport').disabled=true;
  const s=f.steps[0];paint(z,s.index,s.at);
 }
 const warning=document.createElement('div');warning.className='note';warning.id='fragmentNotice';row.after(warning);
 function showLimits(){
  const issue=audioTarget(true)?.error;
  warning.hidden=!issue;warning.textContent=issue||'';
  if(!issue)return;
  function action(label,fn){
   const btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.textContent=label;btn.onclick=fn;warning.append(btn);
  }
  if(mode.value==='full'){
   const a=+from.value-1,b=+to.value-1,previousTurns=turns.value;
   if(a===b&&+turns.value>1)action('Un seul tour',()=>{turns.value='1';select()});
   if(b>a){
    const size=Math.min(4,Math.ceil((b-a+1)/2));
    for(let i=a;i<=b;i+=size){
     const j=Math.min(i+size-1,b);
     action('M. '+z.measures[i].number+(i===j?'':'–'+z.measures[j].number),()=>{
      from.value=i+1;to.value=j+1;turns.value='1';select();
      const restore=document.createElement('button');restore.type='button';restore.className='secondary';restore.textContent='Revenir à la sélection complète';
      restore.onclick=()=>{from.value=a+1;to.value=b+1;turns.value=previousTurns;select()};
      warning.hidden=false;warning.append(restore);
     });
    }
   }
  }else if(mode.value==='one'){
   action('Inclure les attaques voisines',()=>{
    const index=z.index,at=z.at;
    mode.value='custom';choices(index,at);
    const j=first.selectedIndex;
    first.selectedIndex=Math.max(0,j-1);lastStep.selectedIndex=Math.min(points.length-1,j+1);select();
   });
  }
 }
 $('metroBpm').addEventListener('change',()=>{if(z.loop?.steps)showLimits()});
 function choose(m,i,at=0){
  mode.value=m;turns.value=m==='full'&&!['gc.main_droite','gc.main_gauche','gc.arpeges','gc.barres','gc.gammes','cb.pieces'].includes(z.b.skillId)?'0':'3';choices(i,at);select();
 }
 mode.onchange=()=>choose(mode.value,z.index,z.at);
 first.onchange=()=>{
  if(mode.value==='two'&&first.selectedIndex===points.length-1)first.selectedIndex--;
  if(lastStep.selectedIndex<first.selectedIndex)lastStep.selectedIndex=first.selectedIndex;
  select();
 };
 lastStep.onchange=()=>{if(first.selectedIndex>lastStep.selectedIndex)first.selectedIndex=lastStep.selectedIndex;select();};
 turns.onchange=select;
 function move(dir){
  pause();
  const steps=z.loop.steps,pos=steps.findIndex(s=>s.index===z.index&&Math.abs(s.at-z.at)<1e-6);
  const s=steps[(pos+dir+steps.length)%steps.length];paint(z,s.index,s.at);
 }
 $('prevMove').onclick=()=>move(-1);$('nextMove').onclick=()=>move(1);
 $('metroStatus').textContent='Explore les gestes sans minuterie. Démarrer lance une mesure de décompte puis le passage.';
 
 if(isCar&&!x){$('metroDiv').value='3';$('metroDiv').onchange();if(!$('workBpm')?.value)$('metroBpm').value=36;}
 const passage=x?.range||match?.part?.label||'';
 function shiftStudy(){
  pause();mode.value='custom';turns.value='1';choices(20,3);
  lastStep.selectedIndex=points.findIndex(p=>p.i===21&&Math.abs(p.end-2)<1e-6);
  select();
 }
 function load(measures,label){
  if(!measures.length)return;
  z.carcassi=isCar&&label.startsWith('Andantino');z.measures=measures;hint.textContent=label;view.hidden=false;$('playImport').open=false;
  const [a,last]=range(passage,measures.length);
  for(const id of ['playFrom','playTo'])$(id).replaceChildren(...measures.map((m,i)=>new Option(m.number,i+1)));
  $('playFrom').value=a;$('playTo').value=last;
  z.loop=null;
  
  $('moves')?.remove();
  $('passageLinks')?.remove();
  const spans=[...passage.matchAll(/(\d+)\s*[-–—à]\s*(\d+)/g)].map(m=>[+m[1],+m[2]]).filter(([a,b])=>a>=1&&a<=b&&b<=measures.length);
  if(spans.length>1){
   const links=document.createElement('div');links.id='passageLinks';links.className='playStrip';
   for(const [from,to] of spans){
    const btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.textContent='Mesures '+from+'–'+to;
    btn.onclick=()=>{pause();$('playFrom').value=from;$('playTo').value=to;choose('full',from-1);};links.append(btn);
   }
   $('playActions').before(links);
  }
  if(z.carcassi){
   const links=document.createElement('div');links.id='moves';links.className='playStrip';
   for(const [n,k,label] of [[3,9,'3 → 4'],[4,9,'4 → 5'],[5,9,'5 → 6'],[7,3,'7 · auriculaire'],[8,9,'8 · silence']]){
    if(n<a||n>last)continue;
    const btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.textContent=label;
    btn.onclick=()=>{pause();$('playFrom').value=a;$('playTo').value=last;choose(n<7?'join':'beat',n-1,k/3);};
    links.append(btn);
   }
   if(a<=21&&last>=22){
    const shift=document.createElement('button');shift.type='button';shift.className='secondary';
    shift.textContent='21 → 22 · Démanché II → VII';shift.onclick=shiftStudy;links.append(shift);
   }
   $('playActions').before(links);
  }
  const join=measures.some((m,i)=>m.length>=Fragments.unit(m)&&measures[i+1]&&measures[i+1].length>=Fragments.unit(measures[i+1]));
  mode.querySelector('[value=join]').disabled=!join;
  mode.querySelector('[value=two]').disabled=measures.length===1&&times(measures[0]).length<2;
  if(z.carcassi)$('metroDiv').value='3';
  if(b.skillId==='cb.pieces')to.value=Math.min(a+1,measures.length);
  if(b.skillId==='gc.pieces.filage'){from.value=1;to.value=measures.length;}
  if(b.skillId==='fm.rythme.syncopes')to.value=a;
  if(z.carcassi&&chantier&&a===21&&last>=22)shiftStudy();else choose(chantier&&join?'join':'full',a-1);
  if(b.skillId==='gc.pieces.filage'){turns.value='1';select();}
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
  const score=Adaptive.generateExercise(b.skillId,{count:b.skillId==='fm.notes.fs'?5:4});
  z.inst=score.instrument;
  if(score.measures[0].beatType===8){$('metroMeter').value='6/8';$('metroMeter').onchange();}
  else if(!x){$('metroDiv').value=b.skillId==='fm.rythme.syncopes'?'4':'2';$('metroDiv').onchange();}
  load(Adaptive.annotate(score,z.inst).measures,'Exercice de lecture · '+score.measures.length+' mesures');
 }else{hint.textContent=match?'Associe ta partition une fois sur cet appareil.':'Utilise ton support ou ouvre un fichier MusicXML.';$('playImport').open=true;}
 if(chantier&&!z.measures.length)hint.textContent='Importe la partition MusicXML pour afficher les deux temps et les répéter trois fois. Sans partition, Démarrer lance le métronome seul.';
 if(!z.measures.length&&Guide.tips[b.skillId]?.[2]){
  $('metroMeter').value='4/4';$('metroMeter').disabled=true;
  const beats=Guide.tips[b.skillId][2].length;
  const controls=document.createElement('div');controls.id='guidedFragment';controls.className='playStrip';
  controls.innerHTML='<label>Du geste <select id="guideFirst"></select></label><label>au geste <select id="guideLast"></select></label><label>Tours <select id="guideTurns"><option value="0">En continu</option><option>1</option><option>2</option><option>3</option><option>5</option></select></label>';
  panel.prepend(controls);
  const a=$('guideFirst'),end=$('guideLast'),n=$('guideTurns'),gestures=Guide.tips[b.skillId][2];
  for(const field of [a,end])field.replaceChildren(...gestures.map((v,i)=>new Option((i+1)+' · '+v,i)));
  end.selectedIndex=beats-1;if(b.skillId.startsWith('cb.'))n.value='3';
  function selectGestures(event){
   pause();
   if(+a.value>+end.value)(event.target===a?end:a).value=event.target.value;
   z.loop=Fragments.make([{index:0,from:+a.value,to:+end.value+1}],+n.value);
   z.loop.label=gestures.slice(+a.value,+end.value+1).join(' → ')+(+n.value?' · × '+n.value:' · en continu');
   const bar=$('guideBeats');
   if(bar)[...bar.children].forEach((e,i)=>e.hidden=i<+a.value||i>+end.value);
   const full=+a.value===0&&+end.value===beats-1;
   z.instruction=full?Guide.tips[b.skillId][1]:'Suis seulement les gestes affichés, un par temps.';
   if($('guideAction'))$('guideAction').textContent=z.instruction;
   $('metroMeter').onchange();$('metroStatus').textContent=z.loop.label;
  }
  a.onchange=end.onchange=n.onchange=selectGestures;selectGestures();
 }
 if(!z.measures.length&&!z.loop){
  const controls=document.createElement('details');controls.id='freeFragment';
  controls.innerHTML='<summary>Délimiter une phrase au clic</summary><div class="playStrip"><label>Premier temps joué <select id="freeFirst"></select></label><label>Durée en temps <input type="number" id="freeLength" min="1" max="64" step="1" style="width:5em" placeholder="Libre"></label><label>Tours <select id="freeTurns"><option>1</option><option>2</option><option selected>3</option><option>5</option><option value="0">En continu</option></select></label></div><small>Compte les pulsations de la phrase. Laisse la durée vide pour un clic libre.</small>';
  panel.prepend(controls);
  const a=$('freeFirst'),len=$('freeLength'),n=$('freeTurns'),meter=$('metroMeter');
  const pulses=()=>{const [top,bottom]=meter.value.split('/').map(Number);return bottom===8?top/3:top;};
  function adjust(){
   if(z.measures.length)return;
   pause();z.loop=null;
   const beats=pulses(),parts=[];
   if(!len.validity.valid){len.reportValidity();len.value='';}
   let left=+len.value;
   for(let from=+a.value;left>0;from=0){
    const count=Math.min(left,beats-from);parts.push({index:parts.length,from,to:from+count});left-=count;
   }
   if(parts.length){
    z.loop=Fragments.make(parts,+n.value);z.loop.label=len.value+' temps · '+(+n.value?'× '+n.value:'en continu');
   }
   $('metroStatus').textContent=z.loop?.label||'Clic libre.';
   MetroUI.draw();
  }
  function populate(){a.replaceChildren(...Array.from({length:pulses()},(_,i)=>new Option(i+1,i)));}
  populate();meter.addEventListener('change',()=>{populate();adjust();});
  a.onchange=len.onchange=n.onchange=adjust;
  $('cmUnit')?.addEventListener('change',()=>{len.value='';adjust();});
  for(const key of ['cmNext','cmPrev'])$(key)?.addEventListener('click',()=>{len.value='';adjust();});
 }
 if(key)local().catch(()=>{});
 $('playFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;pause();try{if(f.size>8000000)throw Error('8 Mo maximum');const raw=await f.text();if(current!==z)return;xml(raw);z.imported=true;local(raw).catch(()=>{});}catch(err){$('playError').textContent=err.message;}};
 for(const id of ['playFrom','playTo','playTab'])$(id).onchange=()=>{
  pause();if(id==='playTab'){paint(z,z.index,z.at);return;}if(+$('playFrom').value>+$('playTo').value)$(id==='playFrom'?'playTo':'playFrom').value=$(id).value;
  select();
 };
 $('timerToggle').onclick=()=>{
  if(z.playing||t.ends){pause();return;}
  if(!$('metroBpm').reportValidity()||!$('metroBpm').value)return;
  if(!t.remaining)t.remaining=b.minutes*60;
  if(z.loop?.steps){const first=z.loop.steps[0];paint(z,first.index,first.at);}
  z.playing=z.pending=true;updateClock();$('metroStart').click();
 };
 if(x&&host.querySelector('.study-panel')){
  const study=host.querySelector('.study-panel');
  const help=document.createElement('details');help.innerHTML='<summary>Fiche complète du passage · objectif général et consignes</summary>';
  study.before(help);help.append(study);panel.after(help);
  // L’objectif de la fiche complète reste dans les détails du passage.
  if(isCar&&/3\s*[-–—à]\s*8/.test(passage)){
   const guide=document.createElement('p');guide.textContent='Commence par les mesures 3 et 4. Termine le triolet de la mesure 3. Au premier temps de la 4, joue le la à vide avec le pouce et déplace la main vers la case 5 avant la note suivante. Recommence de 4 à 5 vers la case 2. À la mesure 8, compte le quatrième temps en silence.';study.prepend(guide);
  }
 }
}
function close(){pause();current=null;}
$('workDialog').addEventListener('close',close);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
new MutationObserver(()=>{if(current&&document.querySelector('dialog[open]:not(#workDialog)'))pause();}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
return {fragment,audioTarget,instruction:()=>current?.instruction,mount,clock,begin,step,elapsed,stopped,close,pause};
})();
