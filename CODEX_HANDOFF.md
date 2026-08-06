# Codex Handoff - MPowered Michigan Site

## Goal

Prepare and iterate the MPowered Entrepreneurship website as a Codex-ready project with all current context, content constraints, design direction, source materials, and review criteria in one place.

## Required Codex Materials

Read these before substantial implementation or final review:

- [AGENTS.md](./AGENTS.md) - Codex auto-loaded project rules.
- [SITE_CREATION_SKILLS.md](./SITE_CREATION_SKILLS.md) - Codex copy of the site-creation skill pack used for Cursor direction.
- [CURSOR_HANDOFF.md](./CURSOR_HANDOFF.md) - prior Cursor handoff and June 18/19 prep record.

Skill pack included:

- `website-experience-builder`
- `site-quality-rubric-neighbormind-level`
- `design-taste-frontend`

## Current State

### August 5 mobile viewing fixes

- A deep phone-width pass covered all 13 public routes at narrow and standard mobile widths, including navigation, pathfinder interaction, team bios, impact counters, partner logos, program openings, and the footer.
- The homepage About headline now scales from 32px to 44px and can wrap safely, preventing `entrepreneurship` from clipping on common phone widths.
- Team grids switch to one column below 560px, use a shorter 4:3 portrait frame, and give LinkedIn/Bio controls 44px touch targets so expanded biographies remain readable.
- Get Involved cards use viewport-based narrow-phone gutters below 380px and cannot exceed their grid width.
- Homepage, Team, and Get Involved stylesheet cache key: `20260805-mobile-polish`.

### August 5 impact estimate refresh

- The homepage impact counters now use the research-based, rounded estimates `18,000+ students reached through entrepreneurship` and `550+ startups and companies connected`.
- These figures are estimates through 2026, not audited totals. The public section includes a concise methodology note; do not remove the estimate framing unless internal registration and exhibitor records are reconciled.
- The existing intersection-triggered count-up animation remains in place, preserves comma formatting and plus signs, and leaves the final values visible when reduced motion is requested.
- The impact counter implementation remains unchanged; the homepage stylesheet cache key is now `20260805-mobile-polish` after the mobile viewing fixes.

### July 29 site-wide launch polish

- Audited all 13 public routes at desktop and mobile widths. Every route returns HTTP 200, has one `h1`, a `main` landmark, a stable 64px header, complete Open Graph/Twitter summary metadata, no broken images, and no desktop overflow.
- Added intrinsic dimensions and asynchronous decoding to program, partner, team, and director imagery so the page reserves media space before files load.
- Replaced the shared raw scroll listener with IntersectionObserver-driven header elevation, active homepage navigation, and section markers. Homepage About / Your path / Programs navigation, the mobile menu focus flow and Escape close behavior, and pathfinder click/arrow-key controls were browser-tested.
- Added tactile pressed states, shortened the returning-visitor hero entrance, fixed the homepage About grid's narrow-screen min-content overflow, and standardized CSS/JS cache-busting on `v=20260729-launch`.
- Added per-page `og:title`, `og:description`, `og:type`, and `twitter:card` metadata without inventing a canonical host. Add canonical URLs and an absolute social preview image only after the official production domain is confirmed.
- Simplified the tablet/mobile footer into a balanced two-column grid of six primary destinations. Detailed program links remain above 980px; narrower screens use one `Explore programs` route plus Team, Alumni, Partners, Get involved, and Instagram. Shared CSS now uses `v=20260730-footer` cache-busting.
- Launch content dependencies remain external: official domain, newsletter subscribe URL, approved local replacement for the remote 10,000 Pitches image, final Build Michigan date/venue/registration/partners/prize, and final roster/name/content approvals.

### August 4 confirmed MCombinator application

- Official application: `https://docs.google.com/forms/d/e/1FAIpQLSdDZy6ubcyYdnNurmgMt1seVYjMhRkXUHBskXfxndLPJaiwpA/viewform`.
- The MCombinator page's hero and application-panel CTAs open this form in a new tab.
- The homepage founder pathfinder uses this program-specific form and labels the action `Apply to MCombinator`.
- This supersedes the earlier email-inquiry fallback. Do not replace the overall MPowered team application with this program-specific form.
- Shared JavaScript cache key: `20260804-mcombinator-application`.

### August 5 MPowered Build logo

- The user-provided 2026 MPowered Build logo is stored at `assets/programs/mpowered-build-logo-official-2026.png`; the public pages use the lossless optimized `assets/programs/mpowered-build-logo-official-2026.webp` copy.
- It replaces the earlier SVG on the homepage featured program tile, the MPowered Build hero, and the Build Michigan section.
- The prior SVG and PNG assets remain preserved as fallbacks; do not delete or overwrite them.
- The approved mark uses a maize Michigan block M, navy uppercase `POWERED`, and widely spaced maize uppercase `BUILD` below.
- Shared stylesheet cache key: `20260805-build-logo`.

### July 28 application form correction

- Confirmed: `https://forms.gle/p5iEdFiHLDt48kzQ7` is the **overall MPowered application**, not MCombinator.
- Get Involved / Apply to the team CTAs use that overall form.
- MCombinator public Apply buttons now route to `mailto:mpowered-directors@umich.edu` until a dedicated MCombinator application URL is confirmed.
- Do not wire the overall MPowered form back onto MCombinator Apply CTAs.

