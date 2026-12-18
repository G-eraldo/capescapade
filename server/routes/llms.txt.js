import { categories, guides } from '#shared/guides.js'

const origin = 'https://capescapade.fr'

export default defineEventHandler(event => {
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  const lines = [
    '# Cap Escapade',
    '',
    '> Guides en français pour préparer ses escales en Méditerranée. Trajets depuis le quai, budget pour deux et calcul de l’heure de retour au navire. Une rubrique distincte compare les vols en montgolfière dans le Val de Loire. Chaque guide indique ses sources et sa date de mise à jour.',
    '',
    '## Le site',
    '',
    '- [Cap Escapade](' + origin + '/)',
    '- [Rédaction, méthode de calcul et affiliation](' + origin + '/a-propos)'
  ]
  for (const [slug, category] of Object.entries(categories)) {
    lines.push('', '## ' + category.label, '', '- [' + category.title + '](' + origin + '/' + slug + ')')
    for (const guide of guides.filter(item => item.category === slug)) {
      lines.push('- [' + guide.title + '](' + origin + guide.path + ') — ' + guide.description)
    }
  }
  return lines.join('\n') + '\n'
})
