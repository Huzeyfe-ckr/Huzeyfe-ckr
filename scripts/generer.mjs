// Régénère toutes les images fixes du README : node scripts/generer.mjs
import { banniere } from './banniere.mjs'
import { contact } from './contact.mjs'
import { technologies } from './technologies.mjs'

for (const ligne of [banniere(), contact(), technologies()].flat()) console.log(ligne)
