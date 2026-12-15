import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compareTrainCard } from '../app/utils/trainCard.js'

test('Deux ou trois villages en tranche B changent le choix pour deux adultes', () => {
  assert.deepEqual(compareTrainCard(3, 2, '8', '29,50'), {
    tickets: 48, cards: 59, saving: 11, firstCheaperRide: 4
  })
  assert.deepEqual(compareTrainCard(4, 2, '8.00', '29.5'), {
    tickets: 64, cards: 59, saving: 5, firstCheaperRide: 4
  })
  assert.equal(compareTrainCard(4, 1, 5, 22).firstCheaperRide, 5)
  assert.equal(compareTrainCard(4, 1, 10, 35).saving, 5)
})

test('Une égalité au centime ne constitue pas encore une économie', () => {
  assert.deepEqual(compareTrainCard(3, 3, '3,10', '9,30'), {
    tickets: 27.9, cards: 27.9, saving: 0, firstCheaperRide: 4
  })
})

test('Un montant incomplet ou des voyageurs hors limites suspendent la comparaison', () => {
  for (const invalid of ['', ' ', '8,', '0', '-1', '8.001', '5 €', '1e2', NaN]) {
    assert.equal(compareTrainCard(3, 2, invalid, 22), null)
    assert.equal(compareTrainCard(3, 2, 5, invalid), null)
  }
  for (const [rides, adults] of [[1, 2], [7, 2], [3, 0], [3, 11], [3.5, 2], [3, 2.5]]) {
    assert.equal(compareTrainCard(rides, adults, 5, 22), null)
  }
})
