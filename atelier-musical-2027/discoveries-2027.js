/* Découvertes 2027 — règles explicites, résultats dans le journal existant.
   Aucun extrait protégé, aucune partition personnelle, aucun niveau de départ inventé.
   Les titres sont masqués dans l'interface, pas cryptographiquement cachés dans le code. */
const DiscoveriesCore = (() => {
  const PREFIX = 'extra.discovery.v1.';
  const DAYS = 3, MINUTES = 5, DAILY = 10;
  const classic = 'Guitare classique', acc = 'Accompagnement guitare', bass = 'Contrebasse',
        fm = 'Formation musicale', chant = 'Chant';
  const hands = {leftHand:1,rightHand:1}, right = {rightHand:1}, cognition = {cognitive:1,leftHand:1,rightHand:1};
  const edition = grade => 'Trinity, Classical Guitar Exam Pieces 2020–2023, Grade '+grade+
    ' (syllabus de cette édition ; grade de la pièce entière, pas de l’extrait).';
  const excerpt = (title, author, grade, source, focus) => ({title,author,category:'classique',kind:'Extrait à découvrir',
    source:source||edition(grade),focus:'Avec la partition de cette édition : sélectionner 2 à 4 mesures correspondant au geste acquis, à tempo lent. '+focus+
    ' Ne pas passer au morceau entier sans diagnostic.'});
  const technique = (title,focus) => ({title,author:'',kind:'Nouvelle compétence',source:'Exercice technique original',focus});
  const song = (title,author,category,kind,focus,source='Grille ou partition personnelle nécessaire ; aucune transcription intégrée.') =>
    ({title,author,category,kind,source,focus});
  // Les seuils sont des objectifs internes d'entrée, pas des équivalences d'examen.
  const goal = (id,domain,skill,label,bpm,unit,loads,exercise,variation,checks,rewards,options={}) =>
    ({id,domain,skill,label,bpm,unit,loads,exercise,variation,checks,rewards,...options});
  const goals = [
    goal('c01',classic,'gc.main_gauche','Démanché préparé et retour contrôlé',60,'noire',hands,
      'À la guitare : jouer une cellule originale de quatre noires sur une même corde en position I, puis la déplacer en position V et revenir. Choisir les notes dans une gamme connue, sans chercher de grands écarts. Répéter quatre allers-retours.',
      'Sur une autre corde, choisir une autre cellule de quatre notes, conserver la pulsation et revenir en position de départ.',
      ['Quatre allers-retours sans arrêt ni glissando involontaire','Placement propre dès le premier doigt dans la nouvelle position','Main relâchée et pulsation tenue'],
      [excerpt('Sicilienne, op. 34 nº 2','Ferdinando Carulli',4,'TCL Grade 4 · First Repertoire for Solo Guitar, book 1 (Faber 0571507093).','Chercher un changement de position accessible ; travailler d’abord sans accompagnement.'),technique('Démanchés dans une gamme sur deux positions','Étendre progressivement une gamme connue à deux zones, en choisissant le doigt pivot.')]),
    goal('c02',classic,'gc.arpeges','Pouce indépendant et dessin arpégé',66,'noire',hands,
      'Sur deux accords déjà connus, répéter deux groupes de quatre croches p-i-m-a par mesure. Quatre mesures, puis changer d’accord sans casser la pulsation. Garder la basse plus douce que la note supérieure.',
      'Même tâche avec deux autres accords connus et l’ordre des doigts p-a-m-i ; garder la même durée et le même tempo.',
      ['Trois séries de 4 mesures sans rupture','Basses contrôlées et note aiguë clairement audible','Aucune tension croissante dans les deux mains'],
      [excerpt('Étude op. 60 nº 2','Matteo Carcassi',5,'TCL Grade 5 · 25 Melodic and Progressive Studies, op. 60 (Chanterelle ECH0470).','Isoler le dessin arpégé d’un passage accessible ; basse seule, puis arpège.'),excerpt('Andantino, op. 50','Mauro Giuliani',3,null,'Choisir un passage avec accompagnement régulier et distinguer le chant des autres notes.')]),
    goal('c03',classic,'gc.polyphonie','Deux plans sonores et durées respectées',56,'noire',hands,
      'Inventer quatre mesures en 4/4 : basse en blanches, mélodie de deux ou quatre noires par mesure. Tenir chaque basse jusqu’à la fin de sa durée sans écraser la mélodie. Enregistrer trois exécutions.',
      'Choisir une autre basse et inverser une partie du mouvement mélodique ; enregistrer et réécouter.',
      ['Trois exécutions continues','Durées de la basse respectées ; mélodie reconnaissable à la réécoute','Nuances indépendantes sans crispation'],
      [excerpt('Andante, op. 31 nº 2','Fernando Sor',4,null,'Isoler une phrase à deux voix ; distinguer la basse et le chant.'),excerpt('Orlando Sleepeth','John Dowland, arr. Hegel',4,null,'Commencer par deux voix ou une phrase courte, en gardant les durées.')]),
    goal('c04',classic,'gc.barres','Demi-barré bref et relâchement',48,'noire',{leftHand:2,rightHand:1},
      'Sur les deux ou trois cordes aiguës, poser un petit barré, faire sonner individuellement les cordes nécessaires, relâcher immédiatement. Alterner avec une position ouverte facile ; quatre mesures, puis pause. Jamais de maintien forcé.',
      'Reprendre le geste un ton plus haut si confortable, en contrôlant un autre enchaînement. Arrêter si tension ou douleur.',
      ['Trois séries propres sans corde étouffée utile','Relâchement complet entre poses','Pas de douleur ni tension croissante'],
      [technique('Barré partiel avec doigt mobile','Ajouter un doigt à un demi-barré bref sur une corde adjacente ; travailler en séries très courtes, sans augmenter la pression.')]),
    goal('c05',classic,'gc.gammes','Gamme sur deux octaves et alternance',70,'noire',hands,
      'Dans une gamme déjà enseignée, jouer deux octaves en croches (deux notes par noire), monter puis descendre ; alterner i-m, sans rupture lors des déplacements. Trois passages.',
      'Faire la même chose dans une autre tonalité connue, avec doigté préparé, sans accélérer.',
      ['Trois passages aller-retour à tempo constant','Alternance i-m régulière, doigté stable et notes nettes','Déplacements sans tension'],
      [technique('Gamme de Mi majeur sur deux octaves','Découvrir le doigté TCL Grade 4, puis le comparer à une autre gamme connue. Ne pas imposer le tempo d’examen avant stabilité.'),technique('Arpège de septième de dominante','Découvrir la construction de l’accord et son arpège, puis relier à la tonalité travaillée.')]),
    goal('c06',classic,'gc.main_droite','Articulation liée, attaques et silence',60,'noire',hands,
      'Inventer une cellule de quatre croches en position confortable : deux notes jouées séparément, deux notes liées de la main gauche. Alterner lié ascendant puis descendant ; ajouter un silence. Trois séries de quatre mesures.',
      'Reprendre sur une autre corde avec une cellule différente sans accélérer ni frapper fort.',
      ['Liés audibles et équilibrés avec les attaques','Silences exacts et trois séries sans perte de pulsation','Aucune douleur, aucune force excessive'],
      [technique('Articulation contrastée','Jouer une phrase originale successivement détachée et liée ; écouter la différence musicale plutôt que rechercher la vitesse.')]),
    goal('c07',classic,'gc.polyphonie','Phrasé lent et respiration musicale',54,'noire',hands,
      'Sur une phrase originale de huit mesures en 3/4, faire entendre une mélodie simple soutenue de basses longues ; construire un léger crescendo puis une détente, sans modifier la pulsation. Enregistrer.',
      'Choisir un autre contour (descendant puis montant) et une nouvelle basse, avec la même qualité de timbre.',
      ['Deux prises continues de 8 mesures','Phrasé et nuance audibles, pulsation stable','Basses discrètes et geste détendu'],
      [excerpt('Nostalgia : petite mélodie, op. 19','Julio Sagreras',4,null,'Déchiffrer une phrase, repérer respiration et note culminante.'),excerpt('Andante, op. 31 nº 8','Fernando Sor',5,null,'Sélectionner une phrase lente ; travailler le phrasé sans promettre le Grade 5 complet.')]),
    goal('a01',acc,'ga.accords.ouverts','Accords ouverts, changements sans arrêt',64,'noire',hands,
      'Choisir trois accords ouverts déjà connus. Inventer une boucle de huit mesures en 4/4, un accord par mesure, quatre pulsations calmes par mesure. Changer sans interrompre le geste de la main droite.',
      'Changer l’ordre et remplacer un accord par un autre accord ouvert maîtrisé ; enregistrer.',
      ['Trois boucles sans arrêt ni erreur de changement','Accords utiles propres et pulsation stable','Main gauche relâchée'],
      [technique('Accompagnement à deux intensités','Maintenir la même pulsation en alternant une phrase douce et une phrase plus affirmée. Préserver la place de la voix.')],
      {localKind:'accompagnement',allow:['aintnosunshine','bangbangmybabyshotmedown','bangbang','prayerinc','wherethewildrosesgrow','standbyme']}),
    goal('a02',acc,'ga.rythmes','Bossa : basse et accords indépendants',60,'noire',hands,
      'Sur deux accords faciles de ton choix, en 4/4, garder une basse douce sur les temps 1 et 3 ; ajouter des accords légers, dont une attaque entre deux pulsations. Inventer le placement ; ne pas copier un enregistrement.',
      'Changer les deux accords et déplacer une attaque d’accord sur un autre contretemps. Conserver la basse immuable.',
      ['Trois boucles de 8 mesures sans interruption','Basse régulière et accords légers indépendants','Placement syncopé conservé et geste souple'],
      [technique('Variation de batida bossa','Comparer deux placements syncopés originaux sur les mêmes accords, sans considérer une batida comme l’unique rythme de bossa.'),song('Insensatez','Antônio Carlos Jobim','accompagnement','Découverte de grille','Aborder seulement une phrase lente de la grille personnelle : repérer les basses et réduire les accords à des voicings jouables. La grille complète n’est pas débloquée.')]),
    goal('a03',acc,'ga.rythmes','Samba : pulsation et anticipation légère',64,'noire',hands,
      'Sur deux accords ouverts de ton choix, en 2/4, alterner une basse discrète et deux attaques d’accords dont une anticipée. Compter les doubles-croches sans accélérer ; choisir un placement stable et le conserver huit mesures.',
      'Déplacer une attaque dans la seconde moitié du temps et changer l’ordre des accords, sans perdre la pulsation.',
      ['Trois séries de 8 mesures dans le même débit','Anticipation précise et basse lisible','Accentuation souple, sans crispation'],
      [song('Trem das Onze','Adoniran Barbosa','accompagnement','Accompagnement simplifié à découvrir','Sur la grille personnelle, isoler une phrase lente et appliquer un placement de samba compatible. Pas de solo ni imitation obligatoire de la version de référence.'),song('Falsa Baiana','Geraldo Pereira','accompagnement','Découverte culturelle et rythmique','Écouter la pulsation et repérer une phrase de la grille personnelle ; travailler deux accords faciles sans exiger la version complète.')]),
    goal('a04',acc,'ga.rythmes','Baião : deux pulsations et subdivisions',60,'noire',hands,
      'En 2/4, inventer une boucle rythmique de deux mesures sur un accord facile, puis deux accords ; distinguer les basses marquées des accords plus légers. Compter quatre doubles-croches par temps ; s’appuyer sur l’écoute du style, pas sur la vitesse.',
      'Changer d’accords et de placement d’une attaque sans changer le débit ; garder une texture légère.',
      ['Quatre boucles régulières','Les deux plans basse/accord sont distincts','Aucune surcharge ni accélération'],
      [song('Asa Branca','Luiz Gonzaga et Humberto Teixeira','accompagnement','Découverte régionale','Avec une grille personnelle, réduire à une courte phrase harmonique et explorer le placement du baião, sans imposer un arrangement virtuose.'),technique('Comparaison baião / xote','Comparer les appuis et subdivisions sur deux boucles originales ; ne pas traiter le xote comme un grade supérieur.')]),
    goal('b01',bass,'cb.archet','Archet : sons longs et changements de cordes',52,'noire',right,
      'À l’archet français, jouer des sons de deux temps sur deux cordes à vide, alterner les cordes sans précipiter l’attaque. Quatre séries courtes, doigts et épaules détendus.',
      'Utiliser une autre paire de cordes et inverser le départ tiré/poussé ; rester au même tempo.',
      ['Quatre séries de 4 mesures sans attaque parasite','Son tenu et régulier, changements propres','Aucune douleur ou crispation'],
      [technique('Basse d’accompagnement à l’archet','Tenir une fondamentale par mesure d’un exemple original fourni par le professeur, puis deux longues notes par mesure, avec une articulation discrète.')]),
    goal('b02',bass,'cb.justesse','Arco : fondamentales et justesse de départ',52,'noire',hands,
      'Sur deux ou trois notes déjà travaillées au cours, jouer une blanche puis un silence de deux temps ; écouter une référence avant le geste et vérifier la stabilité. Répéter quatre séries de quatre mesures.',
      'Changer l’ordre des notes dans les positions enseignées, sans nouvelles extensions. Vérifier la justesse à la référence.',
      ['Quatre séries sans rupture, notes stables à l’oreille','Justesse corrigée puis tenue sans glisser','Geste confortable et son propre'],
      [technique('Accompagner une voix avec des fondamentales longues','Choisir une courte phrase de grille personnelle et transposer si nécessaire dans les positions enseignées. Uniquement les fondamentales, à l’archet.')],
      {requires:['b01'],localKind:'contrebasse',allow:['aintnosunshine','bangbangmybabyshotmedown','bangbang','prayerinc','wherethewildrosesgrow','standbyme','laseine']}),
    goal('j01',fm,'fm.jazz.standard','Jazz G0–G1 : fondamentale, pulsation, forme',64,'noire',cognition,
      'À la guitare, utiliser une grille d’exercice originale de l’atelier jazz (pas un standard) : quatre accords, d’abord une fondamentale par mesure. Dire le nom de l’accord, puis varier la durée de la fondamentale et les silences ; compter la forme.',
      'Utiliser quatre autres accords de même difficulté et conserver la forme sans regarder les aides de notes.',
      ['Trois tours sans perdre la forme','Chaque fondamentale correspond à l’accord','Variations rythmiques et silences maîtrisés'],
      [song('C Jam Blues','Duke Ellington','jazz','Exploration harmonique','Sur une grille personnelle, repérer la forme de blues, jouer seulement les fondamentales puis varier leurs durées. Aucune exigence de jouer le thème.'),song('So What','Miles Davis','jazz','Exploration modale','Avec ta grille, comparer les zones modales à tempo lent ; exercice sur une note d’ancrage, sans viser la version de concert.')]),
    goal('j02',fm,'fm.jazz.standard','Jazz G2–G3 : triades et notes guides',64,'noire',cognition,
      'À la guitare, sur une cadence originale de l’atelier, identifier fondamentale, tierce, quinte et septième de chaque accord. Improviser deux notes cibles par mesure ; expliquer ce qu’elles sont avant de rejouer.',
      'Sur une autre cadence originale, atteindre une tierce ou septième voisine au changement d’accord ; expliquer sa résolution.',
      ['Trois tours au tempo sans perte de forme','Notes cibles justifiées harmoniquement, sans aide de couleurs','Transition contrôlée entre les accords'],
      [song('Blue Bossa','Kenny Dorham','jazz','Exploration harmonique ciblée','Avec une grille personnelle, isoler une cadence mineure et travailler les notes guides lentement, pas le morceau complet.'),song('Autumn Leaves','Joseph Kosma','jazz','Exploration harmonique ciblée','Avec une grille personnelle, comparer une cadence majeure et mineure à tempo lent ; aucune obligation de jouer le thème.')],{requires:['j01']}),
    goal('v01',chant,'chant.justesse','Chant : justesse de départ et phrase tenue',60,'noire',{voice:1,cognitive:1},
      'Dans ton registre confortable, chanter une phrase originale de quatre notes conjointes sur une voyelle ; prendre une respiration calme, puis tenir la dernière note deux temps. Trois prises avec une note de référence.',
      'Changer la note de départ et le contour de la phrase, toujours dans le registre confortable.',
      ['Trois prises stables sans pousser la voix','Départs justes à la référence et fin de phrase soutenue','Pulsation et respiration naturelles'],
      [technique('Phrase vocale avec nuance et consonnes','Réutiliser une phrase de ton répertoire confirmé, d’abord sur une voyelle, puis le texte ; garder la même respiration et la justesse.')]),
    goal('v02',chant,'chant.harmonie','Chœur : tenir sa voix malgré une autre ligne',56,'noire',{voice:1,cognitive:1},
      'Utiliser un exercice original de deux voix simples fourni par l’atelier ou le professeur. Chanter ta partie d’abord seule, puis avec l’autre partie à faible volume ; quatre mesures.',
      'Utiliser une autre mélodie originale à deux voix ou transposer l’exercice dans ton registre.',
      ['Trois prises sans suivre la seconde voix','Départs, rythmes et justesse stables','Pas de tension vocale'],
      [technique('Autonomie polyphonique sur une phrase','Dans une partition chorale confirmée, choisir une seule phrase et chanter avec l’autre voix en sourdine, puis sans guide. Le morceau obligatoire reste accessible.')],{requires:['v01']})
  ];
  const byId = Object.fromEntries(goals.map(g=>[g.id,g]));
  const key = id=>PREFIX+id;
  const isExtra = h=>typeof h?.taskId==='string'&&h.taskId.startsWith(PREFIX)&&h.discoveryVersion===1;
  const norm = s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const events = (g,history,date) => (history??[]).filter(h=>isExtra(h)&&h.taskId===key(g.id)&&h.date<=date)
    .sort((a,b)=>a.date.localeCompare(b.date));
  function status(g,history,date) {
    const rows=events(g,history,date), successes=new Set();let unlocked=null;
    for(const h of rows){
      if(['difficult','assisted'].includes(h.outcome)){if(!unlocked)successes.clear();continue;}
      if(!['success','transfer'].includes(h.outcome)||h.minutes<MINUTES||h.discoveryBpm<g.bpm||!Number.isFinite(h.discoveryBpm))continue;
      if(successes.has(h.date))continue;
      if(successes.size<DAYS-1&&h.outcome==='success')successes.add(h.date);
      else if(successes.size===DAYS-1&&h.outcome==='transfer'&&h.discoveryVariant==='variation'){
        successes.add(h.date);unlocked??=h.date;
      }
    }
    return {days:successes.size,unlocked,attempted:rows.some(h=>h.date===date),variation:successes.size===DAYS-1&&!unlocked};
  }
  function allowed(db,g,date,minutes=MINUTES){
    const s=db.session,settings=db.settings,history=db.state.history??[];
    if(!s||s.date!==date)return 'Génère et termine le programme du jour.';
    const core=s.plan.blocks.map((b,i)=>({b,r:s.results[i]})).filter(x=>x.b.type==='exercise'&&x.b.priority!=='P2'&&x.b.domain!=='Bonus');
    if(!core.length||core.some(({r})=>!r||r.outcome==='skipped'||!Number.isFinite(r.minutes)||r.minutes<=0))
      return 'Termine tous les exercices essentiels prévus (sans les passer).';
    // Un bloc P2 non réalisé ne devient pas obligatoire pour les découvertes.
    if(core.reduce((sum,{r})=>sum+r.minutes,0)<15)return 'Au moins 15 minutes réelles de programme essentiel avant un bonus.';
    if(settings.energy==='low')return 'Énergie faible : pas de travail supplémentaire aujourd’hui.';
    if(!settings.availableDomains.includes(g.domain))return 'Discipline indisponible aujourd’hui.';
    if((g.requires??[]).some(id=>!status(byId[id],history,date).unlocked))return 'Valide d’abord le prérequis indiqué.';
    const p=status(g,history,date);
    if(p.unlocked)return 'Déjà validé.';
    if(p.attempted)return 'Une seule tentative de validation par objectif et par jour.';
    if(!Number.isInteger(minutes)||minutes<MINUTES||minutes>DAILY)return 'Durée supplémentaire : 5 à 10 minutes.';
    const today=history.filter(h=>h.date===date),extra=today.filter(isExtra).reduce((sum,h)=>sum+h.minutes,0);
    if(extra+minutes>DAILY)return 'Limite de découverte : 10 minutes supplémentaires par jour.';
    for(const [k,v] of Object.entries(g.loads)){
      if(['tired','unavailable'].includes(settings.fatigue?.[k]))return 'Fatigue ou indisponibilité : repos.';
      const used=today.reduce((sum,h)=>sum+(h.loads?.[k]??0),0),cap=s.plan.caps?.[k];
      if(!Number.isFinite(cap)||used+v*minutes>cap)return 'Limite de charge de la journée atteinte pour ce geste.';
    }
    if(g.loads.leftHand===2&&today.some(h=>(h.loads?.leftHand??0)>h.minutes))return 'Barré déjà travaillé aujourd’hui : pas de second bloc exigeant.';
    return '';
  }
  function rewardsFor(g,rep){
    const pieces=rep?.pieces??[], active=pieces.filter(p=>p.status==='active');
    const already=(r)=>r.category&&active.some(p=>p.category===r.category&&norm(p.title)===norm(r.title));
    const list=g.rewards.filter(r=>!already(r));
    if(g.localKind){
      // Seules des fiches ACTIVES explicitement confirmées par l'utilisateur sont candidates.
      // Liste blanche de chansons à accompagnement de départ réaliste ; pas de difficulté déduite d'un titre inconnu.
      const sourceCats=g.localKind==='contrebasse'?['chant','accompagnement']:['chant'];
      const found=new Set();
      for(const p of active.filter(p=>sourceCats.includes(p.category)&&g.allow.includes(norm(p.title)))){
        const n=norm(p.title);
        if(found.has(n)||already({category:g.localKind,title:p.title}))continue;
        found.add(n);
        const focus=g.localKind==='contrebasse'?'Avec la grille ou la partition personnelle, choisir 2 à 4 mesures avec fondamentales dans les positions déjà enseignées ; arco en notes longues à tempo lent. Si le passage n’est pas jouable, transposer ou revenir à l’exercice.':'Avec la grille personnelle, choisir 2 à 4 mesures avec seulement des accords ouverts déjà acquis ; une pulsation régulière, sans chant simultané. Si nécessaire simplifier ou transposer.';
        list.push(song(p.title,p.author||'',g.localKind,'Accompagnement simplifié (phrase)',focus,'Titre confirmé dans ton répertoire ; utiliser ton propre support. La version complète n’est pas validée.'));
      }
    }
    return list;
  }
  return {goals,byId,key,isExtra,status,allowed,rewardsFor,norm,DAYS,MINUTES,DAILY};
})();