### July 28 MPowered Build on the Get Involved branch

- MPowered Build was ported onto `cursor/get-involved-hub-cc77` at and after `a2b491c`; do not restore the earlier Build patch over this branch's Get Involved, performance, team, or application-link work.
- Added `programs/mpowered-build.html` as Program 08 with a dedicated `mpowered-build.css`, a homepage program tile, a new AI-builder pathfinder route, and footer links across every root and program page.
- The page now follows a focused What / Why / How / Who / Event sequence. Weekly demos, the semester team project, and Build Michigan are presented as one connected path instead of separate information-heavy blocks.
- The evidence section intentionally keeps only two broad U.S. college figures: Pearson spring 2025 (84% of surveyed students had used generative AI for school) and Lumina Foundation-Gallup 2026 (57% use AI in coursework at least weekly). No Codex adoption percentage is claimed because no credible college-student figure was found.
- Build Michigan uses only confirmed pitch facts: one Saturday from 9 AM to 9 PM, teams of 2 to 4, three tracks, pre-event materials, no prior AI experience, CFE network and local founder judges, and the 40/25/20/15 viability rubric.
- `assets/programs/mpowered-build-logo.svg` is the approved horizontal Build wordmark: no separate cube/icon, a maize Michigan block M, navy `Powered`, and maize `Build`. The Build page and homepage program tile use this scalable asset. Masson's program-lead photo uses a full 4:5 portrait treatment.
- MPowered Build is a new flagship program and uses the same full-width featured homepage tile treatment as MCombinator.
- The first polish pass removes the composited seam between Masson's maize lead section and the Build Michigan section, tightens the oversized logo panel, and normalizes section rhythm and mobile spacing. Five alternate logo directions are being reviewed separately and are not yet wired into the public page.
- Still unconfirmed: Build Michigan date, venue, registration route, partners, and prize package. Keep those gaps private until confirmed.

### July 28 performance polish

- Compressed public headshots and program tile images; homepage program tiles now use optimized JPEG versions.
- Hero loop video re-encoded (~1.4MB to ~520KB), pauses when offscreen / reduced-motion / save-data / small screens.
- Loader uses `preload="metadata"` and shorter fallback; Inter font weights reduced to 400/700/800.
- Scripts deferred; below-fold sections use `content-visibility`. Unused giant GIFs/Lottie remain in assets but are not referenced.

### July 28 Get Involved hub (on current site base)

- Rebased onto `cursor/cloud-agent-1785193595492-axtim` (shared program template + team polish), not stale `main`.
- `contact.html` is the Get Involved hub: fall apply, newsletter/interest list, email, Instagram, audience routing, explore links.
- Homepage `#get-involved` mirrors the four primary actions and links into the hub.
- Overall MPowered apply: `https://forms.gle/p5iEdFiHLDt48kzQ7`. Newsletter still uses directors email until a subscribe URL exists.

### July 20 MTank 2026-27 editorial page

- `programs/mtank.html` now uses a program-specific editorial system similar in depth to Marketing while retaining its own stage-and-pitch identity.
- Confirmed public framing: students can pitch startup ideas, receive live judge feedback and coaching, gain exposure, and compete for capital.
- Confirmed 2026-27 dates are January 24 for the application deadline, February 19 for semi-finals, and March 26 for finals. No year is attached to the individual dates because the supplied source names the cycle but not the calendar year for each event.
- Award pathways can change each year. Confirmed examples are overall placement, top art startup, and top sustainability startup.
- The supplied team information names Marketing, Shark Leads, and Sponsorship. The page presents those three confirmed roles and does not invent a fourth role despite the source saying the team is split into four parts.
- Competition and team application URLs are still unconfirmed. Public calls to action route to the confirmed MPowered contact page instead of using blank or guessed application links.
- Fiona Jobson's user-supplied bio is now in `TEAM_ROSTER` and appears on the Team page and MTank director profile.
- Homepage Marketing and Innovation Challenge program images now use full-bleed cover treatment instead of the smaller padded logo treatment.
- The redundant Team-page introduction and four-person hero mosaic were removed by user request. `team.html` now begins directly with the Leadership roster.

### July 20 Fable design audit correction

- Fable completed a read-only desktop and mobile audit of the full local site, with Marketing as the priority. The result was a narrow no-ship driven by visible credibility and layout issues rather than a structural failure.
- Marketing now uses one identity moment in the hero, preserves real container gutters, pairs the campaign image with the connective-tissue statement, and adds a confirmed four-part facts strip: five disciplines, 3 to 5 hours per week, four programs supported, and CMO-led.
- The Marketing operating-model headline has a wider measure, mobile gutters are symmetric, and the final invitation no longer uses the MPowered logo as decorative filler.
- The Alumni hero eyebrow now uses maize on navy and the hero headline has a less cramped measure.
- Partners now uses the actual local CFE mark. Ross and Zell Lurie white artwork receives a navy support field, and the Zell Lurie mark is centered in its logo area. The user-preferred Red Bull bull asset is shown on the homepage and Partners page.
- The supplied `freako-logistics.png` remains preserved, but the Freako Logistics partner entry has been removed from all public pages because the visible artwork does not identify Freako Logistics. Restore it only when the company relationship and correct official logo are confirmed.
- The outdated 1,000 Pitches image and constructed 10K visual were replaced with the official current ZLI program image from `https://zli.umich.edu/wp-content/uploads/2025/09/Newsletter-Asset-1920-x-900-px-5.jpg`. It is referenced remotely on the homepage and program page until localizing official remote media is approved for launch.
- The Team hero now uses a mosaic of confirmed student leader portraits instead of the questionable group image. The homepage group image remains a launch asset risk until an approved real event or team photograph is supplied.
- All public HTML, CSS, and JavaScript files are free of em dash and en dash characters.

