/** Ethiopian mobile: 9 digits after country code, typically 9XX XXX XXX. */
const ET_MOBILE_REGEX = /^9\d{8}$/

export function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

/** National digits only (max 9). Strips +251, leading zeros, keeps user digits. */
export function sanitizeEthiopiaNational(raw: string) {
  let d = digitsOnly(raw)
  if (d.startsWith('251')) d = d.slice(3)
  while (d.startsWith('0')) d = d.slice(1)
  return d.slice(0, 9)
}

export function toE164Ethiopia(nationalDigits: string) {
  if (!ET_MOBILE_REGEX.test(nationalDigits)) return null
  return `+251${nationalDigits}`
}

export function formatNationalForDisplay(nationalDigits: string) {
  if (!nationalDigits) return ''
  const a = nationalDigits.slice(0, 2)
  const b = nationalDigits.slice(2, 5)
  const c = nationalDigits.slice(5, 9)
  return [a, b, c].filter(Boolean).join(' ')
}

export function isValidEthiopiaMobile(nationalDigits: string) {
  return ET_MOBILE_REGEX.test(nationalDigits)
}
