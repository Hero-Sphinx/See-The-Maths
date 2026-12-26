<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## See the Math house rules

- Maths and storage logic go in pure, unit-tested functions in `src/lib/`; components only render.
- Every drag interaction needs a keyboard/slider alternative.
- No accounts and no personal tracking. Progress and answers stay in localStorage. The only analytics is Vercel Web Analytics (anonymous, cookieless page views); never add identifiers, cookies, session replay or per-learner events.
- The camera is used only by the Focus helper (`src/components/FocusHelper.tsx`), only after the learner presses "Turn on the camera" in its consent panel. Frames are processed on the device and never recorded, stored or uploaded; do not add any code that sends video, images or landmarks anywhere. It is a gentle reminder, never a score, test or attention measurement.
- No medical or treatment claims.
- Before saying work is done, run: `npm run typecheck && npm run lint && npm test && npm run build`.
