import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [{ rel: 'icon', href: '/embleme.svg', type: 'image/svg+xml' }],
      meta: [
        { name: 'theme-color', content: '#183347' },
        { name: 'google-site-verification', content: '5H_NRK764N0AeBzyBFS0xP_4OzEnOaLZGAypmJTZcX8' }
      ],
      script: [
        { src: 'https://www.googletagmanager.com/gtag/js?id=G-63GPV95D24', async: true },
        { innerHTML: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-63GPV95D24');" }
      ]
    }
  },
  nitro: { prerender: { routes: ['/sitemap.xml', '/robots.txt'] } }
})
