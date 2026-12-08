# Portfolio Research/Industry Update Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring the portfolio in line with the Dec 2026 CV and add a Research / Industry view switch.

**Architecture:** All content stays as data in `src/constants/index.js`. A tiny pure module parses the view
from the URL; a React context exposes it; sections read it to pick order and copy. No router.

**Tech Stack:** React 19, Vite 7, Tailwind 4, motion. Tests with Node's built-in `node:test` (no new deps).

**Spec:** `docs/superpowers/specs/2026-12-08-portfolio-research-update-design.md`

## Global Constraints

- Both views show every section and every project; only order and emphasis change.
- `?view=` holds the view; default `research`; switching uses `history.replaceState`; no localStorage.
- No new runtime dependencies. `.env` is not read. EmailJS logic unchanged.
- Every fact matches the CV (CGPA 3.63; graduate 2026; paper numbers 89.96% / 96.40% / 35.10 kg MAE).
- No referee contact details published. LSP Tracker live link not published.
- British English.
- `npm run build` passes; `npm run lint` has no more than the baseline 10 errors / 3 warnings.

## Review Focus

1. `?view=INDUSTRY` or `?view=foo`: case-insensitive match for `industry`, anything else → `research`.
2. Other query params (e.g. LinkedIn `utm_*`) survive a view switch.
3. Project with no `href`/`liveHref`: no dead "View Project" link rendered.
4. 375 px width: switch and hero text do not overflow horizontally.
5. Navbar hash links keep the current `?view=` (fragment-only hrefs do; do not rewrite them to absolute paths).

Tests for 1 and 2 are in Task 1; 3 in Task 2; 4 and 5 in Task 5 (screenshots + manual check).

---

### Task 1: View state

**Files:** Create `src/view/viewState.js`, `src/view/ViewContext.jsx`, `tests/viewState.test.mjs`; modify `package.json` (`"test": "node --test tests/"`).

**Interfaces — Produces:**
- `VIEWS = ['research','industry']`, `DEFAULT_VIEW = 'research'`
- `parseView(search: string) -> 'research'|'industry'`
- `withView(search: string, view) -> string` (returns new search string, keeps other params; drops `view` when it is the default)
- `ViewProvider`, `useView() -> { view, setView }`

- [ ] Tests: `parseView('')==='research'`, `parseView('?view=industry')==='industry'`, `parseView('?view=INDUSTRY')==='industry'`, `parseView('?view=foo')==='research'`, `withView('?utm_source=li','industry')==='?utm_source=li&view=industry'`, `withView('?view=industry&a=1','research')==='?a=1'`.
- [ ] Run `npm test` → fails (module missing). Implement. Run → passes. Commit.

### Task 2: Content data

**Files:** Modify `src/constants/index.js`; create `tests/content.test.mjs`.

**Interfaces — Produces:** `projectData` (adds optional `liveHref`), `projectGroups` (`{id,title,projectIds}`),
`groupOrderByView` (`{research:[ids], industry:[ids]}`), `publications`, `researchExperience`, `experiences`,
`heroCopyByView`, `aboutCopyByView`, `sectionOrderByView`, `cvHref = '/Sadman_Rahman_CV.pdf'`.

- [ ] Tests: no string anywhere in the module contains `contentReference`; every project has ≥1 tag with a
  `name`; every tag `path` and project `image` exists under `public/`; every project id appears in exactly one
  group; each `groupOrderByView[v]` is a permutation of all group ids; each `sectionOrderByView[v]` is a
  permutation of the same section ids; `publications[0].href` starts with `https://www.sciencedirect.com/`.
- [ ] Run → fails. Update data per spec tables. Run → passes. Commit.

### Task 3: Sections and switch

**Files:** Create `src/components/ViewSwitch.jsx`, `src/sections/Research.jsx`; rewrite `src/sections/Experiences.jsx`;
modify `App.jsx`, `Projects.jsx`, `Project.jsx`, `ProjectDetails.jsx`, `HeroText.jsx`, `About.jsx`, `Navbar.jsx`, `Contact.jsx`, `main.jsx`.

**Interfaces — Consumes:** Task 1 `useView`, Task 2 data.

- [ ] App renders sections from `sectionOrderByView[view]` via an id→component map, inside `ViewProvider`.
- [ ] Fix `ProjectDetails`: `href` on the `<a>` (currently on the `<img>`), `target="_blank" rel="noreferrer"`, hide when absent; add "Live demo" for `liveHref`.
- [ ] Navbar adds Research and Experience; ViewSwitch shown in hero (desktop and mobile).
- [ ] `npm run build` passes. Commit.

### Task 4: Public CV and project images

- [ ] `public/Sadman_Rahman_CV.pdf`: CV with the References block redacted and replaced by "References available on request". Verify with `pdftotext` that no referee email/phone remains.
- [ ] Images for new projects in `public/assets/projects/` (≤200 KB each). Content test from Task 2 passes. Commit.

### Task 5: Verify and deliver

- [ ] `npm test`, `npm run build`, `npm run lint` (≤ baseline).
- [ ] Playwright screenshots: research and industry views at 375 and 1440 px; no horizontal overflow; nav hash link keeps `?view=industry`.
- [ ] All outbound links checked.
- [ ] Push branch; check the Vercel preview; merge to `main`; check the live site.
