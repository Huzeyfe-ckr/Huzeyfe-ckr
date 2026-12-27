// Outils partagés : couleurs, texte converti en tracés, écriture des SVG.
// Le texte est en tracés car GitHub bloque les polices externes dans les images.
import { readFileSync, writeFileSync } from 'node:fs'

const lire = (nom) => JSON.parse(readFileSync(new URL(`./donnees/${nom}.json`, import.meta.url)))
const polices = lire('glyphes')
export const logos = lire('logos')
export const pieces = lire('pieces')

// Couleurs reprises du portfolio
export const themes = {
  sombre: {
    fond: '#17150F', panneau: '#221F17', bord: '#3D3625', encre: '#FFFDF5', doux: '#BDB59D',
    or: '#F0CB58', accent: '#F0CB58', surOr: '#2A2414', piste: '#39331F', creux: '#1C1912',
    livres: ['#8A6B1F', '#E8D08A', '#5E5130', '#C79A2B', '#F4E7B5', '#76602A'],
  },
  clair: {
    fond: '#FFFDF5', panneau: '#FBF5DF', bord: '#E6DAB0', encre: '#2A2414', doux: '#6B5F40',
    or: '#E8BE45', accent: '#8A6408', surOr: '#2A2414', piste: '#EFE4BE', creux: '#F4EBCB',
    livres: ['#B8860B', '#E8D08A', '#8C7842', '#D9A92F', '#6B5110', '#CDB56B'],
  },
}

export const n = (v) => String(Math.round(v * 10) / 10)

export function largeur(chaine, taille, police = 'texte', espacement = 0) {
  const { glyphes, crenage } = polices[police]
  const c = [...chaine]
  return c.reduce((total, lettre, i) => {
    if (!glyphes[lettre]) throw new Error(`Caractère absent de la police ${police} : ${lettre}`)
    return total + ((glyphes[lettre][0] + (crenage[lettre + c[i + 1]] ?? 0)) * taille) / 1000 + (i < c.length - 1 ? espacement : 0)
  }, 0)
}

// Renvoie les lettres placées : [{ d, x, l }]
export function lettres(chaine, { x = 0, y = 0, taille = 16, police = 'texte', espacement = 0 } = {}) {
  const { glyphes, crenage } = polices[police]
  const c = [...chaine]
  let curseur = x
  return c.map((lettre, i) => {
    const [avance, trace] = glyphes[lettre]
    const depart = curseur
    let enX = false
    const d = trace.replace(/-?\d+/g, (v) => {
      enX = !enX
      return n((v * taille) / 1000 + (enX ? depart : y))
    })
    curseur += ((avance + (crenage[lettre + c[i + 1]] ?? 0)) * taille) / 1000 + espacement
    return { d, x: depart, l: curseur - depart }
  })
}

export function texte(chaine, { ancre = 'debut', couleur, x = 0, attributs = '', ...options }) {
  const l = largeur(chaine, options.taille, options.police, options.espacement)
  const depart = ancre === 'milieu' ? x - l / 2 : ancre === 'fin' ? x - l : x
  const d = lettres(chaine, { ...options, x: depart }).map((g) => g.d).join('')
  return `<path d="${d}"${couleur ? ` fill="${couleur}"` : ''}${attributs ? ` ${attributs}` : ''}/>`
}

// Coupe un texte en lignes qui tiennent dans la largeur donnée
export function lignes(chaine, max, taille, police = 'texte') {
  const resultat = ['']
  for (const mot of chaine.split(' ')) {
    const essai = `${resultat.at(-1)} ${mot}`.trim()
    if (largeur(essai, taille, police) > max && resultat.at(-1)) resultat.push(mot)
    else resultat[resultat.length - 1] = essai
  }
  return resultat
}

export const billes = `<radialGradient id="or" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#F9E9B0"/><stop offset=".45" stop-color="#F0CB58"/><stop offset="1" stop-color="#B5871B"/></radialGradient><radialGradient id="champagne" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFFBEA"/><stop offset=".5" stop-color="#E8D08A"/><stop offset="1" stop-color="#B99B4C"/></radialGradient><radialGradient id="ivoire" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#FBF1D0"/><stop offset="1" stop-color="#CDB878"/></radialGradient>`

// Courbes exactes d'une chute libre : montée qui ralentit, descente qui accélère
export const MONTE = 'cubic-bezier(.333,.667,.667,1)'
export const TOMBE = 'cubic-bezier(.333,0,.667,.333)'

export const fleche = (x, y, couleur) =>
  `<path d="M${n(x)} ${n(y)}h13m-5-5 5 5-5 5" fill="none" stroke="${couleur}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`

export const logo = (nom, x, y, taille, couleur) =>
  `<path transform="translate(${n(x)} ${n(y)}) scale(${taille / 24})" d="${logos[nom]}"${couleur ? ` fill="${couleur}"` : ''}/>`

export function ecrire(nom, { l, h, marge = 0, titre, style = '', defs = '', contenu }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-marge} ${-marge} ${l + 2 * marge} ${h + 2 * marge}" width="${l + 2 * marge}" height="${h + 2 * marge}" role="img"><title>${titre}</title><style>${style.replace(/\s*\n\s*/g, '')}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style><defs>${billes}${defs}</defs>${contenu}</svg>\n`
  writeFileSync(new URL(`../assets/${nom}.svg`, import.meta.url), svg)
  return `${nom}.svg ${(svg.length / 1024).toFixed(0)} Ko`
}
