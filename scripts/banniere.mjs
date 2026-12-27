// Bannière : un globe terrestre en rotation, Limoges repérée, les technologies en orbite.
import { ecrire, logo, n, terre, texte, themes } from './commun.mjs'

const L = 840, H = 380
const CX = 608, CY = 190, R = 126
const ROTATION = 48, ORBITE = 36
const INCLINAISON = (22 * Math.PI) / 180 // le globe penche vers nous pour montrer l'Europe
const DEPART = 14 // longitude en face au démarrage
const TECHNOS = ['react', 'nextdotjs', 'typescript', 'symfony', 'docker', 'threedotjs']
const LIMOGES = [45.8, 1.3]

const rad = (d) => (d * Math.PI) / 180
const projeter = (lat, lon) => {
  const x = Math.cos(rad(lat)) * Math.sin(rad(lon))
  const y = Math.sin(rad(lat)), z = Math.cos(rad(lat)) * Math.cos(rad(lon))
  return [CX + R * x, CY - R * (y * Math.cos(INCLINAISON) - z * Math.sin(INCLINAISON)), y * Math.sin(INCLINAISON) + z * Math.cos(INCLINAISON)]
}
const visible = (z) => Math.max(0, Math.min(1, z * 2.4))

// Tous les points d'une latitude suivent le même trajet, chacun avec son décalage
const trajet = (nom, lat, etapes = 36) =>
  `@keyframes ${nom}{${Array.from({ length: etapes + 1 }, (_, i) => {
    const [x, y, z] = projeter(lat, (i / etapes) * 360)
    return `${n((i / etapes) * 100)}%{transform:translate(${n(x)}px,${n(y)}px);opacity:${Math.round(visible(z) * 100) / 100}}`
  }).join('')}}`
const retard = (lon) => Math.round(((((lon - DEPART) % 360) + 360) % 360) / 360 * ROTATION * 100) / 100
const place = (lat, lon) => {
  const [x, y, z] = projeter(lat, lon - DEPART)
  return `transform="translate(${n(x)} ${n(y)})" opacity="${Math.round(visible(z) * 100) / 100}"`
}

// Orbite inclinée : la moitié arrière passe derrière le globe
const RX = 198, RY = 50, PENTE = rad(-16)
const orbite = (a) => {
  const x = RX * Math.cos(a), y = RY * Math.sin(a)
  return [CX + x * Math.cos(PENTE) - y * Math.sin(PENTE), CY + x * Math.sin(PENTE) + y * Math.cos(PENTE), Math.sin(a)]
}
const tour = (nom, avant) =>
  `@keyframes ${nom}{${Array.from({ length: 49 }, (_, i) => {
    const [x, y, z] = orbite((i / 48) * 2 * Math.PI)
    const vu = i % 24 === 0 ? 1 : z > 0 === avant ? 1 : 0
    return `${n((i / 48) * 100)}%{transform:translate(${n(x)}px,${n(y)}px) scale(${Math.round((0.9 + 0.14 * z) * 100) / 100});opacity:${vu}}`
  }).join('')}}`
const arc = (sens) => {
  const [x1, y1] = orbite(0), [x2, y2] = orbite(Math.PI)
  return `M${n(x1)} ${n(y1)}A${RX} ${RY} ${n((PENTE * 180) / Math.PI)} 0 ${sens} ${n(x2)} ${n(y2)}`
}

let graine = 23
const hasard = () => (graine = (graine * 16807) % 2147483647) / 2147483647
const etoiles = Array.from({ length: 70 }, () => [hasard() * L, hasard() * H, 0.5 + hasard() * 0.8, 0.2 + hasard() * 0.5])
  .filter(([x, y]) => !(x < 400 && y > 70 && y < 330)) // rien derrière le texte

