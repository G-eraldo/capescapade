import { CONSENT_KEY, isGaId, readConsent, writeConsent } from '~/utils/consent.js'

export function useAnalyticsConsent() {
  const enabled = isGaId(useRuntimeConfig().public.gaId)
  const choice = useState('analytics-consent', () => null)
  const bannerOpen = useState('analytics-consent-banner', () => false)

  function load() {
    if (!enabled) return null
    let stored = null
    try { stored = readConsent(localStorage.getItem(CONSENT_KEY)) } catch {}
    choice.value = stored
    bannerOpen.value = !stored
    return stored
  }

  function save(value) {
    const previous = choice.value
    choice.value = value
    bannerOpen.value = false
    try { localStorage.setItem(CONSENT_KEY, writeConsent(value)) } catch {}
    if (value === 'refused' && previous !== 'refused') revoke()
  }

  function revoke() {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    const host = location.hostname
    const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')]
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim()
      if (name !== '_ga' && !name.startsWith('_ga_')) continue
      for (const domain of domains) {
        document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '')
      }
    }
    if (window.__capescapadeGaLoaded) location.reload()
  }

  return {
    enabled,
    choice,
    bannerOpen,
    load,
    accept: () => save('accepted'),
    refuse: () => save('refused'),
    reopen: () => { if (enabled) bannerOpen.value = true }
  }
}
