# Interface UI — instructions pour Claude Code

Ce dépôt est le design system de Nico (entrepreneur, Belgique). Il contient la documentation (`docs/index.html`) et un registre shadcn (`registry.json`, `registry/interface/**`). Réponses en français, concises.

## Publier le projet (première fois)

Si le dépôt n'est pas encore sur GitHub :
1. Le dépôt local est déjà initialisé et commité sur `main` (sinon : `git init -b main && git add -A && git commit -m "Interface UI 1.0.0"`).
2. `gh repo create interface-ui --public --source=. --push` (public : GitHub Pages gratuit et registre accessible sans jeton ; demander à Nico s'il préfère privé).
3. Activer Pages avec GitHub Actions : `gh api -X POST repos/{owner}/interface-ui/pages -f build_type=workflow` (ou Settings → Pages → Source : GitHub Actions).
4. Remplacer `OWNER` par le compte GitHub dans `README.md` et `registry.json` (`homepage`), committer, pousser.
5. Suivre le workflow (`gh run watch`), puis donner à Nico l'URL du site et la ligne `registries` pour `components.json`.

## Faire évoluer

- Une modification de style touche les deux côtés : le registre (`registry/interface/**` + `registry.json`) ET la doc (`docs/index.html`). Garder les valeurs identiques.
- Avant de pousser : `npm run build` doit passer (typecheck + `shadcn build`).
- Noter chaque changement dans `CHANGELOG.md`, monter la version (semver) dans `package.json`.
- Nouveau composant : fichier dans `registry/interface/ui/`, entrée dans `registry.json` (dépendances npm + `registryDependencies`), section dans la doc, ligne dans le tableau du README.

## Règles du système (résumé)

- Monochrome comme shadcn : noir, blanc, gris ; la couleur sert aux statuts (point + mot) et aux cartes KPI en dégradé (2 max par écran).
- Une seule action primaire (pill noire) par écran. Contrôles en pill, cartes 16 px, popovers 12 px, items 8 px. Hauteurs 34 / 28 / 40 px.
- Canvas `#f4f3f7`, surfaces blanches avec anneau 1 px ; en sombre, surfaces de plus en plus claires.
- Listes éditoriales : en-têtes en capitales 11 px sur filet noir 2 px, lignes extensibles, onglets texte 19 px soulignés de 3 px, menus de navigation sans icônes.
- Tableaux de bord : titre d'affichage bicolore, stat pills, cartes KPI, barres en pilules, sidebar sombre flottante.
- Mouvement : springs fast 0.08 s, moderate 0.16 s, slow 0.24 s (bounce 0.12) ; sorties un cran plus rapides ; fluid hover sur les listes ; respecter reduced motion.
- Responsive : sidebar ≥ 1200 px, rail d'icônes 768–1199 px, tab bar et listes en cartes < 768 px.
