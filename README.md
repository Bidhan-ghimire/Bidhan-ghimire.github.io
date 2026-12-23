# Bidhan Ghimire · Research portfolio

[Open the portfolio](https://bidhan-ghimire.github.io/)

The portfolio includes shareable project pages, captioned films, a research bibliography, and a printable web CV. GitHub Pages serves the committed HTML from the repository root.

[Livestock research](https://bidhan-ghimire.github.io/#livestock) includes two independent studies. [Pig posture in group pens](https://bidhan-ghimire.github.io/projects/pig-posture/) compares three ways to process depth images. [Chicken behavior across farms](https://bidhan-ghimire.github.io/projects/chicken-behavior/) compares seven video encoders on four sites.

## Updating a project

1. Edit the matching entry in `content/projects.json`. Each project has a stable slug, research topics, results, credits, and source links. The order of the entries sets the gallery order. The optional `comparison` field holds percentage scores for the two series in a project table. The web CV lists livestock studies with a `cvSummary`.
2. To add or replace a film, put its H.264 MP4 and 16:9 WebP poster in `media/`, using the project slug for both filenames. Record its duration, poster description, and timed scenes in `content/films.json`. Times are in seconds.
3. Run `node scripts/build.mjs` from the repository root. It generates the homepage, CV, project pages, and WebVTT captions using Node's standard library.
4. Preview the repository with a static web server, then commit the source and generated files together.

The interface is in `assets/site.css` and `assets/site.js`. The CV, talks, and shared page templates are in `scripts/build.mjs`. Project pages and films work with JavaScript disabled.

## Credits

The pig film and poster visualize points and height measurements from [Bhujel et al. (2025), A Computer Vision Dataset for Gilts’ Daily Activity Monitoring and Tracking](https://huggingface.co/datasets/anilbhujel/Gilt_posture_dataset). The data and derived examples are for research use only. The [analysis and source figures](https://github.com/Bidhan-ghimire/cross-pen-pig-posture-classification) explain the segmentation and classification.

The chicken film and poster use wing-flapping clips from [ChickenVerse](https://doi.org/10.5281/zenodo.20672799) by Ahmad Amirivojdan, Amin Nasiri, Chetan Badgujar, Shawn Hawkins, Yang Zhao, and Hao Gan. Bidhan Ghimire adapted the footage by slowing, juxtaposing, and rearranging frames. The film and poster are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). See the [benchmark and clip identifiers](https://github.com/Bidhan-ghimire/chickenact-video-benchmark/blob/main/reproducibility/README.md#data-credits-and-figure-sources).

The featured grape photographs, 3D mesh, and water-displacement measurement are from Bidhan Ghimire’s grape-volume replication. Each project page credits its source imagery and collaborators. [Grape-volume figures](https://github.com/Bidhan-ghimire/berry-volume-replication/tree/main/reports/figures)

Instrument Serif and DM Sans are distributed under the SIL Open Font License. Both license notices are included in `assets/fonts/`.
