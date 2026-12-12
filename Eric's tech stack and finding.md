# Eric's tech stack and finding — portfolio

## 2026-12-11 — Portfolio redesign (branch `redesign/editorial`)

**Context:** Redesign of the portfolio in a light, editorial style based on a reference mockup (warm paper background, serif headings, split hero, floating availability card).

**Decision record**
- **Selected:** Keep the existing stack (Next.js 16, Tailwind v4, `next/font`). Add one Google font (Libre Caslon Text) for headings. Expose design tokens through Tailwind `@theme` (`paper`, `paper-deep`, `stone`, `ink`, `muted`, `accent`).
- **Alternatives:** a UI kit or animation library (rejected because it would expand the stack without a clear need); keeping the dark theme (rejected because it doesn't match the requested style).
- **Rationale:** No new runtime dependencies, the components are server-only, and the mobile menu uses native `<details>`, so it ships no client JS.
- **Trade-offs:** The hero has no portrait photo (none exists in the repo), so it uses an "EA" monogram panel instead. The mobile menu stays open after a link is tapped (a limitation of `<details>`).
- **Measurement:** `npm run lint` and `npm run build` pass. Visually checked at 1440×900 and 375×812 with no horizontal overflow.
- **Evidence status:** Verified locally. Not deployed and not externally reviewed.

**Branch base:** Branched from `main`, not `RelationshipCompass`, so the unrelated Compass, Express and Redis work stays out of the redesign.

## 2026-12-11 — Finding: stale `.next/dev` types break the build after switching branches

- **Context:** `npm run build` failed with TS2307 errors for `src/app/compass/page.js` and `api/v1/*` routes after switching from `RelationshipCompass` to a branch without those files.
- **Cause:** Generated types in `.next/dev/types` (which is gitignored) still referenced routes from the previous branch.
- **Fix:** Delete `.next/dev` (or `.next`) and rebuild.
- **Evidence status:** Verified: the build passed after removing `.next/dev`.

## 2026-12-12 — Hero portrait slot (extends the 2026-12-11 redesign)

- **Context:** The hero shows `public/profile.jpg`, `.png` or `.webp` when one exists, and otherwise the "EA" panel.
- **Trade-off:** The page is static, so the file is checked at build time. Adding or removing a photo in production needs a rebuild.
- **Evidence status:** Verified locally with a temporary placeholder at 1440×900 and 375×812. Not yet tested with a real photo.
