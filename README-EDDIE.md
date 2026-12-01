# Eddie Design System adoption

Implements [#2](https://github.com/Kev12502/git-cheat-sheet/issues/2). The site runs on
Eddie `0.81.0`, loaded from jsDelivr — no build step, no `package.json`.

```
eddie-design-tokens  bfw + bfw-dark themes and their self-hosted woff2 faces
eddie-web-components ed-page, ed-header, ed-main, ed-footer, ed-layout,
                     ed-layout-section, ed-layout-container, ed-section,
                     ed-heading, ed-text-passage, ed-code, ed-diagram,
                     ed-grid, ed-link-list, ed-cluster
eddie-recipes        ed-r-theme-switcher
```

## What changed

| Before | After |
|---|---|
| 15 hand-authored custom properties, duplicated for dark mode | `bfw` / `bfw-dark` token stylesheets |
| 4 Google Fonts over CDN | Eddie's self-hosted League Gothic + Montserrat |
| 660 lines of bespoke CSS | 40 lines of layout glue, every value an `--ed-*` token |
| Hand-rolled `localStorage` theme toggle | `ed-r-theme-switcher` |
| 11 hand-authored SVG + GSAP timelines | 9 `ed-diagram` specs, 2 `ed-code` blocks |

`styles.css` defines no colours, no type scale and no component styling. If something
needs those, it should come from an Eddie component rather than from this repo.

## What is not fully carried over

These are the blockers from #2, confirmed against `0.81.0` while implementing. Nothing
here has been worked around by reimplementing Eddie's look in local CSS — the page
renders what Eddie can render and loses the rest.

1. **Motion.** Every scene was a 2.5–4s narrated choreography. `ed-diagram` offers
   `entrance` (plays once) and `steps` (Previous/Next). The scenes are now `entrance`,
   so the step-by-step narration is gone.
2. **Node movement.** Clone and Rebase were *about* a thing changing location. The
   diagram language has no relocation: nodes have a fixed `position`. Both now show
   the accurate end state — Rebase uses `status: "loose"` for the abandoned commits,
   which reads well — but the motion that made the point is gone.
3. **Diff and Merge conflict are not diagrams.** They are code with state. `ed-code`
   is Prism-backed with `javascript|typescript|css|scss|bash|json` — no `diff`
   grammar, no line-level highlighting — so the `+`/`-` and the chosen conflict line
   are plain text with no emphasis.
4. **Narrated caption and replay.** `ed-figure` is explicitly static ("No interactive
   states"), and `ed-diagram` exposes no step event, so the caption cannot narrate and
   there is no replay control. Each diagram's `title` now carries the sentence instead.
5. **Table of contents.** Eddie has no scrollspy. `ed-layout-section behavior="sticky"`
   names a table of contents as its use case but nothing fills it. `main.js` drives
   Eddie's own `ed-link-list-item` through its documented `isActive` property rather
   than restyling the rows, so the look stays Eddie's. Recipe candidate: `ed-r-toc`.
6. **Resource notes.** `ed-link-list-item` has no per-row description slot
   (`itemAfter` is for trailing bits like a count), so the resource lists are
   `ed-text-passage` prose rather than link lists.

### Bug found while implementing

`ed-figure` collapses a slotted `ed-code`: every line renders on top of every other and
the figure shrinks to a narrow box. Bare `ed-code` renders correctly. `ed-figure`'s own
docs list "code sample" as a supported media slot and "Pull-quote or code-sample
framing" as a use case, so this looks like a bug rather than misuse. The two code
blocks here are therefore unwrapped, with the caption as prose beneath.

## Running it

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The components lazy-load from jsDelivr, so the first
paint needs a network connection.
