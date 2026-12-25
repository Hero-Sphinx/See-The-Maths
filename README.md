# See the Math

Maths you can see and touch. Short interactive calculus lessons (3 minutes or
less, one idea per screen), designed with ADHD learners in mind.

> A learning tool, not a medical or treatment tool. Progress is stored only in
> the learner's own browser (localStorage); nothing is sent to a server.

## What's in v1

- **Lesson 1: "The derivative is a slope"** (curve f(x) = x²)
  1. Warm-up quiz (answers are recorded, not revealed)
  2. Drag a point along the curve
  3. Shrink a secant line's gap `h` until it becomes the tangent
  4. Tangent challenges: make the slope 0, then 2
  5. Final check (same questions, instant feedback) → shows warm-up vs final score
- **Lesson 2: "Limits: getting closer"** (f(x) = (x² − 1) ÷ (x − 1), a line with a hole at x = 1)
  1. Warm-up quiz
  2. Slide x onto the hole and see "no value" (0 ÷ 0)
  3. Sneak up with "halfway closer" buttons from the left and the right, and watch f(x) head to 2
  4. Challenge: get f(x) within 0.01 of 2 without standing on x = 1
  5. A jump graph: the two sides head to 2 and 3, so the limit does not exist
  6. Final check → warm-up vs final score
- Home page with lesson cards, completion count and a daily streak
- Every drag interaction has a keyboard/slider alternative
- Atkinson Hyperlegible font, `prefers-reduced-motion` respected, mobile-first

Coming next: the chain rule, area under a curve.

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
src/lib/calculus.ts      pure maths: secant/derivative/tangent, slope wording
src/lib/limits.ts        pure maths: hole and jump functions, one-sided values, limit verdict
src/lib/progress.ts      localStorage progress + streak (defensive parsing)
src/lib/quiz.ts          question data and scoring
src/lib/lessons.ts       lesson catalogue
src/components/          Quiz, CurveGraph and LimitGraph (Mafs), LessonList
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
