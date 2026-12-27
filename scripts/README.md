# Images du README

Les images sont dessinées par ces scripts, sans dépendance à installer (Node.js 20 ou plus).

```bash
node scripts/generer.mjs
```

| Fichier | Ce qu'il dessine |
| --- | --- |
| `banniere.mjs` | Le globe, l'orbite (`TECHNOS`) et le nom |
| `technologies.mjs` | Le tableau des technologies (`GROUPES`) |
| `contact.mjs` | Les boutons de contact (`BOUTONS`) |
| `activite.mjs` | Le bloc d'activité, relancé chaque nuit par `.github/workflows/activite.yml` |

Les couleurs sont dans `commun.mjs`, avec une version claire et une version sombre. Les captures des projets sont dans `assets/captures`, au format 800 × 500.
