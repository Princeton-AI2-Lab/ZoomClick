# ZoomClick Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a white-background, Nerfies-inspired ZoomClick research homepage on the local `web` branch with the provided paper assets, exact README author links, responsive layout, and lightweight accessible interactions.

**Architecture:** Keep the site dependency-free and static: `index.html` owns the semantic page structure and paper copy, `static/css/index.css` owns the white paper-first visual system and responsive breakpoints, `static/js/index.js` owns only mobile navigation and BibTeX copy feedback, and `static/images/` plus `static/files/` hold the copied/rendered assets. Use the Nerfies page as a structural reference while keeping ZoomClick-specific content and figures local to the target repository.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Poppler `pdftoppm` for PDF-to-PNG rendering, Python standard-library checks, and `python3 -m http.server` for local preview.

---

### Task 0: Guard the local branch and clean baseline

**Files:**
- Test: Git metadata only

- [ ] **Step 1: Confirm the checkout is the intended local target repository.**

Run: `test "$(git remote get-url origin)" = "https://github.com/Princeton-AI2-Lab/ZoomClick.git"`

- [ ] **Step 2: Confirm the local branch is `web` before any implementation commit.**

Run: `test "$(git branch --show-current)" = "web" && test -z "$(git status --short)"`

Expected: the command exits 0 and the worktree is clean.

- [ ] **Step 3: Commit the reviewed plan before starting implementation.**

```bash
git add docs/superpowers/plans/2026-08-27-zoomclick-homepage.md
git commit -m "docs: add ZoomClick homepage implementation plan"
```

Expected: the plan is part of the local `web` branch, leaving a clean baseline for implementation.

### Task 1: Import and render the supplied paper assets

**Files:**
- Create: `static/images/teaser.png`
- Create: `static/images/accuracy-comparison.png`
- Create: `static/images/curation.png`
- Create: `static/images/qualitative.png`
- Create: `static/images/guizoom-examples.png`
- Create: `static/images/zoomclick-method.png`
- Create: `static/images/guizoom-benchmark.png`
- Create: `static/images/accuracy-vs-depth.png`
- Create: `static/files/ZoomClick_EMNLP_26.pdf`

- [ ] **Step 1: Confirm the source files exist before copying.**

Run from `/Users/jiangzhiyuan/Documents/Codex/2026-08-26/https-github-com-nerfies-nerfies-github/work/ZoomClick`:

```bash
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/Teaser_Final.png
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/accuracy_comparison.png
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/curation.png
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/qualitative.png
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/tmp-example.png
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/2-2-FigMain.pdf
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/2-2-FigBenchmarkCuration.pdf
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/accuracy_vs_depth.pdf
test -f /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26.pdf
```

Expected: all commands exit 0.

- [ ] **Step 2: Create the static asset directories.**

Run: `mkdir -p static/images static/files`

- [ ] **Step 3: Copy the supplied PNG assets with stable lowercase names.**

Run:

```bash
cp /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/Teaser_Final.png static/images/teaser.png
cp /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/accuracy_comparison.png static/images/accuracy-comparison.png
cp /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/curation.png static/images/curation.png
cp /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/qualitative.png static/images/qualitative.png
cp /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/tmp-example.png static/images/guizoom-examples.png
cp /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26.pdf static/files/ZoomClick_EMNLP_26.pdf
```

- [ ] **Step 4: Render the PDF figures at 200 DPI.**

Run:

```bash
pdftoppm -png -r 200 -singlefile /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/2-2-FigMain.pdf static/images/zoomclick-method
pdftoppm -png -r 200 -singlefile /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/2-2-FigBenchmarkCuration.pdf static/images/guizoom-benchmark
pdftoppm -png -r 200 -singlefile /Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/figs/accuracy_vs_depth.pdf static/images/accuracy-vs-depth
```

- [ ] **Step 5: Verify the imported files and inspect dimensions.**

Run: `find static/images static/files -maxdepth 1 -type f -print | sort` and `file static/images/* static/files/*`

Expected: exactly eight PNG files and one paper PDF exist under the two static asset directories; rendered files are decodable PNGs; no source file is modified.

- [ ] **Step 6: Commit the asset import.**

```bash
git add static/images static/files
git commit -m "feat: add ZoomClick homepage figures and paper"
```

### Task 2: Add the semantic homepage structure and paper content

**Files:**
- Create: `index.html`

