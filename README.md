# Formuloo Jobs

**Parcours** : Formuloo Frontend  
**Niveau** : N2 — BTS  
**Branche de livraison** : ta branche `prenom-nom`

## Convention de branchement — OBLIGATOIRE

```bash
git clone https://gitlab.formuloo.com/formuloo-frontend/formuloo-jobs.git
git checkout develop
git pull origin develop
git checkout -b prenom-nom   # ex: jean-dupont, sans accents, minuscules
```

Pour chaque feature ou tâche, crée une sous-branche :
```bash
git checkout -b prenom-nom/feature/nom-feature
# ... travail ...
git checkout prenom-nom
git merge prenom-nom/feature/nom-feature
git push origin prenom-nom
```

**Ta branche `prenom-nom` est ta branche de livraison — c'est ce qui sera évalué.**  
Ne jamais pousser directement sur `develop` ou `main`.

## Lancer le projet en local

Prérequis : **Node.js 20+** (Angular CLI inclus dans le projet).

```bash
npm install
npx ng serve        # ou : npm start
```

Ouvre http://localhost:4200 : tu dois voir la page « Bienvenue sur Formuloo Jobs ».
Compiler : `npx ng build` — tests unitaires : `npx ng test`.

**Structure** : `src/app/` (composants standalone, routes dans `app.routes.ts`).
