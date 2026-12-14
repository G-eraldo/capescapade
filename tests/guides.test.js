import { test } from 'node:test'
import assert from 'node:assert/strict'
import { categories, guides } from '../shared/guides.js'
import { buildGraph, serializeGraph } from '../app/utils/structuredData.js'

test('Les fiches ont des sources HTTPS, des tableaux exploitables et un lien Viator propre à chaque activité', async () => {
  const links = new Set()
  for (const guide of guides) {
    const { default: article } = await import('../app/data/guides/' + guide.slug + '.js')
    assert.ok(article.sections.every(([heading, ...paragraphs]) => heading && paragraphs.length && paragraphs.every(Boolean)))
    assert.equal(article.table.head.length, 3)
    assert.ok(article.table.rows.every(row => row.length === 3 && row.every(Boolean)))
    assert.ok(article.sources.length)
    for (const [label, url] of article.sources) {
      assert.ok(label)
      assert.equal(new URL(url).protocol, 'https:')
    }
    const { url, affiliateUrl, note } = guide.viator
    assert.equal(new URL(url).hostname, 'www.viator.com')
    assert.ok(url.includes('/tours/'))
    assert.ok(guide.viator.title && note)
    if (affiliateUrl) {
      const offer = new URL(affiliateUrl)
      assert.equal(offer.origin + offer.pathname, url)
      for (const key of ['pid', 'mcid', 'medium']) assert.ok(offer.searchParams.get(key), guide.slug + ' ' + key)
    }
    if (guide.partner === 'Viator') assert.equal(guide.url, url)
    else assert.ok(note && guide.url !== url)
    links.add(url)
  }
  assert.equal(links.size, guides.length)
})

test('Chaque renvoi éditorial pointe vers un autre guide de la même rubrique', async () => {
  for (const guide of guides) {
    const { default: { relatedTip, sections } } = await import('../app/data/guides/' + guide.slug + '.js')
    assert.ok(relatedTip.label && relatedTip.text && sections[relatedTip.after - 1])
    const target = guides.find(other => other.slug === relatedTip.slug)
    assert.equal(target?.category, guide.category)
    assert.notEqual(target, guide)
  }
})

test('Les articles, fils d’Ariane et rubriques décrivent le catalogue affiché', async () => {
  for (const [slug, category] of Object.entries(categories)) {
    const items = guides.filter(g => g.category === slug)
    const page = buildGraph({ path: '/' + slug, name: category.title, description: category.text, items, category })['@graph'].find(n => n['@type'] === 'CollectionPage')
    assert.deepEqual(page.mainEntity.itemListElement.map(i => new URL(i.url).pathname), items.map(i => i.path))
    for (const guide of items) {
      const { default: { sources } } = await import('../app/data/guides/' + guide.slug + '.js')
      const nodes = buildGraph({ path: guide.path, name: guide.title, description: guide.description, guide, category, references: sources })['@graph']
      const article = nodes.find(n => n['@type'] === 'Article')
      const webPage = nodes.find(n => n['@id'] === article.mainEntityOfPage['@id'])
      assert.equal(article.headline, guide.title)
      assert.equal(article.url, webPage.url)
      assert.equal(article.dateModified, new Date(guide.updated).toISOString().slice(0, 10))
      assert.equal(article.datePublished, new Date(guide.published).toISOString().slice(0, 10))
      assert.ok(article.datePublished <= article.dateModified)
      assert.equal(article.abstract, guide.summary)
      assert.equal(article.contentLocation.name, guide.place)
      assert.equal(nodes.find(n => n['@id'] === article.author['@id']).name, 'Cap Escapade')
      assert.deepEqual(article.citation.map(c => c.url), sources.map(s => s[1]))
      assert.equal(webPage.mainEntity['@id'], article['@id'])
      assert.deepEqual(webPage.breadcrumb.itemListElement.map(b => b.name), ['Accueil', category.label, guide.place])
    }
  }
})

test('Un titre contenant une balise ne peut pas fermer le script JSON-LD', () => {
  const obj = { name: 'Loire </script> & <b>vue du ciel</b>' }
  assert.equal(serializeGraph(obj).includes('<'), false)
  assert.deepEqual(JSON.parse(serializeGraph(obj)), obj)
})
