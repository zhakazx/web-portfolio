export function skpClamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

export function skpSimulated(t: number) {
  const k = skpClamp01(t)
  if (k >= 1) return 100
  const ease = 1 - Math.pow(1 - k, 2.4)
  const stall = 0.035 * Math.sin(k * Math.PI * 3) * Math.sin(k * Math.PI)
  return Math.max(0, Math.min(100, (ease * 0.82 + k * 0.18 - stall) * 100))
}

export function skpPad(pct: number) {
  const n = Math.max(0, Math.min(100, Math.floor(pct)))
  return (n < 10 ? '00' : n < 100 ? '0' : '') + n
}

export function skpVersion(pct: number, release: string) {
  if (pct >= 100) return release
  return '0.' + Math.max(0, Math.min(9, Math.floor(pct / 10)))
}

export function skpSplit(word: string) {
  const w = Array.from(word.replace(/\s+/g, ''))
  return {
    pixel: (w[0] || 'P').toUpperCase(),
    sup: w[1] || '',
    mono: w.slice(2, 4).join(''),
    script: w.slice(4).join(''),
  }
}

const SKP_FONT: { [ch: string]: string } = {
  A: '01110100011000111111100011000110001',
  B: '11110100011000111110100011000111110',
  C: '01110100011000010000100001000101110',
  D: '11110100011000110001100011000111110',
  E: '11111100001000011110100001000011111',
  F: '11111100001000011110100001000010000',
  G: '01111100001000010011100011000101111',
  H: '10001100011000111111100011000110001',
  I: '01110001000010000100001000010001110',
  J: '00111000100001000010000101001001100',
  K: '10001100101010011000101001001010001',
  L: '10000100001000010000100001000011111',
  M: '10001110111010110101100011000110001',
  N: '10001100011100110101100111000110001',
  O: '01110100011000110001100011000101110',
  P: '11110100011000111110100001000010000',
  Q: '01110100011000110001101011001001101',
  R: '11110100011000111110101001001010001',
  S: '01111100001000001110000010000111110',
  T: '11111001000010000100001000010000100',
  U: '10001100011000110001100011000101110',
  V: '10001100011000110001100010101000100',
  W: '10001100011000110101101011010101010',
  X: '10001100010101000100010101000110001',
  Y: '10001100010101000100001000010000100',
  Z: '11111000010001000100010001000011111',
  '0': '01110100011001110101110011000101110',
  '1': '00100011000010000100001000010001110',
  '2': '01110100010000100010001000100011111',
  '3': '11110000010000101110000010000111110',
  '4': '00010001100101010010111110001000010',
  '5': '11111100001111000001000011000101110',
  '6': '00110010001000011110100011000101110',
  '7': '11111000010001000100010000100001000',
  '8': '01110100011000101110100011000101110',
  '9': '01110100011000101111000010001001100',
}

export function skpGlyph(ch: string) {
  const bits =
    SKP_FONT[ch.toUpperCase()] || '11111111111111111111111111111111111'
  const rows: Array<string> = []
  for (let r = 0; r < 7; r++) {
    const row = bits.slice(r * 5, r * 5 + 5) + '0'
    let out = ''
    for (let c = 0; c < 6; c++)
      out += row[c] === '1' || (c > 0 && row[c - 1] === '1') ? '1' : '0'
    rows.push(out)
  }
  return rows
}

export function skpRand(seed: number) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function skpPixels(rows: Array<string>, from: number, to: number) {
  const rand = skpRand(7)
  const cells: Array<{ col: number; row: number; at: number }> = []
  rows.forEach((line, row) => {
    for (let col = 0; col < line.length; col++)
      if (line[col] === '1')
        cells.push({ col, row, at: row + col * 0.12 + rand() * 1.4 })
  })
  const order = cells.slice().sort((a, b) => a.at - b.at)
  const n = order.length
  order.forEach((c, i) => {
    c.at = n <= 1 ? from : from + ((to - from) * i) / (n - 1)
  })
  return cells
}

export function skpFit(w: number, h: number) {
  if (!(w > 0) || !(h > 0)) return 1
  return Math.max(0.3, Math.min(1.7, w / 820, h / 590))
}

export function skpZoomMax(w: number, h: number, s: number, r: number) {
  const half = Math.sqrt(w * w + h * h) / 2
  return Math.max(1, (half * 1.08) / (r * Math.max(0.01, s)))
}

export function skpToKey(
  px: number,
  py: number,
  x: number,
  y: number,
  r: number,
  s: number,
  tipX: number,
  tipY: number,
) {
  const a = (r * Math.PI) / 180
  const dx = (px - x) / s
  const dy = (py - y) / s
  return {
    x: tipX + dx * Math.cos(a) + dy * Math.sin(a),
    y: tipY - dx * Math.sin(a) + dy * Math.cos(a),
  }
}

export function skpHole(g: number) {
  const cx = 520
  const cy = 354
  const r = 11 + g
  const hx = 6.5 + g * 0.6
  const hy = cy + Math.sqrt(r * r - hx * hx)
  const bx = 9 + g
  const by = 386 + g
  const f = (n: number) => +n.toFixed(2)
  return (
    'M' +
    cx +
    ' ' +
    f(cy - r) +
    ' A' +
    f(r) +
    ' ' +
    f(r) +
    ' 0 0 1 ' +
    f(cx + hx) +
    ' ' +
    f(hy) +
    ' L' +
    f(cx + bx) +
    ' ' +
    by +
    ' H' +
    f(cx - bx) +
    ' L' +
    f(cx - hx) +
    ' ' +
    f(hy) +
    ' A' +
    f(r) +
    ' ' +
    f(r) +
    ' 0 0 1 ' +
    cx +
    ' ' +
    f(cy - r) +
    ' Z'
  )
}

export function skpEase(t: number) {
  const k = skpClamp01(t)
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2
}

/** Longer tags are set smaller so they stay inside the pill. */
export function skpTagSize(tag: string) {
  return Math.min(40, 310 / tag.length)
}

/** Pixel lettering as one SVG path, centred on (cx, cy). */
export function pixelPath(text: string, cell: number, cx: number, cy: number) {
  const width = text.length * 7 - 1
  let d = ''
  Array.from(text).forEach((char, i) => {
    skpGlyph(char).forEach((row, y) => {
      Array.from(row).forEach((bit, x) => {
        if (bit !== '1') return
        const left = cx + (i * 7 + x - width / 2) * cell
        const top = cy + (y - 3.5) * cell
        const size = cell + 0.3
        d += `M${left.toFixed(2)} ${top.toFixed(2)}h${size}v${size}h-${size}z`
      })
    })
  })
  return d
}
