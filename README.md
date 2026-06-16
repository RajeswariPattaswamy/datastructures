# HashLab 🧪

An interactive web app to **truly master hashing & hash tables** — built from the CS3345 (Data Structures & Algorithm Analysis) Lecture 14 notes on Hashing.

Clean, minimalist, Gen Z–targeted design: big type, soft cards, subtle motion, dark by default.

## What's inside

A 7-step learning flow that maps 1:1 to the lecture:

1. **The Why** — search speed: O(n) → O(log n) → O(1), with an interactive comparison
2. **Direct Access** — the naive "key = index" idea and its two problems
3. **What is Hashing** — pre-hash → integer → hash fn → slot, with a live key→slot demo
4. **Dictionary ADT** — insert / delete / search + real-world uses
5. **Good Hash Functions** — simple uniform hashing & the properties checklist
6. **The Lab** — the centerpiece **Hash Table Visualizer**: insert keys, pick a method
   (division / multiplication / universal), resize the table, and watch collisions chain
7. **Quiz** — 10 checks drawn straight from the lecture, with explanations + scoring

Progress is tracked locally so a student can pick up where they left off.

## Tech

- Vite + React + TypeScript
- Tailwind CSS
- Framer Motion for animation

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint
```

## The math (from the lecture)

- **Division:** `h(k) = k mod m` — pick `m` prime, not near a power of 2/10
- **Multiplication:** `h(k) = ⌊m · ((k·A) mod 1)⌋`
- **Universal:** `h(k) = ((a·k + b) mod p) mod m`, with `p` prime > |U|

All implemented in [`src/lib/hashing.ts`](src/lib/hashing.ts).
