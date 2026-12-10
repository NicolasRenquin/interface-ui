# Interface UI

Le design system des apps de gestion de Nico : une base **shadcn/ui**, les mouvements de **Fluid Functionalism** (Motion) et un style à soi — monochrome, canvas lilas, surfaces blanches, contrôles en pill, listes éditoriales et tableaux de bord.

- **Documentation** : `docs/index.html` (publiée sur GitHub Pages à la racine du site).
- **Registre shadcn** : `registry.json` + `registry/interface/**`, compilé dans `public/r/*.json` et publié sous `/r/`.

## Utiliser Interface UI dans un projet

Prérequis : un projet React avec Tailwind CSS v4 et shadcn (`npx shadcn@latest init`).

1. Déclarer le registre dans `components.json` :

```json
{
  "registries": {
    "@interface": "https://nicolasrenquin.github.io/interface-ui/r/{name}.json"
  }
}
```

2. Installer le thème puis les composants :

```bash
npx shadcn@latest add @interface/theme
npx shadcn@latest add @interface/button @interface/tabs @interface/data-table @interface/kpi-card
```

3. Police : Geist et Geist Mono (`next/font/google` ou le paquet `geist`), exposées en `--font-geist-sans` / `--font-geist-mono`.
4. Envelopper l'app dans `<MotionConfig reducedMotion="user">`.

## Composants du registre

| Nom | Contenu |
|---|---|
| `theme` | Couleurs clair/sombre, rayons (`rounded-control`, `--radius-item`, `--radius-pop`), ombres (`shadow-surface`, `shadow-pop`, `shadow-float`), `brand`, `success`, `warning` |
| `springs` | `spring.fast / moderate / slow` et `exit.*` |
| `use-fluid-hover`, `fluid-hover` | Surlignage unique qui glisse entre les éléments |
| `button` | primary, secondary, tertiary, ghost, outline, destructive ; tailles default/compact/lg/icon ; `loading`, `dot` |
| `badge` | `Badge`, `Status` (point + mot), `Count`, `Tag` |
| `tabs` | pill, ink, line, display (éditorial), nav ; compteurs ; indicateur animé |
| `search-field` | Recherche en pill avec tokens de requête et raccourci |
| `filter-chips` | Filtres actifs en phrases, ajout, « Tout effacer » |
| `kpi-card` | Carte KPI en dégradé (ember, lime, ink, ocean) et `StatPill` |
| `pill-bar-chart` | Barres en pilules, barre empilée avec légende |
| `progress-list` | Liste en pilules avec progression |
| `section-header` | Surtitre + titre, `InfoPill`, `CarouselNav`, `DisplayTitle` |
| `data-table` | Tableau de classement (sélection, tri, lignes extensibles) et `PeriodGrid` |

La documentation montre aussi des composants qui ne sont pas encore dans le registre (Dialog, Dropdown, Select, Accordion, Toast, Tooltip, Menu mobile…) : en projet, utiliser les composants shadcn/@fluid équivalents, stylés par le thème.

## Développer

```bash
npm install
npm run build        # typecheck + registre + site dans _site/
```

Chaque push sur `main` publie la doc et le registre sur GitHub Pages (`.github/workflows/deploy.yml`). Noter chaque évolution dans `CHANGELOG.md` et monter la version dans `package.json`.