### July 20 official 10,000 Pitches site

- The current official program page is `https://zli.umich.edu/program/10000-pitches/`.
- The 2026 application opens August 1. Do not present the 2025 Submittable page as an active 2026 application.
- Confirmed eligibility covers students, faculty, staff, and alumni from the Ann Arbor, Dearborn, and Flint campuses. A University of Michigan email is required, teams are welcome with one submission per team, and entrants can submit multiple unique ideas.
- Only student participants are eligible for cash prizes. Do not publish unconfirmed prize amounts or category lists.
- `programs/1000-pitches.html` now links to the official ZLI page and uses the current eligibility and pitch guidance. The homepage summary now mentions all three campuses and the August 1 opening.

### July 20 alumni founder feature

- `alumni.html` now centers MPowered co-founder and first president Ashwin Lalendran as the alumni page's primary story.
- The page now follows one deliberate sequence: Ashwin's story, the founding idea, founder-to-alumni conversations, ways to participate, the reconnection process, and one final invitation. Repeated section numbering was removed, and the primary alumni intake action now appears only after the participation details.
- The founder-story layout now uses shorter founding principles, a single quiet source treatment, a tighter ending, and a wider two-column composition. The alumni participation section is an open editorial list rather than a boxed card grid, the founder-to-alumni section no longer includes an unsupported explanatory paragraph, and the standard program-link footer follows the final invitation without an extra promotional block.
- The primary approved founder portrait is stored at `assets/alumni/ashwin-lalendran-portrait.png` at 700 by 525 pixels. The earlier Michigan Daily image remains at `assets/alumni/ashwin-lalendran.png` for archival reference but is no longer shown publicly.
- Public founder copy is grounded in The Michigan Daily's April 7, 2009 profile, `Students of the year: Ashwin Lalendran`: `https://www.michigandaily.com/uncategorized/students-year-ashwin-lalendran/`.
- The feature presents three supported founding principles: connect classroom learning to building, open access to companies, competitions, and alumni, and pass leadership to younger students.
- The hero now makes alumni reconnection the primary action, with the Michigan Daily profile as the secondary action. The page connects the founding story to a current founder-alumni bridge without claiming that unconfirmed mentorship services already exist.
- Alumni intake still uses the confirmed MPowered email until a public Google Form URL is supplied.
- The alumni source spreadsheet is `https://docs.google.com/spreadsheets/d/1BiR15qXle5GXAnQlAd0tMjLdSCV3S8PUQ1NvtdSiI_0/edit`. Its public website permission field must govern whether any alumni profile is published.

### July 20 Marketing program overview

- `programs/marketing.html` and the homepage Marketing program summary now use the user-provided `MPowered Marketing Website Overview.pdf` as their content source.
- Confirmed public framing: Marketing builds, protects, and grows MPowered's brand across the organization and supports Innovation Challenge, Startup Career Fair, MTank, and TrailBlaze campaigns.
- The Marketing page now presents five sub-teams: Social Media, Graphic Design & Creative, Content & Copywriting, Photography & Videography, and Brand Partnerships & PR.
- Confirmed operating context includes approximately 3 to 5 hours per week, flexible sub-team meetings, MPowered general meetings, deliverable-driven work, full campaign lifecycle exposure, and portfolio-ready outcomes.
- Marketing uses a page-specific editorial system instead of the shared program-detail layout: a full-screen maize opening with one campaign identity image, the connective-tissue statement and proof strip, a direct transition into the blue Build / Protect / Grow mandate, five creative disciplines, a closed four-step workflow timeline, and a clean final invitation.

### July 20 official MCombinator application and artwork

- The form `https://forms.gle/p5iEdFiHLDt48kzQ7` is the overall MPowered application, not MCombinator.
- MCombinator Apply CTAs use email inquiry until a dedicated MCombinator form URL is confirmed.
- User-provided official artwork is stored locally as `assets/programs/mcombinator-wordmark.png`, `assets/mpowered-blue-official.png`, and `assets/partners/freako-logistics.png`.
- The original Illustrator source is preserved at `assets/source/m-combinator-art-files.ai`.
- The old generated `mco-logo.svg` is no longer used publicly.
- The supplied Freako asset is preserved but withheld from public logo displays until the logo-name mismatch is resolved.

### June 19 programs, partners, and MCombinator launch pass

