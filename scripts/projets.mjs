// Cartes de projets : chaque illustration rejoue l'idée du projet avec la bille dorée.
import { MONTE, TOMBE, ecrire, fleche, largeur, lignes, n, pieces, texte, themes } from './commun.mjs'

const L = 410, H = 290, SCENE = 158

// Wallet : le budget descend en escalier, une dépense après l'autre
function wallet(c) {
  const hauteurs = [104, 95, 88, 74, 68, 57, 49, 36, 30, 20]
  const larg = 28, pas = 34, x0 = 38, sol = SCENE - 14, r = 9, saut = 0.5, duree = 7
  const pc = (t) => `${n((t / duree) * 100)}%`
  let X = `0%{transform:translateX(${x0 - 30}px)}`, Y = `0%{transform:translateY(-14px);animation-timing-function:${TOMBE}}`
  hauteurs.forEach((h, i) => {
    const t = 0.4 + i * saut, y = sol - h - r
    X += `${pc(t)}{transform:translateX(${x0 + i * pas + larg / 2}px)}`
    Y += `${pc(t)}{transform:translateY(${y}px);animation-timing-function:${MONTE}}${pc(t + saut * 0.42)}{transform:translateY(${y - 20}px);animation-timing-function:${TOMBE}}`
  })
  const fin = pc(0.4 + hauteurs.length * saut)
  X += `${fin},100%{transform:translateX(${L + 20}px)}`
  Y += `${fin},100%{transform:translateY(${sol - 30}px)}`
  return {
    style: `.x{animation:x ${duree}s linear infinite}.y{animation:y ${duree}s infinite}@keyframes x{${X}}@keyframes y{${Y}}.m{animation:m ${duree}s infinite both}@keyframes m{0%{fill:${c.piste}}1%,6%{fill:${c.or}}40%,100%{fill:${c.piste}}}`,
    contenu: `${hauteurs.map((h, i) => `<path class="m" style="animation-delay:${n(0.4 + i * saut)}s" fill="${c.piste}" d="M${x0 + i * pas} ${sol}v${-(h - 5)}q0-5 5-5h${larg - 10}q5 0 5 5v${h - 5}z"/>`).join('')}<path d="M28 ${sol}H382" stroke="${c.bord}" stroke-width="2"/><g class="x" transform="translate(${x0 + 3 * pas + larg / 2} 0)"><g class="y" transform="translate(0 ${sol - hauteurs[3] - r})"><circle r="${r}" fill="url(#or)"/></g></g>`,
  }
}

