# MPowered Michigan Site Handoff

## July 2026 Asset Integration Pass

- Fall 2026 MPowered application form (confirmed): `https://forms.gle/p5iEdFiHLDt48kzQ7`
- Added Esferica as an MPowered partner (homepage strip + `partners.html`). Replace `assets/partners/esferica.svg` with the official logo export when available.
- Innovation Challenge page now uses CFE-confirmed event framing (Duderstadt Center, Freenove robotics, GitHub/Freenove/Spherical Logistics/CFE sponsors, prize tiers) plus links to the CFE recap and Google Photos album: `https://photos.app.goo.gl/VJv6fzXSnRH2dH8n7`
- Interim brand SVGs added from chat-provided logo art:
  - `assets/mpowered-wordmark.svg` (navy text for light backgrounds)
  - `assets/mpowered-wordmark-dark.svg` (white text for blue header)
  - `assets/programs/mcombinator-logo.svg`
- If chat-uploaded PNG exports do not land in the workspace, drag official exports into those paths to replace the interim SVGs.
- Pending local exports from `.ai` source files (user paths on Mac):
  - `mpowered (1).ai` → replace `assets/mpowered-wordmark.svg` (or add PNG export)
  - `m combinator art files all (1).ai` → replace `assets/programs/mcombinator-logo.svg`
- Google Photos album should be downloaded/exported into `assets/programs/innovation-challenge/` before swapping hero media off logo placeholders.

## July 2026 Logo Asset Drop (Pending)

- Leadership confirmed new logo assets are coming. Hold program and partner logo updates until files are provided in chat or placed under `assets/programs/` and `assets/partners/`.
- Homepage partner strip targets: `assets/partners/michigan.png`, `ross-impact.png`, `redbull.svg`, `github-logo.svg`, `spark.svg`, `zli-logo.png`.
- Program tile targets: `assets/programs/mco-logo.svg`, `scf-gif.gif`, `mtank.png`, `trailblaze.gif`, `ic-logo-16x9.png`, `marketing-logo.png`, `1kp-logo.png`.
- Do not download or localize remote assets without Masson's explicit approval. Swap paths only after approved files exist locally.

## July 2026 Homepage Hero Pass

- Homepage hero ("Build what's next at Michigan.") now uses a split layout so the full team group photo stays visible without a dark overlay wash.
- Em dashes were removed from homepage public copy per leadership feedback.

## June 19 Programs, Partners, and MCombinator Launch Pass

- Team page is complete for this pass and was not reworked.
- Homepage projects now use a seven-program tabbed editorial stage instead of an equal-weight directory. MCombinator is flagship; Startup Career Fair and MTank are heavy; the remaining four programs have restrained secondary treatment.
- `partners.html` now presents six approved partners in three relationship tiers, with a homepage preview and a Become a Partner mail route.
- `programs/mcombinator.html` now reflects `MCOMBINATOR_RESEARCH.md` and `CFE_RESEARCH.md`, including benefits, curriculum, culture, partnerships, leadership, and confirmed 2026 timeline.
- Do not replace the MCombinator Apply Now mail route with a guessed URL. Publish a form URL only when MPowered confirms it.
- New program-state motion is user-controlled, keyboard-accessible, and reduced-motion safe.

## June 19 Confirmed Team Roster Correction

- `TEAM_ROSTER` in `script.js` is the public source of truth: Karen Vera Sanchez, Elliott Hayes, Masson Sam, Aleena Malik, Halley Maglio, Lauren Smith, Srinitya Pamulapati, Ivana Vera Sanchez, Sophia Figueroa, Devyn Sivin, Fiona Jobson, and Grant Richmond.
- Do not restore old official-site roster names or roles.
- Lauren has no confirmed LinkedIn and must render without a LinkedIn link.
- Only Ivana and Sophia currently have confirmed bios. Ivana's local headshot path remains unused until the file exists or saving is approved.
- Program pages now show Grant for Startup Career Fair, Fiona for MTank, Devyn for TrailBlaze, and a neutral contact route for Innovation Challenge because no current director was confirmed.
- Approved local imagery now covers Karen, Elliott, Masson, Fiona, and the team-page group hero. Remaining portraits were not retrievable through public LinkedIn access; keep placeholders unless logged-in Chrome use or another asset source is explicitly approved.

