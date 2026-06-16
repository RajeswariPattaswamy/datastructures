// Lecture-derived content + quiz bank (CS3345 L14 — Hashing).

export interface Section {
  id: string
  label: string
  emoji: string
}

export const SECTIONS: Section[] = [
  { id: 'why', label: 'The Why', emoji: '⚡' },
  { id: 'direct', label: 'Direct Access', emoji: '📇' },
  { id: 'what', label: 'What is Hashing', emoji: '🔪' },
  { id: 'dict', label: 'Dictionary ADT', emoji: '📚' },
  { id: 'good', label: 'Good Hash Fn', emoji: '✨' },
  { id: 'lab', label: 'The Lab', emoji: '🧪' },
  { id: 'quiz', label: 'Quiz', emoji: '🎯' },
]

export interface QuizQuestion {
  q: string
  options: string[]
  answer: number
  explain: string
}

export const QUIZ: QuizQuestion[] = [
  {
    q: 'What search time does a hash table aim for in the average case?',
    options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
    answer: 2,
    explain: 'The whole point of hashing is to map a key straight to an index, giving expected O(1) lookups.',
  },
  {
    q: 'A direct-access table (key = index) has two problems. Which pair is correct?',
    options: [
      'Slow search & hard to code',
      'Keys may not be non-negative integers & huge wasted memory',
      'Collisions & overflow',
      'No deletion & no insertion',
    ],
    answer: 1,
    explain: 'Keys aren\u2019t always non-negative ints (fixed by pre-hashing) and the array would be enormous (fixed by hashing down to size m).',
  },
  {
    q: 'Pre-hashing is responsible for...',
    options: [
      'Shrinking the table to size m',
      'Mapping any key into a non-negative integer',
      'Resolving collisions',
      'Choosing a prime table size',
    ],
    answer: 1,
    explain: 'Pre-hashing turns arbitrary keys (strings, objects) into non-negative integers. Hashing then compresses them into [0, m).',
  },
  {
    q: 'In the division method h(k) = k mod m, what value of m is recommended?',
    options: [
      'A power of 2',
      'A power of 10',
      'A prime not too close to a power of 2',
      'Any even number',
    ],
    answer: 2,
    explain: 'A prime not near a power of 2/10 spreads keys evenly and avoids patterns in the keys.',
  },
  {
    q: 'Why is m = a power of 2 a bad choice for the division method?',
    options: [
      'It is too large',
      'h(k) only depends on the lowest bits of k',
      'mod is undefined for powers of 2',
      'It causes integer overflow',
    ],
    answer: 1,
    explain: 'If m = 2^p, k mod m is just the least-significant p bits of k — the rest of the key is ignored.',
  },
  {
    q: 'The "simple uniform hashing" assumption means...',
    options: [
      'Every key maps to the same slot',
      'Each key is equally likely to land in any slot',
      'Keys are sorted before hashing',
      'The table never resizes',
    ],
    answer: 1,
    explain: 'A good hash function approximates a random function: every output index is equally likely for any input.',
  },
  {
    q: 'Universal hashing uses h(k) = ((a·k + b) mod p) mod m. What is p?',
    options: [
      'The table size',
      'A random small constant',
      'A prime larger than the key universe |U|',
      'Always equal to m',
    ],
    answer: 2,
    explain: 'p is a prime greater than the size of the key universe; a, b are random in {0..p-1}.',
  },
  {
    q: 'For the example m=6, p=17, a=3, b=4, what is h(8)?',
    options: ['2', '4', '5', '0'],
    answer: 2,
    explain: '(3·8+4)=28; 28 mod 17 = 11; 11 mod 6 = 5.',
  },
  {
    q: 'A dictionary ADT supports which core operations?',
    options: [
      'push, pop, peek',
      'insert, delete, search',
      'enqueue, dequeue',
      'sort, merge, split',
    ],
    answer: 1,
    explain: 'A dictionary stores keyed items with insert, delete, and membership/search.',
  },
  {
    q: 'Why does universal hashing pick the function at random at runtime?',
    options: [
      'To make code shorter',
      'So no fixed set of keys can be adversarial and cause worst-case collisions',
      'To avoid using prime numbers',
      'To guarantee zero collisions',
    ],
    answer: 1,
    explain: 'Real keys aren\u2019t random. Randomizing the function makes collisions unlikely regardless of the input keys.',
  },
]