- `team.html` and `TEAM_ROSTER` were intentionally left unchanged.
- Homepage `#programs` is now a user-controlled seven-program selector with explicit visual weight for MCombinator, Startup Career Fair, and MTank. It includes TrailBlaze, Innovation Challenge, Marketing, and 1K Pitches without reverting to an equal card grid.
- MCombinator now uses the confirmed facts in `MCOMBINATOR_RESEARCH.md`: one-semester format, five-startup cohort, 0% mandatory equity, $1K-$2K micro-grants, mentorship, voluntary Give-Back Pledge, four curriculum phases, Sophia Figueroa and Ivana Vera Sanchez as Managing Directors, and the September 13 / September 20 timeline.
- The public Apply Now route uses the confirmed MPowered email because no application URL is published in the project.
- Added a tiered partner system on the homepage and a dedicated `partners.html` page using only the approved logos in `assets/partners/`.
- Partner relationships are presented as institutional credibility (CFE + Ross +Impact Studio), brand clout (Red Bull + GitHub), and startup ecosystem (Ann Arbor SPARK + Zell Lurie Institute).
- Desktop and mobile selectors are user-controlled and keyboard-accessible. New transitions are disabled under `prefers-reduced-motion`.

### June 19 confirmed team roster correction

- Public roster source of truth is now the user-confirmed 12-person list in `TEAM_ROSTER`; old official-site assignments must not be restored.
- Executive team: Karen Vera Sanchez (Co-President), Elliott Hayes (Co-President), Masson Sam (CTO), Aleena Malik (CMO), Halley Maglio (Chief Outreach Officer), Lauren Smith (COO), and Srinitya Pamulapati (CFO).
- Program directors: Ivana Vera Sanchez and Sophia Figueroa (MCombinator Co-Directors), Devyn Sivin (TrailBlaze), Fiona Jobson (MTank), and Grant Richmond (Startup Career Fair).
- Lauren Smith has no published LinkedIn until a URL is confirmed. Ivana's optional local image path is not used because `assets/ivana-vera-sanchez.jpg` does not currently exist.
- Only Ivana and Sophia have confirmed public bios. Bio dropdowns remain conditional in `script.js`.
- Stale program-page assignments for Sam Yu, Aleena Malik, Lauren Smith, and Ivana Vera were removed or corrected.
- User-approved local assets added: `mpowered-campus-logo.png`, `mpowered-team-group.jpg`, `karen-vera-sanchez.jpg`, `elliott-hayes.jpg`, and `fiona-jobson.jpeg`. The group and portrait images were mechanically resized/compressed for web use; source attachments were not altered.
- Public LinkedIn/profile-scraper attempts for remaining headshots hit the LinkedIn auth wall or rate limiting. Do not claim those images were retrieved; logged-in Chrome requires separate explicit approval as a fallback.

### June 19 immersive redesign correction

- Previous 91/100 claim was too generous; the pre-redesign build was reassessed at 68/100 because repeated bordered grids, a dashboard-like hero, generic typography rhythm, and limited purposeful motion made it feel generated.
- Homepage now uses approved remote Startup Career Fair media as its real first-viewport focal point; no asset was downloaded or saved.
- Removed the hero dashboard, infinite program ticker, and generic history card grid.
- Programs now use an editorial index, while impact, involvement, and MCombinator each have distinct section compositions.
- Pathfinder is the signature interaction, with program codes, clearer active state, purposeful result continuity, and responsive single-column behavior.
- Team page uses large 4:5 portrait frames; missing approved headshots use restrained numbered frames rather than fake portraits or initial tiles.
- Bio dropdowns are data-driven and render only when a confirmed bio exists. Ivana Vera Sanchez and Sophia Figueroa currently have confirmed bios.
- Shared program detail pages now use landscape media and open editorial sidebars instead of square media/card-box layouts.
- Loader is shortened to roughly one second and still bypassed for reduced-motion users.

### June 19 Codex launch-quality pass

- Homepage now leads with MPowered as Michigan's student-led entrepreneurship home and features MCombinator directly in the hero.
- Added a visitor-controlled entrepreneurship pathfinder routing to all six programs or the partner/contact path.
- Removed unconfirmed application/interview and MCombinator process claims from public copy.
- Reframed the MCombinator homepage and detail page around confirmed facts only: it is a new MPowered program, its team is coordinating promotion with CFE, and details/questions have a dedicated route.
- `team.html` now renders from the centralized confirmed `TEAM_ROSTER` in `script.js`; only approved local imagery is used, with initial fallbacks for missing headshots.
- Current displayed roster uses `Srinitya Pamulapati` and `Sophia Figueroa` per the latest confirmed roster.
- Approved headshots and missing LinkedIn URLs remain the largest team-page content gap; no assets were downloaded or saved in this pass.

This is a static site in `/Users/masclaw/.openclaw/workspace/mpowered-michigan-site`.

Current pages:

- `index.html` - home, programs, history, work, MCombinator, join/contact CTA.
- `team.html` - executive team and program directors.
- `contact.html` - contact routes for students, startups, CFE/partners, community.
- `programs/*.html` - program detail pages.

Current assets:

- `assets/mpowered-logo.png`
- `assets/mpowered-loader.json`
- `assets/lottie.min.js`
- `assets/masson-sam.jpg`

Current implementation:

- Static HTML/CSS/JS with no build step.
- Responsive navigation with mobile menu.
- Lottie loader.
- Scroll reveal animations.
- Program interaction rail for Innovation Challenge, Startup Career Fair, MTank, TrailBlaze, Marketing, and MCombinator.
- MTank visual has a subtle shark-fin animation.
- Team page includes Masson Sam as Chief Technology Officer.
- Masson LinkedIn is `https://www.linkedin.com/in/masson-sam`.

