# ZoomClick Homepage Design

## Goal

Create a polished, responsive research-project homepage on the local `web` branch of `Princeton-AI2-Lab/ZoomClick`, using the Nerfies project page as the structural reference while presenting ZoomClick's method, GUIZoom-Bench, and experimental evidence as the main story.

## Design direction

Use the selected direction A: a white-background, paper-first layout with generous whitespace, restrained typography, and a centered reading column. The page should feel like a conference project page rather than a product dashboard. Rust/orange is reserved for links, section accents, and key result emphasis; all major surfaces remain white or very light neutral.

## Page structure

1. A compact navigation row with the project name and anchors for Method, Benchmark, Results, and BibTeX.
2. A centered hero with the full paper title, linked author names from the paper README, equal-contribution/corresponding-author note, affiliation text that is supported by the source material, and buttons for Paper, Code, and GUIZoom-Bench.
3. A full-width teaser image (`Teaser_Final.png`) followed by a short thesis sentence: zoom is a training-free test-time prior for GUI grounding.
4. An abstract section using the EMNLP source text, edited only for webpage readability.
5. A key contribution strip with three concise items: four zoom properties, three-stage training-free pipeline, and GUIZoom-Bench.
6. A Method section centered on the rendered `2-2-FigMain` figure, with three adjacent explanation blocks: When to zoom in, How to zoom, and When to click out.
7. A Benchmark section using the rendered curation figure and the accuracy-vs-depth figure, with a short explanation of the five GUIZoom-Bench behavior types.
8. A Results section with `accuracy_comparison.png` as the main evidence, selected numerical callouts sourced from the paper, and `qualitative.png` as the visual case-study row.
9. A compact BibTeX section using the repository citation and a footer crediting the Nerfies source template under its stated license.

## Asset handling

Copy only the webpage-relevant assets into `static/images/` and render the following PDFs to PNGs for reliable browser display: `2-2-FigMain.pdf`, `2-2-FigBenchmarkCuration.pdf`, and `accuracy_vs_depth.pdf`. Preserve the source paper PDF under `static/files/` for the Paper button. Use descriptive lowercase filenames and keep the original source files untouched.

## Interaction and accessibility

Keep the page mostly static and readable without JavaScript. Add only lightweight behavior: mobile navigation toggle, smooth anchor links, and a copy-BibTeX button with a visible status label. Provide meaningful `alt` text for every figure, keyboard-visible focus states, semantic headings, and buttons/links with readable labels. Do not include analytics or third-party tracking.

## Responsive behavior

Desktop uses a centered max-width reading column with full-bleed figure sections inside that column. Two-column evidence layouts collapse to one column below 820px. Author and publication buttons wrap naturally. Teaser and figure images remain width-constrained and never overflow the viewport. On small screens, the navigation becomes a simple menu button and the contribution strip stacks vertically.

## Validation

Verify the branch is `web` and has no remote push. Verify all image/PDF links resolve, HTML/CSS/JS have no obvious syntax errors, `git diff --check` is clean, and the page can be served locally with a static HTTP server. Perform visual checks at desktop and narrow viewport sizes, including the white background, title wrapping, figure legibility, mobile menu, and BibTeX copy status.