## June 19 Codex Immersive Redesign

- Reassessed the former box-heavy build at 68/100; do not reuse the previous inflated 91/100 score.
- Homepage now centers real Startup Career Fair media, large Michigan-specific type, an editorial program index, and distinct full-width section rhythms.
- The entrepreneurship pathfinder is the signature interaction and must remain user-controlled and reduced-motion safe.
- MCombinator remains prominent but uses confirmed facts only.
- Team members use large 4:5 portrait frames. Missing approved headshots use restrained numbered frames, and optional bio dropdowns render only for confirmed bios.
- Program detail pages use landscape media and border-led editorial sidebars instead of square imagery and floating word boxes.
- No files or attachments were downloaded. Remote official MPowered program media remains a launch dependency and should be localized only after approval.

## June 19 Quality Layer - Applied Skills

The `website-experience-builder` and `site-quality-rubric-neighbormind-level` skills are now applied and should shape the next Cursor pass.

Reading this as: a University of Michigan student entrepreneurship organization site for students, founders, sponsors, alumni, and the broader Michigan startup ecosystem, with a Michigan-bold, ambitious, student-led, credible, energetic feel, where the main conversions are joining the interest list/newsletter, exploring programs/events, and giving sponsors/alumni a clear engagement path.

Experience loop for this project:

- Hook: MPowered is the student-led entrepreneurship home at Michigan.
- Orient: visitors quickly understand programs, events, team, and how to get involved.
- Invite: visitors choose their path: curious student, founder, sponsor, alumni, event attendee.
- Prove: real programs, events, team, photos, social presence, event examples, sponsor/alumni context.
- Reward: each section or interaction gives visitors a clearer program, event, person, or next step.
- Convert: join interest list, subscribe, attend an event, explore a program, or contact MPowered.

Quality bar:

- Build toward a 90+/100 on the Ultimate Website Experience Rubric before launch review.
- Hard fails: generic hero, no clear conversion path, no signature moment, repeated card grids only, invented proof, broken mobile layout, broken contact path, unmotivated motion, ignored reduced-motion, or visible jank.
- Signature moment target: an entrepreneurship pathfinder or program selector that routes visitors toward MCombinator, MTank, TrailBlaze, Startup Career Fair, newsletter, student involvement, or sponsor/alumni contact.
- Motion should explain, guide, respond, connect state, or express MPowered's brand character. Avoid random parallax, auto-advancing key content, custom cursors, decorative particles, and motion that fights CTAs.
- Use real MPowered assets and facts. If proof is missing, mark the content gap honestly in comments or this handoff, not with fake public-facing claims.
- Preserve the June 18 prep below. It remains the source of truth for roster notes, email-derived content, Drive references, asset constraints, and no-download boundaries.

## Current Iteration Context - June 18, 2026

Mas wants this project opened in Cursor and prepared for heavy iteration. Treat this as the active MPowered site workspace.

Cursor should start by tightening the existing static site rather than replacing it. The site already has a strong foundation, but the next pass should make it launch-ready: final team data, better real assets, cleaner hierarchy, and sharper MPowered-specific copy.

Fresh input from email:

