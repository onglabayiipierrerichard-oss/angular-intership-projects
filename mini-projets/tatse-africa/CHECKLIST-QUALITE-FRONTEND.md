# Checklist de qualité frontend : Tatse Africa

Légende : ✅ présent dans le code · ⬜ à vérifier par vous (cochez après test) · ⚠️ point d'attention.
Je n'ai pas pu compiler ni déployer le projet : tout ce qui dépend d'un vrai lancement reste ⬜.

## 1. Structure et code

- ✅ Composants standalone petits, à responsabilité unique (14 composants dont En-tête, Atouts, Avis, CTA, Contact)
- ✅ Données vers le bas (`@Input`), événements vers le haut (`@Output`)
- ✅ État centralisé avec signals, valeurs dérivées en `computed`
- ✅ Réglages regroupés dans `src/app/config.ts` (pas de valeur « en dur » dans les composants)
- ✅ TypeScript strict et `strictTemplates` activés
- ✅ Contenu du menu séparé du code (`public/data/menu.json`)
- ⬜ `npm run build` se termine sans erreur ni avertissement
- ⬜ Aucune erreur dans la console du navigateur (F12) sur l'URL déployée

## 2. Performance

- ✅ Images des cartes en chargement différé (`loading="lazy"`)
- ✅ Budgets de taille dans `angular.json` (alerte à 500 kB, erreur à 1 MB)
- ✅ Fichiers de production avec empreinte (`outputHashing: all`) : cache navigateur fiable
- ✅ Images converties en WebP (toutes < 60 Ko), `width`/`height` renseignés, hero en `fetchpriority="high"`
- ⬜ Score Lighthouse « Performance » relevé (F12 > Lighthouse) : ____

## 3. Accessibilité

- ✅ `lang="fr"` sur la page
- ✅ Texte alternatif (`alt`) sur chaque image
- ✅ Boutons avec libellé explicite (`aria-label` : « Ajouter Ndolé au panier »)
- ✅ Messages dynamiques annoncés (`aria-live`, `role="alert"`) : panier, erreurs, message temporaire
- ✅ Formulaire de contact : erreurs Material (`mat-error`) affichées d'un coup à l'envoi à vide (`markAllAsTouched`)
- ✅ Lien d'évitement « Aller au menu », bouton thème avec `aria-label`
- ✅ Champ du formulaire relié à son libellé (`label` + `for`), état d'erreur (`aria-invalid`)
- ⬜ Navigation entière au clavier (Tab, Entrée) testée
- ⬜ Contraste du texte vérifié (texte orange et gris clair sur fond sombre)
- ⬜ Score Lighthouse « Accessibilité » relevé : ____

## 4. Responsive

- ✅ `meta viewport` présente, grilles qui s'adaptent (`auto-fill`), règles pour tablette et mobile
- ⬜ Testé sur téléphone réel (page d'accueil, menu, panier, formulaire)
- ⚠️ La page d'accueil utilise des positions absolues : vérifier que les titres ne se chevauchent pas sur petit écran

## 5. SEO et partage

- ✅ `<title>` et `meta description` renseignés
- ✅ Balises Open Graph (titre, description, image)
- ⬜ `og:image` remplacée par une URL complète après déploiement
- ⬜ Score Lighthouse « SEO » relevé : ____

## 6. Sécurité

- ✅ Aucun `innerHTML` : Angular échappe le contenu affiché
- ✅ Liens externes ouverts avec `noopener`
- ✅ Aucun secret ni clé d'API dans le code
- ✅ Données stockées (panier) relues avec contrôle de format
- ⚠️ Le numéro WhatsApp est public par nature : utiliser un numéro professionnel
- ⬜ Site servi en HTTPS (Netlify et Amplify le fournissent par défaut) : cadenas visible

## 6bis. Thèmes (mini-projet)

- ✅ Deux thèmes (sombre par défaut, clair), choix mémorisé, appliqué avant l'affichage
- ⬜ Contraste vérifié dans **les deux** thèmes (surtout le texte orange sur fond clair)
- ⬜ Aucun texte illisible en thème clair (parcourir toute la page)

## 7. Gestion des erreurs

- ✅ Menu introuvable, illisible ou réseau coupé : message clair et bouton « Réessayer »
- ✅ Image absente : bloc « Image à venir » à la place d'une image cassée
- ✅ Formulaire : validation avec message d'erreur
- ⬜ Cas d'erreur testés sur la version déployée

## 8. Déploiement

- ✅ `amplify.yml` (Node 20, build, dossier publié `dist/tatse-africa/browser`)
- ✅ `.gitignore` (`node_modules`, `dist`, `.angular`)
- ✅ README : lancement, configuration, déploiement, dépannage
- ⬜ URL Amplify ouverte et fonctionnelle, renseignée dans le README
- ⬜ Menu, panier, filtres, ancres et WhatsApp testés sur l'URL déployée
- ⬜ Numéro WhatsApp d'exemple remplacé, image du jollof ajoutée
