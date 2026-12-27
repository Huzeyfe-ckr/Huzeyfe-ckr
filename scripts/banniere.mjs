// Bannière : le nom, les rôles qui défilent et une piscine à billes simulée puis enregistrée.
import { MONTE, TOMBE, ecrire, largeur, lettres, n, texte, themes } from './commun.mjs'

const L = 840
const H = 400
const DUREE = 16
const ROLES = ['Front-end avec React, Next.js et TypeScript', 'Back-end avec PHP, Symfony et Docker', 'Interfaces, animations et 3D avec Three.js']
const SECOUSSES = [DUREE / 3, (2 * DUREE) / 3]
const SORTIE = 15.1

// Hasard reproductible : la bannière est identique à chaque génération
let graine = 7
const hasard = (min, max) => {
  graine = (graine * 16807) % 2147483647
  return min + (graine / 2147483647) * (max - min)
}

function simuler() {
  const rayons = [46, 40, 36, 33, 30, 28, 26, 24, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 10]
  const b = rayons.map((r, i) => ({
    r, m: r * r, x: hasard(r, L - r), y: -r - 10, vx: hasard(-160, 160), vy: 0,
    entree: 0.1 + ((i * 7) % rayons.length) * 0.11, points: [],
    teinte: ['or', 'champagne', 'ivoire', 'or'][i % 4],
  }))
  const pas = 1 / 480
  const secousses = [...SECOUSSES]
  for (let k = 0; k <= DUREE / pas; k++) {
    const t = k * pas
    const sol = t < SORTIE
    if (secousses.length && t >= secousses[0]) {
      secousses.shift()
      for (const q of b) { q.vy -= hasard(220, 380); q.vx += hasard(-150, 150) }
    }
    for (const q of b) {
      if (t < q.entree) continue
      q.vy += 1400 * pas
      q.x += q.vx * pas
      q.y += q.vy * pas
      if (q.x < q.r) { q.x = q.r; q.vx = Math.abs(q.vx) * 0.6 }
      if (q.x > L - q.r) { q.x = L - q.r; q.vx = -Math.abs(q.vx) * 0.6 }
      if (sol && q.y > H - q.r) {
        q.y = H - q.r
        q.vy = q.vy > 60 ? -q.vy * 0.55 : 0
        q.vx *= 0.997
      }
    }
    for (let tour = 0; tour < 3; tour++) {
      for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
        const p = b[i], q = b[j]
        if (t < p.entree || t < q.entree) continue
        const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 0.01, trop = p.r + q.r - d
        if (trop <= 0) continue
        const nx = dx / d, ny = dy / d, somme = p.m + q.m
        p.x -= (nx * trop * q.m) / somme; p.y -= (ny * trop * q.m) / somme
        q.x += (nx * trop * p.m) / somme; q.y += (ny * trop * p.m) / somme
        const v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny
        if (v < 0) {
          const choc = (-(1 + (v < -60 ? 0.5 : 0)) * v) / somme
          p.vx -= choc * q.m * nx; p.vy -= choc * q.m * ny
          q.vx += choc * p.m * nx; q.vy += choc * p.m * ny
        }
        for (const o of [p, q]) if (Math.hypot(o.vx, o.vy) < 90) { o.vx *= 0.996; o.vy *= 0.996 }
      }
    }
    if (k % 12 === 0) for (const q of b) q.points.push([t, q.x, Math.min(q.y, H + q.r + 12)])
  }
  return b
}

// Garde seulement les images clés utiles (écart maximal de 1,2 px)
function simplifier(p, a = 0, z = p.length - 1) {
  let pire = 0, indice = 0
  for (let i = a + 1; i < z; i++) {
    const f = (p[i][0] - p[a][0]) / (p[z][0] - p[a][0])
    const e = Math.hypot(p[a][1] + f * (p[z][1] - p[a][1]) - p[i][1], p[a][2] + f * (p[z][2] - p[a][2]) - p[i][2])
    if (e > pire) { pire = e; indice = i }
  }
  if (pire < 1.2) return [p[a], p[z]]
  return [...simplifier(p, a, indice).slice(0, -1), ...simplifier(p, indice, z)]
}

