# Eddie Design System adoption

Implements [#2](https://github.com/Kev12502/git-cheat-sheet/issues/2). The site runs on
Eddie `0.81.0`, loaded from jsDelivr — no build step, no `package.json`.

```
eddie-design-tokens  bfw + bfw-dark themes and their self-hosted woff2 faces
eddie-web-components ed-page, ed-header, ed-main, ed-footer, ed-layout,
                     ed-layout-section, ed-layout-container, ed-section,
                     ed-heading, ed-text-passage, ed-code,
                     ed-grid, ed-link-list, ed-cluster
(no recipes — see the theme note below)
```

## What changed

| Before | After |
|---|---|
| 15 hand-authored custom properties, duplicated for dark mode | `bfw` / `bfw-dark` token stylesheets |
| 4 Google Fonts over CDN | Eddie's self-hosted League Gothic + Montserrat |
| 660 lines of bespoke CSS | 40 lines of layout glue, every value an `--ed-*` token |
| Hand-rolled `localStorage` theme toggle | `ed-select-field` on Eddie's theme contract |
| 11 hand-authored SVG + GSAP timelines | unchanged, but repainted in Eddie tokens |

`styles.css` defines no colours, no type scale and no component styling. If something
needs those, it should come from an Eddie component rather than from this repo.

## Theming

Eddie's contract, as `ed-r-theme-switcher` documents it: the `:root` tokens *are* the
default theme, and every alternative is a class on `<html>`, with the choice persisted
to `localStorage["ed-theme"]`. So this page loads `bfw/build/css/tokens.css` (`:root`,
light) plus `bfw-dark/build/css/bfw-dark.css` (class-scoped), and `<html>` carries no
theme class until Dark is chosen. Eddie's documented one-liner sits in `<head>` to
avoid a flash of light on a repeat visit.

The control is `ed-select-field` rather than the recipe, for one reason: the recipe
labels its options from the theme catalog — "BFW" and "BFW Dark" — and says explicitly
not to rename them per-site. This page wants "Light" and "Dark". It composes the same
primitive the recipe composes and uses the same storage key and the same class
mechanism, so the two remain interchangeable.

> Getting this wrong is worth recording: loading the class-scoped `.bfw` build and
> setting `class="bfw"` looks fine until someone picks the default theme. The class
> comes off, and with no `:root` tokens underneath, the whole page loses its styling
> while dark mode keeps working.

## The figures stay hand-drawn, on purpose

The eleven animated SVG figures were briefly rebuilt as `ed-diagram` specs and then
brought back, by request, because the Eddie versions lost too much. They are the one
part of this page that is **not** design-system components. What they are not is
off-brand: every colour, typeface and shadow in them resolves to an Eddie token, so
they theme correctly in both `bfw` and `bfw-dark`.

What Eddie could not carry, and why they are still hand-drawn:

1. **Node movement.** Clone, Push/Pull and Rebase are *about* a thing changing
   location. `ed-diagram` nodes have a fixed `position` and the motion vocabulary
   (draw, appear, step, travel, march) has no relocation.
2. **Narrated captions and replay.** Each scene narrates itself beat by beat and can
   be replayed. `ed-figure` is explicitly static ("No interactive states") and
   `ed-diagram` exposes no step event.
3. **Diff and conflict grammar.** `ed-code` is Prism-backed with
   `javascript|typescript|css|scss|bash|json` — no `diff` language, no line-level
   highlighting — so the `+`/`-` lines and the chosen conflict line could not be
   emphasised.

Everything else on the page is Eddie.

## Other gaps worked around

- **Table of contents.** Eddie has no scrollspy. `ed-layout-section behavior="sticky"`
  names a table of contents as its use case but nothing fills it. `main.js` drives
  Eddie's own `ed-link-list-item` through its documented `isActive` property rather
  than restyling the rows. Recipe candidate: `ed-r-toc`.
- **Resource notes.** `ed-link-list-item` has no per-row description slot, so the
  resource lists are `ed-text-passage` prose.

### Bug found while implementing

`ed-figure` collapses a slotted `ed-code`: every line renders on top of every other and
the figure shrinks to a narrow box. Bare `ed-code` renders correctly. `ed-figure`'s own
docs list "code sample" as a supported media slot, so this looks like a bug.

## Running it

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Opening `index.html` directly by double-clicking it also works: `main.js` is a classic
script rather than an ES module, because browsers block local modules over `file://`
and a module would leave every figure blank. Either way the first paint needs a network
connection — Eddie and GSAP both load from jsDelivr.
