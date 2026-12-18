import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { guides, categories, ports } from '../shared/guides.js'

// Vérifications GET uniquement. Aucun script tiers ou bouton marchand n’est exécuté.
const origin = new URL(process.argv[2] || 'http://127.0.0.1:3000').origin
const publicOrigin = 'https://capescapade.fr'
const paths = ['/', '/a-propos', ...Object.keys(categories).map(s => '/' + s), ...guides.map(g => g.path)]
const privatePaths = ['/favoris', '/mentions-legales', '/confidentialite']
const titles = new Set()

async function check(path, status = 200) {
  const response = await fetch(origin + path, { headers: { accept: 'text/html' }, redirect: 'manual' })
  assert.equal(response.status, status, path)
  const headers = response.headers
  assert.equal(headers.get('x-content-type-options'), 'nosniff', path)
  assert.equal(headers.get('x-frame-options'), 'DENY', path)
  assert.ok(headers.has('permissions-policy') && headers.has('referrer-policy'), path)
  if (origin.startsWith('https:')) assert.match(headers.get('strict-transport-security') || '', /max-age=[1-9]/, path)
  const policy = headers.get('content-security-policy') || ''
  assert.ok(policy.includes("frame-ancestors 'none'") && !policy.includes("'unsafe-inline'"), path)
  return { body: await response.text(), policy }
}

