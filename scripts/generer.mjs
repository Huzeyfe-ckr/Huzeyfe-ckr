// Régénère toutes les images fixes du README : node scripts/generer.mjs
import { banniere } from './banniere.mjs'
import { contact } from './contact.mjs'
import { echecs } from './echecs.mjs'
import { projets } from './projets.mjs'
import { technologies } from './technologies.mjs'

for (const ligne of [banniere(), technologies(), projets(), echecs(), contact()].flat()) console.log(ligne)