- Sophia Figueroa sent website info on June 17.
- Role: `MCombinator Co-director`
- LinkedIn: `www.linkedin.com/in/figueroa-sophia`
- Bio: `Sophia is a Sophomore from Grand Rapids, Michigan. She is studying computer science with interests in a business or entrepreneurship minor. Her career aspirations involve software engineering, AI, and cybersecurity.`
- She attached a headshot, but it has not been downloaded into this project. Ask before downloading/saving email attachments.
- Ivana Vera Sanchez sent her website info and headshot.
- Role: `Co-Director of MCombinator`
- LinkedIn: `https://www.linkedin.com/in/ivana-vera-2217b9307`
- Bio: `Ivana is from Mexico City. Currently a sophomore, majoring in Industrial and Operations Engineering with a double minor in Entrepreneurship and Environmental Engineering. Her career aspirations involve socially driven impact, entrepreneurship, optimization, machine learning, and sustainability.`
- Headshot: user provided a portrait photo in chat. Save it as `assets/ivana-vera-sanchez.jpg` only if Masson has placed the image file into the project or explicitly approves saving/downloading it. Use object-position tuned for her face/upper body.
- Ivana said the bio can be expanded if needed; do not invent extra personal details. Light copy polish is okay, but keep the facts intact.
- Ivana Vera Sanchez emailed on June 9 about adding MCombinator to the MPowered website. The MCombinator team is working on a promotional campaign with CFE, and CFE requested a website where people can learn more about the new program.
- Ivana shared a Google Doc named `MCombinator Website info`: `https://docs.google.com/document/d/1fetQ5ILO-8fVELTHN467UooSspPRDzI04yZY5Ks-8yw/edit`
- Current CLI access cannot read that doc body because the Docs API is disabled for the UMich OAuth project. Cursor/Masson should open the doc manually or re-auth Docs before relying on its details.
- MPowered leadership application email gives useful public-facing language: MPowered is looking for people ready to build, lead, take initiative, and create an inclusive, energized community around entrepreneurship.
- Public MPowered Instagram from email signature: `https://instagram.com/mpoweredentrepreneurship`
- Leadership application form from email: `https://forms.gle/mLm8XkYzzx47zRah6` (historical 2026-2027 application; reuse only if still current).
- General meetings have been framed as required member meetings, usually 6-7 PM, with examples at the Michigan League Building and mass meetings.
- MTank event copy from March email: Shark Tank-style event where students pitch business ideas to a team of "sharks"; winner receives a prize; event includes free food and networking.
- MTank 2026 event example: Friday, March 27, 2026, 3:30-5 PM, Union Room 2210 ABC.
- MPowered headshots were coordinated for new exec/directors at the Robotics Building, 2505 Hayward St, Ann Arbor, MI 48109. This implies there may be official exec/director headshots available from April 2026.

Important working decision:

- Drop the Google Apps Script POKE SCRIPT issue from the active MPowered plate.
- The most useful next work is MPowered site iteration before the June 25 website check-in.

## Preview

Local preview is running at:

```bash
http://127.0.0.1:5182/
```

If the server is not running:

```bash
cd /Users/masclaw/.openclaw/workspace/mpowered-michigan-site
python3 -m http.server 5182 --bind 127.0.0.1
```

Current pages:

- `index.html` - home, programs, history, work, MCombinator, join/contact CTA
- `team.html` - executive team and program directors
- `contact.html` - contact routes for students, startups, CFE/partners, community

## Direction

Build direction: Michigan bold startup club. It should feel credible for University of Michigan, energetic enough for student builders, and polished enough for CFE/startup partners.

Avoid making it feel template-made or AI-generated:

- Use real MPowered facts, events, and people.
- Keep sections purposeful and avoid repeating the same message.
- Keep motion clean, useful, and tied to the programs.
- Avoid gimmicks like custom cursors, random particles, or decorative blobs.
- Do not mention that this is a demo anywhere in the public site.

## What Is Already Implemented

- Static HTML/CSS/JS site with no build step.
- Responsive navigation with mobile menu.
- Lottie loader using `assets/mpowered-loader.json` and `assets/lottie.min.js`.
- Scroll reveal animations.
- Program interaction rail for Innovation Challenge, Startup Career Fair, MTank, TrailBlaze, Marketing, and MCombinator.
- MTank visual includes a subtle shark-fin animation.
- Real MPowered stats and program framing from the existing MPowered website.
- Team page with Masson Sam added as Chief Technology Officer.
- Masson headshot is local at `assets/masson-sam.jpg`.
- Masson LinkedIn is set to `https://www.linkedin.com/in/masson-sam`.

## Current Content Sources

Official MPowered site:

- `https://mpowered.umich.edu/`
- Team page: `https://mpowered.umich.edu/team.html`

Remote media currently references official MPowered site assets:

- Startup Career Fair: `https://mpowered.umich.edu/img/scf-gif.gif`
- TrailBlaze: `https://mpowered.umich.edu/img/trailblaze-gif.gif`
- MTank: `https://mpowered.umich.edu/img/final_mtank2_16x9.png`
- Current team headshots from `https://mpowered.umich.edu/img/...`

