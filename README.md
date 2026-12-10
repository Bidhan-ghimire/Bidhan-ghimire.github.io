# Bidhan Ghimire · Research portfolio

[Open the portfolio](https://bidhan-ghimire.github.io/)

The portfolio includes shareable project pages, captioned films, a research bibliography, and a printable web CV. GitHub Pages serves the committed HTML from the repository root.

## Updating a project

1. Edit the matching entry in `content/projects.json`. Each project has a stable slug, research topics, results, credits, and source links. The order of the entries sets the gallery order.
2. To add or replace a film, put its H.264 MP4 and 16:9 WebP poster in `media/`, using the project slug for both filenames. Record its duration, poster description, and timed scenes in `content/films.json`. Times are in seconds.
3. Run `node scripts/build.mjs` from the repository root. It generates the homepage, CV, project pages, and WebVTT captions using Node's standard library.
4. Preview the repository with a static web server, then commit the source and generated files together.

The interface is in `assets/site.css` and `assets/site.js`. The CV, talks, and shared page templates are in `scripts/build.mjs`. Project pages and films work with JavaScript disabled.

## Credits

The featured strawberry photograph comes from Zhou et al.’s CC0 field dataset. Detection overlays are from Bidhan Ghimire’s plant-records project. Each project page credits its source imagery and collaborators. [Dataset](https://doi.org/10.5061/dryad.bzkh189nw) · [Original detection figure](https://github.com/Bidhan-ghimire/plant-images-to-breeding-records/blob/main/docs/readme/runner-detection-image-6.png)

Instrument Serif and DM Sans are distributed under the SIL Open Font License. Both license notices are included in `assets/fonts/`.
