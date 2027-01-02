# Atelier musical — Progression 2027 : référence unique

## À lire avant toute intervention dans un nouveau chat

**La source de vérité est le dépôt GitHub, branche `main`, dossier `atelier-musical-2027/`. Ne jamais repartir d'un ancien HTML ou ZIP présent dans les conversations ou la bibliothèque.**

- Application quotidienne : https://nmulongo-sys.github.io/portail-fm/atelier-musical-2027/
- Code actuel : https://github.com/nmulongo-sys/portail-fm/blob/main/atelier-musical-2027/index.html
- Service worker : https://github.com/nmulongo-sys/portail-fm/blob/main/atelier-musical-2027/sw.js
- Dossier de référence : https://github.com/nmulongo-sys/portail-fm/tree/main/atelier-musical-2027

### Procédure obligatoire
1. Ouvrir la branche `main` et relever le dernier commit et le numéro de version affiché au début de `index.html`. Comparer avec l'application publiée ; un ancien service worker peut afficher une version en retard.
2. Partir exclusivement des fichiers du commit actuel. Les versions historiques (v8, v13, v15…) sont des archives, non des points de départ.
3. Ne rien réinitialiser : répertoire, résultats, brouillons, historique, planification et synchronisation sont à préserver. La clé de stockage locale reste `atelier-musical-2027-programme-v1`. Créer une sauvegarde avant toute migration de données.
4. Privilégier les outils intégrés au programme de séance sans ouvrir de nouvelles applications. Répertoire et historique sont uniques. Ne pas dupliquer un système de cartes ou de journal si l'atelier le possède déjà.
5. Pour chaque évolution, incrémenter explicitement la version dans l'interface et le cache du service worker ; tester la non-régression, publier et contrôler le déploiement.
6. Les partitions et fiches personnelles restent privées. Analyser uniquement les documents fournis et proposer des exercices, tempos, doigtés et passages ciblés. Ne pas déposer les documents personnels sur le dépôt public.

### Dernier jalon connu lors de la rédaction (29 décembre 2026)
v16.0 : Comping intégré au programme du jour, mesures simples et composées, travail par morceau et passage, boucle rythmique et bilan dans l'atelier. Le numéro réel doit toujours être relu sur `main` ; il peut être supérieur à ce jalon.

### Règle du tempo par enchaînement (depuis v16.14)
L'évaluation d'un essai préremplit le bilan du bloc (modifiable), jamais l'inverse. Chaque essai est conservé dans `history[].attempts` avec sa clé, son tempo, sa fin réelle, la cause d'arrêt et son résultat propre. Le bilan du bloc n'est jamais attribué à un essai ; un essai non évalué est neutre ; une série incomplète ne peut pas être « réussie ». L'ancien champ `history[].sequence` reste lu. Tests : `tests-tempo-2027.mjs`.
