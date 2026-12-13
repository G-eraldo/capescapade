export function isGaId(value) {
  return typeof value === 'string' && /^G-[A-Z0-9]{4,20}$/.test(value.trim())
}
