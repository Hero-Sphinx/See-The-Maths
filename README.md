# See the Math

Maths you can see and touch. Short interactive lessons from basic algebra to
calculus (3 minutes or less, one idea per screen), designed with ADHD learners
in mind.

> A learning tool, not a medical or treatment tool. Progress is stored only in
> the learner's own browser (localStorage); nothing is sent to a server.

## How to use

1. **Pick your level** on the home page: Basic algebra, Grade 10, Grade 11,
   Grade 12 / Pre-calculus or Calculus. Not sure? Start with Basic algebra.
   The choice is remembered in your browser.
2. **Press Start on lesson 1.** First comes a 10-second intro: a small
   drawing sketches the idea in three steps. Press "Watch it again" to replay
   it, or "Start the warm-up" to begin. Each lesson takes about 3 minutes and
   shows one step at a time; the bar at the top shows how far you are.
3. **Answer the warm-up.** 2 quick questions. Guessing is fine: they only
   exist so you can see how much you learned.
4. **Move things and watch.** Drag the green dot, slide a slider or press a
   button. If you are not sure what to do, read the line that starts with ↳.
5. **Finish with the final check.** The same 2 questions again; you see your
   score before and after, and the lesson gets a ✓ on your path.

No account. Keyboard works everywhere (Tab, arrow keys on sliders, Enter).
"← All lessons" at the top of any lesson goes back home.

## Lessons

| Level | Lesson | Status |
|---|---|---|
| Basic algebra | Solve for x: keep it balanced | ready |
| Basic algebra | Collect like terms; x on both sides | coming soon |
| Grade 10 | Lines: y = mx + b | ready |
| Grade 10 | Where two lines meet; Quadratics | coming soon |
| Grade 11 | Shift and stretch a graph | ready |
| Grade 11 | Functions; Exponential growth | coming soon |
| Grade 12 / Pre-calculus | Logarithms undo exponents | ready |
| Grade 12 / Pre-calculus | Polynomials; The unit circle | coming soon |
| Calculus | Limits: getting closer | ready |
| Calculus | The derivative is a slope | ready |
| Calculus | The chain rule; Area under a curve | coming soon |

Every ready lesson follows the same shape: picture intro → warm-up quiz →
explore → challenge → final check (same questions) → score before and after.
The intro drawing is plain SVG that draws itself in three beats; with
reduced motion the finished drawing shows at once.

- **Solve for x: keep it balanced.** An equation drawn as a balance scale
  (gold boxes are x, green dots are 1). An unfair move tips it; fair moves on
  both sides solve 2x + 3 = 11, then 3x − 4 = 11, then you check the answer by
  putting it back in. Buttons only; "Start over" if a move makes decimals.
- **Lines: y = mx + b.** Slide b to see where the line crosses the y-axis,
  slide m to see steepness (with a rise-over-run step), then match two dashed
  target lines using both sliders.
- **Shift and stretch a graph.** Sliders for k, h and a move y = x² up,
  sideways (the "x − 3 moves it right" surprise) and stretch it, then you match
  y = 2(x + 1)² − 3 with all three.
- **Logarithms undo exponents.** Press Double to build 2⁵ = 32 as bars, press
  Halve to take 64 back to 1 (log₂ 64 = 6), then triple to 81 and pick log₃ 81.
- **Limits: getting closer** and **The derivative is a slope**: see the lesson
  files; both have slider or button alternatives for every drag.

Home page: level picker, "How to use" steps, a path per level with a ✓ for
finished lessons, and a daily streak. Atkinson Hyperlegible + Shantell Sans,
`prefers-reduced-motion` respected, mobile-first.

## Stack

Next.js 16 (App Router, TypeScript) · React 19 · [Mafs](https://mafs.dev) for
interactive graphs · Vitest + Testing Library.

## Run it

```bash
npm install        # .npmrc sets legacy-peer-deps (eslint 10 peer conflict)
npm run dev        # http://localhost:3000
```

## Checks (same as CI)

```bash
npm run typecheck  # next typegen + tsc --noEmit
npm run lint
npm test           # vitest
npm run build
```

## Project layout

```
src/lib/algebra.ts       pure maths: a·x + b = c, fair moves, formatting, balance tilt
src/lib/lines.ts         pure maths: y = mx + b, formatting, rise over run
src/lib/transform.ts     pure maths: y = a(x − h)² + k, formatting, turning point
src/lib/logs.ts          pure maths: powers, whole-number logs, superscripts
src/lib/calculus.ts      pure maths: secant/derivative/tangent, slope wording
src/lib/limits.ts        pure maths: hole and jump functions, one-sided values, limit verdict
src/lib/progress.ts      localStorage progress + streak (defensive parsing)
src/lib/quiz.ts          question data and scoring
src/lib/lessons.ts       levels and lesson catalogue
src/components/          Quiz, Balance and PowerBars (SVG), CurveGraph, LimitGraph,
                         LineGraph and ParabolaGraph (Mafs), LessonList (level
                         picker + path), HowToUse, LessonTop, LessonIntro + intros
                         (the picture intro for each lesson)
src/app/lessons/...      lesson pages
tests/                   unit + component tests
```

## House rules

- Maths and storage logic live in pure, tested functions in `src/lib/`.
  Components only render and wire them up.
- Any new interaction needs a non-drag alternative (slider or buttons).
- No accounts, no tracking, no server storage of learner data.
- No medical or treatment claims anywhere in the UI or docs.
- CI (typecheck, lint, test, build) must be green before merging.
