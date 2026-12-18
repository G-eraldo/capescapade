export function matchGuides(items, query) {
  const clean = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const words = clean(query).split(' ')
  return items.filter(g => {
    const terms = clean([g.category, g.title, g.place, g.country, g.summary, g.tags].join(' '))
    return words.every(word => terms.includes(word))
  })
}

export function euros(amount) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 }).format(amount)
}