/* Les tests Node exécutent le cœur uniquement ; l'interface est montée dans la page. */
if(typeof document!=='undefined') (()=>{
 const C=DiscoveriesCore, el=id=>document.getElementById(id);
 const dialog=el('discoveryDialog'), card=el('discoveriesPanel');
 if(!dialog||!card)return;
 let selected=null,started=null,tick=null,dialogMode='locked';
 const now=()=>dateNow(),history=()=>db.state.history??[],rep=()=>db.repertoire??{pieces:[]};
 const progress=g=>C.status(g,history(),now());
 const e=esc;
 function refresh(){
   const stats=C.goals.map(g=>progress(g)),count=stats.filter(p=>p.unlocked).length;
   el('discoverySummary').textContent=count+' / '+C.goals.length+' objectifs validés · 3 jours distincts par objectif';
   const first=recommend();
   el('discoveryAvailability').textContent=first?'Du temps en plus ? Un exercice mystère est disponible.':count===C.goals.length?'Toutes les découvertes de ce cycle sont ouvertes.':'Le bonus attend la fin du programme et une charge compatible.';
   el('discoveryOpen').textContent='Voir mes découvertes';el('discoveryQuick').hidden=!first;el('discoveryQuick').disabled=!first;
 }
 function recommend(){
   const eligible=C.goals.filter(g=>!C.allowed(db,g,now())),mins=domain=>history().filter(h=>C.isExtra(h)&&h.domain===domain).reduce((a,h)=>a+h.minutes,0);
   return eligible.sort((a,b)=>progress(b).days-progress(a).days||mins(a.domain)-mins(b.domain)||C.goals.indexOf(a)-C.goals.indexOf(b))[0];
 }
 function resetTimer(){if(tick)clearInterval(tick);tick=null;started=null;}
 function showList(tab=dialogMode){
   resetTimer();selected=null;dialogMode=tab;
   el('discoveryList').hidden=false;el('discoveryPractice').hidden=true;
   el('discoveryLocked').setAttribute('aria-pressed',String(tab==='locked'));el('discoveryUnlocked').setAttribute('aria-pressed',String(tab==='unlocked'));
   const rows=C.goals.filter(g=>!!progress(g).unlocked===(tab==='unlocked'));
   if(!rows.length){el('discoveryList').innerHTML='<p class="empty">'+(tab==='locked'?'Tous les objectifs sont validés.':'Pas encore de récompense. Les réussites des séances obligatoires ne comptent pas ici.')+'</p>';return;}
   el('discoveryList').innerHTML=rows.map(g=>{
     const p=progress(g),reason=C.allowed(db,g,now());
     if(p.unlocked){
       const rewards=C.rewardsFor(g,rep());
       return '<article class="discovery-goal"><div class="discovery-head"><div><small>'+e(g.domain)+'</small><h3>'+e(g.label)+'</h3></div><b>✓ '+e(p.unlocked)+'</b></div>'+
         (rewards.length?rewards.map((r,i)=>'<div class="discovery-reward"><small>'+e(r.kind)+'</small><h4>'+e(r.title)+'</h4>'+(r.author?'<p>'+e(r.author)+'</p>':'')+'<p>'+e(r.focus)+'</p><p class="muted">'+e(r.source)+'</p>'+ (r.category?(rep().pieces.some(x=>x.category===r.category&&C.norm(x.title)===C.norm(r.title))?'<p class="muted">Déjà dans ta bibliothèque.</p>':'<button type="button" class="secondary" data-discovery-add="'+e(g.id)+':'+i+'">Ajouter à la bibliothèque (à confirmer)</button>'):'')+'</div>').join(''):'<p class="muted">Les titres correspondants sont déjà actifs dans ton répertoire.</p>')+
         '<p class="muted">Découverte facultative, sans ajout automatique au programme. Les supports personnels restent privés.</p></article>';
     }
     return '<article class="discovery-goal"><div class="discovery-head"><div><small>'+e(g.domain)+'</small><h3>'+e(g.label)+'</h3></div><b>'+p.days+'/3</b></div>'+
       '<progress value="'+p.days+'" max="3" aria-label="'+e(p.days+' jours sur 3')+'"></progress>'+
       '<p><b>'+g.bpm+' BPM ('+e(g.unit)+')</b> · 5 min · '+(p.variation?'Transfert sur un exercice différent':'Pratique autonome')+'</p>'+
       '<ul>'+g.checks.map(q=>'<li>'+e(q)+'</li>').join('')+'</ul>'+
       ((g.requires??[]).length?'<p class="muted">Prérequis : '+g.requires.map(x=>e(C.byId[x].label)).join(' ; ')+'</p>':'')+
       '<p class="muted">Récompense mystère · titre masqué jusqu’à validation</p>'+
       '<button type="button" class="primary" data-discovery-start="'+e(g.id)+'" '+(reason?'disabled':'')+'>Travailler ce bonus</button>'+
       (reason?'<p class="muted">'+e(reason)+'</p>':'')+'</article>';
   }).join('');
 }
 function open(){
   refresh();showList('locked');if(!dialog.open)dialog.showModal();
 }
 function start(id){
   const g=C.byId[id];if(!g)return;
   const why=C.allowed(db,g,now());if(why){notify(why);showList();return;}
   const q=progress(g);selected={g,variation:q.variation,date:now(),sessionId:db.session.id};
   el('discoveryList').hidden=true;el('discoveryPractice').hidden=false;
   el('discoveryPracticeTitle').textContent=g.label;el('discoveryPracticeExercise').textContent=q.variation?g.variation:g.exercise;
   el('discoveryPracticeTempo').textContent=g.bpm+' BPM ('+g.unit+') · '+(q.variation?'Transfert en contexte nouveau':'Exercice original, sans extrait du répertoire');
   el('discoveryChecks').innerHTML=g.checks.map((t,i)=>'<label class="check"><input type="checkbox" data-discovery-check="'+i+'"> '+e(t)+'</label>').join('');
   el('discoveryBpm').value='';el('discoveryBpm').min='20';el('discoveryMinutes').value='5';el('discoveryResult').value='not_assessed';
   el('discoveryPracticeStatus').textContent='Valide uniquement ce que tu as réellement joué. Arrête au moindre inconfort.';
   resetTimer();el('discoveryClock').textContent='05:00';el('discoveryTimer').textContent='Démarrer 5 min';
 }
 function clock(){
   const seconds=Math.max(0,Math.ceil((started+300000-Date.now())/1000));
   el('discoveryClock').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
   if(!seconds){clearInterval(tick);tick=null;el('discoveryTimer').textContent='5 min écoulées';}
 }
 el('discoveryTimer').onclick=()=>{
   if(!selected)return;
   if(started!==null)return;
   started=Date.now();el('discoveryTimer').textContent='En cours';tick=setInterval(clock,250);clock();
 };
 function record(){
   if(!selected)return;
   const {g,variation,date,sessionId}=selected;
   const outcome=el('discoveryResult').value,minutes=el('discoveryMinutes').valueAsNumber,bpm=el('discoveryBpm').valueAsNumber;
   const message=t=>el('discoveryPracticeStatus').textContent=t;
   if(date!==now()||db.session?.id!==sessionId)return message('La séance ou la date a changé : ouvre de nouveau le bonus.');
   if(!el('discoveryMinutes').checkValidity()||!Number.isInteger(minutes))return message('Saisis le temps réel (5–10 minutes).');
   const why=C.allowed(db,g,date,minutes);if(why)return message(why);
   if(!['success','assisted','difficult','not_assessed'].includes(outcome))return message('Résultat invalide.');
   const checks=[...el('discoveryChecks').querySelectorAll('input')].every(x=>x.checked);
   if(outcome==='success'&&(!checks||!Number.isInteger(bpm)||bpm<g.bpm||bpm>300))return message('Pour valider : coche chaque critère réellement atteint et saisis le tempo réel au moins égal à la cible.');
   if(!storageOK)return message('Sauvegarde indisponible. Règle-la avant d’enregistrer un bonus.');
   const previous=db.state,taskId=C.key(g.id),result={date,eventId:taskId+':'+date,minutes,outcome:outcome==='success'&&variation?'transfer':outcome,newContext:outcome==='success'&&variation,note:'Bonus découverte : '+g.label+' · '+(variation?'variation':'exercice original')+(Number.isInteger(bpm)?' · '+bpm+' BPM':'')};
   try{
     db.state=recordResult(previous,{type:'exercise',taskId,skillId:g.skill,domain:g.domain,group:'Découverte supplémentaire',minutes,loads:Object.fromEntries(Object.entries(g.loads).map(([k,v])=>[k,v*minutes]))},result);
     const row=db.state.history.find(h=>h.eventId===result.eventId);
     if(!row)throw Error('Résultat non enregistré.');
     row.discoveryVersion=1;row.discoveryBpm=Number.isInteger(bpm)&&bpm>=20&&bpm<=300?bpm:null;row.discoveryVariant=variation?'variation':'base';
     if(!save()){db.state=previous;return message('Enregistrement impossible. Les récompenses ne sont pas modifiées.');}
     const p=progress(g);render();refresh();
     showList(p.unlocked?'unlocked':'locked');notify(p.unlocked?'Découverte débloquée !':outcome==='success'?'Journée validée : '+p.days+'/3.':'Bonus enregistré, sans validation automatique.');
   }catch(err){db.state=previous;message(err.message);}
 }
 function addReward(gid,index){
   const g=C.byId[gid];if(!g||!progress(g).unlocked||!storageOK)return;
   const r=C.rewardsFor(g,rep())[index];if(!r?.category||!Object.hasOwn(REP_CATEGORIES,r.category))return;
   const previous=db.repertoire,library=repData();
   if(library.pieces.some(p=>p.category===r.category&&C.norm(p.title)===C.norm(r.title))){showList('unlocked');return;}
   const piece={id:uid(),category:r.category,title:r.title,author:r.author||'',status:'suggested',deadline:null,source:r.source+' '+r.focus,target:null,passages:[]};
   const next={...library,pieces:[...library.pieces,piece]};
   if(!validRepertoire(next)){notify('Fiche invalide : aucun ajout.');return;}
   db.repertoire=next;if(!save()){if(previous===undefined)delete db.repertoire;else db.repertoire=previous;return;}
   showList('unlocked');notify('Ajouté à la bibliothèque, à confirmer. Le programme obligatoire ne change pas.');
 }
 el('discoveryOpen').onclick=open;
 el('discoveryQuick').onclick=()=>{const g=recommend();if(!g)return;open();start(g.id);};el('discoveryClose').onclick=()=>dialog.close();
 el('discoveryLocked').onclick=()=>showList('locked');el('discoveryUnlocked').onclick=()=>showList('unlocked');
 el('discoveryList').onclick=ev=>{const b=ev.target.closest('[data-discovery-start]');if(b&&!b.disabled)start(b.dataset.discoveryStart);const a=ev.target.closest('[data-discovery-add]');if(a){const [gid,index]=a.dataset.discoveryAdd.split(':');addReward(gid,+index);}};
 el('discoveryBack').onclick=()=>showList('locked');el('discoverySave').onclick=record;
 dialog.addEventListener('close',()=>{resetTimer();selected=null;refresh();});
 window.DiscoveryRefresh=refresh;refresh();
})();
