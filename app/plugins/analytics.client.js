import { CONSENT_KEY, isGaId, readConsent } from '~/utils/consent.js'

export default defineNuxtPlugin((nuxtApp) => {
  const id = String(useRuntimeConfig().public.gaId || '').trim()
  if (!isGaId(id)) return
  const consent = useAnalyticsConsent()
  const router = useRouter()

  function pageView() {
    if (!window.__capescapadeGaLoaded) return
    window.gtag('event', 'page_view', {
      page_location: location.href,
      page_path: location.pathname,
      page_title: document.title
    })
  }

  function loadGa4() {
    if (window.__capescapadeGaLoaded) return
    window.__capescapadeGaLoaded = true
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() { window.dataLayer.push(arguments) }
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    })
    window.gtag('js', new Date())
    window.gtag('config', id, {
      send_page_view: false,
      cookie_expires: 60 * 60 * 24 * 390,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)
    document.head.appendChild(script)
    pageView()
  }

  if (consent.load() === 'accepted') loadGa4()

  watch(consent.choice, (value) => { if (value === 'accepted') loadGa4() })

  let pending = false
  router.afterEach((to, from) => {
    if (to.path !== from.path) pending = true
  })
  nuxtApp.hook('page:finish', () => {
    if (!pending) return
    pending = false
    nextTick(pageView)
  })

  window.addEventListener('storage', (event) => {
    if (event.key !== CONSENT_KEY) return
    const value = readConsent(event.newValue)
    if (value === 'refused' && window.__capescapadeGaLoaded) location.reload()
    consent.choice.value = value
    consent.bannerOpen.value = !value
  })
})