export function banniere() {
  const style = `${terre.map(([lat], i) => `${trajet(`g${i}`, lat)}.g${i}{animation:g${i} ${ROTATION}s linear infinite}`).join('')}
    ${trajet('ici', LIMOGES[0])}.ici{animation:ici ${ROTATION}s linear infinite}
    ${tour('av', true)}${tour('ar', false)}.av{animation:av ${ORBITE}s linear infinite}.ar{animation:ar ${ORBITE}s linear infinite}
    .o{animation:o 2.8s ease-out infinite}@keyframes o{from{transform:scale(1);opacity:.8}to{transform:scale(4);opacity:0}}`

  return Object.entries(themes).map(([theme, c]) => {
    const satellites = (avant) => TECHNOS.map((nom, i) => {
      const part = i / TECHNOS.length
      const [x, y, z] = orbite(part * 2 * Math.PI)
      return `<g class="${avant ? 'av' : 'ar'}" style="animation-delay:-${n(part * ORBITE)}s" transform="translate(${n(x)} ${n(y)})" opacity="${z >= 0 === avant ? 1 : 0}"><circle r="19" fill="${c.capsule}" stroke="${c.accent}" stroke-opacity=".55"/>${logo(nom, -10, -10, 20, c.encre)}</g>`
    }).join('')
    const dispo = 'Disponible en freelance'
    return ecrire(`banniere-${theme}`, {
      l: L, h: H, titre: 'Huzeyfe Cakir, développeur web à Limoges', style,
      defs: `<clipPath id="carte"><rect width="${L}" height="${H}" rx="20"/></clipPath><radialGradient id="halo"><stop offset=".5" stop-color="${c.halo}" stop-opacity="${theme === 'sombre' ? 0.34 : 0.4}"/><stop offset="1" stop-color="${c.halo}" stop-opacity="0"/></radialGradient><radialGradient id="globe" cx=".38" cy=".3" r=".8"><stop stop-color="${c.globe[0]}"/><stop offset="1" stop-color="${c.globe[1]}"/></radialGradient>`,
      contenu: `<g clip-path="url(#carte)"><rect width="${L}" height="${H}" fill="${c.fond}"/>
${etoiles.map(([x, y, r, o]) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c.etoile}" opacity="${n(o)}"/>`).join('')}
<circle cx="${CX}" cy="${CY}" r="${R * 1.5}" fill="url(#halo)"/>
<path d="${arc(0)}" fill="none" stroke="${c.accent}" stroke-opacity=".3"/>${satellites(false)}
<circle cx="${CX}" cy="${CY}" r="${R + 5}" fill="url(#globe)"/>
<g fill="${c.point}">${terre.map(([lat, longitudes], i) => longitudes.map((lon) => `<circle class="g${i}" style="animation-delay:-${retard(lon)}s" r="1.9" ${place(lat, lon)}/>`).join('')).join('')}</g>
<g class="ici" style="animation-delay:-${retard(LIMOGES[1])}s" ${place(...LIMOGES)}><circle class="o" r="4" fill="${c.accent}"/><circle r="5" fill="${c.accent}" stroke="${c.fond}" stroke-width="1.5"/></g>
<path d="${arc(1)}" fill="none" stroke="${c.accent}" stroke-opacity=".55"/>${satellites(true)}
${texte('Huzeyfe', { x: 46, y: 150, taille: 74, police: 'noir', couleur: c.encre })}${texte('Cakir', { x: 46, y: 218, taille: 74, police: 'noir', couleur: c.encre })}
${texte('Développeur web à Limoges', { x: 49, y: 262, taille: 23, couleur: c.doux })}
<circle cx="54" cy="304" r="4.5" fill="${c.accent}"/>${texte(dispo, { x: 68, y: 310, taille: 18, police: 'gras', couleur: c.accent })}</g>
<rect x=".5" y=".5" width="${L - 1}" height="${H - 1}" rx="19.5" fill="none" stroke="${c.bord}"/>`,
    })
  })
}
