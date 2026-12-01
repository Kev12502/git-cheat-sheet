/**
 * Scenes in Eddie's diagram language (viz-diagram/1).
 *
 * `ed-diagram` takes its spec as a property, not an attribute, so the specs
 * live here rather than in the markup. Shape = kind, colour = category,
 * line pattern = status; the component renders the key and the text outline.
 *
 * Diff and Merge conflict are not here: they are code with state, so they are
 * `ed-code` in the markup. See the gap notes in README-EDDIE.md.
 */
const SCENES = {
  repo: {
    version: 1,
    title: "A repository is the project folder plus its history, and a host keeps a copy",
    type: "flow",
    categories: [
      { id: "work", label: "Working tree", variant: "viz-1" },
      { id: "history", label: "History", variant: "viz-2" },
      { id: "remote", label: "Remote", variant: "viz-3" }
    ],
    nodes: [
      { id: "readme", label: "README.md", shape: "box", category: "work", position: { x: 160, y: 80 } },
      { id: "app", label: "app.js", shape: "box", category: "work", position: { x: 160, y: 160 } },
      { id: "ignore", label: ".gitignore", shape: "box", category: "work", position: { x: 160, y: 240 } },
      { id: "git", label: ".git", shape: "box", category: "history", badge: "hidden", position: { x: 420, y: 160 } },
      { id: "origin", label: "origin", shape: "box", category: "remote", position: { x: 680, y: 160 } }
    ],
    groups: [{ id: "project", label: "project", members: ["readme", "app", "ignore", "git"] }],
    edges: [{ id: "r1", from: "git", to: "origin", label: "pushes to" }],
    animate: "entrance"
  },

  clone: {
    version: 1,
    title: "Clone copies the history from origin onto your machine and remembers where it came from",
    type: "flow",
    categories: [
      { id: "local", label: "Your machine", variant: "viz-1" },
      { id: "remote", label: "origin", variant: "viz-3" }
    ],
    nodes: [
      { id: "l-readme", label: "README.md", shape: "box", category: "local", position: { x: 160, y: 80 } },
      { id: "l-app", label: "app.js", shape: "box", category: "local", position: { x: 160, y: 160 } },
      { id: "l-hist", label: "history", shape: "box", category: "local", position: { x: 160, y: 240 } },
      { id: "o-readme", label: "README.md", shape: "box", category: "remote", position: { x: 700, y: 80 } },
      { id: "o-app", label: "app.js", shape: "box", category: "remote", position: { x: 700, y: 160 } },
      { id: "o-hist", label: "history", shape: "box", category: "remote", position: { x: 700, y: 240 } }
    ],
    groups: [
      { id: "yours", label: "your clone", members: ["l-readme", "l-app", "l-hist"] },
      { id: "theirs", label: "origin", members: ["o-readme", "o-app", "o-hist"] }
    ],
    edges: [{ id: "c1", from: "o-app", to: "l-app", label: "copies", live: true }],
    animate: "entrance"
  },

  branch: {
    version: 1,
    title: "A branch is a pointer that forks from a commit, leaving main untouched",
    type: "flow",
    categories: [
      { id: "main", label: "main", variant: "viz-2" },
      { id: "feature", label: "feature", variant: "viz-1" }
    ],
    nodes: [
      { id: "a", label: "a", shape: "circle", category: "main", position: { x: 140, y: 250 } },
      { id: "b", label: "b", shape: "circle", category: "main", position: { x: 300, y: 250 } },
      { id: "c", label: "c", shape: "circle", category: "main", position: { x: 460, y: 250 }, current: true },
      { id: "f1", label: "d", shape: "circle", category: "feature", position: { x: 460, y: 90 } },
      { id: "f2", label: "e", shape: "circle", category: "feature", position: { x: 620, y: 90 } }
    ],
    edges: [
      { id: "b1", from: "a", to: "b" },
      { id: "b2", from: "b", to: "c" },
      { id: "b3", from: "b", to: "f1", label: "branches" },
      { id: "b4", from: "f1", to: "f2" }
    ],
    animate: "entrance"
  },

  commit: {
    version: 1,
    title: "A commit seals the staged changes as one snapshot with a message saying why",
    type: "flow",
    categories: [
      { id: "work", label: "Working tree", variant: "viz-1" },
      { id: "stage", label: "Staging area", variant: "viz-4" },
      { id: "history", label: "History", variant: "viz-2" }
    ],
    nodes: [
      { id: "edited", label: "edited files", shape: "box", category: "work", position: { x: 160, y: 160 } },
      { id: "staged", label: "staged changes", shape: "box", category: "stage", position: { x: 430, y: 160 } },
      { id: "snapshot", label: "a1b2c3", shape: "circle", category: "history", position: { x: 700, y: 160 }, current: true }
    ],
    edges: [
      { id: "m1", from: "edited", to: "staged", label: "git add" },
      { id: "m2", from: "staged", to: "snapshot", label: "git commit" }
    ],
    annotations: [
      { id: "why", kind: "leader", target: "snapshot", at: [700, 280], text: "the message records why" }
    ],
    animate: "entrance"
  },

  "push-pull": {
    version: 1,
    title: "Push sends your commits to origin; pull brings back the ones you do not have",
    type: "flow",
    categories: [
      { id: "local", label: "Your branch", variant: "viz-1" },
      { id: "remote", label: "origin/main", variant: "viz-3" }
    ],
    nodes: [
      { id: "mine", label: "your branch", shape: "box", category: "local", position: { x: 170, y: 160 } },
      { id: "theirs", label: "origin/main", shape: "box", category: "remote", position: { x: 690, y: 160 } }
    ],
    edges: [
      { id: "p1", from: "mine", to: "theirs", label: "git push", live: true },
      { id: "p2", from: "theirs", to: "mine", label: "git pull", live: true }
    ],
    animate: "entrance"
  },

  merge: {
    version: 1,
    title: "Merge joins two lines of history with a commit that has two parents",
    type: "flow",
    categories: [
      { id: "main", label: "main", variant: "viz-2" },
      { id: "feature", label: "feature", variant: "viz-1" },
      { id: "join", label: "Merge commit", variant: "viz-4" }
    ],
    nodes: [
      { id: "a", label: "a", shape: "circle", category: "main", position: { x: 130, y: 250 } },
      { id: "b", label: "b", shape: "circle", category: "main", position: { x: 280, y: 250 } },
      { id: "c", label: "c", shape: "circle", category: "main", position: { x: 430, y: 250 } },
      { id: "f1", label: "d", shape: "circle", category: "feature", position: { x: 430, y: 90 } },
      { id: "f2", label: "e", shape: "circle", category: "feature", position: { x: 580, y: 90 } },
      { id: "m", label: "merge", shape: "circle", category: "join", position: { x: 780, y: 250 }, current: true }
    ],
    edges: [
      { id: "g1", from: "a", to: "b" },
      { id: "g2", from: "b", to: "c" },
      { id: "g3", from: "c", to: "m" },
      { id: "g4", from: "b", to: "f1" },
      { id: "g5", from: "f1", to: "f2" },
      { id: "g6", from: "f2", to: "m", label: "merges" }
    ],
    animate: "entrance"
  },

  rebase: {
    version: 1,
    title: "Rebase replays your commits on top of the latest main, leaving the originals behind",
    type: "flow",
    categories: [
      { id: "main", label: "main", variant: "viz-2" },
      { id: "replayed", label: "Replayed commits", variant: "viz-1" },
      { id: "old", label: "Original commits, now unreferenced", variant: "viz-3" }
    ],
    nodes: [
      { id: "a", label: "a", shape: "circle", category: "main", position: { x: 130, y: 250 } },
      { id: "b", label: "b", shape: "circle", category: "main", position: { x: 280, y: 250 } },
      { id: "e", label: "e", shape: "circle", category: "main", position: { x: 430, y: 250 } },
      { id: "c2", label: "c′", shape: "circle", category: "replayed", position: { x: 600, y: 250 } },
      { id: "d2", label: "d′", shape: "circle", category: "replayed", position: { x: 780, y: 250 }, current: true },
      { id: "c1", label: "c", shape: "circle", category: "old", position: { x: 430, y: 90 } },
      { id: "d1", label: "d", shape: "circle", category: "old", position: { x: 580, y: 90 } }
    ],
    edges: [
      { id: "rb1", from: "a", to: "b" },
      { id: "rb2", from: "b", to: "e" },
      { id: "rb3", from: "e", to: "c2" },
      { id: "rb4", from: "c2", to: "d2" },
      { id: "rb5", from: "b", to: "c1", status: "loose" },
      { id: "rb6", from: "c1", to: "d1", status: "loose" }
    ],
    animate: "entrance"
  },

  "pull-request": {
    version: 1,
    title: "A pull request is where a branch is reviewed before it joins main",
    type: "flow",
    categories: [
      { id: "feature", label: "feature", variant: "viz-1" },
      { id: "review", label: "Review", variant: "viz-4" },
      { id: "main", label: "main", variant: "viz-2" }
    ],
    nodes: [
      { id: "branch", label: "feature branch", shape: "box", category: "feature", position: { x: 170, y: 160 } },
      { id: "pr", label: "pull request", shape: "box", category: "review", position: { x: 430, y: 160 } },
      { id: "main", label: "main", shape: "box", category: "main", position: { x: 690, y: 160 } }
    ],
    edges: [
      { id: "pr1", from: "branch", to: "pr", label: "opens" },
      { id: "pr2", from: "pr", to: "main", label: "merges" }
    ],
    annotations: [
      { id: "checks", kind: "leader", target: "pr", at: [430, 280], text: "review and checks run here" }
    ],
    animate: "entrance"
  },

  issue: {
    version: 1,
    title: "An issue is a ticket that stays open until a change closes the loop",
    type: "flow",
    categories: [
      { id: "track", label: "Tracked work", variant: "viz-4" },
      { id: "work", label: "The change", variant: "viz-1" },
      { id: "done", label: "Closed", variant: "viz-2" }
    ],
    nodes: [
      { id: "ticket", label: "issue #42", shape: "box", category: "track", badge: "bug", position: { x: 170, y: 160 } },
      { id: "change", label: "branch and commits", shape: "box", category: "work", position: { x: 430, y: 160 } },
      { id: "closed", label: "closed by pull request", shape: "pill", category: "done", position: { x: 700, y: 160 } }
    ],
    edges: [
      { id: "i1", from: "ticket", to: "change", label: "picked up" },
      { id: "i2", from: "change", to: "closed", label: "closes" }
    ],
    animate: "entrance"
  }
};

for (const el of document.querySelectorAll("ed-diagram[data-scene]")) {
  const spec = SCENES[el.dataset.scene];
  if (spec) el.spec = spec;
}

/**
 * Table of contents, marking the section in view.
 *
 * Eddie has no scrollspy — `ed-layout-section behavior="sticky"` names a table
 * of contents as its use case, but nothing fills it. This drives Eddie's own
 * `ed-link-list-item` through its documented `isActive` property rather than
 * restyling the rows, so the look stays Eddie's. Recipe candidate: ed-r-toc.
 */
const items = [...document.querySelectorAll(".toc ed-link-list-item")];
const sections = [...document.querySelectorAll("ed-section.concept")];

if ("IntersectionObserver" in window && items.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const item of items) {
          item.isActive = item.getAttribute("href") === "#" + entry.target.id;
        }
      }
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
  );
  sections.forEach((section) => spy.observe(section));
}
