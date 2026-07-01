# Site Creation Skills - MPowered Codex Pack

This file makes the Cursor-era site-creation guidance available inside the Codex project. Use this alongside `AGENTS.md`, `CODEX_HANDOFF.md`, and `CURSOR_HANDOFF.md`.

## Skills To Use

These are the site-creation skills that shaped the Cursor handoff and should also shape Codex work:

- `website-experience-builder`
  - Source: `/Users/masclaw/.openclaw/workspace/skills/website-experience-builder/SKILL.md`
  - References:
    - `/Users/masclaw/.openclaw/workspace/skills/website-experience-builder/references/avoid-bad-sites.md`
    - `/Users/masclaw/.openclaw/workspace/skills/website-experience-builder/references/rubric.md`
    - `/Users/masclaw/.openclaw/workspace/skills/website-experience-builder/references/experience-system.md`
    - `/Users/masclaw/.openclaw/workspace/skills/website-experience-builder/references/motion-and-interaction.md`
    - `/Users/masclaw/.openclaw/workspace/skills/website-experience-builder/references/site-archetypes.md`
    - `/Users/masclaw/.openclaw/workspace/skills/website-experience-builder/references/research-principles.md`
- `site-quality-rubric-neighbormind-level`
  - Source: `/Users/masclaw/.openclaw/workspace/skills/site-quality-rubric-neighbormind-level/SKILL.md`
  - Reference: `/Users/masclaw/.openclaw/workspace/skills/site-quality-rubric-neighbormind-level/references/avoid-bad-sites.md`
- `design-taste-frontend`
  - Source: `/Users/masclaw/.openclaw/workspace/.agents/skills/design-taste-frontend/SKILL.md`
  - Use for anti-template frontend judgment, layout rhythm, typography, color discipline, responsive polish, interaction states, and pre-flight taste checks.

When a Codex run has access to these skill files, read the relevant files directly before major implementation or final review. If those files are unavailable, follow the distilled rules below.

## MPowered Design Read

Reading this as: a student entrepreneurship organization site for University of Michigan students, founders, sponsors, alumni, CFE partners, and the broader Michigan startup ecosystem, with a Michigan-bold, student-led, credible, energetic, polished language.

Primary conversions:

- Explore programs and events.
- Join the interest list/newsletter.
- Get involved as a student.
- Contact MPowered as a sponsor, alumni, startup, or partner.

Recommended dials for this project:

- `DESIGN_VARIANCE: 6`
- `MOTION_INTENSITY: 5`
- `VISUAL_DENSITY: 4`

This should feel more credible and useful than experimental. It can be energetic, but it should not become an Awwwards-style showpiece at the expense of clarity.

## Website Experience Builder Rules

Every major page should support this loop:

- Hook: one strong first-viewport promise or visual idea.
- Orient: audience, offer, and next action are obvious.
- Invite: visitor gets a path, choice, selector, story, or scroll moment.
- Prove: real people, work, programs, events, photos, public links, or partner context.
- Reward: each section gives clarity, confidence, delight, or progress.
- Convert: the next step feels natural and low-friction.

MPowered translation:

- Audience: students, founders, sponsors, alumni, University of Michigan ecosystem.
- Promise: MPowered is the student-led entrepreneurship home at Michigan.
- Proof: team, programs, events, MTank, MCombinator, Startup Career Fair, TrailBlaze, sponsors, photos, Instagram, alumni.
- Signature moment: entrepreneurship pathfinder, program selector, event journey, or board/team network map.
- Conversion: interest form, newsletter, event attendance, sponsor/alumni contact.
- Feel: ambitious, student-led, credible, Michigan-rooted, energetic.

## Site Quality Rubric

Score serious passes out of 100:

- First viewport and hook: 12 pts.
- Clarity and scannability: 10 pts.
- Experience loop and story: 12 pts.
- Visual system and brand feel: 10 pts.
- Real assets and trust: 12 pts.
- Signature moment: 12 pts.
- Motion and interaction: 10 pts.
- Conversion and functionality: 12 pts.
- Mobile, accessibility, performance: 10 pts.

Hard fails:

- Generic hero.
- No conversion path.
- No signature moment on a site meant to impress.
- Repeated card grids only.
- Invented proof.
- Broken mobile layout.
- Broken form/contact path.
- Unmotivated motion.
- Reduced-motion ignored.
- Slow, jumpy, or visibly janky page.

## Design Taste Frontend Rules Adapted To This Static Site

The general `design-taste-frontend` skill often defaults to React, Next, Tailwind, and component libraries for new builds. Do not apply that stack default here. MPowered is currently static HTML/CSS/JS. Keep it static unless Masson explicitly approves a stack change.

Use the taste rules, not the framework defaults:

- State the design read before large design changes.
- Avoid AI-purple gradients, generic centered SaaS hero patterns, glassmorphism everywhere, repeated card grids, and Inter/slate defaults unless justified by the existing brand.
- Hero must fit in the initial viewport. Headline max two lines on desktop; primary CTA visible without scrolling.
- Navigation must render on one line on desktop and stay under 80px tall.
- Use one corner-radius system and one consistent accent logic.
- Avoid eyebrow labels on every section; use them sparingly.
- Avoid repeated section layout families. Vary section jobs and composition.
- Buttons must have readable contrast and one-line labels on desktop.
- Forms need visible labels, helper/error states, and clear success/fallback behavior.
- Mobile collapse must be explicit for every multi-column layout.
- Cards should be used only when they communicate hierarchy; otherwise use spacing, borders, bands, or full-width section rhythm.

## Motion And Interaction

Use motion only for:

- Hierarchy.
- Storytelling.
- Feedback.
- Continuity.
- Brand character.

Avoid:

- Random parallax.
- Auto-forwarding key content.
- Infinite loops that compete with CTAs.
- Scroll hijacking.
- Pointer-following effects that require continuous React/state updates.
- Heavy animation libraries for tiny effects.

Respect `prefers-reduced-motion` and keep the site fast.

## Anti-Pattern Checklist

Before calling a pass ready, check:

- Can a stranger understand audience, offer, and action in 8 seconds?
- Does each section have one job?
- If the logo/name were removed, would the site still feel MPowered-specific?
- Is any claim unsupported?
- Are any stats, testimonials, people, sponsors, or dates invented?
- Can every audience type find its next step?
- Does the page still work with motion off?
- Is keyboard focus visible?
- Do images/media have stable dimensions?
- Do mobile nav, hero, CTAs, team cards, and contact routes work cleanly?

## Required Review Format

Use this format after major edits:

- Score: `[x]/100`.
- Experience verdict: sticky / clear but flat / pretty but confusing / broken.
- Top 3 strengths.
- Top 3 gaps.
- Best signature moment.
- Weakest section.
- Highest-ROI next change.
- Missing assets blocking quality.
- Motion verdict: useful / excessive / underused / broken.
- Conversion verdict: clear / unclear / too high-friction / broken.
