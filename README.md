# See the Math

Maths you can see and touch. Short interactive lessons from Kindergarten counting
to calculus (3 minutes or less, one idea per screen), designed with ADHD learners
in mind.

> A learning tool, not a medical or treatment tool. Progress is stored only in
> the learner's own browser (localStorage); nothing is sent to a server.

## How to use

1. **Pick your level** on the home page: Kindergarten to Grade 12, or
   Calculus, grouped as Early years, Grades 3 to 5, Grades 6 to 8 and High
   school. Not sure? Pick your grade, or one below it to warm up.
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

All 45 lessons are ready. From Grade 6 up, each level links to a free OpenStax
textbook that covers the same topics (OpenStax has none for K to Grade 5).

| Level | Lessons, in order | Free textbook |
|---|---|---|
| Kindergarten | Count to 10; More or fewer; Write 1 to 5; Write 6 to 10 | none |
| Grade 1 | Adding within 10; Take away | none |
| Grade 2 | Tens and ones; Skip counting | none |
| Grade 3 | Multiply with arrays; Fractions: equal parts | none |
| Grade 4 | Equal fractions; Area and perimeter | none |
| Grade 5 | Tenths and hundredths; Volume with cubes | none |
| Grade 6 | Ratios; Below zero | Prealgebra 2e |
| Grade 7 | Adding integers; Percent | Prealgebra 2e |
| Grade 8 | Pattern rules; Exponents | Prealgebra 2e |
| Basic algebra (Grade 9) | Solve for x: keep it balanced; Collect like terms; x on both sides | Elementary Algebra 2e |
| Grade 10 | Lines: y = mx + b; Where two lines meet; Pythagoras; SOH CAH TOA; Quadratics: the shape of x²; Factoring as a rectangle | Intermediate Algebra 2e |
| Grade 11 | What is a function?; Shift and stretch a graph; Exponential growth; Sequences and series; Sine waves | Algebra and Trigonometry 2e |
| Grade 12 / Pre-calculus | Polynomials: ends and turns; Rational functions; Logarithms undo exponents; The unit circle; Vectors | Precalculus 2e |
| Calculus | Limits: getting closer; The derivative is a slope; The chain rule; Optimisation; Related rates; Area under a curve | Calculus Volume 1 |

The grade labels roughly follow the Ontario curriculum (K to Grade 8, then
MPM2D, MCR3U, MHF4U, MCV4U); they have not been checked line by line against
it.

Every lesson follows the same shape: picture intro → warm-up quiz → explore →
challenge → final check (same questions) → score before and after.

**Picture intros.** Each lesson opens with "The idea in 10 seconds": a line
saying where you meet the idea in real life, then a small SVG drawing that
draws itself in three beats, each with one line of text. Tap any beat to see
that part again. With reduced motion the finished drawing shows at once.

**Read it to me.** Every intro and every lesson step has a "Read this step
to me" button. It uses the browser's own voice (Web Speech API), so nothing is
sent to a server, and maths is read as words ("x squared minus 4"). The button
is hidden in browsers without speech support.

**Objects that carry numbers.** In the early lessons the counters are small
drawings (apples, pears, cookies, stars, fish, balls, ducks, balloons) instead
of plain dots. While a child builds a group, each object shows a number tag
(1, 2, 3 …), so every thing is counted exactly once and the last tag says how
many. On "how many?" questions the tags are hidden so they don't give the
answer away.

**Writing numbers (Kindergarten).** "Write 1 to 5" and "Write 6 to 10" give a
handwriting pad for each number: a big dotted digit on handwriting lines, a
pulsing green start dot numbered in stroke order, and the traced part turning
green. It follows the finger, mouse or pen (pointer events), only counts the
path in the right order and direction, and forgives a wobbly line. "Show me
how" plays the number being written; "I wrote it on paper" is the no-drag way
through. When a number is done, that many objects appear, each with its tag.

**Focus helper (opt-in, uses the camera).** A "Focus helper" button sits
next to Read it to me in every lesson. After the learner reads a short
consent panel and presses "Turn on the camera", the browser's front camera
feeds Google MediaPipe Face Landmarker, running entirely in the page. A head
pose (left/right and up/down) is compared with the learner's own starting pose
from the first two seconds. After about 10 seconds of looking away a gentle
"Still with me?" card appears with a soft two-note chime and an "I'm here"
button; at 20 seconds a second, kinder reminder follows. Short glances and
looking down at paper are allowed.

The phone check is an early test and is off by default. The learner switches
it on with "Phone check (early test)" in the status bar; only then is its model
downloaded. A second on-device model (MediaPipe Object
Detector, EfficientDet-Lite2 int8, allowed to find only "cell phone") checks
once a second. Because detectors flicker, it keeps an evidence count rather
than needing an unbroken run: a phone seen in about 3 checks brings up "Phone
out?", and it clears a few seconds after the phone is put away. On 15 test
photos (9 with a phone, 6 without) Lite2 at 640×480 found 7 of 9 phones where
the smaller Lite0 found 4, with one false alarm on a camera held up. Phones
seen edge-on or from far away can still be missed. The
chime is made with the Web Audio API (no sound file) and can be muted with
"Sound on/off"; the choice is kept for the tab.

- The video never leaves the device: no frames are recorded, stored or sent.
  Only the on/off, sound and phone-check choices are kept, in sessionStorage, for that tab.
