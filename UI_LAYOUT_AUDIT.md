# MPowered UI and Layout Audit

Date: July 20, 2026

## Overall

Score: 79/100

The site has a clear Michigan identity, real program photography, strong color recognition, and working conversion paths. The experience is credible, but the homepage still feels flatter and more template-driven than the organization itself.

## Fixed in this pass

- Replaced every site header, favicon, and partner hero reference with the supplied official MPowered Entrepreneurship logo.
- Used a new asset filename to prevent the browser from reusing the previous cached logo.
- Converted Freako Logistics into a standard partner story with a name and description.
- Cropped the unusually wide transparent Freako source canvas through a reusable frame so it aligns with the other partner marks.
- Added a white presentation panel behind the official wordmark in the dark partner hero for reliable contrast.
- Corrected intrinsic logo dimensions to reduce layout shift.
- Removed every em dash and en dash from public HTML, CSS, and JavaScript.

## What is working

- Brand recognition is immediate through Michigan blue and maize.
- The site uses real people and event imagery rather than generic startup stock imagery.
- The programs are easy to find and each has a dedicated destination.
- The MCombinator application and general contact paths are clear.
- Reduced-motion handling is present.

## Highest priority improvements

### 1. Give the homepage a signature interaction

Add a compact program pathfinder directly after the About section. A student should be able to choose what they want to do, such as build a startup, pitch an idea, find a startup job, teach, or join a team, and immediately see the best program.

### 2. Simplify the hero

The hero currently asks the visitor to process the main message, two actions, and a program promotion at once. Keep one primary action and one quieter secondary path. Move the MCombinator promotion into the program flow.

### 3. Replace the three-card history row

The equal-card history grid feels generic. Use a short horizontal timeline or one strong archival image with three dated milestones. This would make the section feel more specific to MPowered.

### 4. Create stronger hierarchy across program pages

The program pages share nearly identical section rhythms. Give each program one distinct visual device, such as a pitch timer for 1,000 Pitches, a cohort timeline for MCombinator, or an employer and role rail for the Startup Career Fair.

### 5. Reserve media space consistently

Only a minority of content images currently declare intrinsic dimensions in the markup. Adding width and height data to the remaining images would reduce small layout shifts as pages load.

## Section verdicts

- Best section: Programs, because the breadth of opportunities is clear and links are direct.
- Weakest section: History, because its structure could belong to almost any student organization.
- Motion: Useful and restrained, but mostly limited to reveal effects.
- Conversion: Clear, though the homepage hero splits attention between multiple actions.
- Missing asset opportunity: A small set of high-quality archival photos and program-specific action shots would unlock the biggest visual improvement.
