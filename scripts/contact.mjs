// Boutons de contact : le portfolio en avant, l'e-mail et LinkedIn à côté.
import { ecrire, largeur, logo, texte, themes } from './commun.mjs'

const H = 48
const BOUTONS = [['portfolio', null, 'Voir mon portfolio'], ['email', 'gmail', 'M’écrire'], ['linkedin', 'linkedin', 'LinkedIn']]

export function contact() {
  return BOUTONS.flatMap(([nom, icone, libelle]) => {
    const debut = icone ? 54 : 26
    const L = Math.round(debut + largeur(libelle, 18, 'gras') + 26)
    return Object.entries(themes).map(([theme, c]) => ecrire(`contact-${nom}-${theme}`, {
      l: L, h: H, marge: 4, titre: libelle,
      contenu: `<rect x=".75" y=".75" width="${L - 1.5}" height="${H - 1.5}" rx="12" fill="${icone ? c.fond : c.accent}" stroke="${icone ? c.bord : c.accent}" stroke-width="1.5"/>${icone ? logo(icone, 24, 14, 20, c.accent) : ''}${texte(libelle, { x: debut, y: 30.5, taille: 18, police: 'gras', couleur: icone ? c.encre : c.surAccent })}`,
    }))
  })
}