## Run

```bash
cd /Users/masclaw/.openclaw/workspace/mpowered-michigan-site
python3 -m http.server 5182 --bind 127.0.0.1
```

Preview:

- `http://127.0.0.1:5182/`
- `http://127.0.0.1:5182/team.html`
- `http://127.0.0.1:5182/contact.html`

Last known QA:

- `/`, `/team.html`, and `/contact.html` returned HTTP 200.
- `assets/mpowered-loader.json` validated with `python3 -m json.tool`.
- Public copy was scanned for demo/placeholder/TODO language.
- Old Chief Operating Officer wording was removed.

## Design Read

Reading this as: a University of Michigan student entrepreneurship organization site for students, founders, sponsors, alumni, CFE partners, and the broader Michigan startup ecosystem, with a Michigan-bold, ambitious, student-led, credible, energetic feel, where the main conversions are joining the interest list/newsletter, exploring programs/events, and giving sponsors/alumni a clear engagement path.

Experience loop:

- Hook: MPowered is the student-led entrepreneurship home at Michigan.
- Orient: visitors quickly understand programs, events, team, and how to get involved.
- Invite: visitors choose their path as curious student, founder, sponsor, alumni, or event attendee.
- Prove: real programs, events, team, photos, social presence, event examples, sponsor/alumni context.
- Reward: each section or interaction gives visitors a clearer program, event, person, or next step.
- Convert: join interest list, subscribe, attend an event, explore a program, or contact MPowered.

## Quality Bar

Build toward a 90+/100 launch-quality score.

Hard fails:

- Generic hero.
- No clear conversion path.
- No signature moment.
- Repeated card grids only.
- Invented proof.
- Broken mobile layout.
- Broken contact path.
- Unmotivated motion.
- Reduced-motion ignored.
- Slow, jumpy, or visibly janky page.

Signature moment target:

- Build or improve an entrepreneurship pathfinder or program selector.
- It should route visitors toward MCombinator, MTank, TrailBlaze, Startup Career Fair, newsletter, student involvement, or sponsor/alumni contact.
- It should help users understand themselves, the offer, or their next best step.

Motion standard:

- Motion must explain, guide, respond, connect state, or express MPowered's brand character.
- Avoid random parallax, auto-advancing key content, custom cursors, decorative particles, and motion that fights CTAs.
- Respect reduced-motion preferences.

## Rubric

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

Final review format:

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

## Source Material

Official MPowered site:

- `https://mpowered.umich.edu/`
- Team page: `https://mpowered.umich.edu/team.html`

Remote media currently referenced from official MPowered assets:

- Startup Career Fair: `https://mpowered.umich.edu/img/scf-gif.gif`
- TrailBlaze: `https://mpowered.umich.edu/img/trailblaze-gif.gif`
- MTank: `https://mpowered.umich.edu/img/final_mtank2_16x9.png`
- Current team headshots from `https://mpowered.umich.edu/img/...`

Important: these remote images are not downloaded into the project. Replace them with approved local MPowered assets only after the team shares or approves them.

Useful Drive / email artifacts:

- `MCombinator Website info`: `https://docs.google.com/document/d/1fetQ5ILO-8fVELTHN467UooSspPRDzI04yZY5Ks-8yw/edit`
- `MTank Instagram 25-26`: `https://docs.google.com/document/d/1guO2G1Mo8TZY2TNTj0IZPZMx9LGkaW8A0JdPBkLnGlo/edit`
- `MTank Marketing Deliverables`: `https://docs.google.com/document/d/1ypSY0fELO8wFqPdlbdlVyO2lBmWaf_X-bIiZnPhWXOM/edit`
- `Network MPowered`: `https://docs.google.com/spreadsheets/d/1CY4gCEA2BlKKCTKUFo35O_OtdeZNI6nT8aNaV4rlshw/edit`
- `MTank 2026 Event`: `https://docs.google.com/presentation/d/1GQ5Dpha-XHlusEcrUnNufUbWuLyF3Oulxaj_MxhK5u4/edit`
- `MTank Marketing 2025-2026` folder: `https://drive.google.com/drive/folders/1Q2fOBCPYGkH2C9e89RZtHia3rzgYfoWJ`
- `MTank Logo.jpg`: `https://drive.google.com/file/d/19HqMyzFKJZxARM3UuqHKxTZ99cR0DOsd/view`
- `MTank Poster 2026 Draft 2`: `https://drive.google.com/file/d/1sBJy3eJ6Dvbzt8Qkm6DAFy5bvonGq8_S/view`
- `Fav part of mpowered 2.mp4`: `https://drive.google.com/file/d/10XkZbD5l84o_-KE7xyzPa69yjRQIzJMO/view`

Do not download or save attachments/assets from these sources without Masson's explicit approval.

## Confirmed / User-Provided Team Prep

Confirmed or user-provided roster for prep:

- Karen Vera Sanchez - Co-President.
- Elliott Hayes - Co-President.
- Masson Sam - Chief Technology Officer.
- Aleena Malik - Chief Marketing Officer.
- Halley Maglio - Chief Outreach Officer.
- Lauren Smith - Chief Operating Officer.
- Sri Pamulapati - Chief Financial Officer.
- Ivana Vera - Co-Director of MCombinator.
- Sophie Figueroa - Co-Director of MCombinator.
- Devyn Sivin - Director of TrailBlaze.
- Fiona Jobson - Director of MTank.
- Grant Richmond - Director of Startup Career Fair.