Important: these remote images are not downloaded into the project yet. Replace them with approved local MPowered assets when the team shares photos/videos.

## Team Notes

Confirmed / user-provided roster for prep:

- Karen Vera Sanchez - Co-President
- Elliott Hayes - Co-President
- Masson Sam - Chief Technology Officer
- Aleena Malik - Chief Marketing Officer
- Halley Maglio - Chief Outreach Officer
- Lauren Smith - Chief Operating Officer
- Sri Pamulapati - Chief Financial Officer
- Ivana Vera - Co-Director of MCombinator
- Sophie Figueroa - Co-Director of MCombinator
- Devyn Sivin - Director of TrailBlaze
- Fiona Jobson - Director of MTank
- Grant Richmond - Director of Startup Career Fair

Ready-to-implement team entries:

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

Confirmed Fiona LinkedIn:

- Fiona Jobson: `https://www.linkedin.com/in/fiona-j-`

Lauren Smith LinkedIn:

- Needs confirmation. Masson's June 19 note did not include a clear Lauren URL. Do not guess or publish a Lauren LinkedIn until confirmed.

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

Confirmed president context:

- Masson confirmed Karen Vera Sanchez and Elliott Hayes as MPowered Co-Presidents on June 19, 2026.
- Karen LinkedIn: `https://www.linkedin.com/in/kveragoblue/`.
- Elliott LinkedIn: `https://www.linkedin.com/in/elliott-hayes-ba951a294/`.
- Nicholas Moroz appears in an MPowered executive board meeting invite and OpenClaw opportunity thread; only include if confirmed.

Name/title cleanup needed:

- User called her `Sophie Figueroa`; email signature says `Sophia Figueroa`, and her LinkedIn slug is `figueroa-sophia`. Confirm preferred display name before launch.
- User wrote `Ivana Vera`; latest provided bio says `Ivana Vera Sanchez`. Use `Ivana Vera Sanchez` unless she/Masson asks for a shorter display name.
- User wrote `Sri Pamulapati`; emails show `Srinitya Pamulapati`. Confirm preferred display name before launch.
- Use consistent title casing: `Co-Director of MCombinator`, `Director of TrailBlaze`, `Director of MTank`, etc.
- Double-check final spelling, class years, bios, LinkedIn links, and headshots before launch.

Available team emails from MPowered headshot / leadership threads:

- Aleena Malik: `aleenam@umich.edu`
- Halley Maglio: `halleyma@umich.edu`
- Lauren Smith: `laurenis@umich.edu`
- Srinitya Pamulapati: `srinitya@umich.edu`
- Ivana Vera Sanchez: `ivanasan@umich.edu`
- Sophia Figueroa: `sophfig@umich.edu`
- Devyn Sivin: `devynsiv@umich.edu` / `devynssivin@gmail.com` appeared in one headshot email
- Fiona Jobson: `fjobson@umich.edu`
- Grant Richmond: `rigrant@umich.edu`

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

## Useful Drive / Email Artifacts

Do not download or save attachments/assets without Masson's explicit approval. These are prep references Cursor can ask Masson to open, review, or approve.

- `MCombinator Website info`: `https://docs.google.com/document/d/1fetQ5ILO-8fVELTHN467UooSspPRDzI04yZY5Ks-8yw/edit`
- `MTank Instagram 25-26`: `https://docs.google.com/document/d/1guO2G1Mo8TZY2TNTj0IZPZMx9LGkaW8A0JdPBkLnGlo/edit`
- `MTank Marketing Deliverables`: `https://docs.google.com/document/d/1ypSY0fELO8wFqPdlbdlVyO2lBmWaf_X-bIiZnPhWXOM/edit`
- `Network MPowered`: `https://docs.google.com/spreadsheets/d/1CY4gCEA2BlKKCTKUFo35O_OtdeZNI6nT8aNaV4rlshw/edit`
- `MTank 2026 Event`: `https://docs.google.com/presentation/d/1GQ5Dpha-XHlusEcrUnNufUbWuLyF3Oulxaj_MxhK5u4/edit`
- `MTank Marketing 2025-2026` folder: `https://drive.google.com/drive/folders/1Q2fOBCPYGkH2C9e89RZtHia3rzgYfoWJ`
- `MTank Logo.jpg`: `https://drive.google.com/file/d/19HqMyzFKJZxARM3UuqHKxTZ99cR0DOsd/view`
- `MTank Poster 2026 Draft 2`: `https://drive.google.com/file/d/1sBJy3eJ6Dvbzt8Qkm6DAFy5bvonGq8_S/view`
- `Fav part of mpowered 2.mp4`: `https://drive.google.com/file/d/10XkZbD5l84o_-KE7xyzPa69yjRQIzJMO/view`
- Sophia/Sophie Figueroa headshot exists as a June 17 email attachment but is not saved locally.
- Ivana Vera Sanchez headshot was provided in chat, but Cursor should use the local file only after it exists in `assets/`.