// Platine : le bras se pose, le vinyle tourne
function platine(c, theme) {
  const disque = theme === 'sombre' ? '#0D0C08' : '#2A2414'
  const cx = 186, cy = 84
  return {
    style: `.v{animation:v 2.4s linear infinite;transform-origin:${cx}px ${cy}px}@keyframes v{to{transform:rotate(360deg)}}.a{animation:a 12s cubic-bezier(.65,0,.35,1) infinite;transform-origin:290px 30px}@keyframes a{0%,4%{transform:rotate(-26deg)}14%{transform:rotate(0)}86%{transform:rotate(9deg)}96%,100%{transform:rotate(-26deg)}}`,
    contenu: `<rect x="80" y="10" width="250" height="${SCENE - 14}" rx="18" fill="${c.creux}" stroke="${c.bord}"/><g class="v"><circle cx="${cx}" cy="${cy}" r="64" fill="${disque}"/>${[56, 49, 42, 35].map((r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFFDF5" stroke-opacity=".13"/>`).join('')}<path d="M${cx} ${cy}L${cx - 14} ${cy - 62.4}A64 64 0 0 1 ${cx + 14} ${cy - 62.4}ZM${cx} ${cy}L${cx - 14} ${cy + 62.4}A64 64 0 0 0 ${cx + 14} ${cy + 62.4}Z" fill="#FFFDF5" fill-opacity=".13"/><circle cx="${cx}" cy="${cy}" r="24" fill="url(#or)"/><circle cx="${cx}" cy="${cy}" r="17" fill="none" stroke="#2A2414" stroke-opacity=".35"/></g><circle cx="${cx}" cy="${cy}" r="3" fill="${c.fond}"/><g class="a"><path d="M290 30L282 98L238 118" fill="none" stroke="${c.doux}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M245 114.5L230 121.500" stroke="${c.or}" stroke-width="10" stroke-linecap="round"/><circle cx="290" cy="30" r="12" fill="${c.doux}"/></g>`,
  }
}

// FreeTube : la lecture avance et le soleil suit la barre de progression
function freetube(c, theme) {
  const x0 = 58, x1 = 352, y = SCENE - 26, duree = 9
  const chapitres = [[0, 0.28], [0.29, 0.64], [0.65, 1]]
  const px = (f) => x0 + f * (x1 - x0)
  const soleil = Array.from({ length: 21 }, (_, i) => {
    const f = i / 20
    return `${n(4 + f * 88)}%{transform:translate(${n(80 + f * 250)}px,${n(112 - Math.sin(Math.PI * f) * 78)}px)}`
  }).join('')
  const ciel = theme === 'sombre' ? ['#2A2616', '#3B3115'] : ['#FFF6D6', '#F3DFA0']
  return {
    defs: `<clipPath id="ecran"><rect x="40" y="10" width="330" height="${SCENE - 14}" rx="16"/></clipPath><linearGradient id="ciel" x2="0" y2="1"><stop stop-color="${ciel[0]}"/><stop offset="1" stop-color="${ciel[1]}"/></linearGradient>`,
    style: `.s{animation:s ${duree}s linear infinite}@keyframes s{0%{transform:translate(80px,112px)}${soleil}100%{transform:translate(330px,150px)}}.c{animation:c ${duree}s linear infinite}@keyframes c{0%,4%{transform:translateX(${x0}px)}92%,100%{transform:translateX(${x1}px)}}.p{animation:p ${duree}s linear infinite;transform-origin:${x0}px 0}@keyframes p{0%,4%{transform:scaleX(0)}92%,100%{transform:scaleX(1)}}`,
    contenu: `<g clip-path="url(#ecran)"><rect x="40" y="10" width="330" height="${SCENE - 14}" fill="url(#ciel)"/><g class="s" transform="translate(205 34)"><circle r="17" fill="url(#or)"/></g><path d="M40 112Q95 62 150 100T262 88T370 104V160H40Z" fill="${theme === 'sombre' ? '#4D3F1A' : '#D9B95A'}"/><path d="M40 128Q120 92 205 122T370 116V160H40Z" fill="${theme === 'sombre' ? '#2C2512' : '#B8933A'}"/><rect x="40" y="${y - 14}" width="330" height="40" fill="#17150F" fill-opacity=".72"/></g><clipPath id="chap">${chapitres.map(([a, b]) => `<rect x="${n(px(a))}" y="${y - 2.5}" width="${n(px(b) - px(a))}" height="5" rx="2"/>`).join('')}</clipPath><g clip-path="url(#chap)"><rect x="${x0}" y="${y - 3}" width="${x1 - x0}" height="6" fill="#FFFDF5" fill-opacity=".3"/><rect class="p" transform="scale(.5 1)" x="${x0}" y="${y - 3}" width="${x1 - x0}" height="6" fill="#F0CB58"/></g><g class="c" transform="translate(${n(px(0.5))} 0)"><circle cy="${y}" r="8" fill="url(#or)"/></g>`,
  }
}

// Échecs : le cavalier fait une boucle, la bille marque sa prochaine case
function echecs(c, theme) {
  const cote = 46, x0 = 21, y0 = 10
  const tour = [[1, 2], [3, 1], [5, 2], [6, 0], [4, 1], [2, 0]]
  const pos = ([a, b]) => [x0 + a * cote, y0 + b * cote]
  const part = 100 / tour.length, clair = theme === 'sombre' ? '#4A3E1D' : '#F4E7B5', fonce = theme === 'sombre' ? '#2B2513' : '#D0AE57'
  const tr = ([a, b]) => `transform:translate(${a}px,${b}px)`
  const pauses = tour.map((p, i) => `${n(i * part)}%,${n(i * part + 10)}%{${tr(pos(p))}}`).join('')
  const cases = []
  for (let l = 0; l < 3; l++) for (let k = 0; k < 8; k++) cases.push(`<rect x="${x0 + k * cote}" y="${y0 + l * cote}" width="${cote}" height="${cote}" fill="${(l + k) % 2 ? fonce : clair}"/>`)
  return {
    defs: `<clipPath id="plateau"><rect x="${x0}" y="${y0}" width="${8 * cote}" height="${3 * cote}" rx="14"/></clipPath>`,
    style: `.k{animation:k 9s cubic-bezier(.65,0,.35,1) infinite}@keyframes k{${pauses}100%{${tr(pos(tour[0]))}}}.d{animation:d 9s steps(1) infinite}@keyframes d{${tour.map((_, i) => `${n(i * part)}%{${tr(pos(tour[(i + 1) % 6]))}}`).join('')}}.q{animation:q 1.5s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes q{0%{transform:scale(0)}25%,75%{transform:scale(1)}100%{transform:scale(1.3)}}`,
    contenu: `<g clip-path="url(#plateau)">${cases.join('')}</g><g class="d" transform="translate(${pos(tour[1]).join(' ')})"><circle class="q" cx="${cote / 2}" cy="${cote / 2}" r="8" fill="url(#or)"/></g><g class="k" transform="translate(${pos(tour[0]).join(' ')})"><g transform="translate(.5 .5)">${pieces.wN}</g></g>`,
  }
}

// BookShare : un livre part, la bille revient, puis l'inverse
function bookshare(c) {
  const sol = SCENE - 16
  const livre = (x, l, h, i) => `<rect x="${x}" y="${sol - h}" width="${l}" height="${h}" rx="3" fill="${c.livres[i % 6]}"/><path d="M${x + 5} ${sol - h + 12}h${l - 10}m${-(l - 10)} 6h${l - 10}" stroke="${c.fond}" stroke-opacity=".55" stroke-width="2"/>`
  // Aller à 10 % de la boucle, retour à 60 %, chaque trajet dure 30 %
  const trajet = (a, b, haut) => {
    const cle = (f, debut, sens) => `${n(debut + f * 30)}%{transform:translate(${n(a + (b - a) * sens)}px,${n(-4 * haut * f * (1 - f))}px)}`
    const pas = Array.from({ length: 13 }, (_, i) => i / 12)
    return `0%,100%{transform:translate(${a}px,0)}${pas.map((f) => cle(f, 10, f)).join('')}${pas.map((f) => cle(f, 60, 1 - f)).join('')}`
  }
  return {
    style: `.w{animation:w 7s linear infinite}@keyframes w{${trajet(145, 265, 62)}}.z{animation:z 7s linear infinite}@keyframes z{${trajet(265, 145, 26)}}`,
    contenu: `${[[40, 20, 92], [62, 24, 78], [88, 16, 100]].map(([x, l, h], i) => livre(x, l, h, i)).join('')}<g transform="rotate(-8 126 ${sol})">${livre(108, 18, 84, 3)}</g>${[[304, 22, 86], [328, 17, 102], [347, 24, 74]].map(([x, l, h], i) => livre(x, l, h, i + 3)).join('')}<path d="M28 ${sol + 1.5}H162M248 ${sol + 1.5}H382" stroke="${c.doux}" stroke-width="3" stroke-linecap="round"/><g class="w" transform="translate(145 0)"><rect x="-11" y="${sol - 74}" width="22" height="74" rx="3" fill="${c.or}"/><path d="M-6 ${sol - 62}h12M-6 ${sol - 56}h12" stroke="#2A2414" stroke-width="2"/></g><g class="z" transform="translate(265 0)"><circle cy="${sol - 13}" r="13" fill="url(#ivoire)"/></g>`,
  }
}

// Secret Santa : le parchemin s'ouvre sur le cadeau, puis se referme
function santa(c, theme) {
  const papier = theme === 'sombre' ? '#E9D9A6' : '#F6E8BB', bois = theme === 'sombre' ? '#8A6B1F' : '#8C6A1E'
  const rouleau = (classe, x) => `<g class="${classe}" transform="translate(${x} 0)"><rect x="197" y="14" width="16" height="130" rx="8" fill="${bois}"/><rect x="194" y="26" width="22" height="106" rx="9" fill="${papier}" stroke="${bois}" stroke-opacity=".5"/></g>`
  return {
    style: `.g{animation:g 7s cubic-bezier(.65,0,.35,1) infinite}@keyframes g{0%,8%{transform:translateX(-11px)}26%,76%{transform:translateX(-104px)}94%,100%{transform:translateX(-11px)}}.h{animation:h 7s cubic-bezier(.65,0,.35,1) infinite}@keyframes h{0%,8%{transform:translateX(11px)}26%,76%{transform:translateX(104px)}94%,100%{transform:translateX(11px)}}.t{animation:t 7s cubic-bezier(.65,0,.35,1) infinite;transform-origin:205px 0}@keyframes t{0%,8%{transform:scaleX(.1)}26%,76%{transform:scaleX(1)}94%,100%{transform:scaleX(.1)}}.u{animation:u 7s cubic-bezier(.34,1.56,.64,1) infinite;transform-origin:205px 79px}@keyframes u{0%,24%{transform:scale(0) rotate(-120deg)}36%,72%{transform:none}80%,100%{transform:scale(0) rotate(90deg)}}.i{animation:i 7s ease-out infinite}@keyframes i{0%,20%{opacity:0}32%,72%{opacity:1}80%,100%{opacity:0}}`,
    contenu: `<rect class="t" x="101" y="26" width="208" height="106" fill="${papier}"/><g class="i" stroke="${bois}" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"><path d="M124 62h34M124 79h26M124 96h34M252 62h34M260 79h26M252 96h34"/></g><g class="u"><circle cx="205" cy="82" r="27" fill="url(#or)"/><path d="M205 55v54M178 82h54" stroke="#7A1F1F" stroke-width="6"/><path d="M205 56c-6-15-24-13-20-3 2 5 13 5 20 3 7 2 18 2 20-3 4-10-14-12-20 3z" fill="none" stroke="#7A1F1F" stroke-width="5" stroke-linejoin="round"/></g>${rouleau('g', -104)}${rouleau('h', 104)}`,
  }
}