Ready-to-implement Ivana entry once the image exists locally:

```js
{
  name: "Ivana Vera Sanchez",
  title: "Co-Director of MCombinator",
  linkedin: "https://www.linkedin.com/in/ivana-vera-2217b9307",
  image: "assets/ivana-vera-sanchez.jpg",
  imageStatus: "Provided in chat; needs to be saved into project before use.",
  bio: "Ivana is from Mexico City. She is a sophomore majoring in Industrial and Operations Engineering with a double minor in Entrepreneurship and Environmental Engineering. Her career aspirations involve socially driven impact, entrepreneurship, optimization, machine learning, and sustainability."
}
```

Confirmed co-president entries:

```js
[
  {
    name: "Karen Vera Sanchez",
    title: "Co-President",
    linkedin: "https://www.linkedin.com/in/kveragoblue/"
  },
  {
    name: "Elliott Hayes",
    title: "Co-President",
    linkedin: "https://www.linkedin.com/in/elliott-hayes-ba951a294/"
  }
]
```

Sophia Figueroa email info from June 17:

- Role: `MCombinator Co-director`.
- LinkedIn: `www.linkedin.com/in/figueroa-sophia`.
- Bio: `Sophia is a Sophomore from Grand Rapids, Michigan. She is studying computer science with interests in a business or entrepreneurship minor. Her career aspirations involve software engineering, AI, and cybersecurity.`
- Her headshot attachment exists in email but is not saved locally. Ask before downloading/saving it.

Ivana Vera Sanchez email info:

- Role: `Co-Director of MCombinator`.
- LinkedIn: `https://www.linkedin.com/in/ivana-vera-2217b9307`.
- Bio: `Ivana is from Mexico City. Currently a sophomore, majoring in Industrial and Operations Engineering with a double minor in Entrepreneurship and Environmental Engineering. Her career aspirations involve socially driven impact, entrepreneurship, optimization, machine learning, and sustainability.`
- Headshot was provided in chat. Save it as `assets/ivana-vera-sanchez.jpg` only if Masson has placed the image file into the project or explicitly approves saving/downloading it.

Fiona Jobson LinkedIn:

- Masson confirmed Fiona's LinkedIn on June 19, 2026: `https://www.linkedin.com/in/fiona-j-`.

Lauren Smith LinkedIn:

- Needs confirmation. Masson's June 19 note did not include a clear Lauren URL. Do not guess or publish a Lauren LinkedIn until confirmed.

Name/title cleanup:

- User called her `Sophie Figueroa`; email signature says `Sophia Figueroa`, and LinkedIn slug is `figueroa-sophia`. Confirm preferred display name before launch.
- User wrote `Ivana Vera`; latest bio says `Ivana Vera Sanchez`. Use `Ivana Vera Sanchez` unless she/Masson asks for a shorter display name.
- User wrote `Sri Pamulapati`; emails show `Srinitya Pamulapati`. Confirm preferred display name before launch.
- Use consistent title casing: `Co-Director of MCombinator`, `Director of TrailBlaze`, `Director of MTank`, etc.

Available team emails from MPowered headshot / leadership threads:

- Aleena Malik: `aleenam@umich.edu`.
- Halley Maglio: `halleyma@umich.edu`.
- Lauren Smith: `laurenis@umich.edu`.
- Srinitya Pamulapati: `srinitya@umich.edu`.
- Ivana Vera Sanchez: `ivanasan@umich.edu`.
- Sophia Figueroa: `sophfig@umich.edu`.
- Devyn Sivin: `devynsiv@umich.edu` / `devynssivin@gmail.com` appeared in one headshot email.
- Fiona Jobson: `fjobson@umich.edu`.
- Grant Richmond: `rigrant@umich.edu`.

Confirmed president context:

- Masson confirmed Karen Vera Sanchez and Elliott Hayes as MPowered Co-Presidents on June 19, 2026.
- Karen LinkedIn: `https://www.linkedin.com/in/kveragoblue/`.
- Elliott LinkedIn: `https://www.linkedin.com/in/elliott-hayes-ba951a294/`.
- Nicholas Moroz appears in an MPowered executive board meeting invite and OpenClaw opportunity thread; only include if confirmed.

## MCombinator Context

- Ivana Vera Sanchez emailed on June 9 about adding MCombinator to the MPowered website.
- The MCombinator team is working on a promotional campaign with CFE.
- CFE requested a website where people can learn more about the new program.
- Ivana shared a Google Doc named `MCombinator Website info`.
- Current CLI access could not read that doc body because the Docs API is disabled for the UMich OAuth project. Masson should open the doc manually or re-auth Docs before relying on its details.
- Until the doc is available, use only confirmed MCombinator framing and avoid invented application details, timelines, outcomes, or eligibility rules.

## Additional MPowered Context