- [ ] **Step 1: Add the document shell and metadata.**

Set the title to `Zoom in, Click out: Unlocking and Evaluating the Potential of Zooming for GUI Grounding`, add viewport metadata, description/keywords, the local stylesheet, and the local JavaScript file. Do not include analytics or third-party tracking.

- [ ] **Step 2: Add the header and hero content.**

Include the exact title, the 11 author names and URLs from `README.md`: `https://github.com/zhiyuanjiang04`, `https://github.com/shxie2020`, `https://github.com/wenyi-li`, `https://github.com/zuwenqiang`, `https://github.com/abrohamLee`, `https://github.com/CharlesQ9`, `https://siqi-pei.github.io`, `https://www.ai.pku.edu.cn/en/info/1462/2126.htm`, `https://cfcs.pku.edu.cn/english/people/faculty/tiejunhuang/index.htm`, `https://mwang-delta.vercel.app/`, and `https://github.com/SlongLiu`. Preserve the `* Equal contribution` and `† Corresponding authors` note. Use no unverified affiliation text.

Add links to `static/files/ZoomClick_EMNLP_26.pdf`, `https://arxiv.org/abs/2512.05941`, `https://github.com/Princeton-AI2-Lab/ZoomClick`, and `https://github.com/Princeton-AI2-Lab/ZoomClick/tree/main/GUIZoom-Bench`.

The navigation must name the project `ZoomClick` and expose anchors with IDs `method`, `benchmark`, `results`, and `bibtex`. The hero thesis sentence must state that ZoomClick is a training-free test-time zoom prior for fine-grained GUI grounding.

- [ ] **Step 3: Add the teaser and thesis statement.**

Display `static/images/teaser.png` with descriptive alt text and a concise statement that ZoomClick is a training-free zoom paradigm for fine-grained GUI grounding.

- [ ] **Step 4: Add Abstract, Contributions, Method, Benchmark, and Results sections.**

Use the abstract/method/benchmark source text from `latex/acl_latex.tex` (not the placeholder `acl_lualatex.tex`). Include the three contribution blocks, the `zoomclick-method.png` figure, the three method explanations, the method defaults `T=3`, `rho=0.5`, `m=768`, `2x2` pre-zoom grid, and `50 px` threshold, the `guizoom-benchmark.png` figure, `accuracy-vs-depth.png`, `guizoom-examples.png`, `accuracy-comparison.png`, and `qualitative.png`. Include all five benchmark labels (`easy-normal`, `easy-mislead`, `hard-normal`, `hard-mislead`, `hard-est`). Annotate numerical callouts with their model/dataset/metric/table context exactly as specified in the design document.

The contribution labels must be: `Four zoom properties`, `A three-stage training-free pipeline`, and `GUIZoom-Bench for zoom adaptability`.

- [ ] **Step 5: Add BibTeX and attribution footer.**

Use the repository citation exactly, expose it in a wrapping `<pre><code>` block, add a button with a live status element for copying, and include the text `This website is adapted from the Nerfies project page.` with links to `https://github.com/nerfies/nerfies.github.io` and `http://creativecommons.org/licenses/by-sa/4.0/`.

- [ ] **Step 6: Commit the semantic page.**

```bash
git add index.html
git commit -m "feat: add ZoomClick research homepage structure"
```

### Task 3: Implement the white-background visual system and responsive layout

**Files:**
- Create: `static/css/index.css`

- [ ] **Step 1: Define the base visual system.**

Use a white page background, a centered max-width reading column, charcoal text, restrained rust/orange accents, a serif display title, and a readable sans-serif body. Add consistent section spacing, figure captions, link buttons, focus rings, and subtle neutral borders. Keep major surfaces white and avoid dark-dashboard styling.

- [ ] **Step 2: Style the hero and figure hierarchy.**

Make the title and author block visually dominant, keep the teaser wide and sharp, give the method figure the largest visual weight after the teaser, and use two-column layouts for Benchmark and Results at widths greater than or equal to 900px. Ensure figures use `width: 100%`, `height: auto`, and never overflow.

- [ ] **Step 3: Add responsive breakpoints.**

