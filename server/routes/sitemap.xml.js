import { categories, guides, ports } from '#shared/guides.js'

const latest = items => items.map(item => item.updated).sort().at(-1)

export default defineEventHandler(event => {
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  const pages = [{ path: '/', updated: latest(ports) }, { path: '/a-propos' }, ...Object.keys(categories).map(key =>
    ({ path: '/' + key, updated: latest(guides.filter(guide => guide.category === key)) }))]
  pages.push(...guides)
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + pages.map(({ path, updated }) => '  <url><loc>https://capescapade.fr' + path + '</loc>'
      + (updated ? '<lastmod>' + updated + '</lastmod>' : '') + '</url>').join('\n')
    + '\n</urlset>'
})
