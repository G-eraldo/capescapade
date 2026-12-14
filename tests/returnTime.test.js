import { test } from 'node:test'
import assert from 'node:assert/strict'
import { returnTime } from '../app/utils/returnTime.js'

test('Le retour inclut le transfert au navire et la marge sans décalage horaire', () => {
  assert.equal(returnTime('18:00', 75, 30, 45), '15 h 30')
  assert.equal(returnTime('17:05', 60, 30, 30), '15 h 05')
  assert.equal(returnTime('00:10', 10, 0, 0), '0 h 00')
})

test('Une saisie incomplète ou un départ la veille ne donne pas une heure trompeuse', () => {
  for (const time of ['', '24:00', '10:60', '00:01']) assert.equal(returnTime(time, 2, 0, 0), null)
  for (const duration of [null, '', NaN, -5, 1.5, 1440]) assert.equal(returnTime('12:00', 20, duration, 5), null)
})
