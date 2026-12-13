import { categories, guides } from '#shared/guides.js'

export default defineEventHandler(event => {
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  const paths = ['/', '/a-propos', ...Object.keys(categories).map(key => '/' + key), ...guides.map(g => g.path)]
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + paths.map(path => '  <url><loc>https://capescapade.fr' + path + '</loc></url>').join('\n')
    + '\n</urlset>'
})