- The MediaPipe runtime is self-hosted from `/mediapipe` (copied from
  `node_modules` by `scripts/copy-mediapipe.mjs` before `dev` and `build`).
  The face model (3.7 MB) and, only when the phone check is on, the object
  model (7.5 MB) are downloaded from Google's public model storage.
- Thresholds live in `FOCUS_CONFIG` and `PHONE_CONFIG` in `src/lib/focus.ts` and still need
  tuning on real webcams and phones.
- It is a reminder, not a test, and not a medical or attention-measuring tool.

**Site intro.** The home page opens with a 3-second moment: a curve draws
itself, a gold dot rides it, and the name writes itself in. It plays once per
tab, has a Skip button, and is never shown with reduced motion.

- **Solve for x: keep it balanced.** An equation drawn as a balance scale
  (gold boxes are x, green dots are 1). An unfair move tips it; fair moves on
  both sides solve 2x + 3 = 11, then 3x − 4 = 11, then you check the answer.
- **Collect like terms.** Tiles for 2x + 3 + x + 1 slide into piles (3x + 4);
  then you count the tiles of x + 5 + 3x + 2 with + and − buttons.
- **x on both sides.** The balance with x boxes on both pans: 3x + 2 = x + 8,
  then 4x − 3 = x + 9, with fair-move buttons and Start over.
- **Lines: y = mx + b.** Slide b, slide m (with a rise-over-run step), then
  match two dashed target lines.
- **Where two lines meet.** Slide x until both lines give the same y, then
  move one line so they meet at x = 2.
- **Quadratics.** Visit x = −3 to 3 to plot y = x², find the vertex of
  y = x² − 4x + 3, then find both zeros.
- **What is a function?** Drop numbers into a "× 2, then + 1" machine, then
  spot the card where one input has two outputs.
- **Shift and stretch a graph.** k, h and a move and stretch y = x²; match
  y = 2(x + 1)² − 3.
- **Exponential growth.** A day-by-day race between + 10 a day and × 2 a day,
  then guess the day doubling passes 1,000.
- **Polynomials.** Slide the degree to see the end behaviour and turns, then
  flip the leading sign to point both ends down.
- **Logarithms undo exponents.** Double to 32, halve 64 back to 1, triple to 81.
- **The unit circle.** Slide the angle; cos and sin are shown as lengths, with
  exact values (√3/2 and so on) for the special angles.
- **Limits** and **The derivative is a slope**: sliders and buttons for every drag.
- **The chain rule.** Three gears (× 3 then × 2 makes × 6), then y = (3x)² as
  two machines: 6 × 3 = 18.
- **Area under a curve.** More, thinner rectangles under y = x², then squeeze
  the true area 8/3 between the under and over totals.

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
src/lib/likeTerms.ts, twoSided.ts, systems.ts, quadratics.ts, functions.ts,
  exponential.ts, polynomials.ts, unitCircle.ts, chain.ts, area.ts, pythagoras.ts,
  trigRatios.ts, factoring.ts, sequences.ts, sineWaves.ts, rational.ts, vectors.ts,
  optimisation.ts, relatedRates.ts
                         pure maths for the other lessons, one file each
src/lib/elementary.ts    pure maths for K to Grade 5 (counting, place value, fractions, area, decimals, volume)
src/lib/middleSchool.ts  pure maths for Grades 6 to 8 (ratios, integers, percent, pattern rules, exponents)
src/lib/tracing.ts       pure number tracing: digit strokes, checkpoints, in-order progress
src/lib/focus.ts         pure focus-helper logic: head pose from face landmarks, calibration, look-away states
src/lib/calculus.ts      pure maths: secant/derivative/tangent, slope wording
src/lib/limits.ts        pure maths: hole and jump functions, one-sided values, limit verdict
src/lib/progress.ts      localStorage progress + streak (defensive parsing)
src/lib/quiz.ts          question data and scoring
src/lib/speech.ts        maths symbols to spoken words for Read it to me
src/lib/lessons.ts       levels and lesson catalogue
src/components/          Quiz, Balance and PowerBars (SVG), CurveGraph, LimitGraph,
                         LineGraph and ParabolaGraph (Mafs), LessonList (level
                         picker + path), HowToUse, LessonTop, LessonIntro + intros
                         (the picture intro for each lesson), LessonShell (the
                         shared warm-up / final check / done frame), Pictures
                         (tiles, machine, gears, race bars and the Mafs graphs),
                         SiteIntro (the home page's opening moment), MorePictures
                         (pictures for the extension lessons), EarlyPictures
                         (ten frames, base-ten blocks, fraction bars, cubes), Things
                         (counting objects with number tags), TraceDigit and
                         WritingLesson (the handwriting pad),
                         ReadAloud, FocusHelper (camera consent + nudge)
scripts/copy-mediapipe.mjs  copies the MediaPipe wasm runtime into public/mediapipe
src/app/lessons/...      lesson pages
tests/                   unit + component tests
```

## House rules

- Maths and storage logic live in pure, tested functions in `src/lib/`.
  Components only render and wire them up.
- Any new interaction needs a non-drag alternative (slider or buttons).
- No accounts and no personal tracking. Progress and answers never leave the browser.
- Usage is counted with Vercel Web Analytics: anonymous, cookieless page views only (which lessons get opened, from which countries and devices). Turn it on in the Vercel project under Analytics.
- The camera is used only by the Focus helper, only after the learner opts in,
  and frames never leave the device.
- No medical or treatment claims anywhere in the UI or docs.
- CI (typecheck, lint, test, build) must be green before merging.
