// Boutons de contact : la bille porte l'icône et roule jusqu'à sa place.
import { ecrire, fleche, logo, texte, themes } from './commun.mjs'

const L = 268, H = 72
const BOUTONS = [['portfolio', 'vercel', 'Portfolio'], ['email', 'gmail', 'E-mail'], ['linkedin', 'linkedin', 'LinkedIn']]

export function contact() {
  return BOUTONS.flatMap(([nom, icone, libelle], i) => Object.entries(themes).map(([theme, c]) => ecrire(`contact-${nom}-${theme}`, {
    l: L, h: H, marge: 4, titre: libelle,
    defs: `<clipPath id="bouton"><rect width="${L}" height="${H}" rx="${H / 2}"/></clipPath>`,
    style: `.b{animation:b 9s ${i * 0.5}s infinite backwards}@keyframes b{0%{transform:translateX(-80px);animation-timing-function:cubic-bezier(.16,1,.3,1)}14%,86%{transform:none;animation-timing-function:cubic-bezier(.5,0,.75,0)}100%{transform:translateX(300px)}}.r{animation:r 9s ${i * 0.5}s infinite backwards;transform-box:fill-box;transform-origin:center}@keyframes r{0%{transform:rotate(-200deg);animation-timing-function:cubic-bezier(.16,1,.3,1)}14%,86%{transform:none;animation-timing-function:cubic-bezier(.5,0,.75,0)}100%{transform:rotate(680deg)}}.f{animation:f 1.8s ease-in-out infinite}@keyframes f{50%{transform:translateX(5px)}}`,
    contenu: `<g clip-path="url(#bouton)"><rect width="${L}" height="${H}" fill="${c.panneau}"/>${texte(libelle, { x: 82, y: 44, taille: 22, police: 'gras', couleur: c.encre })}<g class="f">${fleche(220, 36, c.accent)}</g><g class="b"><circle cx="38" cy="36" r="25" fill="url(#or)"/><g class="r"><rect x="24" y="22" width="28" height="28" fill="none"/>${logo(icone, 27, 25, 22, c.surOr)}</g></g></g><rect x=".5" y=".5" width="${L - 1}" height="${H - 1}" rx="${(H - 1) / 2}" fill="none" stroke="${c.bord}"/>`,
  })))
}
