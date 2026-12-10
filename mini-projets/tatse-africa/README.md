# Tatse Africa : landing page Angular

Landing page d'un restaurant africain (menu, panier, commande et livraison par WhatsApp).
Angular 19, composants standalone, signals, **Angular Material 3** (thème clair / sombre).
Évolution de l'app des tickets T3 et T4 : même menu, même panier, même look, avec en plus
l'en-tête, les atouts, les avis, l'appel à l'action et le formulaire de contact (mini-projet S2).

- URL déployée : `À COMPLÉTER (T4 : https://comforting-elf-1ec0d4.netlify.app, à remplacer par la nouvelle version une fois publiée)`
- Dépôt GitLab : `À COMPLÉTER (nom demandé par le ticket : landing-<nom-de-l-app>, ex. landing-tatse-africa)`
- Checklist qualité : voir [`CHECKLIST-QUALITE-FRONTEND.md`](./CHECKLIST-QUALITE-FRONTEND.md)

## Ce que contient la page

| Section | Composant | Material utilisé |
|---|---|---|
| En-tête fixe + bouton thème | `HeaderComponent` | Toolbar, Button, Icon |
| Hero « TASTE FOOD / RESTAURANT » | `HeroComponent` | (design d'origine conservé) |
| Menu : 9 plats, 3 catégories, filtres | `FilterBar`, `MenuCategory`, `DishCard` | (design d'origine conservé) |
| Atouts | `FeaturesComponent` | Card |
| Avis (exemples fictifs, signalés) | `TestimonialsComponent` | Card |
| Appel à l'action | `CtaComponent` | Button |
| Panier + livraison | `CartComponent`, `DeliveryFormComponent` | (d'origine) |
| Contact (Reactive Forms) | `ContactFormComponent` | Form Field, Input, Button, Snackbar |
| Pied de page | `FooterComponent` | |

## Critères d'acceptation du ticket : état

| Critère | État |
|---|---|
| AC1 hero + 3 sections + footer | Code écrit, à vérifier à l'écran |
| AC2 responsive desktop / tablette / mobile | Code écrit, à vérifier à l'écran |
| AC3 formulaire Reactive Forms avec erreurs à l'envoi à vide | Code écrit, à tester |
| AC4 Lighthouse ≥ 80 sur 4 axes | **Non mesuré** : à faire sur l'URL déployée (tableau ci-dessous) |
| AC5 composants bien découpés | Fait (un composant par section) |

## Captures d'écran

À COMPLÉTER : `docs/capture-desktop.png` et `docs/capture-mobile.png` (thème sombre et thème clair).

## Scores Lighthouse

À COMPLÉTER après mesure sur l'URL publique (Chrome > F12 > Lighthouse, mode Mobile).

| Axe | Score | Objectif |
|---|---|---|
| Performance | À MESURER | ≥ 80 |
| Accessibility | À MESURER | ≥ 80 |
| Best Practices | À MESURER | ≥ 80 |
| SEO | À MESURER | ≥ 80 |

## Choix de design

- **On garde l'identité existante** : fond en dégradé noir / bordeaux / violet, accent orange-rouge, hero en grand titre.
- **Deux thèmes** : sombre par défaut (le look d'origine), clair en option. Le choix est mémorisé
  (`localStorage`, clé `tatse-theme`) et appliqué avant l'affichage pour éviter un flash.
- **Couleurs en variables CSS** (`--text`, `--card-bg`, `--accent`…) : un seul jeu de composants, deux thèmes.
- **Material 3** pour les nouvelles sections (palette rouge + orange, police Roboto) ; les cartes de
  plats gardent leur style d'origine pour ne pas casser le design.
- **Images en WebP** (toutes < 60 Ko, limite du ticket : 200 Ko), `loading="lazy"` sauf l'image du hero
  (`fetchpriority="high"`), `width`/`height` renseignés pour éviter les décalages de mise en page.
- **Avis fictifs** : clairement indiqués « exemples fictifs » à l'écran.
- **Accessibilité** : lien d'évitement, `alt` sur chaque image, libellés `aria-label` sur les boutons-icônes, erreurs de formulaire annoncées.

## Ce que j'ai appris

À COMPLÉTER avec vos mots (suggestions : theming Material 3 avec variables CSS, Reactive Forms
et `markAllAsTouched()`, conversion WebP, mesure Lighthouse, évolution d'une app existante sans la casser).

## Prérequis

- Node.js 20 LTS ou plus (`node -v`)
- npm (fourni avec Node)

## Lancer en local

```bash
npm install
npm start          # développement : http://localhost:4200
npm run build      # production : fichiers générés dans dist/tatse-africa/browser
```

## Configuration

| À modifier | Où |
|---|---|
| Numéro WhatsApp | `src/app/config.ts` (constante `WHATSAPP`) |
| Plats, prix, images | `public/data/menu.json` |
| Images des plats | `public/img/` (chemins relatifs, sans espace dans les noms) |

## Déployer sur Netlify (utilisé pour T4)

Le fichier [`netlify.toml`](./netlify.toml) contient les réglages. Deux façons :

- **Glisser-déposer** : `npm run build`, puis Netlify > votre site > **Deploys** > glissez le dossier
  `dist/tatse-africa/browser`. Un ancien déploiement reste récupérable (« Publish deploy »).
- **Depuis Git** : poussez le projet ; Netlify relit `netlify.toml` à chaque push.

## Déployer sur AWS Amplify Hosting

Il faut un compte AWS (une carte bancaire est demandée à l'inscription : vérifiez les tarifs et
l'offre gratuite sur la page AWS avant de continuer).

### Option A : sans Git (la plus rapide pour l'exercice)

1. `npm run build`
2. Ouvrez le dossier `dist/tatse-africa/browser`, sélectionnez **son contenu** (`index.html`,
   fichiers `.js`, `.css`, dossiers `img/` et `data/`) et compressez-le en `.zip`.
   `index.html` doit être **à la racine du zip**, pas dans un sous-dossier.
3. Console AWS > **AWS Amplify** > **Create new app** > **Deploy without Git** > donnez un nom
   (ex. `tatse-africa`), une branche (ex. `main`), glissez le zip > **Save and deploy**.
4. Quand l'état passe à « Deployed », ouvrez l'URL fournie (`https://main.xxxxxx.amplifyapp.com`).

Pour mettre à jour : refaites le build, le zip, puis **Deploy updates** sur l'application.

### Option B : depuis un dépôt Git (déploiement automatique à chaque push)

1. Poussez le projet sur GitHub ou GitLab (le dossier `tatse-angular/` doit être la **racine** du dépôt).
2. Amplify > **Create new app** > **Host web app** > choisissez le fournisseur, le dépôt et la branche.
3. Amplify lit le fichier [`amplify.yml`](./amplify.yml) de ce dépôt : installation, build, puis
   publication du dossier `dist/tatse-africa/browser`.
4. **Save and deploy**. Chaque `git push` sur la branche relance un déploiement.

Si le dépôt contient plusieurs projets (monorepo), cochez « My app is a monorepo », indiquez
`tatse-angular` comme dossier, et utilisez cette forme dans `amplify.yml` :

```yaml
version: 1
applications:
  - appRoot: tatse-angular
    frontend:
      phases:
        preBuild:
          commands: [nvm install 20, nvm use 20, npm install]
        build:
          commands: [npm run build]
      artifacts:
        baseDirectory: dist/tatse-africa/browser
        files: ['**/*']
      cache:
        paths: [node_modules/**/*]
```

### Après le déploiement

- Testez l'URL sur ordinateur **et** sur téléphone (menu, panier, bouton WhatsApp, filtres, ancres).
- Passez la checklist qualité et renseignez l'URL en haut de ce README.
- Dans `src/index.html`, remplacez `og:image` par l'URL complète de l'image (les aperçus de partage
  exigent une adresse absolue).
- Site à page unique : aucune règle de redirection n'est nécessaire. Si un routeur Angular est
  ajouté plus tard, il faudra une règle de réécriture vers `/index.html` (Amplify > Rewrites and
  redirects, voir la documentation « single page apps »).

## Résolution de problèmes

| Symptôme | Cause probable |
|---|---|
| Page blanche après déploiement | Le zip contient un dossier de plus : `index.html` doit être à la racine |
| Le menu ne s'affiche pas | `data/menu.json` absent du déploiement, ou erreur JSON : ouvrir la console du navigateur (F12) |
| Une image affiche « Image à venir » | Nom ou chemin de l'image différent de celui du `menu.json` (attention aux majuscules : le serveur y est sensible) |
| Build Amplify en échec « Node version » | Vérifier que `nvm use 20` est bien dans `amplify.yml` |
| `npm ci` échoue | `package-lock.json` absent : garder `npm install`, ou versez le lockfile dans le dépôt |

## Architecture

| Composant | Rôle | @Input | @Output |
|---|---|---|---|
| `HeroComponent` | Section d'accueil, mentions-ancres | `titre`, `sousTitre`, `image`, `imageAlt` | |
| `FilterBarComponent` | Boutons de filtre | `categories`, `active` | `filterChange` |
| `MenuCategoryComponent` | Une catégorie (titre + grille) | `categorie`, `plats` | `ajouter` |
| `DishCardComponent` | Carte d'un plat | `plat` | `ajouter` |
| `CartComponent` | Panier, quantités, total | `lignes`, `total` | `plus`, `moins`, `vider`, `commander` |
| `DeliveryFormComponent` | Formulaire de livraison validé | | `envoyer` |
| `HeaderComponent` | En-tête, navigation, bouton thème | | |
| `FeaturesComponent` | 3 atouts (cartes Material) | | |
| `TestimonialsComponent` | 3 avis fictifs (cartes Material) | | |
| `CtaComponent` | Appel à l'action | | |
| `ContactFormComponent` | Formulaire de contact (Reactive Forms) | | |
| `ToastComponent` | Message temporaire | `message` | |
| `FooterComponent` | Pied de page | `nom` | |

Autres éléments : `ThemeService` (thème clair/sombre), `MenuService` (HttpClient + signals), `FcfaPipe` (format « 3 500 FCFA »),
`config.ts` (réglages), `models.ts` (types).

L'état (filtre, panier, message) vit dans `AppComponent` sous forme de signals ; les valeurs
dérivées (`lignes`, `total`, `nombre`…) sont des `computed`, et un `effect` sauvegarde le panier
dans le navigateur. Les composants enfants reçoivent des données par `@Input` et remontent des
événements par `@Output`.
