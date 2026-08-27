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
7. A Benchmark section using the rendered curation figure and the accuracy-vs-depth figure, with a short explanation of the five GUIZoom-Bench behavior types: `easy-normal`, `easy-mislead`, `hard-normal`, `hard-mislead`, and `hard-est`.
8. A Results section with `accuracy_comparison.png` as the main evidence, exact paper-sourced callouts (`73.1%` ScreenSpot-Pro for UI-Venus-72B + ZoomClick, `42.5%` UI-Vision, `44.0%` Qwen2.5-VL-7B, and `63.9%` for two-step 1/2 + 1/2 zoom versus `62.1%` for one-step 1/4), and `qualitative.png` as the visual case-study row.
9. A compact BibTeX section using the repository citation and a footer crediting the Nerfies source template under the Creative Commons Attribution-ShareAlike 4.0 International License with a link to `https://github.com/nerfies/nerfies.github.io`.

## Asset handling

Copy only the webpage-relevant assets into `static/images/` and `static/files/` using this mapping: `figs/Teaser_Final.png` -> `static/images/teaser.png`; `figs/accuracy_comparison.png` -> `static/images/accuracy-comparison.png`; `figs/curation.png` -> `static/images/curation.png`; `figs/qualitative.png` -> `static/images/qualitative.png`; `figs/tmp-example.png` -> `static/images/guizoom-examples.png`; `figs/2-2-FigMain.pdf` -> `static/images/zoomclick-method.png`; `figs/2-2-FigBenchmarkCuration.pdf` -> `static/images/guizoom-benchmark.png`; `figs/accuracy_vs_depth.pdf` -> `static/images/accuracy-vs-depth.png`; and `../ZoomClick_EMNLP_26.pdf` -> `static/files/ZoomClick_EMNLP_26.pdf`. Render the three PDF figures at 200 DPI with Poppler `pdftoppm -png -r 200 -singlefile`. Keep the original source files untouched and use descriptive lowercase filenames.

## Interaction and accessibility

Keep the page mostly static and readable without JavaScript. Add only lightweight behavior: mobile navigation toggle with `aria-expanded` and Escape-to-close behavior, smooth anchor links, and a copy-BibTeX button with a visible status label. The clipboard handler copies the exact repository citation, reports `Copied` on success, reports `Copy failed - select the BibTeX manually` on failure, and leaves the `<pre>` text usable when JavaScript is disabled. Provide meaningful `alt` text for every figure, keyboard-visible focus states, semantic headings, and buttons/links with readable labels. Do not include analytics or third-party tracking.

## Responsive behavior

Desktop uses a centered max-width reading column with full-width figures inside that column. Two-column evidence layouts (`Benchmark` and `Results`) collapse to one column below 820px. Author and publication buttons wrap naturally. Teaser and figure images remain width-constrained and never overflow the viewport. Below 720px, the navigation becomes a menu button, the menu closes after anchor activation or Escape, and the contribution strip stacks vertically. Below 480px, method explanation blocks and result callouts also stack vertically with no horizontal scrolling.

## Validation

Verify the branch is `web`, that no `git push` is run, and that the target remote remains unchanged. Verify all image/PDF links resolve, HTML/CSS/JS have no obvious syntax errors, `git diff --check` is clean, and the page can be served locally with a static HTTP server. Perform visual checks at 1280px, 820px, 720px, and 390px widths, including the white background, title wrapping, figure legibility, mobile menu open/close states, and BibTeX copy success/failure status.
