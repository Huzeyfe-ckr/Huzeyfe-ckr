// Technologies : une bille saute d'une étiquette à l'autre et allume chacune au passage.
import { MONTE, TOMBE, ecrire, largeur, logo, n, texte, themes } from './commun.mjs'

const GROUPES = [
  ['Front-end', [['html5', 'HTML5'], ['css3', 'CSS3'], ['sass', 'Sass'], ['tailwindcss', 'Tailwind CSS'], ['javascript', 'JavaScript'], ['typescript', 'TypeScript'], ['react', 'React'], ['nextdotjs', 'Next.js'], ['vite', 'Vite'], ['greensock', 'GSAP'], ['threedotjs', 'Three.js']]],
  ['Back-end', [['php', 'PHP'], ['symfony', 'Symfony'], [null, 'MySQL'], [null, 'SQL']]],
  ['Outils', [['docker', 'Docker'], ['git', 'Git'], ['github', 'GitHub'], ['vercel', 'Vercel']]],
  ['Design & 3D', [['figma', 'Figma'], ['adobephotoshop', 'Photoshop'], ['adobeillustrator', 'Illustrator'], ['adobeaftereffects', 'After Effects'], ['canva', 'Canva'], ['blender', 'Blender']]],
]
const L = 840, GAUCHE = 196, DROITE = 806, HAUT = 46, PAS = 58, TAILLE = 17, SAUT = 0.46, RAYON = 9

export function technologies() {
  const rangees = []
  const titres = []
  let y = 40
  for (const [nom, liste] of GROUPES) {
    titres.push([nom, y])
    let x = GAUCHE
    let rangee = []
    for (const [icone, libelle] of liste) {
      const l = Math.round((icone ? 42 : 18) + largeur(libelle, TAILLE, 'gras') + 18)
      if (x + l > DROITE) { rangees.push(rangee); rangee = []; x = GAUCHE; y += PAS }
      rangee.push({ icone, libelle, x, y, l })
      x += l + 10
    }
    rangees.push(rangee)
    y += PAS + 10
  }
  const H = y - 10 + 22
  // Parcours en zigzag : une rangée sur deux se lit de droite à gauche
  const parcours = rangees.flatMap((r, i) => (i % 2 ? [...r].reverse() : r))
  const duree = Math.round((parcours.length + 2) * SAUT * 100) / 100
  const pc = (t) => `${Math.round((t / duree) * 10000) / 100}%`
  const pose = (p) => [p.x + p.l / 2, p.y - RAYON]

  let X = `0%{transform:translateX(${n(pose(parcours[0])[0] - 60)}px)}`
  let Y = `0%{transform:translateY(-30px);animation-timing-function:${TOMBE}}`
  parcours.forEach((p, i) => {
    const t = (i + 1) * SAUT
    const [x, yPose] = pose(p)
    const suivant = parcours[i + 1] ? pose(parcours[i + 1]) : [x + 70, H + 40]
    p.t = t
    X += `${pc(t)}{transform:translateX(${n(x)}px)}`
    // Sommet du saut : assez haut pour passer au-dessus de la marche suivante
    const sommet = Math.min(yPose, suivant[1]) - 26
    const montee = Math.sqrt(yPose - sommet), descente = Math.sqrt(suivant[1] - sommet)
    Y += `${pc(t)}{transform:translateY(${n(yPose)}px);animation-timing-function:${MONTE}}${pc(t + (SAUT * montee) / (montee + descente))}{transform:translateY(${n(sommet)}px);animation-timing-function:${TOMBE}}`
  })
  const fin = pc((parcours.length + 1) * SAUT)
  const sortie = pose(parcours.at(-1))[0] + 70
  X += `${fin},100%{transform:translateX(${n(sortie)}px)}`
  Y += `${fin},100%{transform:translateY(${H + 40}px)}`

  return Object.entries(themes).map(([theme, c]) => ecrire(`technologies-${theme}`, {
    l: L, h: H, titre: 'Technologies utilisées par Huzeyfe Cakir',
    defs: `<clipPath id="carte"><rect width="${L}" height="${H}" rx="24"/></clipPath>`,
    style: `.x{animation:x ${duree}s linear infinite}.y{animation:y ${duree}s infinite}
      @keyframes x{${X}}@keyframes y{${Y}}
      .e{animation:e ${duree}s infinite}.e rect{animation:f ${duree}s infinite}.e g{animation:g ${duree}s infinite}
      .e,.e rect,.e g{animation-delay:var(--t)}
      @keyframes e{0%{transform:none}.5%{transform:translateY(5px)}1.6%{transform:translateY(-2px)}2.6%,100%{transform:none}}
      @keyframes f{0%{fill:${c.panneau};stroke:${c.bord}}.4%,2.5%{fill:${c.or};stroke:${c.or}}12%,100%{fill:${c.panneau};stroke:${c.bord}}}
      @keyframes g{0%{fill:${c.encre}}.4%,2.5%{fill:${c.surOr}}12%,100%{fill:${c.encre}}}`,
    contenu: `<g clip-path="url(#carte)"><rect width="${L}" height="${H}" fill="${c.fond}"/>
${titres.map(([nom, ty]) => texte(nom, { x: 34, y: ty + 29, taille: 21, police: 'titre', couleur: c.accent })).join('')}
${parcours.map((p) => `<g class="e" style="--t:${Math.round(p.t * 100) / 100}s"><rect x="${n(p.x)}" y="${p.y}" width="${p.l}" height="${HAUT}" rx="${HAUT / 2}" fill="${c.panneau}" stroke="${c.bord}"/><g fill="${c.encre}">${p.icone ? logo(p.icone, p.x + 16, p.y + 14, 18) : ''}${texte(p.libelle, { x: p.x + (p.icone ? 42 : 18), y: p.y + 29, taille: TAILLE, police: 'gras' })}</g></g>`).join('')}
<g class="x" transform="translate(${n(pose(parcours[0])[0])} 0)"><g class="y" transform="translate(0 ${pose(parcours[0])[1]})"><circle r="${RAYON}" fill="url(#or)"/></g></g></g>
<rect x=".5" y=".5" width="${L - 1}" height="${H - 1}" rx="23.5" fill="none" stroke="${c.bord}"/>`,
  }))
}
