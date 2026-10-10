/** Indian mobile number field: digits only, max 10 (no +91 in input). */
export function digitsOnlyMax10(value) {
  return String(value ?? '')
    .replace(/\D/g, '')
    .slice(0, 10)
}
