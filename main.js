/**
 * The eleven figures are hand-drawn SVG driven by GSAP, not ed-diagram.
 *
 * Eddie's diagram language cannot carry them: it has no way to move a node
 * between groups (Clone, Push/Pull, Rebase), no narrated caption or replay,
 * and no diff or conflict grammar for the two code scenes. They are kept as
 * they were, repainted in Eddie tokens so they still theme with bfw/bfw-dark.
 * See README-EDDIE.md.
 *
 * Deliberately a classic script, not a module: browsers block local ES modules
 * over file://, so a module here would leave every figure blank for anyone who
 * opens index.html by double-clicking it.
 */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!window.gsap) {
    document.querySelectorAll("[data-caption]").forEach((node) => {
      node.textContent = "The animation library did not load. The figure stays on its opening frame.";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  function say(tl, caption, text, at) {
    tl.call(() => {
      caption.textContent = text;
    }, null, at);
  }

  function draw(tl, el, at, duration) {
    tl.fromTo(
      el,
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: duration || 0.6, ease: "power1.inOut" },
      at
    );
  }

  function show(tl, el, at, duration) {
    tl.fromTo(
      el,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: duration || 0.35, ease: "power1.out" },
      at
    );
  }

  function hide(tl, el, at, duration) {
    tl.to(el, { autoAlpha: 0, duration: duration || 0.3 }, at);
  }

  const scenes = {
    repo(tl, svg, caption) {
      say(tl, caption, "A repository starts as a project folder.", 0);
      show(tl, svg.querySelector(".files"), 0.2);
      say(tl, caption, "git init adds a .git directory. That is the history.", 1);
      show(tl, svg.querySelector(".gitbadge"), 1.05);
      say(tl, caption, "A host such as GitHub is a remote copy, usually named origin.", 1.8);
      draw(tl, svg.querySelector(".link"), 1.85, 0.45);
      show(tl, svg.querySelector(".remote"), 2.15);
    },

    clone(tl, svg, caption) {
      say(tl, caption, "origin already holds the project and its history.", 0);
      say(tl, caption, "git clone copies that history onto your machine.", 0.5);
      show(tl, svg.querySelectorAll(".copy"), 0.55, 0.2);
      tl.fromTo(
        svg.querySelectorAll(".copy"),
        { x: 0 },
        { x: -196, duration: 0.85, stagger: 0.18, ease: "power2.inOut" },
        0.7
      );
      say(tl, caption, "Your folder is a full copy, with origin remembered for later.", 1.9);
      show(tl, svg.querySelector(".local-tag"), 1.9);
    },

    branch(tl, svg, caption) {
      say(tl, caption, "main is a pointer moving along a line of commits.", 0);
      draw(tl, svg.querySelector(".main-line"), 0, 0.55);
      show(tl, svg.querySelectorAll(".main-commit"), 0.25, 0.25);
      say(tl, caption, "A branch forks from a commit. No files are copied.", 1.15);
      draw(tl, svg.querySelector(".feat-line"), 1.15, 0.7);
      show(tl, svg.querySelectorAll(".feat-commit"), 1.55, 0.25);
      show(tl, svg.querySelectorAll(".branch-label"), 2.05);
      say(tl, caption, "Work on the branch leaves main untouched.", 2.1);
    },

    commit(tl, svg, caption) {
      say(tl, caption, "You change files in the working tree.", 0);
      show(tl, svg.querySelectorAll(".change"), 0.35, 0.25);
      say(tl, caption, "A commit seals the whole project as one snapshot.", 1.15);
      tl.fromTo(
        svg.querySelector(".snap"),
        { autoAlpha: 0, scale: 0.94, transformOrigin: "50% 50%" },
        { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power2.out" },
        1.2
      );
      say(tl, caption, "The message records why, not only what.", 2);
      show(tl, svg.querySelector(".message"), 2);
    },

    pushpull(tl, svg, caption) {
      say(tl, caption, "Your branch is one commit ahead of origin.", 0);
      say(tl, caption, "Push sends that commit and moves the remote branch.", 0.7);
      show(tl, svg.querySelector(".push-arrow"), 0.75);
      tl.fromTo(
        svg.querySelector(".push-dot"),
        { autoAlpha: 1, x: 0 },
        { x: 192, duration: 0.65, ease: "power2.inOut" },
        0.9
      );
      hide(tl, svg.querySelector(".push-dot"), 1.5, 0.15);
      show(tl, svg.querySelector(".remote-b"), 1.55);
      say(tl, caption, "Someone else pushes. Origin is now ahead of you.", 2.15);
      show(tl, svg.querySelector(".remote-c"), 2.2);
      say(tl, caption, "Pull fetches that commit and integrates it locally.", 2.9);
      show(tl, svg.querySelector(".pull-arrow"), 2.95);
      tl.fromTo(
        svg.querySelector(".pull-dot"),
        { autoAlpha: 1, x: 0 },
        { x: -192, duration: 0.65, ease: "power2.inOut" },
        3.1
      );
      hide(tl, svg.querySelector(".pull-dot"), 3.7, 0.15);
      show(tl, svg.querySelector(".local-c"), 3.75);
    },

    diff(tl, svg, caption) {
      say(tl, caption, "Both branches currently share these lines.", 0);
      say(tl, caption, "Diff marks what the feature branch added and removed.", 1);
      show(tl, svg.querySelector(".removed"), 1.05);
      draw(tl, svg.querySelector(".strike"), 1.15, 0.35);
      show(tl, svg.querySelectorAll(".added"), 1.45, 0.3);
      say(tl, caption, "Three dots, main...feature, shows the branch’s own changes.", 2.3);
    },

    merge(tl, svg, caption) {
      say(tl, caption, "The branch and main have both moved.", 0);
      draw(tl, svg.querySelector(".main-line"), 0, 0.5);
      draw(tl, svg.querySelector(".feat-line"), 0.2, 0.55);
      show(tl, svg.querySelectorAll(".early"), 0.35, 0.25);
      say(tl, caption, "Merge joins them with a commit that has two parents.", 1.35);
      draw(tl, svg.querySelector(".join"), 1.4, 0.55);
      draw(tl, svg.querySelector(".extend"), 1.7, 0.35);
      show(tl, svg.querySelector(".merge-node"), 1.95);
      say(tl, caption, "History keeps both lines. Nothing is rewritten.", 2.3);
    },

    rebase(tl, svg, caption) {
      say(tl, caption, "Your two commits sit on an older main.", 0);
      draw(tl, svg.querySelector(".base-line"), 0, 0.45);
      show(tl, svg.querySelectorAll(".base-node"), 0.2, 0.25);
      draw(tl, svg.querySelector(".old-branch"), 0.45, 0.5);
      show(tl, svg.querySelector(".movers"), 0.7);
      say(tl, caption, "Main gains a commit you do not have yet.", 1.45);
      draw(tl, svg.querySelector(".ext-line"), 1.5, 0.35);
      show(tl, svg.querySelector(".node-e"), 1.75);
      say(tl, caption, "Rebase copies your commits onto that new tip.", 2.4);
      hide(tl, svg.querySelector(".old-branch"), 2.45, 0.3);
      tl.to(svg.querySelector(".movers"), { y: 88, x: 20, duration: 0.8, ease: "power2.inOut" }, 2.55);
      draw(tl, svg.querySelector(".replay-line"), 3.15, 0.4);
      show(tl, svg.querySelectorAll(".prime"), 3.4);
      say(tl, caption, "The copies are new commits. The old ones are left behind.", 3.45);
    },

    conflict(tl, svg, caption) {
      say(tl, caption, "Both sides edited font-size.", 0);
      say(tl, caption, "Git stops and marks the clash in the file.", 0.8);
      hide(tl, svg.querySelector(".single"), 0.85, 0.2);
      show(tl, svg.querySelector(".markers"), 0.95);
      say(tl, caption, "You choose the line that should remain, then delete the markers.", 2);
      show(tl, svg.querySelector(".choice"), 2.05);
    },

    pr(tl, svg, caption) {
      say(tl, caption, "A pull request asks for review of one branch.", 0);
      tl.fromTo(
        svg.querySelector(".feature-card"),
        { x: -28, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
        0.15
      );
      say(tl, caption, "Reviewers comment. Checks report in.", 1);
      show(tl, svg.querySelector(".comment"), 1.05);
      show(tl, svg.querySelectorAll(".check"), 1.45, 0.25);
      say(tl, caption, "A green check and an approval are the signal to merge.", 2.2);
      show(tl, svg.querySelector(".merge-btn"), 2.25);
    },

    issue(tl, svg, caption) {
      say(tl, caption, "An issue is a ticket for a bug, feature, or task.", 0);
      tl.fromTo(
        svg.querySelector(".ticket"),
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" },
        0.1
      );
      say(tl, caption, "Labels sort the queue. A bug is different work from a feature.", 0.9);
      tl.fromTo(
        svg.querySelector(".stamp"),
        { autoAlpha: 0, scale: 1.35, transformOrigin: "50% 50%" },
        { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(2)" },
        1
      );
      say(tl, caption, "The ticket stays open until a change closes the loop.", 1.8);
      hide(tl, svg.querySelector(".status-open"), 1.85, 0.2);
      show(tl, svg.querySelector(".status-progress"), 2);
    }
  };

  document.querySelectorAll(".stage").forEach((stage) => {
    const svg = stage.querySelector("svg");
    const caption = stage.querySelector("[data-caption]");
    const button = stage.querySelector(".replay");
    const name = stage.dataset.scene;
    if (!scenes[name]) return;

    const tl = gsap.timeline({ paused: true });
    scenes[name](tl, svg, caption);

    if (reduce) {
      tl.progress(1);
    } else {
      ScrollTrigger.create({
        trigger: stage.closest(".concept"),
        start: "top 72%",
        once: true,
        onEnter: () => tl.play()
      });
    }

    button.addEventListener("click", () => {
      tl.restart();
    });
  });


  /**
   * Light / dark.
   *
   * Eddie's contract (ed-r-theme-switcher): the :root tokens are the default
   * theme and each alternative is a class on <html>, with the choice persisted
   * to localStorage["ed-theme"]. This uses the same key and the same mechanism
   * as the recipe, so the two stay interchangeable — it exists only because the
   * recipe labels its options from the theme catalog ("BFW", "BFW Dark") and
   * says not to rename them per-site, and this page wants "Light" and "Dark".
   */
  var THEME_KEY = "ed-theme";
  var THEMES = ["bfw-dark"];
  var picker = document.querySelector(".theme-choice");

  if (picker) {
    var stored = "";
    try { stored = localStorage.getItem(THEME_KEY) || ""; } catch (err) { /* storage can be blocked */ }
    picker.value = stored;

    picker.addEventListener("change", function (event) {
      var chosen = event.target.value || "";
      THEMES.forEach(function (name) { document.documentElement.classList.remove(name); });
      if (chosen) document.documentElement.classList.add(chosen);
      try {
        if (chosen) localStorage.setItem(THEME_KEY, chosen);
        else localStorage.removeItem(THEME_KEY);
      } catch (err) { /* the choice still applies for this visit */ }
    });
  }

  /**
   * Table of contents, marking the section in view.
   *
   * Eddie has no scrollspy. This drives its own ed-link-list-item through the
   * documented isActive property rather than restyling the rows, so the look
   * stays Eddie's. Recipe candidate: ed-r-toc.
   */
  var items = [].slice.call(document.querySelectorAll(".toc ed-link-list-item"));
  var sections = [].slice.call(document.querySelectorAll("ed-section.concept"));

  if ("IntersectionObserver" in window && items.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          items.forEach(function (item) {
            item.isActive = item.getAttribute("href") === "#" + entry.target.id;
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach(function (section) { spy.observe(section); });
  }
})();
