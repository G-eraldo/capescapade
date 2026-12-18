import { createHash } from 'node:crypto'
import { getRequestProtocol, setResponseHeader, setResponseHeaders } from 'h3'
import { isGaId } from '#shared/analytics.js'

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
}

function policy(analytics, scripts = [], styles = []) {
  const tag = analytics ? ' https://www.googletagmanager.com' : ''
  const metrics = analytics ? ' https://*.google-analytics.com https://*.analytics.google.com' : ''
  return [
    "default-src 'self'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "form-action 'self'",
    "script-src 'self'" + tag + scripts.join(''),
    "script-src-attr 'none'",
    "style-src 'self'" + styles.join(''),
    "img-src 'self' data:" + tag + metrics,
    "font-src 'self'",
    "connect-src 'self'" + tag + metrics + (analytics ? ' https://*.google.com' : '')
  ].join('; ')
}

function hash(content) {
  return " 'sha256-" + createHash('sha256').update(content).digest('base64') + "'"
}

export default defineNitroPlugin(nitro => {
  nitro.hooks.hook('request', event => {
    setResponseHeaders(event, securityHeaders)
    if (import.meta.dev) return
    // Les noms d’images ne sont pas versionnés, une semaine suffit pour propager un remplacement.
    if (event.path.startsWith('/images/')) setResponseHeader(event, 'Cache-Control', 'public, max-age=604800')
    if (getRequestProtocol(event, { xForwardedProto: true }) === 'https') {
      setResponseHeader(event, 'Strict-Transport-Security', 'max-age=31536000')
    }
    setResponseHeader(event, 'Content-Security-Policy', policy(false))
  })

  // Hash only Nuxt's bootstrap and generated CSS. Never trust arbitrary scripts from the body.
  nitro.hooks.hook('render:html', (html, { event }) => {
    if (import.meta.dev) return
    const tags = [...html.head, ...html.bodyAppend].join('')
    const scripts = []
    const styles = []
    for (const [, attrs, content] of tags.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (attrs.trim() === 'type="importmap"' || (!attrs.trim() && content.startsWith('window.__NUXT__='))) {
        scripts.push(hash(content))
      }
    }
    for (const [, content] of tags.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) styles.push(hash(content))
    const ga = isGaId(useRuntimeConfig(event).public.gaId)
    setResponseHeader(event, 'Content-Security-Policy', policy(ga, scripts, styles))
  })

  nitro.hooks.hook('render:response', response => {
    if (response.headers) delete response.headers['x-powered-by']
  })
})