Keep navigation links visible by default for the no-JavaScript fallback. Only under `body.js-enabled` hide the links below 720px until the menu is toggled; hide the menu button by default and reveal it only under `body.js-enabled` so the no-JavaScript state has usable visible links and no dead control. At 600-899px use a comfortable single-column tablet layout; below 600px stack method blocks and result callouts; below 480px tighten spacing. Use `scroll-behavior: smooth` for normal browsing and `scroll-behavior: auto` under `prefers-reduced-motion: reduce`. Use `white-space: pre-wrap` and `overflow-wrap: anywhere` for BibTeX. Avoid horizontal scrolling at all widths.

- [ ] **Step 4: Commit the visual system.**

```bash
git add static/css/index.css
git commit -m "feat: style ZoomClick homepage for white paper-first layout"
```

### Task 4: Add accessible lightweight interactions

**Files:**
- Create: `static/js/index.js`

- [ ] **Step 1: Implement mobile menu state.**

Load the script with `defer` or at the end of `<body>`. Add `js-enabled` to the body at script startup, leaving the navigation links visible if JavaScript is disabled. Give the menu button initial `aria-expanded="false"` and `aria-controls="site-navigation"`, keep the navigation unhidden in the HTML, and use CSS/JS-enabled state to hide it only on narrow screens. Toggle the `aria-expanded` value and open class; close after anchor activation or Escape; return focus to the menu button after closing; and ensure each anchor target exists (`#method`, `#benchmark`, `#results`, and `#bibtex`).

- [ ] **Step 2: Implement BibTeX copy behavior.**

Read the exact citation text from the `<code>` element. Use `navigator.clipboard.writeText` when available, set the `role="status" aria-live="polite"` element to `Copied` on success, and set it to `Copy failed - select the BibTeX manually` when unavailable or rejected. Do not hide or mutate the citation block.

- [ ] **Step 3: Validate JavaScript syntax.**

Run: `node --check static/js/index.js`

Expected: exit 0 with no syntax errors.

- [ ] **Step 4: Commit the interactions.**

```bash
git add static/js/index.js
git commit -m "feat: add accessible homepage interactions"
```

### Task 5: Run link, asset, syntax, and local preview checks

**Files:**
- Test: `index.html`, `static/css/index.css`, `static/js/index.js`, `static/images/*`, `static/files/*`

- [ ] **Step 1: Validate the branch and working tree.**

Run: `git status --short --branch` and `git log --oneline -5`

Expected: branch is `web`; only intended homepage commits are present; no push has been executed.

- [ ] **Step 2: Validate HTML references and local structure with a standard-library script.**

Run a Python `html.parser` check that compares the exact expected asset manifest (eight PNGs and one PDF) against the files in `static/images/` and `static/files/`, parses `src`, `href`, `id`, `aria-controls`, and `alt` values from `index.html`, confirms every local path exists, confirms every `href="#..."` target exists, confirms `aria-controls="site-navigation"` targets the navigation element, confirms every figure has non-empty alt text, confirms all 11 README author URLs occur exactly once, and confirms the Paper/arXiv/Code/GUIZoom-Bench/license URLs are present.

Expected: exact asset manifest match, zero missing local references, zero missing internal anchors, zero missing required URLs, no empty figure alt text, and no parser errors.

- [ ] **Step 3: Run whitespace and syntax checks.**

Run: `git diff --check origin/main..web`, `node --check static/js/index.js`, a CSS brace-balance check that confirms `static/css/index.css` has equal `{` and `}` counts, and a PNG decode/dimension check using `sips -g pixelWidth -g pixelHeight static/images/*.png`.

Expected: all checks exit 0.

- [ ] **Step 4: Serve the page locally.**

Run from the repository root: `python3 -m http.server 8000 --bind 127.0.0.1`

Open `http://localhost:8000` in the local browser and inspect the page at 1280px, 900px, 899px, 820px, 720px, 719px, 600px, 599px, 480px, 479px, and 390px widths. If the sandbox prevents port binding, report the exact limitation and provide the same command for the user to run locally.

- [ ] **Step 5: Perform visual and interaction QA.**

Check the white background, title wrapping, author link layout, teaser/method figure sharpness, benchmark/result two-column collapse, mobile menu open/close/focus behavior, internal anchors, all 11 author links, PDF button, and BibTeX copy success/failure state. At narrow widths verify both no-JavaScript visible navigation and JavaScript-enabled menu behavior.

- [ ] **Step 6: Final local-only handoff check.**

Run: `git remote -v` and `git status --short --branch`

Expected: remote is still `https://github.com/Princeton-AI2-Lab/ZoomClick.git`; branch remains `web`; no remote branch was changed.
