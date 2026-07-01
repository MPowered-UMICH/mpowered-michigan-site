# AGENTS.md - MPowered Michigan Site

This is the Codex project context for the MPowered Entrepreneurship static site.

## Project Goal

Make the MPowered site feel like the credible, student-led entrepreneurship home at the University of Michigan. The site should help students, founders, sponsors, alumni, CFE partners, and community groups quickly understand MPowered, explore programs, meet the team, and take a clear next step.

Read [CODEX_HANDOFF.md](./CODEX_HANDOFF.md) and [SITE_CREATION_SKILLS.md](./SITE_CREATION_SKILLS.md) before substantial edits. Keep [CURSOR_HANDOFF.md](./CURSOR_HANDOFF.md) in sync when decisions or source-of-truth details change.

## Stack

- Static HTML/CSS/JS.
- No build step.
- Main pages: `index.html`, `team.html`, `contact.html`.
- Program pages live in `programs/`.
- Shared styling: `styles.css`.
- Shared behavior: `script.js`.
- Local preview:

```bash
python3 -m http.server 5182 --bind 127.0.0.1
```

Preview URL: `http://127.0.0.1:5182/`

## Active Quality Standard

Use the applied `website-experience-builder`, `site-quality-rubric-neighbormind-level`, and `design-taste-frontend` standards. The full Codex-local skill pack is summarized in [SITE_CREATION_SKILLS.md](./SITE_CREATION_SKILLS.md).

- Hook: MPowered is the student-led entrepreneurship home at Michigan.
- Orient: visitors quickly understand programs, events, team, and how to get involved.
- Invite: visitors choose their path as curious student, founder, sponsor, alumni, or event attendee.
- Prove: use real programs, events, team members, photos, public links, and partner context.
- Reward: each section gives visitors a clearer program, event, person, or next step.
- Convert: join interest list, subscribe, attend an event, explore a program, or contact MPowered.

Build toward a 90+/100 launch-quality score using the rubric in `CODEX_HANDOFF.md`.

## Design Direction

- Michigan-bold, student-led, ambitious, credible, energetic, and polished.
- Use maize/blue as the foundation without letting the page become visually one-note.
- Prefer strong grid, crisp type hierarchy, real photography/media, and purposeful interaction.
- Do not make it feel like a generic startup landing page or AI template.
- Do not use decorative blobs, particles, custom cursors, random parallax, or unsupported fake proof.

## Content Rules

- Do not invent people, bios, class years, sponsors, logos, statistics, testimonials, dates, headshots, or application details.
- If content is missing, mark the gap in comments, `CODEX_HANDOFF.md`, or private project notes, not in public-facing copy.
- Use confirmed MPowered facts from `CODEX_HANDOFF.md` and `CURSOR_HANDOFF.md`.
- Do not download, save, or localize email attachments, Google Drive files, or remote assets without Masson's explicit approval.
- Remote official MPowered media can stay referenced during iteration, but launch risk should be noted until assets are approved/local.

## Implementation Rules

- Preserve the static-site architecture unless Masson explicitly approves a bigger move.
- Keep changes small and testable.
- Preserve unrelated user/Cursor changes.
- Do not add dependencies or package managers without approval.
- Do not convert this static site to React, Next, Tailwind, or a package-based build just because a general frontend skill mentions those defaults. This project stays static unless Masson explicitly approves a stack change.
- Keep accessibility basics intact: semantic headings, labels, alt text, visible focus states, keyboard navigation, and reduced-motion support.
- Motion must explain, guide, respond, connect state, or express MPowered's character.

## Verification

After meaningful changes, check:

```bash
curl -I --max-time 3 http://127.0.0.1:5182/
curl -I --max-time 3 http://127.0.0.1:5182/team.html
curl -I --max-time 3 http://127.0.0.1:5182/contact.html
python3 -m json.tool assets/mpowered-loader.json >/dev/null
rg -n "TODO|placeholder|demo|lorem|fake|sample" .
```

Also review desktop and mobile behavior for nav, hero, program selector/pathfinder, team cards, contact routes, and forms/CTAs.

## Current Highest-Value Work

1. Strengthen the homepage experience loop and primary conversion paths.
2. Add or improve a signature entrepreneurship pathfinder/program selector.
3. Rebuild `team.html` around the confirmed roster and mark missing content privately.
4. Improve MCombinator using only confirmed copy until the Google Doc details are available.
5. Tighten MTank and program copy with real event framing and approved assets.
6. Run mobile/accessibility/performance QA before the June 25 website check-in.
