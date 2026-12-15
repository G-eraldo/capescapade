// Comparer en centimes pour préserver les égalités, même avec des tarifs décimaux.
export function fareCents(input) {
  const amount = String(input).trim().replace(',', '.')
  if (!/^\d{1,4}(?:\.\d{1,2})?$/.test(amount)) return 0
  return Math.round(Number(amount) * 100)
}

export function compareTrainCard(rides, adults, ticketPrice, cardPrice) {
  const ticket = fareCents(ticketPrice)
  const card = fareCents(cardPrice)
  if (!ticket || !card || !Number.isInteger(rides) || rides < 2 || rides > 6 ||
    !Number.isInteger(adults) || adults < 1 || adults > 10) return null
  const tickets = ticket * rides * adults
  const cards = card * adults
  return {
    tickets: tickets / 100,
    cards: cards / 100,
    saving: Math.abs(tickets - cards) / 100,
    firstCheaperRide: Math.floor(card / ticket) + 1
  }
}
