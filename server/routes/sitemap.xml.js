import { categories, guides } from '#shared/guides.js'

export default defineEventHandler(event => {
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  const pages = ['/', '/a-propos', ...Object.keys(categories).map(key => '/' + key)].map(path => ({ path }))
  pages.push(...guides)
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + pages.map(({ path, updated }) => '  <url><loc>https://capescapade.fr' + path + '</loc>'
      + (updated ? '<lastmod>' + updated + '</lastmod>' : '') + '</url>').join('\n')
    + '\n</urlset>'
})
