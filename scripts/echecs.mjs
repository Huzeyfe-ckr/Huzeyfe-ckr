// Mini-jeu : la dernière position de la partie de l'Opéra (Morphy, Paris, 1858).
// Trois coups au choix, un seul donne mat : Td8. Chaque image rejoue le coup et sa réponse.
import { ecrire, n, pieces, texte } from './commun.mjs'

const POSITION = '1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4'
const C = 60, T = 8 * C, DUREE = 7

const xy = (c) => [(c.charCodeAt(0) - 97) * C, (8 - c[1]) * C]
const centre = (c) => xy(c).map((v) => v + C / 2)

const depart = {}
POSITION.split('/').forEach((rangee, l) => {
  let k = 0
  for (const s of rangee) {
    if (/\d/.test(s)) { k += Number(s); continue }
    depart['abcdefgh'[k++] + (8 - l)] = (s === s.toUpperCase() ? 'w' : 'b') + s.toUpperCase()
  }
})

const damier = () => {
  let s = ''
  for (let l = 0; l < 8; l++) for (let k = 0; k < 8; k++) s += `<rect x="${k * C}" y="${l * C}" width="${C}" height="${C}" fill="${(l + k) % 2 ? '#B99545' : '#F6EBC4'}"/>`
  for (let i = 0; i < 8; i++) {
    s += texte(String(8 - i), { x: 5, y: i * C + 16, taille: 14, police: 'gras', couleur: i % 2 ? '#F6EBC4' : '#8A6B1F' })
    s += texte('abcdefgh'[i], { x: (i + 1) * C - 5, ancre: 'fin', y: T - 6, taille: 14, police: 'gras', couleur: i % 2 ? '#8A6B1F' : '#F6EBC4' })
  }
  return s
}
const piece = (nom) => `<g transform="scale(${n(C / 45 * 100) / 100})">${pieces[nom]}</g>`
const posee = (c, nom, classe = '') => `<g transform="translate(${xy(c).join(' ')})"><g${classe ? ` class="${classe}"` : ''}>${piece(nom)}</g></g>`
const cadre = (contenu) => `<g clip-path="url(#bord)">${damier()}${contenu}</g>`
const defs = `<clipPath id="bord"><rect width="${T}" height="${T}" rx="18"/></clipPath>`

