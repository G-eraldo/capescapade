const origin = 'https://capescapade.fr'
const publisher = {
  '@type': 'Organization', '@id': origin + '/#publisher',
  name: 'La Fabrique du Code', url: origin + '/mentions-legales'
}
const editorial = {
  '@type': 'Organization', '@id': origin + '/#redaction',
  name: 'Cap Escapade', url: origin + '/a-propos'
}

function breadcrumb(steps) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: steps.map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: origin + path
    }))
  }
}

export function buildGraph({ path, name, description, items, guide, category, updated }) {
  const url = origin + path
  const site = {
    '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/',
    name: 'Cap Escapade', inLanguage: 'fr-FR', publisher: { '@id': publisher['@id'] }
  }
  const page = {
    '@type': items ? 'CollectionPage' : path === '/a-propos' ? 'AboutPage' : 'WebPage',
    '@id': url + '#page', name, url, description, inLanguage: 'fr-FR',
    isPartOf: { '@id': site['@id'] }
  }
  const graph = [publisher, site, page]
  if (items) {
    page.mainEntity = {
      '@type': 'ItemList', numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem', position: index + 1, name: item.title, url: origin + item.path
      }))
    }
  }
  if (category) {
    const crumbs = [['Accueil', '/'], [category.label, guide ? '/' + guide.category : path]]
    if (guide) crumbs.push([guide.place, guide.path])
    page.breadcrumb = breadcrumb(crumbs)
  }
  if (guide) {
    const article = {
      '@type': 'Article', '@id': url + '#article', url, headline: guide.title,
      description, inLanguage: 'fr-FR', articleSection: category.label,
      image: origin + '/images/' + guide.image + '.webp',
      author: editorial, publisher: { '@id': publisher['@id'] },
      dateModified: updated, mainEntityOfPage: { '@id': page['@id'] }
    }
    page.mainEntity = { '@id': article['@id'] }
    graph.push(article)
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function serializeGraph(data) {
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}
