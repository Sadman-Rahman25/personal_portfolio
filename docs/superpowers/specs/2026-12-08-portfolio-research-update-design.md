# Portfolio update: research-first content with a Research / Industry view switch

Date: 2026-12-08
Repo: Sadman-Rahman25/personal_portfolio (React 19 + Vite 7 + Tailwind 4, deployed on Vercel from `main`)

## Intent and why

The site was last deployed in April 2026 from the initial commit. Since then Sadman has graduated,
published a Q1 journal paper, started the BRAC BRIDGE programme and built several LLM/RAG projects.
None of that is on the site, and some facts are now wrong.

He is applying to German master's programmes (DAAD, winter 2027), a US PhD and the ETH summer
fellowship right now, and to industry roles (for example a BI Analyst role at Pathao) in parallel. So the
site has to work for two readers:

- **Research view (default):** scholarship and PhD committees. They want publications, research
  questions, methods and results first.
- **Industry view:** hiring managers. They want shipped work, live demos, data analysis and the BRAC
  role first.

The source of truth for facts is the Academic CV (`Sadman_Rahman_Academic_CV_1.pdf`, Dec 2026) plus
his public GitHub repos.

## Goals

1. Every fact on the site matches the CV (education, CGPA 3.63, graduate not student, awards).
2. New **Publications & Research** section: the journal paper (with link) and the forgetting study.
3. New **Experience** section with the BRAC BRIDGE role (re-enable the commented-out section).
4. Projects updated with the 2026 LLM/RAG/vision work, regrouped so the strongest work leads.
5. A visible **Research / Industry** switch near the top that changes what shows first. The view is
   held in the URL (`?view=industry`) so he can send a recruiter a link that opens in industry view.
6. A **Download CV** button.
7. Clean up broken data: stray `:contentReference[oaicite:…]` text, empty tag lists, the broken
   `L293D.png` logo path (file is `LD293D.png`), the "C++" tag on the C file-system project.

## Non-goals

- No redesign. Keep the space theme, astronaut, particles, globe, bento grid and fonts.
- No new heavy dependencies (no router, no CMS). Plain React state + URL search param.
- No changes to the EmailJS contact form or its environment variables. `.env` is not read.
- No changes to Vercel settings; deploys stay automatic from git.

## Anti-goals (a failure even if it builds)

- The switch hides content. Both views show **everything**; only order and emphasis change.
- Any claim, number or date that is not in the CV or the repo READMEs.
- Publishing other people's contact details (the CV's References section has a referee's email and
  another's phone number).
- Linking the live LSP Tracker app (a BRAC pilot used by field staff) from a public portfolio.
- Mobile layout breaks, or the first paint gets noticeably slower.

## Constraints

- `npm run build` and `npm run lint` must pass (lint: no new errors over the current baseline).
- Must look right at 375 px (mobile) and 1440 px (desktop).
- British English, matching the CV.
- Content lives in `src/constants/index.js` (data) so future updates are data edits, not JSX edits.

## Approaches considered

1. **Research-first update of the current site.** Add Publications/Research and Experience, regroup
   projects, fix facts, add CV download. Cheapest; serves committees best.
2. **Same, plus a Research / Industry switch** that reorders sections and projects and swaps the hero
   tagline. Serves both audiences; more to build and check.
3. **Full redesign.** Rejected: the design works; the content is what is out of date.

**Picked: 1 and 2 together** (Sadman, 2026-12-08). Research view is the default because the
applications are happening now.

## Design

### The switch
- A two-option pill ("Research" | "Industry") under the hero headline, also reachable from the navbar
  on mobile. Current choice is highlighted.
- State lives in `?view=` (`research` default, `industry`). Changing it uses `history.replaceState`, so
  no reload and no scroll jump. No localStorage.
- A small `useView()` hook/context provides the current view to sections.

### What changes per view

| Element | Research view | Industry view |
|---|---|---|
| Hero tagline (FlipWords) | NLP for Bengali · LLM fine-tuning · RAG systems | ML & Data Analyst · LLM/RAG apps · BRAC automation |
| Hero second line | "Researcher, ML & NLP" | "Data & ML Engineer" |
| Section order | Hero → About → Research & Publications → Projects → Experience → Coursework → Extracurricular → Contact | Hero → About → Experience → Projects → Research & Publications → Coursework → Extracurricular → Contact |
| Project group order | LLMs, RAG & NLP → Computer Vision → Data Analytics → Systems & Hardware → Business & Innovation | LLMs, RAG & NLP (live demos first) → Data Analytics → Computer Vision → Systems & Hardware → Business & Innovation |
| About blurb | research interests lead | applied work and BRAC lead |

Everything else (education, tech stack, coursework, contact) is the same in both views.

### Content

