# Marie-Louise — Les Sables-d’Olonne

Site de présentation du projet de location saisonnière de la villa Marie-Louise, quartier Arago. Version préparatoire : formulaire de réservation non connecté et indexation désactivée.

## Développement

Node.js 22.12 ou supérieur. HTML sémantique, CSS responsive et TypeScript, compilés avec Vite. Aucun framework client, service externe, cookie publicitaire ou outil analytique. Le film est hébergé avec le site et téléchargé uniquement à la demande.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Le serveur local utilise http://127.0.0.1:4321. Le répertoire `dist/` contient le site statique complet. `base: './'` assure la compatibilité avec une URL GitHub Pages dans un sous-répertoire.

## Publication

### Vercel

Importer le dépôt `ggbsnowbird/marie-louise` dans le compte Vercel du propriétaire, avec la racine du dépôt comme Root Directory. `vercel.json` configure Vite, `npm run build` et le répertoire `dist`. Relier la branche `main` à la production ; les branches de travail bénéficient des prévisualisations Vercel. L’intégration GitHub déclenche ensuite les déploiements sans jeton Vercel dans le code ou dans le workflow GitHub. Les accès au compte Vercel et au dépôt doivent être autorisés lors du raccordement initial. `.vercel/` reste local et ignoré par Git.

### GitHub Pages — option de prévisualisation initiale

Dans Settings → Pages, sélectionner GitHub Actions comme source. Le workflow `.github/workflows/pages.yml` teste, compile et déploie chaque changement de `main`. Aucun secret applicatif n’est nécessaire. GitHub Pages est prévu ici pour la prévisualisation ; prévoir un hébergement adapté avant l’exploitation commerciale, conformément aux conditions de GitHub Pages.

## Contenu et fonctionnalités

- Galerie filtrable avec navigation au clavier et fenêtres natives accessibles.
- Film de présentation de 36 secondes, musique sans voix, photographies extraites du montage.
- Préparation locale des dates et du nombre de voyageurs, validation des dates et copie d’un récapitulatif. Aucune réservation, disponibilité réelle, collecte ou transmission.
- Menu mobile, FAQ, informations de confidentialité, respect de la préférence de réduction des animations.

Le montage original de 58 secondes est conservé dans `source-media/marie-louise-original.mp4`, hors des fichiers publiés. Le film du site, `public/media/marie-louise.mp4`, est un extrait de 36 secondes adapté au positionnement des séjours en famille. Les images et la musique restent soumises aux droits de leurs ayants droit. Le dépôt ne contient pas les documents privés du projet immobilier.

## Avant l’ouverture des réservations

Confirmer l’adresse de contact publique, la date d’ouverture, le nombre maximal de voyageurs, les équipements réellement disponibles, les tarifs et les conditions. Ajouter les informations légales de l’exploitant et préciser les couchages. Le formulaire actuel n’envoie rien : prévoir une intégration adaptée pour les demandes de séjour. Le statut de préparation et `noindex`/`robots.txt` sont intentionnels ; les retirer uniquement une fois le contenu validé et l’hébergement commercial choisi.

Les principales informations éditoriales sont dans `index.html`, les styles dans `src/style.css`, les interactions dans `src/main.ts` et la logique des dates dans `src/stay.ts`.