- MPowered leadership application email gives useful public-facing language: MPowered is looking for people ready to build, lead, take initiative, and create an inclusive, energized community around entrepreneurship.
- Public MPowered Instagram from email signature: `https://instagram.com/mpoweredentrepreneurship`.
- Leadership application form from email: `https://forms.gle/mLm8XkYzzx47zRah6` historical 2026-2027 application; reuse only if still current.
- General meetings have been framed as required member meetings, usually 6-7 PM, with examples at the Michigan League Building and mass meetings.
- MTank event copy from March email: Shark Tank-style event where students pitch business ideas to a team of "sharks"; winner receives a prize; event includes free food and networking.
- MTank 2026 event example: Friday, March 27, 2026, 3:30-5 PM, Union Room 2210 ABC.
- MPowered headshots were coordinated for new exec/directors at the Robotics Building, 2505 Hayward St, Ann Arbor, MI 48109. This implies official exec/director headshots may exist from April 2026.
- Drop the Google Apps Script POKE SCRIPT issue from the active MPowered plate.
- Most useful next work is MPowered site iteration before the June 25 website check-in.

## Needs From MPowered

- Official domain decision.
- Strongest event photos/videos for hero, programs, and work section.
- Official MCombinator description, application timeline, audience, and CTA.
- Final team roster, titles, headshots, and LinkedIn links.
- Confirmation whether Sophia Figueroa should be added to the team page now, and whether her title should read `MCombinator Co-director`, `Co-Director of MCombinator`, or another house style.
- Confirmation that Ivana's provided headshot may be saved locally as `assets/ivana-vera-sanchez.jpg`.
- Preferred contact email/forms by route.
- Sponsor/startup partner logos if allowed.
- Accessibility and mobile QA before launch.

## Best Next Codex Tasks

1. Audit the existing pages in browser at `/`, `/team.html`, and `/contact.html`.
2. Strengthen the homepage hierarchy so it has a clearer join path, stronger program CTAs, real proof, and visible links to Instagram/application/contact.
3. Add or improve the entrepreneurship pathfinder/program selector.
4. Rebuild `team.html` around the confirmed roster; implement fully confirmed entries and keep missing facts private.
5. Improve MCombinator content using only confirmed copy until the Google Doc details are available.
6. Strengthen MTank copy with Shark Tank-style student pitch framing, prize, food, networking, and real event assets once approved.
7. Replace or localize remote MPowered media only after assets are approved/shared.
8. Run mobile checks for nav, hero, program grid, team cards, and contact routes.
9. Score the result using the rubric above and fix hard fails before calling it ready.

## Suggested First Codex Prompt

```text
Read AGENTS.md and CODEX_HANDOFF.md first. Use them as the source of truth.

Work on the MPowered Michigan static site. The goal is launch-quality iteration before the June 25 website check-in, not a broad framework rewrite.

Start by auditing index.html, team.html, contact.html, styles.css, and script.js. Then propose and implement the highest-ROI first pass:
- strengthen homepage hierarchy and conversion paths,
- add or improve the entrepreneurship pathfinder/program selector,
- make MCombinator clearer without inventing details,
- make team.html easier to update from the confirmed roster,
- preserve all existing functionality.

Do not invent missing bios, headshots, sponsors, stats, dates, application details, testimonials, or logos. Do not download or save attachments/assets without Masson's explicit approval.

Keep the site static and lightweight. Verify desktop/mobile behavior, nav, CTAs, reduced motion, and HTTP 200 for the main pages. Score the result against the rubric before calling it ready.
```

## Verification Commands

```bash
cd /Users/masclaw/.openclaw/workspace/mpowered-michigan-site
python3 -m http.server 5182 --bind 127.0.0.1
curl -I --max-time 3 http://127.0.0.1:5182/
curl -I --max-time 3 http://127.0.0.1:5182/team.html
curl -I --max-time 3 http://127.0.0.1:5182/contact.html
python3 -m json.tool assets/mpowered-loader.json >/dev/null
rg -n "TODO|placeholder|demo|lorem|fake|sample" .
```

## July 30 Team Card Interaction

- Team cards align to the start of each grid row instead of stretching to the tallest open card.
- Opening a biography expands only that person's card; neighboring LinkedIn and Bio controls stay in place.
- Every LinkedIn/action row shares the same left edge as the person's name.
- The shared stylesheet cache key is `20260730-team`.

## July 30 Partner Brand Marks

- Red Bull and GitHub use a dedicated large-format treatment in the Brand Clout tier instead of inheriting the smaller institutional-logo sizing.
- Keep these marks at roughly 112-144px on desktop and 104px on mobile so they remain visually credible beside the partner copy.
- The shared stylesheet cache key is `20260730-partners`.

## July 30 Team LinkedIn Alignment

- Team card bodies and LinkedIn/action rows explicitly remove inherited inline padding so the LinkedIn icon starts on the exact same left edge as each person's name.
- LinkedIn actions use a 16px icon and 14px label for clearer, less awkward visual weight.
- The shared stylesheet cache key is `20260730-team-actions`.

## July 30 Halley Maglio Bio

- Halley's confirmed public bio is now included in the shared team roster data and appears behind the Bio disclosure on `team.html`.
- The shared script cache key is `20260730-halley-bio`.

## July 30 Mobile Polish

- The main conversion paths were visually checked at a 390px phone viewport: homepage hero/pathfinder/programs, Team, Partners, Get Involved, MCombinator, and the shared program template.
- The document root now clips decorative overflow so homepage transforms cannot create a horizontal swipe.
- The mobile navigation has 48px touch targets plus viewport-safe scrolling for short screens.
- Shared program facts, steps, dates, homepage involvement cards, footer links, and extra-small team cards received targeted spacing and typography refinements.
- The shared stylesheet cache key is `20260730-mobile`.

