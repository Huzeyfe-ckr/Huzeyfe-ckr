// Outils partagés : couleurs, texte converti en tracés, écriture des SVG.
// Le texte est en tracés car GitHub bloque les polices externes dans les images.
import { readFileSync, writeFileSync } from 'node:fs'

const lire = (nom) => JSON.parse(readFileSync(new URL(`./donnees/${nom}.json`, import.meta.url)))
const polices = lire('glyphes')
export const logos = lire('logos')
export const terre = lire('terre')

// Bleu nuit en thème sombre, ciel clair en thème clair
export const themes = {
  sombre: { fond: '#0A0F1F', globe: ['#1A2745', '#0D1428'], halo: '#3E7BFA', bord: '#1E2A45', encre: '#F4F7FF', doux: '#9AA8C7', accent: '#6EA8FF', surAccent: '#08101F', point: '#BFD4FF', piste: '#1B2640', capsule: '#121A30', etoile: '#FFFFFF' },
  clair: { fond: '#F6F9FF', globe: ['#FFFFFF', '#DFE9FB'], halo: '#8DB4FF', bord: '#D5E0F3', encre: '#0E1730', doux: '#536180', accent: '#1F5FD6', surAccent: '#FFFFFF', point: '#2F4C8F', piste: '#DDE6F6', capsule: '#FFFFFF', etoile: '#9DB6E6' },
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

export const logo = (nom, x, y, taille, couleur) =>
  `<path transform="translate(${n(x)} ${n(y)}) scale(${taille / 24})" d="${logos[nom]}"${couleur ? ` fill="${couleur}"` : ''}/>`

export function ecrire(nom, { l, h, marge = 0, titre, style = '', defs = '', contenu }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-marge} ${-marge} ${l + 2 * marge} ${h + 2 * marge}" width="${l + 2 * marge}" height="${h + 2 * marge}" role="img"><title>${titre}</title><style>${style.replace(/\s*\n\s*/g, '')}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style><defs>${defs}</defs>${contenu}</svg>\n`
  writeFileSync(new URL(`../assets/${nom}.svg`, import.meta.url), svg)
  return `${nom}.svg ${(svg.length / 1024).toFixed(0)} Ko`
}
