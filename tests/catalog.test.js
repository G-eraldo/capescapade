import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { guides, categories } from '../shared/guides.js'
import { euros, matchGuides } from '../app/utils/catalog.js'

test('Les liens, tarifs et médias de chaque fiche sont renseignés', () => {
  assert.equal(new Set(guides.map(g => g.slug)).size, guides.length)
  for (const g of guides) {
    assert.ok(Object.hasOwn(categories, g.category))
    assert.ok(g.price > 0)
    assert.equal(new URL(g.url).protocol, 'https:')
    if (g.affiliateUrl) assert.equal(new URL(g.affiliateUrl).protocol, 'https:')
    assert.equal(g.path, '/' + g.category + '/' + g.slug)
    for (const suffix of ['', '-800']) assert.ok(existsSync('public/images/' + g.image + suffix + '.webp'))
  }
})
test('La recherche ignore les accents, la ponctuation, la casse et l’ordre des mots', () => {
  assert.equal(matchGuides(guides, 'montgolfiere').length, 3)
  assert.equal(matchGuides(guides, 'Pise escale')[0].slug, 'livourne')
  assert.equal(matchGuides(guides, 'ROME, italie')[0].slug, 'civitavecchia')
  assert.equal(matchGuides(guides, 'Pompei escale')[0].slug, 'naples')
  assert.equal(matchGuides(guides, 'Train Card')[0].slug, 'la-spezia')
  assert.equal(matchGuides(guides, 'VENISE').length, 0)
  assert.equal(matchGuides(guides, '  ').length, guides.length)
})
test('Le budget est exprimé en euros sans arrondir les centimes', () => {
  assert.match(euros(229*2), /^458\s€$/)
  assert.match(euros(79.9), /^79,9\s€$/)
})
