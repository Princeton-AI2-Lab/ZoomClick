# ZoomClick Homepage Design

## Goal

Create a polished, responsive research-project homepage on the local `web` branch of `Princeton-AI2-Lab/ZoomClick`, using the Nerfies project page as the structural reference while presenting ZoomClick's method, GUIZoom-Bench, and experimental evidence as the main story.

## Design direction

Use the selected direction A: a white-background, paper-first layout with generous whitespace, restrained typography, and a centered reading column. The page should feel like a conference project page rather than a product dashboard. Rust/orange is reserved for links, section accents, and key result emphasis; all major surfaces remain white or very light neutral.

## Page structure

1. A compact navigation row with the project name and anchors for Method, Benchmark, Results, and BibTeX.
2. A centered hero with the full paper title, linked author names from the repository README, the equal-contribution/corresponding-author note, no unverified affiliation line, and buttons for Paper, arXiv, Code, and GUIZoom-Bench. Exact destinations are `static/files/ZoomClick_EMNLP_26.pdf`, `https://arxiv.org/abs/2512.05941`, `https://github.com/Princeton-AI2-Lab/ZoomClick`, and `https://github.com/Princeton-AI2-Lab/ZoomClick/tree/main/GUIZoom-Bench` respectively. Author links are the exact profile URLs already present in `README.md`.
3. A full-width teaser image (`Teaser_Final.png`) followed by a short thesis sentence: zoom is a training-free test-time prior for GUI grounding.
4. An abstract section using the EMNLP source text, edited only for webpage readability.
5. A key contribution strip with three concise items: four zoom properties, three-stage training-free pipeline, and GUIZoom-Bench.
6. A Method section centered on the rendered `2-2-FigMain` figure, with three adjacent explanation blocks: When to zoom in, How to zoom, and When to click out. Include the paper defaults `T=3`, `rho=0.5`, `m=768`, `2x2` pre-zoom grid, and `50 px` threshold as compact supporting labels.
7. A Benchmark section using `guizoom-benchmark.png` as the main curation figure, `accuracy-vs-depth.png` as the depth plot, and `guizoom-examples.png` as an optional example strip, with a short explanation of the five GUIZoom-Bench behavior types: `easy-normal`, `easy-mislead`, `hard-normal`, `hard-mislead`, and `hard-est`.
8. A Results section with `accuracy-comparison.png` as the main evidence and `qualitative.png` as the visual case-study row. Exact paper-sourced callouts must include their context: UI-Venus-72B + ZoomClick reaches `73.1%` overall click accuracy on ScreenSpot-Pro (Table `sspro`); UI-Venus-72B + ZoomClick reaches `42.5%` overall click accuracy on UI-Vision (Table `uivision`); Qwen2.5-VL-7B + ZoomClick reaches `44.0%` overall accuracy on the zoom-method comparison (Table `qwen25_comparison`); and two-step `1/2 + 1/2` zoom reaches `63.9%` overall versus `62.1%` for one-step `1/4` (Table `zoom_strategy`).
9. A compact BibTeX section using the exact repository citation and a footer stating: `This website is adapted from the Nerfies project page.` Link `Nerfies project source` to `https://github.com/nerfies/nerfies.github.io` and `CC BY-SA 4.0` to `http://creativecommons.org/licenses/by-sa/4.0/`.

## Asset handling

The source root is `/Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26/`; the paper PDF source is `/Users/jiangzhiyuan/Documents/ZoomClick/Submission/EMNLP26/ZoomClick_EMNLP_26.pdf`. Copy only the webpage-relevant assets into `static/images/` and `static/files/` using this mapping: `figs/Teaser_Final.png` -> `static/images/teaser.png` (hero teaser); `figs/accuracy_comparison.png` -> `static/images/accuracy-comparison.png` (Results main figure); `figs/curation.png` -> `static/images/curation.png` (optional benchmark overview support); `figs/qualitative.png` -> `static/images/qualitative.png` (Results qualitative row); `figs/tmp-example.png` -> `static/images/guizoom-examples.png` (Benchmark example strip); `figs/2-2-FigMain.pdf` -> `static/images/zoomclick-method.png` (Method main figure); `figs/2-2-FigBenchmarkCuration.pdf` -> `static/images/guizoom-benchmark.png` (Benchmark main figure); `figs/accuracy_vs_depth.pdf` -> `static/images/accuracy-vs-depth.png` (Benchmark depth plot); and the paper PDF -> `static/files/ZoomClick_EMNLP_26.pdf`. Render the three PDF figures at 200 DPI with Poppler `pdftoppm -png -r 200 -singlefile`. Keep the original source files untouched and use descriptive lowercase filenames.

## Interaction and accessibility

Keep the page mostly static and readable without JavaScript. Add only lightweight behavior: mobile navigation toggle with `aria-expanded="false|true"`, `aria-controls`, focus return to the menu button after close, Escape-to-close behavior, and close-after-anchor-activation; smooth anchor links; and a copy-BibTeX button with a `role="status" aria-live="polite"` status label. The clipboard handler copies the exact repository citation in secure contexts, reports `Copied` on success, and reports `Copy failed - select the BibTeX manually` when `navigator.clipboard` is unavailable or rejects. The BibTeX block remains readable with JavaScript disabled. Provide meaningful `alt` text for every figure, keyboard-visible focus states, semantic headings, and buttons/links with readable labels. Do not include analytics or third-party tracking.

## Responsive behavior

Desktop uses a centered max-width reading column with full-width figures inside that column. Two-column evidence layouts (`Benchmark` and `Results`) use two columns at widths greater than or equal to 820px and collapse to one column below 820px. Author and publication buttons wrap naturally. Teaser and figure images remain width-constrained and never overflow the viewport. Below 720px, the navigation becomes a menu button and the menu closes after anchor activation or Escape while returning focus to the menu button. Below 480px, method explanation blocks and result callouts also stack vertically with no horizontal scrolling. At all widths, the BibTeX `<pre>` uses wrapping (`white-space: pre-wrap` and `overflow-wrap: anywhere`) so it remains readable without horizontal scrolling.

## Validation

Verify the branch is `web`, that no `git push` is run, and that the target remote remains unchanged. Verify every internal anchor, all four external author-link groups, Paper/arXiv/Code/GUIZoom-Bench links, license links, and every generated image/PDF link resolve. Verify HTML/CSS/JS have no obvious syntax errors, `git diff --check` is clean, and the page can be served locally with a static HTTP server. Perform visual checks at 1280px, 820px, 720px, and 390px widths, including the white background, title wrapping, figure legibility, mobile menu open/close/focus states, and BibTeX copy success/failure status.