const PROJETS = [
  ['wallet', 'Wallet', 'Mon budget de stage en Turquie : je gagne en euros, je dépense en livres.', 'Ouvrir l’app', 'TypeScript', wallet],
  ['platine', 'Platine', 'Une platine vinyle pour écouter ses playlists YouTube.', 'Ouvrir l’app', 'TypeScript', platine],
  ['freetube', 'FreeTube', "Une plateforme vidéo complète, de l’envoi au streaming adaptatif.", 'Voir le code', 'TypeScript', freetube],
  ['echecs', 'Chess Game Analizer', "Stockfish analyse tes parties d’échecs dans le navigateur.", 'Ouvrir l’app', 'TypeScript', echecs],
  ['bookshare', 'BookShare', "Donner ou vendre ses livres d’occasion entre membres.", 'Voir le code', 'Symfony', bookshare],
  ['secret-santa', 'Secret Santa', 'Un tirage au sort ninja, avec un seul téléphone qui circule.', 'Ouvrir l’app', 'JavaScript', santa],
]

export function projets() {
  return PROJETS.flatMap(([fichier, nom, description, action, techno, scene]) =>
    Object.entries(themes).map(([theme, c]) => {
      const { style, defs = '', contenu } = scene(c, theme)
      return ecrire(`projet-${fichier}-${theme}`, {
        l: L, h: H, marge: 6, titre: `${nom} : ${description}`, style,
        defs: `${defs}<clipPath id="scene"><path d="M0 ${SCENE}V20A20 20 0 0 1 20 0H${L - 20}A20 20 0 0 1 ${L} 20V${SCENE}Z"/></clipPath>`,
        contenu: `<rect x=".5" y=".5" width="${L - 1}" height="${H - 1}" rx="19.5" fill="${c.panneau}" stroke="${c.bord}"/><g clip-path="url(#scene)">${contenu}</g>
${texte(nom, { x: 26, y: 192, taille: 25, police: 'titre', couleur: c.encre })}
${lignes(description, L - 52, 16.5).map((t, i) => texte(t, { x: 26, y: 217 + i * 21, taille: 16.5, couleur: c.doux })).join('')}
${texte(action, { x: 26, y: 270, taille: 16, police: 'gras', couleur: c.accent })}${fleche(26 + largeur(action, 16, 'gras') + 9, 264.5, c.accent)}
${texte(techno, { x: L - 26, ancre: 'fin', y: 270, taille: 15, couleur: c.doux })}`,
      })
    }),
  )
}
