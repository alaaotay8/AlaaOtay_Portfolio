/** Parse display figures like "1,325", "−52%", "$0.24", "1 745", "0,24 $" so they can be animated and re-formatted. */
export interface Figure {
  prefix: string
  suffix: string
  target: number
  decimals: number
  group: string
  decimal: string
}

const PATTERN = /^(\D*?)(\d[\d.,\u00a0\u202f ]*\d|\d)(.*)$/s
const DECIMAL_TAIL = /[.,](\d{1,2})$/
const GROUP_CHAR = /[.,\u00a0\u202f ]/

export function parseFigure(raw: string): Figure | null {
  const m = PATTERN.exec(raw)
  if (!m) return null
  const [, prefix, num, suffix] = m
  const tail = DECIMAL_TAIL.exec(num)
  const decimals = tail ? tail[1].length : 0
  const decimal = tail ? num.charAt(num.length - decimals - 1) : '.'
  const intPart = tail ? num.slice(0, num.length - decimals - 1) : num
  const group = GROUP_CHAR.exec(intPart)?.[0] ?? ''
  const digits = num.replace(/\D/g, '')
  const target = decimals ? Number(digits) / 10 ** decimals : Number(digits)
  if (!Number.isFinite(target)) return null
  return { prefix, suffix, target, decimals, group, decimal }
}

export function formatFigure(n: number, f: Figure): string {
  const [int, frac] = n.toFixed(f.decimals).split('.')
  const grouped = f.group ? int.replace(/\B(?=(\d{3})+(?!\d))/g, f.group) : int
  return `${f.prefix}${grouped}${frac ? f.decimal + frac : ''}${f.suffix}`
}

/** True for single figures worth counting up; false for zero, ranges ("1–3 min") and transitions ("4 → 2"). */
export function isAnimatable(raw: string): boolean {
  const f = parseFigure(raw)
  if (!f || f.target === 0) return false
  return !/\d/.test(f.suffix)
}
