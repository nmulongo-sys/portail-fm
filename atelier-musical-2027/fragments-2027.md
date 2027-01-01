# Travail par fragments · Atelier 16.8

Le bloc de pratique utilise une liste de plages. Chaque plage conserve le numéro de mesure et les positions de départ et de fin en pulsations. Le début est inclus et la fin est exclue. Dans le sélecteur « Fin incluse », la fin de la plage correspond à la fin du geste choisi. Le décompte précède le temps de travail. La durée restante du bloc reste prioritaire sur le nombre de tours.

## Comment travailler

Sur une portée, le menu Travail permet de passer des mesures entières à un seul temps, à un ou deux gestes, au changement de mesure ou à une plage personnalisée. Les gestes simultanés comptent pour une position. Le bouton de démarrage repart du début du fragment après une exploration pas à pas. Les longues plages défilent mesure par mesure.

Pour les gestes sans portée, choisir les gestes extrêmes et le nombre de tours. Pour une phrase sans indication de durée, ouvrir « Délimiter une phrase au clic ». Dans les chants mémorisés, les bornes en secondes sont propres à la séquence et au fichier chargé, pour la séance en cours. Les bornes audio et le tempo de travail sont indépendants. La partition, le texte et les enregistrements privés ne sont pas déduits du titre.

## Couverture des 46 compétences

| Exercice | Unité de travail | Compétence |
| --- | --- | --- |
| Nommer les notes | Question adaptative · une note | `fm.notes.reconnaitre` |
| Lecture à voix haute | Portée · ligne de notes | `fm.notes.continu` |
| Lire en clé de fa | Portée · clé de fa | `fm.notes.fs` |
| Lire hors de la portée | Portée · registre | `fm.notes.registre` |
| Garder le tempo | Portée · pulsation | `fm.rythme.pulse` |
| Lire le rythme | Portée · rythme binaire | `fm.rythme.binaire` |
| Deux temps en 6/8 | Portée · deux pulsations par 6/8 | `fm.rythme.ternaire` |
| Tenir les syncopes | Portée · une mesure, les tenues ne créent pas d’attaque | `fm.rythme.syncopes` |
| Reconnaître la mesure | Question adaptative · motif de la question | `fm.rythme.mesures` |
| Chanter de mémoire | Phrase et extrait audio à délimiter | `fm.chants.memoire` |
| Chanter sans interruption | Chant entier ou séquence choisie | `fm.chants.filage` |
| Déchiffrer en chantant | Portée · quatre mesures originales | `fm.chants.dechiffrage` |
| Reconnaître un intervalle | Question adaptative · deux notes | `fm.oreille` |
| Main droite sur cordes à vide | Portée · quatre attaques | `gc.main_droite` |
| Arpège de do majeur | Portée · arpège | `gc.arpeges` |
| Déplacer l’index | Portée · déplacement sur corde à vide | `gc.main_gauche` |
| Petit barré | Portée · deux attaques et deux silences | `gc.barres` |
| Gamme de do majeur | Portée · aller-retour | `gc.gammes` |
| Faire ressortir le chant | Portée · basse tenue et mélodie | `gc.polyphonie` |
| Travailler un passage | Portée · dernier temps et premier temps, trois tours | `gc.pieces.chantier` |
| Jouer la pièce entière | Portée · pièce entière, un tour | `gc.pieces.filage` |
| Accords ouverts | Paire d’accords · trois allers-retours | `ga.accords.ouverts` |
| Barrés | Paire d’accords · trois allers-retours | `ga.accords.barres` |
| Accords de septième | Paire d’accords · trois allers-retours | `ga.accords.septiemes` |
| Renversements | Grille harmonique · limites sélectionnées | `ga.accords.renversements` |
| Accompagner au clic | Motif d’accompagnement · une mesure | `ga.rythmes` |
| Accompagner la chanson | Motif et grille personnelle | `ga.chanson` |
| Chanter et accompagner | Motif et support de chant personnel | `ga.chant_jouer` |
| Archet sur ré à vide | Gestes · tire et pousse | `cb.archet` |
| Passer de ré à sol | Gestes · deux cordes | `cb.cordes` |
| Retrouver la note | Gestes · alternance à définir avec le professeur | `cb.justesse` |
| Changer de position | Gestes · déplacement aller-retour | `cb.positions` |
| Lire puis jouer à l’archet | Portée · clé de fa | `cb.lecture` |
| Reprendre le passage du cours | Portée personnelle · deux mesures si disponibles | `cb.pieces` |
| Souffle et émission | Durée libre ou phrase à délimiter | `chant.souffle` |
| Tenir une note | Question adaptative · une hauteur | `chant.justesse` |
| Chanter un intervalle | Question adaptative · deux hauteurs | `chant.intervalles` |
| Tenir ta voix | Phrase à délimiter, seconde voix sur support personnel | `chant.harmonie` |
| Articuler une phrase | Phrase à délimiter | `chant.phrase` |
| Préparer ta partie | Séquence de chant et extrait audio à délimiter | `chant.duos` |
| Alterner les baguettes | Gestes · alternance | `bonus.caisse` |
| Repérer do, mi et sol | Gestes · séquence de touches | `bonus.akai` |
| Aller-retour au médiator | Gestes · aller-retour | `bonus.electrique` |
| Pulsation et accent | Gestes · accents | `bonus.percu` |
| Suivre la grille | Grille harmonique · mesures sélectionnées | `fm.jazz.standard` |
| Isoler deux accords | Grille harmonique · deux accords consécutifs | `fm.jazz.passage` |

## Vérification et limites

L’analyse rythmique compare une prise aux attaques prévues, jusqu’à 64 positions, entre 35 et 200 BPM. Les notes simultanées produisent une seule attaque. Les silences et les prolongations ne créent aucune attaque. L’analyse mélodique vise au maximum 32 notes monodiques. Elle ne juge ni les doigtés ni la qualité d’un accord polyphonique. Pour une répétition continue, enregistrer un seul tour sans décompte. Sans cible déductible, régler la cible manuellement.

Les tests Node se lancent depuis ce dossier avec `node tests-boucle-2027.mjs`, `node tests-pratique-2027.mjs`, `node tests-lecture-2027.mjs`, `node tests-guidage-2027.mjs` et `node tests-metronome-2027.mjs`. Dans le navigateur, contrôler le décompte, l’accent au temps 1, l’arrêt et les cibles d’analyse en changeant de fragment. Les essais en mode visuel ne mesurent pas la latence du haut-parleur ou du microphone.
