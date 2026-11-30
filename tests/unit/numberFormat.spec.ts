import { describe, it, expect } from 'vitest'
import { parseFigure, formatFigure } from '@/lib/figure'

describe('parseFigure', () => {
  it.each([
    ['1,325', 1325, '', ''],
    ['−52%', 52, '−', '%'],
    ['$0.24', 0.24, '$', ''],
    ['1 745', 1745, '', ''],
    ['0,24 $', 0.24, '', ' $'],
    ['115×', 115, '', '×'],
    ['14 h', 14, '', ' h'],
    ['~300', 300, '~', ''],
    ['16,983', 16983, '', '']
  ])('%s → %d', (raw, target, prefix, suffix) => {
    const p = parseFigure(raw)
    expect(p?.target).toBeCloseTo(target)
    expect(p?.prefix).toBe(prefix)
    expect(p?.suffix).toBe(suffix)
  })

  it('returns null without digits', () => {
    expect(parseFigure('n/a')).toBeNull()
  })
})

describe('formatFigure', () => {
  it.each(['1,325', '−52%', '$0.24', '1 745', '0,24 $', '115×', '16,983', '3,8 min'])(
    'round-trips %s at its target value',
    (raw) => {
      const p = parseFigure(raw)
      expect(p).not.toBeNull()
      if (p) expect(formatFigure(p.target, p)).toBe(raw)
    }
  )

  it('formats intermediate values with the same separators', () => {
    const p = parseFigure('1,325')
    if (p) expect(formatFigure(1000, p)).toBe('1,000')
  })
})

describe('isAnimatable', () => {
  it.each([
    ['1,325', true],
    ['−52%', true],
    ['0', false],
    ['1–3 min', false],
    ['4 → 2', false],
    ['n/a', false]
  ])('%s → %s', async (raw, expected) => {
    const { isAnimatable } = await import('@/lib/figure')
    expect(isAnimatable(raw)).toBe(expected)
  })
})
