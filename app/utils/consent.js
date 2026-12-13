export const CONSENT_KEY = 'capescapade-consentement-mesure'
export const CONSENT_MAX_AGE = 1000 * 60 * 60 * 24 * 182

export function isGaId(value) {
  return typeof value === 'string' && /^G-[A-Z0-9]{4,20}$/.test(value.trim())
}

export function readConsent(raw, now = Date.now()) {
  try {
    const value = JSON.parse(raw)
    if (!['accepted', 'refused'].includes(value?.choice)) return null
    if (!Number.isFinite(value.at) || value.at > now || now - value.at > CONSENT_MAX_AGE) return null
    return value.choice
  } catch {
    return null
  }
}

export function writeConsent(choice, now = Date.now()) {
  return JSON.stringify({ choice, at: now })
}
