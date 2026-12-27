// Bloc d'activité : une bille par jour actif, empilée par semaine.
// Avec GITHUB_TOKEN, les chiffres viennent de l'API GitHub ; sinon, de la dernière copie enregistrée.
import { readFileSync, writeFileSync } from 'node:fs'
import { MONTE, TOMBE, ecrire, largeur, n, texte, themes } from './commun.mjs'

const COMPTE = 'Huzeyfe-ckr'
const COPIE = new URL('./donnees/activite.json', import.meta.url)
const SEMAINES = 16
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

async function interroger() {
  const query = `query($login: String!) { user(login: $login) {
    depots: repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount }
    sources: repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER, isFork: false) { nodes { languages(first: 20) { edges { size node { name } } } } }
    contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } }
  } }`
  const reponse = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json', 'user-agent': 'readme-profil' },
    body: JSON.stringify({ query, variables: { login: COMPTE } }),
  })
  const { data, errors } = await reponse.json()
  if (!data?.user) throw new Error(`API GitHub : ${JSON.stringify(errors ?? reponse.status)}`)
  const { depots, sources, contributionsCollection: { contributionCalendar: calendrier } } = data.user
  const langages = {}
  for (const { languages } of sources.nodes) for (const { size, node } of languages.edges) langages[node.name] = (langages[node.name] ?? 0) + size
  return {
    contributions: calendrier.totalContributions,
    depots: depots.totalCount,
    semaines: calendrier.weeks.map((s) => s.contributionDays.map((j) => [j.date, j.contributionCount])),
    langages,
  }
}

const rayon = (nb) => (nb >= 20 ? 15 : nb >= 10 ? 12.5 : nb >= 5 ? 10.5 : nb >= 2 ? 8.5 : 6.5)

function dessiner({ contributions, depots, semaines, langages }) {
  const L = 840, H = 384, SOL = 318, X0 = 40, LARGEUR = 494, DUREE = 14
  const pas = LARGEUR / SEMAINES
  const recentes = semaines.slice(-SEMAINES)
  const actifs = semaines.flat().filter(([, nb]) => nb > 0).length
  const total = Object.values(langages).reduce((a, b) => a + b, 0)
  const top = Object.entries(langages).sort((a, b) => b[1] - a[1]).slice(0, 5)
  const nombre = (v) => v.toLocaleString('fr-FR').replace(/\s/g, ' ')

  // Une semaine très chargée ne doit pas dépasser du cadre
  const pile = (jours) => jours.reduce((h, [, nb]) => h + (nb > 0 ? 2 * rayon(nb) + 1 : 0), 0)
  const echelle = Math.min(1, 178 / Math.max(1, ...recentes.map(pile)))

  const boules = recentes.flatMap((jours, i) => {
    let haut = SOL
    return jours.filter(([, nb]) => nb > 0).map(([, nb], j) => {
      const r = rayon(nb) * echelle
      const y = haut - r
      haut -= 2 * r + 1
      return { x: X0 + (i + 0.5) * pas, y, r, attente: 0.3 + i * 0.09 + j * 0.16 }
    })
  })
  const mois = recentes.map((jours) => Number(jours[0][0].slice(5, 7)) - 1)
  const chiffres = [[nombre(contributions), 'contributions en un an'], [nombre(actifs), 'jours actifs'], [nombre(depots), 'dépôts publics']]
  // Les trois chiffres se répartissent sur toute la largeur, quelle que soit leur taille
  const largeurs = chiffres.map(([valeur, libelle]) => largeur(valeur, 46, 'gras') + 12 + largeur(libelle, 17))
  const espace = (L - 2 * X0 - largeurs.reduce((a, b) => a + b, 0)) / 2
  const positions = largeurs.map((_, i) => X0 + largeurs.slice(0, i).reduce((a, b) => a + b + espace, 0))

  return Object.entries(themes).map(([theme, c]) => ecrire(`activite-${theme}`, {
    l: L, h: H, titre: `${contributions} contributions en un an, ${actifs} jours actifs, ${depots} dépôts publics`,
    defs: `<clipPath id="fosse"><rect x="${X0 - 10}" y="118" width="${LARGEUR + 20}" height="${SOL - 118}"/></clipPath>`,
    style: `.b{animation:b ${DUREE}s infinite backwards}@keyframes b{0%{transform:translateY(-230px);animation-timing-function:${TOMBE}}4%{transform:none;animation-timing-function:${MONTE}}5.6%{transform:translateY(-30px);animation-timing-function:${TOMBE}}7.2%{transform:none;animation-timing-function:${MONTE}}8%{transform:translateY(-8px);animation-timing-function:${TOMBE}}8.8%,82%{transform:none;animation-timing-function:${TOMBE}}86%,100%{transform:translateY(230px)}}
      .j{animation:j 1.4s cubic-bezier(.16,1,.3,1) both}@keyframes j{from{transform:scaleX(0)}}`,
    contenu: `<rect x=".5" y=".5" width="${L - 1}" height="${H - 1}" rx="23.5" fill="${c.fond}" stroke="${c.bord}"/>
${chiffres.map(([valeur, libelle], i) => texte(valeur, { x: positions[i], y: 76, taille: 46, police: 'gras', couleur: i ? c.encre : c.accent }) + texte(libelle, { x: positions[i] + largeur(valeur, 46, 'gras') + 12, y: 76, taille: 17, couleur: c.doux })).join('')}
${texte(`${SEMAINES} dernières semaines`, { x: X0, y: 128, taille: 17, police: 'gras', couleur: c.encre })}
<g clip-path="url(#fosse)">${boules.map((b) => `<g class="b" style="animation-delay:${Math.round(b.attente * 100) / 100}s"><circle cx="${n(b.x)}" cy="${n(b.y)}" r="${n(b.r)}" fill="url(#or)"/></g>`).join('')}</g>
<path d="M${X0 - 6} ${SOL + 1}H${X0 + LARGEUR + 6}" stroke="${c.bord}" stroke-width="2"/>
${mois.map((m, i) => (i && m !== mois[i - 1] ? texte(MOIS[m], { x: X0 + (i + 0.5) * pas, ancre: 'milieu', y: SOL + 22, taille: 15, couleur: c.doux }) : '')).join('')}
${texte('Une bille par jour actif, plus grosse si la journée est chargée.', { x: X0, y: SOL + 46, taille: 15, couleur: c.doux })}
${texte('Langages', { x: 586, y: 128, taille: 17, police: 'gras', couleur: c.encre })}
${top.map(([nom, taille], i) => {
  const y = 164 + i * 40, part = taille / total
  return `${texte(nom, { x: 586, y, taille: 16, couleur: c.encre })}${texte(`${Math.max(1, Math.round(part * 100))} %`, { x: 800, ancre: 'fin', y, taille: 16, police: 'gras', couleur: c.doux })}<rect x="586" y="${y + 8}" width="214" height="6" rx="3" fill="${c.piste}"/><rect class="j" style="animation-delay:${n(0.3 + i * 0.1)}s;transform-origin:586px 0" x="586" y="${y + 8}" width="${n(Math.max(6, 214 * part))}" height="6" rx="3" fill="${c.or}"/>`
}).join('')}`,
  }))
}

let donnees
if (process.env.GITHUB_TOKEN) {
  donnees = await interroger()
  writeFileSync(COPIE, `${JSON.stringify(donnees)}\n`)
} else donnees = JSON.parse(readFileSync(COPIE))
for (const ligne of dessiner(donnees)) console.log(ligne)
