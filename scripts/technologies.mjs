// Technologies : un tableau fixe, une ligne par famille.
import { ecrire, largeur, logo, n, texte, themes } from './commun.mjs'

const GROUPES = [
  ['Front-end', [['react', 'React'], ['nextdotjs', 'Next.js'], ['typescript', 'TypeScript'], ['javascript', 'JavaScript'], ['threedotjs', 'Three.js'], ['G', 'GSAP'], ['tailwindcss', 'Tailwind CSS'], ['sass', 'Sass'], ['html5', 'HTML5'], ['css3', 'CSS3'], ['vite', 'Vite']]],
  ['Back-end', [['php', 'PHP'], ['symfony', 'Symfony'], ['base', 'MySQL'], ['base', 'SQL']]],
  ['Outils', [['docker', 'Docker'], ['git', 'Git'], ['github', 'GitHub'], ['vercel', 'Vercel']]],
  ['Design et 3D', [['figma', 'Figma'], ['adobephotoshop', 'Photoshop'], ['adobeillustrator', 'Illustrator'], ['adobeaftereffects', 'After Effects'], ['canva', 'Canva'], ['blender', 'Blender']]],
]
const L = 840, GAUCHE = 190, DROITE = 812, RANG = 40, TAILLE = 17

const icone = (nom, x, y, c) => {
  if (nom === 'G') return `<rect x="${n(x)}" y="${n(y)}" width="20" height="20" rx="4" fill="${c.encre}"/>${texte('G', { x: x + 10, ancre: 'milieu', y: y + 15.5, taille: 16, police: 'noir', couleur: c.fond })}`
  if (nom === 'base') return `<g transform="translate(${n(x)} ${n(y)})" fill="none" stroke="${c.encre}" stroke-width="2"><ellipse cx="10" cy="4.5" rx="7.5" ry="3"/><path d="M2.5 4.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11M2.5 10c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/></g>`
  return logo(nom, x, y, 20, c.encre)
}

export function technologies() {
  let y = 26
  const familles = GROUPES.map(([nom, liste]) => {
    const haut = y
    let x = GAUCHE
    const places = liste.map(([ico, libelle]) => {
      const l = 29 + largeur(libelle, TAILLE)
      if (x + l > DROITE) { x = GAUCHE; y += RANG }
      const place = { ico, libelle, x, y }
      x += l + 28
      return place
    })
    y += RANG + 20
    return { nom, haut, places }
  })
  const H = y + 2
  return Object.entries(themes).map(([theme, c]) => ecrire(`technologies-${theme}`, {
    l: L, h: H, titre: 'Technologies utilisées par Huzeyfe Cakir',
    contenu: `<rect x=".5" y=".5" width="${L - 1}" height="${H - 1}" rx="19.5" fill="${c.fond}" stroke="${c.bord}"/>
${familles.map(({ nom, haut, places }, i) => `${i ? `<path d="M32 ${haut - 10}H${L - 32}" stroke="${c.bord}"/>` : ''}${texte(nom, { x: 32, y: haut + 26, taille: TAILLE, police: 'gras', couleur: c.accent })}${places.map((p) => icone(p.ico, p.x, p.y + 10, c) + texte(p.libelle, { x: p.x + 29, y: p.y + 26, taille: TAILLE, couleur: c.encre })).join('')}`).join('\n')}`,
  }))
}
