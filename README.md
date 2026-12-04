# A²-Edit

**[Open the project website ↗](https://huayu-zheng.github.io/a2edit-project-page/)**

Precise Reference-Guided Image Editing of Arbitrary Objects and Ambiguous Masks. Published in *Computer Vision – ECCV 2026*, LNCS 17007, pp. 689–707.

[Springer proceedings](https://doi.org/10.1007/978-3-032-37010-5_38) · [Conference PDF](assets/paper/A_Square_Edit.pdf) · [ECCV conference page](https://eccv.ecva.net/virtual/2026/poster/4028)

## Preview locally

Open `index.html` in a browser. The examples, figures, fonts, and paper PDF are included in `assets/`. On the comparison image, drag the divider or focus it and use the left and right arrow keys. Select a reference to switch examples.

To serve the page over HTTP from the folder containing `index.html`, run `python -m http.server 8000` and visit `http://localhost:8000/`.

## Publish on the original GitHub Pages site

Extract the site files into the root of a local checkout of `huayu-zheng/a2edit-project-page`, keeping `index.html`, `style.css`, `script.js`, `.nojekyll`, and `assets/` together. Review the changes, then commit and push them to `main` when ready to publish. The existing GitHub Pages configuration serves the root of `main`.

The WebP previews and interactive comparisons are derived from the paper figures in `assets/figures/`. Full-resolution figures remain accessible from each section. Font licenses are included in `assets/fonts/`.