## Best Next Cursor Tasks

1. Audit the existing pages in browser at `http://127.0.0.1:5182/`, `/team.html`, and `/contact.html`.
2. Rebuild `team.html` around the confirmed roster above; implement Ivana immediately once her image exists locally, and mark missing bios/headshots/LinkedIn as content gaps instead of inventing details.
3. Add or strengthen MCombinator on the homepage using only confirmed copy: new program, connected to a CFE promotional campaign, needs a learn-more web presence. Pull exact details from the Google Doc once Masson opens it.
4. Improve homepage hierarchy so it feels less like a polished draft and more like a real student organization site: clearer join path, stronger program CTAs, proof from real MPowered events, and visible links to Instagram/application/contact.
5. Strengthen MTank copy with the Shark Tank-style student pitch framing, prize, food, networking, and real event assets once approved.
6. Replace or localize remote MPowered media only after assets are approved/shared.
7. Run mobile checks for nav, hero, program grid, team cards, and contact routes.
8. Keep the design Michigan-bold: maize/blue foundation, strong grid, crisp typography, real content, no generic startup-template filler.

## Cursor Prompt For Tonight

```text
Read CURSOR_HANDOFF.md first and use it as the source of truth.

Tonight's job is prep for heavy MPowered iteration, with the June 19 quality layer applied. Do not full-redesign unless the current structure blocks the quality bar.

Start with the team page, MCombinator content, and homepage experience loop. Make the content easier to iterate on by organizing the confirmed roster, adding clear placeholders for missing bios/headshots, and implementing any fully confirmed entries.

Implement Ivana Vera Sanchez as a ready-to-use team member once her image is available locally:
- Name: Ivana Vera Sanchez
- Title: Co-Director of MCombinator
- LinkedIn: https://www.linkedin.com/in/ivana-vera-2217b9307
- Image path to use once saved: assets/ivana-vera-sanchez.jpg
- Bio: Ivana is from Mexico City. She is a sophomore majoring in Industrial and Operations Engineering with a double minor in Entrepreneurship and Environmental Engineering. Her career aspirations involve socially driven impact, entrepreneurship, optimization, machine learning, and sustainability.

Do not invent missing bios, class years, headshots, or links. If a team member lacks content, keep the structure ready and mark the gap clearly in the code or handoff, not in public-facing copy.

Add or improve one signature moment: preferably an entrepreneurship pathfinder or program selector that helps visitors choose between MCombinator, MTank, TrailBlaze, Startup Career Fair, newsletter, student involvement, or sponsor/alumni contact.

Keep the site static and lightweight. Preserve current functionality. Make small, testable changes and check desktop/mobile layout after each meaningful pass. Score the result against the Ultimate Website Experience Rubric before calling it ready.
```

## Files To Edit Next

- `index.html` for structure and copy.
- `styles.css` for visual system, responsive behavior, and animations.
- `script.js` for loader, reveal animation, nav, and program rail behavior.
- `team.html` for roster updates.
- `contact.html` for final contact routes and forms.

## QA Already Done

- Server responds with HTTP 200 for `/`, `/team.html`, and `/contact.html`.
- Lottie JSON validates with `python3 -m json.tool`.
- Public copy was scanned for demo/placeholder/TODO language.
- Old Chief Operating Officer wording was removed.