function question() {
  const choix = [['A', 'g5', 'e7'], ['B', 'd1', 'd8'], ['C', 'd1', 'd7']]
  return ecrire('echecs-depart', {
    l: T, h: T, titre: 'Les blancs jouent et matent en un coup', defs,
    style: `.q{animation:q 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes q{0%,30%,100%{transform:none}8%{transform:scale(1.28)}16%{transform:scale(.96)}22%{transform:scale(1.04)}}.t{animation:t 6s linear infinite}@keyframes t{0%,30%,100%{stroke-opacity:.35}8%,16%{stroke-opacity:1}}`,
    contenu: cadre(`${choix.map(([, de, vers], i) => {
      const [x1, y1] = centre(de), [x2, y2] = centre(vers)
      return i === 2 ? '' : `<path class="t" style="animation-delay:${i * 2}s" d="M${x1} ${y1}L${x2} ${y2}" stroke="#8A6408" stroke-opacity=".35" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 14"/>`
    }).join('')}${Object.entries(depart).map(([c, p]) => posee(c, p)).join('')}${choix.map(([lettre, , vers], i) => {
      const [x, y] = centre(vers)
      return `<g class="q" style="animation-delay:${i * 2}s"><circle cx="${x}" cy="${y}" r="20" fill="url(#or)" stroke="#2A2414" stroke-width="2"/>${texte(lettre, { x, ancre: 'milieu', y: y + 7.5, taille: 22, police: 'gras', couleur: '#2A2414' })}</g>`
    }).join('')}`),
  })
}

function reponse(nom, titre, [de, vers], replique) {
  const mat = !replique
  const fait = { ...depart }
  const blanc = fait[de]
  delete fait[de]
  const noir = replique && fait[replique[0]]
  if (replique) delete fait[replique[0]]
  const ecart = (a, b) => xy(a).map((v, i) => v - xy(b)[i])
  const [ax, ay] = ecart(de, vers)
  const [nx, ny] = replique ? ecart(...replique) : [0, 0]
  const [vx, vy] = xy(vers)
  const [bx, by] = [vx + C - 6, Math.max(vy + 6, 18)]
  // Les pièces sont dessinées à leur case finale : sans animation, l'image montre déjà le résultat
  return ecrire(`echecs-${nom}`, {
    l: T, h: T, titre, defs,
    style: `.a{animation:a ${DUREE}s cubic-bezier(.65,0,.35,1) infinite}@keyframes a{0%,10%{transform:translate(${ax}px,${ay}px)}20%,97%{transform:none;opacity:1}100%{transform:none;opacity:0}}
      .s{animation:s ${DUREE}s infinite}@keyframes s{0%,17%{opacity:0}20%,96%{opacity:1}100%{opacity:0}}
      .m{animation:m ${DUREE}s cubic-bezier(.34,1.56,.64,1) infinite;transform-box:fill-box;transform-origin:center}@keyframes m{0%,21%{transform:scale(0)}27%,96%{transform:none}100%{transform:scale(0)}}
      ${mat
        ? `.r{animation:r ${DUREE}s infinite;transform-box:fill-box;transform-origin:center}@keyframes r{0%,26%{transform:none}29%,35%,41%{transform:rotate(-9deg)}32%,38%{transform:rotate(9deg)}45%,100%{transform:none}}.f{animation:f ${DUREE}s ease-out infinite}@keyframes f{0%,26%{stroke-dashoffset:1}42%,100%{stroke-dashoffset:0}}`
        : `.n{animation:n ${DUREE}s cubic-bezier(.65,0,.35,1) infinite}@keyframes n{0%,46%{transform:translate(${nx}px,${ny}px)}56%,97%{transform:none;opacity:1}100%{transform:none;opacity:0}}.p{animation:p ${DUREE}s infinite}@keyframes p{0%,53%{opacity:1}56%,100%{opacity:0}}`}`,
    contenu: cadre(`<g class="s"><rect x="${xy(de)[0]}" y="${xy(de)[1]}" width="${C}" height="${C}" fill="#F0CB58" fill-opacity=".75"/><rect x="${vx}" y="${vy}" width="${C}" height="${C}" fill="#F0CB58" fill-opacity=".75"/>${mat ? `<rect x="${xy('e8')[0]}" y="0" width="${C}" height="${C}" fill="#B3261E" fill-opacity=".6"/>` : ''}</g>
${mat ? `<path class="f" pathLength="1" stroke-dasharray="1" d="M${centre('g5').join(' ')}L${centre('d8').join(' ')}" stroke="#8A6408" stroke-opacity=".7" stroke-width="7" stroke-linecap="round"/>` : ''}
${Object.entries(fait).map(([c, p]) => posee(c, p, mat && p === 'bK' ? 'r' : '')).join('')}
<g${mat ? '' : ' class="p" opacity="0"'}>${posee(vers, blanc, 'a')}</g>
${noir ? posee(vers, noir, 'n') : ''}
<g class="m"><circle cx="${bx}" cy="${by}" r="17" fill="${mat ? '#1F7A5C' : '#B3261E'}" stroke="#FFFDF5" stroke-width="2.5"/>${texte(mat ? '!!' : '??', { x: bx, ancre: 'milieu', y: by + 7, taille: 20, police: 'gras', couleur: '#FFFDF5' })}</g>`),
  })
}

export function echecs() {
  return [
    question(),
    reponse('a', 'Fe7, puis les noirs prennent le fou', ['g5', 'e7'], ['f8', 'e7']),
    reponse('b', 'Td8, échec et mat', ['d1', 'd8']),
    reponse('c', 'Td7, puis les noirs prennent la tour', ['d1', 'd7'], ['b8', 'd7']),
  ]
}