const xml = (await check('/sitemap.xml')).body
assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]).sort(), paths.map(p => publicOrigin + p).sort())
assert.equal((xml.match(/<lastmod>/g) || []).length, paths.length - 1, 'lastmod absent hors /a-propos')
const icon = await fetch(origin + '/favicon.ico')
assert.equal(Buffer.from(await icon.arrayBuffer()).readUInt32LE(0), 0x10000, 'favicon.ico')
const photo = await fetch(origin + '/images/manarola.webp')
assert.equal(photo.headers.get('cache-control'), 'public, max-age=604800')
const robots = (await check('/robots.txt')).body
assert.ok(robots.includes(publicOrigin + '/sitemap.xml'))
assert.match(robots, /User-agent: \*\s+Allow: \/\s/)
const index = (await check('/llms.txt')).body
assert.match(index, /^# Cap Escapade/)
assert.deepEqual([...index.matchAll(/\]\((https:[^)]+)\)/g)].map(m => m[1]).sort(), paths.map(p => publicOrigin + p).sort())
assert.doesNotMatch(index, /partner_id=|pid=|utm_/)
for (const path of [...paths, ...privatePaths]) {
  const { body, policy } = await check(path)
  assert.equal((body.match(/<h1[ >]/g) || []).length, 1, path)
  assert.ok(body.includes('property="og:url" content="' + publicOrigin + path + '"') && body.includes('property="og:image:alt"'), path)
  const title = body.match(/<title>(.+?)<\/title>/)?.[1]
  assert.ok(title && !titles.has(title), path)
  titles.add(title)
  const header = body.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1] || ''
  const portLinks = [...header.matchAll(/href="(\/escales-croisiere\/[^"]+)"/g)].map(m => m[1])
  assert.deepEqual(portLinks.sort(), ports.map(port => port.path).sort(), path)
  assert.ok(header.includes('href="/montgolfiere"'), path)
  assert.ok(body.includes('href="' + publicOrigin + path + '"') && body.includes('name="google-site-verification"'), path)
  assert.equal(/<meta [^>]*content="[^"]*noindex/.test(body), privatePaths.includes(path), path)
  for (const [, tag, attrs, value] of body.matchAll(/<(script|style)([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    if (tag === 'script' && (attrs.includes('src=') || attrs.includes('application/'))) continue
    const token = 'sha256-' + createHash('sha256').update(value).digest('base64')
    assert.ok(policy.includes(token), 'CSP ' + path + ' ' + tag)
  }
  const scripts = [...body.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]+?)<\/script>/g)]
  if (privatePaths.includes(path)) {
    assert.equal(scripts.length, 0)
    continue
  }
  assert.equal(scripts.length, 1, path)
  const data = JSON.parse(scripts[0][1])
  assert.equal(data['@context'], 'https://schema.org')
  const graph = data['@graph']
  const page = graph.find(n => n['@id'] === publicOrigin + path + '#page')
  assert.equal(page.url, publicOrigin + path)
  if (path === '/') {
    assert.match(title, /Escales de croisière en Méditerranée/)
    assert.doesNotMatch(title, /Europe|montgolfière/i)
    assert.deepEqual(page.mainEntity.itemListElement.map(item => item.url), ports.map(port => publicOrigin + port.path))
    const main = body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || ''
    assert.ok(!main.includes('janvier 2027'))
    for (const port of ports) assert.ok(port.formula && main.includes('>' + port.formula + '<'))
    for (const link of [...ports.map(p => p.path), '/montgolfiere', '/escales-croisiere#compare',
      '/escales-croisiere#heure-retour', '/escales-croisiere#choisir']) {
      assert.ok(main.includes('href="' + link + '"'), link)
    }
  }
  if (path === '/a-propos') assert.ok(body.includes('Gérald François') && body.includes('id="methode"'))
  const category = path.slice(1)
  if (Object.hasOwn(categories, category)) {
    if (category === 'escales-croisiere') assert.ok(body.includes('id="heure-retour"') && body.includes('15 h 30') && body.includes('id="choisir"'))
    const comparison = body.match(/<dl[^>]*>([\s\S]*?)<\/dl>/)?.[1]
    for (const item of guides.filter(g => g.category === category)) {
      assert.ok(comparison?.includes('href="' + item.path + '"') && comparison.includes(item.formula || item.partner), path)
    }
  }
  const guide = guides.find(g => g.path === path)
  if (guide) {
    if (guide.alternatives) {
      assert.ok(body.includes('id="heure-retour"') && body.includes('Formule par adulte'), path)
      for (const option of guide.alternatives) assert.ok(body.includes(option.label || option.offer), path)
    }
    assert.equal(body.includes('id="train-card"'), guide.slug === 'la-spezia', path)
    if (guide.slug === 'naples') {
      assert.ok(body.includes('53,20 €') && body.includes('14 h 43') && body.includes('15 h 13'))
      assert.ok(body.includes('id="affiliate-viator-naples"') && body.includes('id="affiliate-getyourguide-naples"'))
    }
    const article = graph.find(n => n['@type'] === 'Article')
    assert.equal(article.headline, guide.title, path)
    assert.equal(article.description, guide.description, path)
    assert.ok(xml.includes('<loc>' + article.url + '</loc><lastmod>' + guide.updated + '</lastmod>'), path)
    assert.equal(article.abstract, guide.summary)
    assert.ok(body.includes(guide.summary) && body.includes('Sources du comparatif'), path)
    assert.ok(body.includes('datetime="' + article.datePublished + '"'), path)
    assert.ok(article.citation.length >= 2 && article.citation.some(c => c.url === guide.url), path)
    for (const citation of article.citation) {
      assert.ok(body.includes('href="' + citation.url.replaceAll('&', '&amp;') + '"'), path)
      assert.doesNotMatch(citation.url, /partner_id=|pid=|utm_/)
    }
    assert.equal(page.breadcrumb.itemListElement.at(-1).item, page.url)
    assert.ok(body.includes('datetime="' + article.dateModified + '"') && body.includes('<table'), path)
    const { default: { sections, relatedTip, ticket, notice } } = await import('../app/data/guides/' + guide.slug + '.js')
    const visibleNotice = body.match(/<section [^>]*aria-labelledby="guide-notice"[^>]*>([\s\S]*?)<\/section>/)?.[1]
    const remaining = notice?.periods.filter(period => Date.parse(period.until) > Date.now()) || []
    assert.equal(Boolean(visibleNotice), remaining.length > 0, path)
    for (const period of notice?.periods || []) {
      assert.equal(Boolean(visibleNotice?.includes(period.label)), remaining.includes(period), period.label)
    }
    for (const [heading, ...paragraphs] of sections) {
      for (const part of [heading, ...paragraphs]) assert.ok(body.includes(part.replaceAll('&', '&amp;')), path + ' ' + heading)
    }
    const destination = guide.viator.affiliateUrl || guide.viator.url
    const primary = body.match(/<aside\b[^>]*>[\s\S]*?(<a [^>]+>)/)?.[1]
    assert.ok(primary?.includes('href="' + destination.replaceAll('&', '&amp;') + '"'), path)
    if (guide.viator.affiliateUrl) {
      assert.ok(primary.includes('rel="sponsored noopener"') && /Liens? affiliés?/.test(body), path)
      assert.ok(primary.includes('id="affiliate-viator-' + guide.slug + '"'), path)
    }
    for (const [offer, prefix] of [[guide.getYourGuide, ''], [ticket, 'ticket-']]) {
      if (!offer) continue
      const id = 'affiliate-getyourguide-' + prefix + guide.slug
      const anchors = [...body.matchAll(/<a [^>]+>/g)].filter(([tag]) => tag.includes('id="' + id + '"'))
      assert.equal(anchors.length, 1, id)
      const tag = anchors[0][0]
      assert.ok(tag.includes('href="' + offer.url.replaceAll('&', '&amp;') + '"'), id)
      assert.ok(tag.includes('rel="sponsored noopener"'), id)
    }
    const next = guides.find(g => g.slug === relatedTip.slug)
    const section = body.split('id="conseil-' + relatedTip.after + '"')[1]?.split('</section>')[0]
    assert.ok(section?.includes('href="' + next.path + '"') && section.includes(relatedTip.label), path)
  }
}
await check('/adresse-inexistante', 404)
console.log(titles.size + ' pages, ' + paths.length + ' graphes, sitemap, robots, CSP, liens et 404 vérifiés sur ' + origin)
