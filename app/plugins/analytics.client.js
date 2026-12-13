import { CONSENT_KEY, isGaId, readConsent } from '~/utils/consent.js'

export default defineNuxtPlugin(() => {
  const id = String(useRuntimeConfig().public.gaId || '').trim()
  if (!isGaId(id)) return
  const consent = useAnalyticsConsent()
  // Le flux GA4 mesure les changements d’historique et les clics sortants.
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
      cookie_expires: 60 * 60 * 24 * 390,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)
    document.head.appendChild(script)
  }

  if (consent.load() === 'accepted') loadGa4()

  watch(consent.choice, (value) => { if (value === 'accepted') loadGa4() })

  window.addEventListener('storage', (event) => {
    if (event.key !== CONSENT_KEY && event.key !== null) return
    const value = readConsent(event.newValue)
    if (value !== 'accepted' && window.__capescapadeGaLoaded) {
      location.reload()
      return
    }
    consent.choice.value = value
    consent.bannerOpen.value = !value
  })
})
