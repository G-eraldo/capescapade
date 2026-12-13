import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CONSENT_MAX_AGE, isGaId, readConsent, writeConsent } from '../app/utils/consent.js'

test('Le choix de mesure d’audience est relu tant qu’il n’a pas expiré', () => {
  const now = Date.UTC(2026, 11, 13)
  assert.equal(readConsent(writeConsent('accepted', now), now), 'accepted')
  assert.equal(readConsent(writeConsent('refused', now - CONSENT_MAX_AGE + 1000), now), 'refused')
  assert.equal(readConsent(writeConsent('accepted', now - CONSENT_MAX_AGE - 1000), now), null)
})
test('Un choix absent, inconnu ou corrompu redemande le consentement', () => {
  for (const raw of [null, '', '{', '"accepted"', JSON.stringify({ choice: 'oui', at: 1 }), JSON.stringify({ choice: 'accepted' })]) {
    assert.equal(readConsent(raw), null)
  }
  assert.equal(readConsent(writeConsent('accepted', Date.now() + 60000)), null)
})
test('Seul un identifiant de mesure GA4 valide active la mesure d’audience', () => {
  assert.ok(isGaId('G-ABC123XYZ9'))
  for (const value of [undefined, null, '', '   ', 'UA-12345-1', 'GTM-ABC123', 'G-', 'G-abc123', 'G-ABC123"><script>']) {
    assert.equal(isGaId(value), false)
  }
})
