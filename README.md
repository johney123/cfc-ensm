# CFC — Club Formation des Compétences · ENSM Koléa

Site vitrine du Club Formation des Compétences (CFC / نادي تكوين الكفاءات), club étudiant de l’École Nationale Supérieure de Management (ENSM) à Koléa, Tipaza.

## Contenu

- Présentation du club et de sa devise « Apprendre, créer, connecter, diriger »
- Formations, ateliers et exemples de thématiques
- Événements du club : FINOVIA, Octobre Rose, Novembre Bleu, Job Day, 1er Novembre
- Liens vers les pages officielles de l’ENSM, Facebook et LinkedIn
- Mise en page responsive (mobile, tablette, ordinateur)

Le site est en français, avec les noms et la devise en arabe. Les sources sont la page officielle du CFC sur le site de l’ENSM et ses pages publiques Facebook et LinkedIn. Les photos du site sont de vraies photos du club : elles viennent de la présentation officielle du CFC publiée sur le site de l’ENSM (`https://www.ensmanagement.dz/fr/documents/412`).

## Développement

```sh
bun install
bun run dev
```

## Build et publication

```sh
bun run build
```

Le build produit `dist/`. Le fichier `deploy.json` décrit le Worker et les assets à publier sur Freebuff Sites. Le Worker `worker/index.js` sert simplement les fichiers de `dist/` via la liaison `ASSETS`.

## Structure

- `index.html` — contenu et structure de la page
- `src/style.css` — styles, couleurs et responsive
- `src/main.js` — menu mobile, défilement, animations
- `public/logo.svg`, `public/favicon.svg` — identité visuelle
- `public/assets/club-members.jpg` — membres du CFC devant le mur du club (section « Le club »)
- `public/assets/club-talk.jpg`, `club-video.jpg`, `club-training.jpg` — galerie de la section « Le club »
- `worker/index.js` — Worker de publication
- `deploy.json` — manifeste de déploiement Freebuff Sites