**About:** "Computer Science and Engineering graduate, BRAC University (2026), CGPA 3.63." Research
interests from the CV. Interests card updated (NLP for low-resource languages, RAG, LLM fine-tuning,
computer vision for agriculture; keep the personal ones). Tech stack groups updated to the CV's skills
plus what the site already lists that is still true. Achievements unchanged (they match the CV).

**Research & Publications** (new section, `id="research"`):
- Journal article: "A Computer Vision Driven Ecosystem for Cattle Monitoring: Multi-Disease
  Classification with Severity Grading, Multi-View Individual Identification, and Weight Estimation."
  *Computers and Electronics in Agriculture* (Elsevier, Q1), 2026. Co-author. Link:
  https://www.sciencedirect.com/science/article/pii/S0168169926006459 . Key results from the CV
  (89.96% disease accuracy, 96.40% Rank-1 ID, 35.10 kg MAE; 215 cattle, 15 farms).
- Manuscript in preparation: "Does Evolution Strategies Fine-Tuning Cause Catastrophic Forgetting?
  A Comparison with SFT, DPO, and GRPO in Small Language Models." (working title) — Qwen2.5-1.5B and
  OLMo-2-1B on GSM8K; pass@k, ES update shape, Bengali tests. No repo link (private).

**Experience** (re-enabled section, `id="experience"`): BRAC BRIDGE Programme, Business Automation &
Analytics Unit, Microinsurance, Jul 2026 – present, with the eight CV bullets. The old "Security &
Defense Projects 2021–2023" entry (template data, never displayed, not on the CV) is replaced.

**Projects**, new and changed (links from the CV/GitHub):

| Project | Group | Link |
|---|---|---|
| GraphRAG for Literature Retrieval & QA | LLMs, RAG & NLP | github.com/Sadman-Rahman25/arxiv_graphrag |
| Hybrid RAG for SEC 10-K Financial QA | LLMs, RAG & NLP | live: huggingface.co/spaces/25Sad/financial-rag; repo financial-rag |
| Agentic Research Analysis System | LLMs, RAG & NLP | github.com/Sadman-Rahman25/Agentic_Research_Analyst |
| Bangla PDF Summarizer | LLMs, RAG & NLP | live: bangla-pdf-summarizer-sadman25.streamlit.app; repo Bangla-pdf-summarizer |
| U-Net & Attention U-Net segmentation | Computer Vision | repo U-Net-Attention-U-Net-… |
| Dog Breed Classifier (existing; "95% accuracy" from CV) | Computer Vision | existing |
| Customer Shopping Behaviour, RCM analysis (existing) | Data Analytics | add the repo links that now exist |
| File system, movie DB, assembly quiz, accident detection, line robot, Verilog (existing) | Systems & Hardware | existing, cleaned |
| Dermotech, Ukil Saheb, AgriConnect (existing pitches) | Business & Innovation | existing, cleaned |

The project card gets optional `liveHref` alongside `href`, shown as "Live demo" in the details modal.

**Download CV:** a button in the hero and the contact section, linking `/Sadman_Rahman_CV.pdf`.
The public copy has the References section removed and replaced with "References available on
request" (see open question 1).

### Images for new projects
No screenshots exist in the repo. Builder's call: screenshot the live demos where they load;
otherwise a simple title card in the site's palette (dark navy, mint, sand). 1280×800, PNG/JPG,
under 200 KB each, in `public/assets/projects/`.

## Verification

- `npm run build` passes; `npm run lint` no new errors.
- Playwright screenshots of both views at 375 px and 1440 px; `?view=industry` opens in industry view;
  switching does not reload.
- Every outbound link returns 200 (or is a known login wall, e.g. ScienceDirect).
- Read-through of every number on the page against the CV.

## Delivery

Pushed to a branch (`portfolio-update-dec-2026`). Vercel builds a preview URL for the branch
automatically; Sadman reviews it; merging to `main` updates the live site. If the Claude GitHub app
is not installed, delivered as a patch file he applies and pushes himself.

## Open questions (Sadman's to answer)

1. **Public CV copy:** OK to publish a copy with the References block removed? (Recommended.)
2. **Extra repos:** `Proctor-CV` (exam-proctoring vision system with a bias/fairness audit) is not on
   the CV. Add under Computer Vision? `shopping-bot` and `bangla-cyclone-selfplay` — leave off?

## Calls made by the designer (check these)

- Research view is the default; view held in the URL, not in browser storage.
- Old "Security & Defense" experience entry replaced, not kept.
- LSP Tracker mentioned in the Experience bullets only; its live link is not published.
- The private Bengali RAG (field assistant) is covered by the BRAC bullet, not a project card.
- CV's own "Portfolio" link points to a one-off preview URL
  (`personalportfolio-o39whpb15-…vercel.app`), not the main domain; Sadman should update it in the CV
  source to `personalportfolio-rho-gules.vercel.app`.

## Left to the builder

Component structure for the switch and sections, exact copy for the About blurbs (within the CV's
facts), image production, animation details that match the existing ones.