export function banniere() {
  const b = simuler()
  const cles = b.map((q, i) => `@keyframes b${i}{${simplifier(q.points).map(([t, x, y]) => `${Math.round((t / DUREE) * 10000) / 100}%{transform:translate(${n(x)}px,${n(y)}px)}`).join('')}}`).join('')
  const repos = Math.round(4.9 * 40)
  const nom = 92
  const prenom = lettres('Huzeyfe', { x: 48, y: 168, taille: nom, police: 'titre' })
  const suite = 48 + largeur('Huzeyfe ', nom, 'titre')
  const famille = lettres('Cakir', { x: suite, y: 168, taille: nom, police: 'italique' })

  return Object.entries(themes).map(([theme, c]) => {
    const dispo = 'Disponible en freelance'
    const lDispo = largeur(dispo, 17, 'gras')
    return ecrire(`banniere-${theme}`, {
      l: L, h: H, titre: 'Huzeyfe Cakir, développeur web à Limoges',
      defs: `<clipPath id="carte"><rect width="${L}" height="${H}" rx="28"/></clipPath><clipPath id="roles"><rect x="40" y="206" width="760" height="44"/></clipPath><radialGradient id="halo" cx=".86" cy=".1" r=".75"><stop offset="0" stop-color="${c.or}" stop-opacity="${theme === 'sombre' ? 0.26 : 0.34}"/><stop offset="1" stop-color="${c.or}" stop-opacity="0"/></radialGradient>`,
      style: `${cles}
        ${b.map((_, i) => `.b${i}{animation:b${i} ${DUREE}s linear infinite}`).join('')}
        .l{animation:l ${DUREE / 3}s infinite}
        @keyframes l{0%{transform:none;animation-timing-function:${MONTE}}3.4%{transform:translateY(-16px);animation-timing-function:${TOMBE}}6.8%{transform:none;animation-timing-function:${MONTE}}8.2%{transform:translateY(-3px);animation-timing-function:${TOMBE}}9.6%,100%{transform:none}}
        .r{animation:r ${DUREE}s cubic-bezier(.16,1,.3,1) infinite both}
        @keyframes r{0%{transform:translateY(44px);opacity:0}4%,31%{transform:none;opacity:1}34%,100%{transform:translateY(-44px);opacity:0}}
        .o{animation:o 2.4s ease-out infinite;transform-box:fill-box;transform-origin:center}
        @keyframes o{from{transform:scale(1);opacity:.7}to{transform:scale(3.2);opacity:0}}`,
      contenu: `<g clip-path="url(#carte)"><rect width="${L}" height="${H}" fill="${c.fond}"/><rect width="${L}" height="${H}" fill="url(#halo)"/>
${b.map((q, i) => `<g class="b${i}" transform="translate(${n(q.points[repos][1])} ${n(q.points[repos][2])})"><circle r="${q.r}" fill="url(#${q.teinte})"/></g>`).join('')}
${texte('DÉVELOPPEUR WEB · LIMOGES', { x: 50, y: 66, taille: 17, police: 'gras', espacement: 2.6, couleur: c.accent })}
<circle class="o" cx="${n(L - 48 - lDispo - 16)}" cy="60" r="5" fill="${c.accent}"/><circle cx="${n(L - 48 - lDispo - 16)}" cy="60" r="5" fill="${c.accent}"/>
${texte(dispo, { x: L - 48, ancre: 'fin', y: 66, taille: 17, police: 'gras', couleur: c.encre })}
<g>${[...prenom.map((g) => [g, c.encre]), ...famille.map((g) => [g, theme === 'sombre' ? c.or : '#B8860B'])].map(([g, couleur], i) => `<path class="l" style="animation-delay:${Math.round((DUREE / 3 + i * 0.045) * 100) / 100}s" d="${g.d}" fill="${couleur}"/>`).join('')}</g>
<g clip-path="url(#roles)">${ROLES.map((r, i) => texte(r, { x: 50, y: 236, taille: 26, couleur: c.encre, attributs: `class="r"${i ? ' opacity="0"' : ''} style="animation-delay:${Math.round(((i * DUREE) / 3 - 0.04 * DUREE) * 100) / 100}s"` })).join('')}</g>
</g><rect x=".5" y=".5" width="${L - 1}" height="${H - 1}" rx="27.5" fill="none" stroke="${c.bord}"/>`,
    })
  })
}