## August 3 Leadership Roster Correction

- Masson Sam and Ivana Vera Sanchez are the current MPowered Co-Presidents.
- Elliott Hayes and Karen Vera Sanchez now appear in a lower Advisors section on `team.html`, each with the public title `Advisor`.
- Ivana no longer appears in the team page's Program Directors grid; Sophia Figueroa remains listed as Co-Director of MCombinator.
- Program-page references now identify Masson as Co-President, Ivana as MPowered Co-President, and Karen as an advisor.
- This correction supersedes the June 19 roster notes wherever they conflict.
- Shared CSS and JavaScript cache key: `20260803-leadership`.

## August 3 Team Portrait Centering

- Four-person officer and program-director rows are centered in a four-column grid on desktop and remain two columns on phones.
- Elliott Hayes and Karen Vera Sanchez now use horizontally centered portrait crops in the Advisors section.
- Shared CSS and JavaScript cache key: `20260803-team-centering`.

## August 4 Pre-Publish QA

- Audited all 13 HTML pages for internal links, hash targets, local images/assets, CSS URL references, and duplicate IDs; all passed.
- Verified the main external destinations. The team application Google Form resolves to the intended form and requires authentication; Instagram, Gallup, Pearson, Michigan Daily, Zell Lurie, and the remote 10,000 Pitches image returned successfully.
- Checked every page at 390x844 phone and 834x1112 tablet viewports. No page produced document-level horizontal overflow, and the responsive navigation fits within the phone viewport with seven complete routes.
- Visually reviewed the homepage, Team, and 10,000 Pitches pages at both breakpoints; browser console checks returned no errors.
- Corrected the MCombinator leadership labels so Sophia Figueroa remains Co-Director of MCombinator and Ivana Vera Sanchez is identified as MPowered Co-President.

## August 4 Official LinkedIn

- The official MPowered organization page is `https://www.linkedin.com/company/official-umich-mpowered-organization/`.
- Use the clean company URL without LinkedIn tracking parameters.
- The organization LinkedIn is linked from every page footer and appears as a primary social path on the homepage and Get Involved page.
- Shared stylesheet cache key: `20260804-linkedin`.

---

## MCombinator Deep Research (Added June 19, 2026)

Full MCombinator research is now in `MCOMBINATOR_RESEARCH.md`. Read it before working on MCombinator content.

Key additions:
- MCombinator is MPowered's one-semester pre-seed student startup accelerator
- 5-startup cohort, 4-phase curriculum (Problem & Market → MVP Sprint → Early Traction → Demo Day)
- Zero mandatory equity, micro-grants ($1,000-$2,000), exclusive mentorship
- CFE and Ross Business+Impact Studio partnerships confirmed
- Application timeline: open April 15, close Sept 13, cohort announced Sept 20
- Sophia Figueroa and Ivana Vera Sanchez are Managing Directors
- Give-Back Pledge: voluntary 1-2% SAFE or future donation

Do not invent: application URL, faculty names, sponsor logos, demo day dates, testimonials.
Title preference (Managing Director vs Co-Director) needs confirmation.

---

## CFE Deep Research (Added June 19, 2026)

Full CFE research is in `CFE_RESEARCH.md`. Read it before writing about CFE or the MCombinator-CFE partnership.

Key points:
- CFE founded 2008 by Dr. Thomas Zurbuchen, College of Engineering
- Mission: unlock entrepreneurial potential at UM through education, coaching, immersive experiences, industry connections
- 30,000+ students empowered, 30+ course sections
- Tagline: LEARN. LAUNCH. LEAD.
- CFE is the institutional backbone; MPowered is the student-led engine — they are symbiotic, not hierarchical
- Ivana Vera Sanchez personally bridges both: Trailblaze Director + ELP 2026-27 Cohort + MCombinator Managing Director
- MCombinator's CFE partnership gives teams access to tech innovation resources, expert faculty, and deep-tech/software tools
- Ross Business+Impact Studio is the second confirmed MCombinator partner (business frameworks, impact design, strategic ops)

---

## CFE & Ross Deep Research UPDATE (June 19, 2026)

Full research saved to `CFE_RESEARCH.md`. This replaces the earlier CFE section in this handoff.

Key additions from deep research:
- CFE operates on LEARN / LAUNCH / LEAD three-pillar structure
- Fuel program: rolling 4x/year, SBIR-style, stage-based grants ($500 Jumpstart to larger amounts), 12-week milestones
- ELP: year-long selective program with paired coaching, summer startup internships, US treks
- Perot Jain TechLab: 3 tracks (Mcity, Electrification, Climate Change), students embed in post-Series A startups
- Ross +Impact Studio: year-long incubator with Founders Program ($2K prototype funding, Friday coworkings, free breakfast, expert coaching) + Applebaum Impact Design Fellows
- 15-Credit Entrepreneurship Minor open to all undergrads
- 30+ ENTR course sections, 12-credit Graduate Certificate
- Ivana Vera Sanchez is the living bridge: MPowered Trailblaze Director + CFE ELP 2026-27 Cohort + MCombinator Managing Director + CFE blog contributor
- Collaboration page should show MPowered at the center of the CFE-Ross-MPowered triangle
