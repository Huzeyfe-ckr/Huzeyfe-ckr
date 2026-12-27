# Images du README

Toutes les images animées sont dessinées par ces scripts, sans dépendance à installer (Node.js 20 ou plus).

```bash
node scripts/generer.mjs
```

| Fichier | Ce qu'il dessine |
| --- | --- |
| `banniere.mjs` | Le nom, les rôles (`ROLES`) et la piscine à billes |
| `technologies.mjs` | Les étiquettes de technologies (`GROUPES`) |
| `projets.mjs` | Les cartes de projets (`PROJETS`) |
| `echecs.mjs` | Le mini-jeu d'échecs |
| `contact.mjs` | Les boutons de contact (`BOUTONS`) |
| `activite.mjs` | Le bloc d'activité, relancé chaque nuit par `.github/workflows/activite.yml` |

Les couleurs sont dans `commun.mjs`, avec une version claire et une version sombre.
