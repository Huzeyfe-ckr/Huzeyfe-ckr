// Bloc d'activité : trois chiffres et les langages les plus utilisés.
// Avec GITHUB_TOKEN, les chiffres viennent de l'API GitHub ; sinon, de la dernière copie enregistrée.
import { readFileSync, writeFileSync } from 'node:fs'
import { ecrire, largeur, n, texte, themes } from './commun.mjs'

const COMPTE = 'Huzeyfe-ckr'
const COPIE = new URL('./donnees/activite.json', import.meta.url)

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

function dessiner({ contributions, depots, semaines, langages }) {
  const L = 840, H = 212, X0 = 36
  const actifs = semaines.flat().filter(([, nb]) => nb > 0).length
  const total = Object.values(langages).reduce((a, b) => a + b, 0)
  const top = Object.entries(langages).sort((a, b) => b[1] - a[1]).slice(0, 5)
  const nombre = (v) => v.toLocaleString('fr-FR').replace(/\s/g, ' ')

  // Les trois chiffres et les cinq langages se partagent toute la largeur
  const chiffres = [[nombre(contributions), 'contributions en un an'], [nombre(actifs), 'jours actifs'], [nombre(depots), 'dépôts publics']]
  const largeurs = chiffres.map(([valeur, libelle]) => largeur(valeur, 42, 'noir') + 12 + largeur(libelle, 17))
  const espace = (L - 2 * X0 - largeurs.reduce((a, b) => a + b, 0)) / 2
  const positions = largeurs.map((_, i) => X0 + largeurs.slice(0, i).reduce((a, b) => a + b + espace, 0))
  const pas = (L - 2 * X0 + 24) / 5, barre = pas - 24

  return Object.entries(themes).map(([theme, c]) => ecrire(`activite-${theme}`, {
    l: L, h: H, titre: `${contributions} contributions en un an, ${actifs} jours actifs, ${depots} dépôts publics`,
    contenu: `<rect x=".5" y=".5" width="${L - 1}" height="${H - 1}" rx="19.5" fill="${c.fond}" stroke="${c.bord}"/>
${chiffres.map(([valeur, libelle], i) => texte(valeur, { x: positions[i], y: 72, taille: 42, police: 'noir', couleur: c.encre }) + texte(libelle, { x: positions[i] + largeur(valeur, 42, 'noir') + 12, y: 72, taille: 17, couleur: c.doux })).join('')}
<path d="M${X0} 108H${L - X0}" stroke="${c.bord}"/>
${top.map(([nom, taille], i) => {
  const x = X0 + i * pas, part = taille / total
  return `${texte(nom, { x, y: 150, taille: 17, couleur: c.encre })}${texte(`${Math.max(1, Math.round(part * 100))} %`, { x: x + barre, ancre: 'fin', y: 150, taille: 16, police: 'gras', couleur: c.doux })}<rect x="${n(x)}" y="164" width="${n(barre)}" height="6" rx="3" fill="${c.piste}"/><rect x="${n(x)}" y="164" width="${n(Math.max(6, barre * part))}" height="6" rx="3" fill="${c.accent}"/>`
}).join('')}`,
  }))
}

let donnees
if (process.env.GITHUB_TOKEN) {
  donnees = await interroger()
  writeFileSync(COPIE, `${JSON.stringify(donnees)}\n`)
} else donnees = JSON.parse(readFileSync(COPIE))
for (const ligne of dessiner(donnees)) console.log(ligne)
