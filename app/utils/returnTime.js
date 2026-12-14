// Les heures et les durées sont celles d’une même journée, à l’heure du bord.
export function returnTime(boarding, travel, transfer, margin) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(boarding)) return null
  if (![travel, transfer, margin].every(value => Number.isInteger(value) && value >= 0 && value < 1440)) return null
  const [hours, minutes] = boarding.split(':').map(Number)
  const departure = hours * 60 + minutes - travel - transfer - margin
  if (departure < 0) return null
  return Math.floor(departure / 60) + ' h ' + String(departure % 60).padStart(2, '0')
}
