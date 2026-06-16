// Core hashing math for HashLab.
// Mirrors the methods covered in CS3345 Lecture 14.

export type Method = 'division' | 'multiplication' | 'universal'

export interface UniversalParams {
  a: number
  b: number
  p: number
}

/** Division method: h(k) = k mod m */
export function divisionHash(key: number, m: number): number {
  return ((key % m) + m) % m
}

/**
 * Multiplication method (Knuth-style fixed point):
 * h(k) = floor(m * ((k * A) mod 1)), with A the fractional knob (0..1).
 */
export function multiplicationHash(key: number, m: number, A: number): number {
  const frac = (key * A) % 1
  const safeFrac = frac < 0 ? frac + 1 : frac
  return Math.floor(m * safeFrac)
}

/** Universal hashing: h(k) = ((a*k + b) mod p) mod m */
export function universalHash(key: number, m: number, params: UniversalParams): number {
  const { a, b, p } = params
  const inner = (a * key + b) % p
  return (((inner % m) + m) % m)
}

export function hash(
  key: number,
  m: number,
  method: Method,
  opts: { A?: number; universal?: UniversalParams },
): number {
  switch (method) {
    case 'division':
      return divisionHash(key, m)
    case 'multiplication':
      return multiplicationHash(key, m, opts.A ?? 0.6180339887)
    case 'universal':
      return universalHash(key, m, opts.universal ?? { a: 3, b: 4, p: 17 })
  }
}

/** Step strings for showing the math behind a single hash. */
export function explainHash(
  key: number,
  m: number,
  method: Method,
  opts: { A?: number; universal?: UniversalParams },
): string[] {
  switch (method) {
    case 'division':
      return [`h(${key}) = ${key} mod ${m}`, `= ${divisionHash(key, m)}`]
    case 'multiplication': {
      const A = opts.A ?? 0.6180339887
      const frac = (key * A) % 1
      const safeFrac = frac < 0 ? frac + 1 : frac
      return [
        `h(${key}) = ⌊m · ((k · A) mod 1)⌋`,
        `k·A = ${(key * A).toFixed(4)}`,
        `frac = ${safeFrac.toFixed(4)}`,
        `⌊${m} · ${safeFrac.toFixed(4)}⌋ = ${multiplicationHash(key, m, A)}`,
      ]
    }
    case 'universal': {
      const { a, b, p } = opts.universal ?? { a: 3, b: 4, p: 17 }
      const inner = (a * key + b) % p
      return [
        `h(${key}) = ((a·k + b) mod p) mod m`,
        `= ((${a}·${key} + ${b}) mod ${p}) mod ${m}`,
        `= (${a * key + b} mod ${p}) mod ${m}`,
        `= ${inner} mod ${m} = ${universalHash(key, m, { a, b, p })}`,
      ]
    }
  }
}

export function isPrime(n: number): boolean {
  if (n < 2) return false
  if (n % 2 === 0) return n === 2
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false
  }
  return true
}

export function isPowerOfTwo(n: number): boolean {
  return n > 0 && (n & (n - 1)) === 0
}

/** "Quality" hint for a table size m used with the division method. */
export function divisionSizeHint(m: number): { tone: 'good' | 'warn' | 'bad'; text: string } {
  if (isPowerOfTwo(m)) {
    return { tone: 'bad', text: 'Power of 2 — only uses the low bits of each key. Lots of collisions.' }
  }
  if (m % 10 === 0) {
    return { tone: 'bad', text: 'Power/multiple of 10 — biased toward decimal patterns in keys.' }
  }
  if (isPrime(m)) {
    return { tone: 'good', text: 'Prime — spreads keys evenly. Exactly what the lecture recommends.' }
  }
  return { tone: 'warn', text: 'Not prime — okay, but a prime not near a power of 2 is safer.' }
}

/** Turn a string key into a non-negative integer (pre-hashing demo). */
export function preHash(input: string): number {
  // Polynomial rolling hash (Horner's rule) over char codes — like the lecture's note.
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0
  }
  return h
}

export interface Slot {
  index: number
  keys: number[]
}

export function buildTable(keys: number[], m: number, hashFn: (k: number) => number): Slot[] {
  const slots: Slot[] = Array.from({ length: m }, (_, index) => ({ index, keys: [] }))
  for (const k of keys) {
    const idx = hashFn(k)
    if (slots[idx]) slots[idx].keys.push(k)
  }
  return slots
}

export interface LoadStats {
  used: number
  collisions: number
  maxChain: number
  loadFactor: number
}

export function tableStats(slots: Slot[], totalKeys: number): LoadStats {
  let used = 0
  let collisions = 0
  let maxChain = 0
  for (const s of slots) {
    if (s.keys.length > 0) used++
    if (s.keys.length > 1) collisions += s.keys.length - 1
    if (s.keys.length > maxChain) maxChain = s.keys.length
  }
  return {
    used,
    collisions,
    maxChain,
    loadFactor: slots.length ? totalKeys / slots.length : 0,
  }
}
