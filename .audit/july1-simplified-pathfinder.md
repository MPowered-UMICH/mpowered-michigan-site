# July 1 simplified pathfinder (saved before June 19 restore)

Checkpoint commit: `90b578c` (script.js in that commit still had the simplified `PATHFINDER` array).

## What it was

- Eyebrow: "Find your path"
- Headline: "Where do you want to start?"
- 6 JS-rendered choices into `[data-pathfinder-choices]`
- White result card via `innerHTML` on `[data-pathfinder-result]`
- Default route: MCombinator (founder)

## To diff against June 19 restore

```bash
git show 90b578c:mpowered-michigan-site/script.js | rg -n PATHFINDER
```
