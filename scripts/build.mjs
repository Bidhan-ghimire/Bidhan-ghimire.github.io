import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

async function build() {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const readJSON = async name => JSON.parse(await readFile(join(root, "content", name), "utf8"));
  const projects = await readJSON("projects.json");
  const films = await readJSON("films.json");
  const site = "https://bidhan-ghimire.github.io";
  const github = "https://github.com/Bidhan-ghimire";
  const linkedin = "https://www.linkedin.com/in/bidhan-ghimire";
  const thesis = "https://digitalcommons.unl.edu/biosysengdiss/139/";
  const program = "https://asabe.org/portals/0/events/2022%20aim/22aim%20technical%20presentation%20program%208.8.22.pdf#page=14";
  const availableTopics = new Set(projects.flatMap(project => project.topics));
  const filterOrder = ["Livestock", "Robotics", "Vision", "Breeding data", "Soil sensing"];
  const topics = [...new Set([...filterOrder, ...availableTopics])].filter(topic => availableTopics.has(topic));
  const esc = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const paragraphs = text => text.split("\n\n").map(part => `<p>${esc(part)}</p>`).join("\n");
  const formatDuration = seconds => `${Math.floor(Math.round(seconds) / 60)}:${String(Math.round(seconds) % 60).padStart(2, "0")}`;
  const play = '<span class="play-symbol" aria-hidden="true"></span>';
  async function save(path, contents) {
    const target = join(root, path);
    await mkdir(dirname(target), {recursive:true});
    await writeFile(target, contents.trim() + "\n");
  }
  function header(prefix) {
    return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap nav-inner">
    <a class="brand" href="${prefix}" aria-label="Bidhan Ghimire, home"><span class="monogram" aria-hidden="true">bg</span><span>Bidhan Ghimire</span></a>
    <nav aria-label="Main navigation">
      <a href="${prefix}#projects">Projects</a>
      <a href="${prefix}#writing">Writing</a>
      <a href="${prefix}cv/">CV</a>
      <a class="nav-contact" href="${prefix}#contact">Contact</a>
    </nav>
  </div>
</header>`;
  }
  function footer(prefix) {
    return `<footer class="site-footer"><div class="wrap footer-inner"><a class="footer-name" href="${prefix}">Bidhan Ghimire</a>
      <div><a href="${github}">GitHub</a><a href="${linkedin}">LinkedIn</a></div></div></footer>`;
  }
  function layout({prefix, path, title, description, body, socialImage="assets/field-detection.webp"}) {
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f8f9f5">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${site}${path}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${site}${path}">
  <meta property="og:image" content="${site}/${socialImage}">
  <link rel="icon" href="${prefix}assets/favicon.ico" sizes="any">
  <link rel="preload" href="${prefix}assets/fonts/instrument-serif.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${prefix}assets/site.css">
  <script defer src="${prefix}assets/site.js"></script>
</head>
<body>
${header(prefix)}
${body}
${footer(prefix)}
</body>
</html>`;
  }
  function comparison(data) {
    if (!data) return "";
    const cell = (score, i) => `<td><div class="score">
      <svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
        <rect width="100" height="6" fill="#e1e7dc"/>
        <rect width="${score}" height="6" fill="${i ? "#9b4a29" : "#286d58"}"/>
      </svg><span>${score.toFixed(2)}%</span></div></td>`;
    return `<table class="comparison">
      <caption>${esc(data.title)}</caption>
      <thead><tr><th scope="col">${esc(data.row)}</th>${data.series.map(name => `<th scope="col">${esc(name)}</th>`).join("")}</tr></thead>
      <tbody>${data.rows.map(([label,...values]) => `<tr><th scope="row">${esc(label)}</th>${values.map(cell).join("")}</tr>`).join("")}</tbody>
    </table>`;
  }
  function card(p) {
    const url = `projects/${p.slug}/`;
    return `<article class="project-card" data-topics="${esc(p.topics.join("|"))}">
      <a class="film-cover" href="${url}#film" data-play="${p.slug}" aria-label="Watch ${esc(p.title)}">
        <img src="media/${p.slug}.webp" alt="" loading="lazy" width="896" height="504">
        <span class="film-pill">${play}<span>${formatDuration(films[p.slug].duration)}</span></span>
      </a>
      <div class="card-meta">${esc(p.label)}</div>
      <h3><a class="card-title" href="${url}">${esc(p.title)}</a></h3>
      <p>${esc(p.summary)}</p>
    </article>`;
  }
  const thesisTitle = "Spectroscopic Sensor Data Fusion to Improve the Prediction of Soil Nutrient Contents";
  const talks = [
    {year:"2022",kind:"Oral presentation",title:"Synergistic Use of Vis-NIR, MIR, and XRF Spectroscopy for the Determination of Nutrients in the Soil",venue:"ASABE Annual International Meeting · Houston, Texas",authors:"Bidhan Ghimire, Mohammad Omar Faruk Murad, and Yufeng Ge.",link:program},
    {year:"2021",kind:"Oral presentation",title:"Synergistic Determination of Soil Properties",venue:"ASA, CSSA, and SSSA International Annual Meeting · Virtual Soil Chemistry session",authors:"Bidhan Ghimire, Nuwan K. Wijewardane, Luke Freyhof, and Yufeng Ge.",link:"https://scisoc.confex.com/scisoc/2021am/meetingapp.cgi/Paper/138879"}
  ];
  function writingList() {
    const entries = [{year:"2023",kind:"Master’s thesis",title:thesisTitle,venue:"University of Nebraska–Lincoln",link:thesis}, ...talks];
    return `<ol class="writing-list">${entries.map(work=>`<li>
      <div class="work-date">${work.year}</div>
      <div><p class="small-label">${work.kind}</p><h3>${work.link?`<a href="${esc(work.link)}">${esc(work.title)}</a>`:esc(work.title)}</h3><p class="venue">${esc(work.venue)}</p></div>
    </li>`).join("\n")}</ol>`;
  }
  const featured = projects.find(project => project.slug === "grape-volume");
  const featuredFilm = films[featured.slug];
  const featuredPoster = `media/${featured.slug}.webp`;
  const featuredPage = `projects/${featured.slug}/`;
  const home = `<main id="main">
  <section class="hero wrap" aria-labelledby="intro">
    <div class="hero-copy">
      <p class="eyebrow ruled">Agricultural engineering</p>
      <h1 id="intro">Bidhan <em>Ghimire</em></h1>
      <p class="intro-copy">I build computer vision and sensing tools for agriculture. I study <a href="#livestock">animal behavior</a>, trace strawberry runners, measure fruit in 3D, and teach robots to grasp objects.</p>
      <div class="hero-actions"><a class="button primary" href="#projects">Explore projects</a><a class="text-link" href="cv/">View my CV</a></div>
      <div class="profile-line"><img src="assets/bidhan.webp" alt="Bidhan Ghimire" width="44" height="44"><div><strong>M.S. in Biosystems Engineering</strong><span>University of Nebraska–Lincoln</span></div></div>
    </div>
    <figure class="field-view">
      <div class="field-frame">
        <img id="featured-image" src="${featuredPoster}" alt="${esc(featuredFilm.posterAlt)}" width="896" height="504" fetchpriority="high">
        <div class="featured-options" role="group" aria-label="Grape volume study images" hidden>
          <button type="button" data-src="${featuredPoster}" data-alt="${esc(featuredFilm.posterAlt)}" aria-pressed="true">Reconstruction</button>
          <button type="button" data-src="assets/grape-water-test.webp" data-alt="Water is measured by hand and the grape cluster sits submerged in a graduated pitcher." aria-pressed="false">Water test</button>
        </div>
      </div>
      <figcaption><div><span class="field-label">Featured project</span><a href="${featuredPage}">${esc(featured.title)}</a>
        <p>The 3D model estimated 374 cm³ for one cluster. Water displacement measured 444 cm³.</p></div>
        <a class="spot-play" href="${featuredPage}#film" data-play="${featured.slug}" aria-label="Play ${esc(featured.title)} project film">${play}<span>${formatDuration(featuredFilm.duration)}</span></a>
      </figcaption>
    </figure>
  </section>
  <section id="projects" class="projects-section" aria-labelledby="project-heading">
    <div class="wrap" id="livestock">
      <div class="section-heading"><div><p class="eyebrow ruled">Project films</p><h2 id="project-heading">Research projects</h2></div><span class="project-count" aria-live="polite" aria-atomic="true">${projects.length} projects</span></div>
      <div class="filters" role="group" aria-label="Filter projects by research area" hidden>
        ${["All", ...topics].map((t,i)=>`<button type="button" data-filter="${esc(t)}" aria-pressed="${i===0}">${esc(t)}</button>`).join("\n        ")}
      </div>
      <div class="project-grid">${projects.map(card).join("\n")}</div>
    </div>
  </section>
  <section id="writing" class="writing wrap" aria-labelledby="writing-heading">
    <div><p class="eyebrow ruled">Research record</p><h2 id="writing-heading">Thesis <em>&amp; talks</em></h2><p class="section-lead">My graduate work examined how fusing sensor data changes what we can learn about soil.</p><a class="text-link" href="cv/">Academic CV</a></div>
    ${writingList()}
  </section>
  <section id="contact" class="contact" aria-labelledby="contact-heading"><div class="wrap contact-inner">
    <div><p class="eyebrow ruled">Contact</p><h2 id="contact-heading">Get in touch</h2><p>I welcome conversations about computer vision, agricultural robotics, and self-supervised learning with limited labeled data.</p></div>
    <a class="button light" href="${linkedin}">Connect on LinkedIn</a>
  </div></section>
</main>
<dialog class="film-dialog" aria-labelledby="dialog-title">
  <div class="dialog-header"><h2 id="dialog-title">Project film</h2><button class="close-film" type="button" aria-label="Close video"><span aria-hidden="true">×</span></button></div>
  <video controls playsinline preload="none" aria-labelledby="dialog-title"></video>
  <div class="dialog-footer"><a class="text-link" data-project-link href="#projects">Project details &amp; transcript</a><a class="direct-film" href="#projects">Open video file</a></div>
</dialog>`;
  await save("index.html",layout({prefix:"./",path:"/",title:"Bidhan Ghimire | Agricultural engineering research",description:"Research portfolio of Bidhan Ghimire. Explore project films, code, and results in precision livestock farming, agricultural computer vision, robotics, breeding data, and soil sensing.",body:home,socialImage:featuredPoster}));
  const cv = `<main id="main" class="wrap cv-page">
  <div class="cv-intro"><p class="eyebrow ruled">Curriculum vitae</p><h1>Bidhan <em>Ghimire</em></h1><p>Computer vision, precision livestock farming, robotics, and sensor fusion</p>
    <div class="cv-links"><a href="${github}">GitHub</a><a href="${linkedin}">LinkedIn</a><button type="button" class="text-link print-cv" hidden>Print CV</button></div>
  </div>
  <section class="cv-group"><h2>Education</h2><div>
    <article><p class="small-label">2021–2023</p><h3>M.S. in Biosystems Engineering</h3><p>University of Nebraska–Lincoln · Minor in Computer Science</p><p><a href="${thesis}">${thesisTitle}</a> (master’s thesis).</p></article>
    <article><p class="small-label">2013–2018</p><h3>B.E. in Mechanical Engineering</h3><p>Tribhuvan University, Institute of Engineering, Pulchowk Campus · Lalitpur, Nepal</p></article>
  </div></section>
  <section class="cv-group"><h2>Experience</h2><div>
    <article><p class="small-label">2023–2026</p><h3>Machine Learning and GIS Engineer</h3><p>Roy Jorgensen Associates, Inc.</p><p>I built computer vision and GIS workflows that turned georeferenced field imagery into highway asset inventories and condition records.</p></article>
    <article><p class="small-label">2021–2023</p><h3>Graduate Research Assistant</h3><p>University of Nebraska–Lincoln</p><p>I collected and prepared field soil samples, acquired laboratory spectra, and compared sensor fusion approaches for predicting soil nutrients. I also contributed to ROS workflows for agricultural robot navigation and in-situ sensing.</p></article>
    <article><p class="small-label">Fall 2021</p><h3>Graduate Teaching Assistant</h3><p>University of Nebraska–Lincoln</p></article>
  </div></section>
  <section class="cv-group"><h2>Livestock research</h2><div>${projects.filter(p=>p.cvSummary).map(p=>`<article><h3><a href="../projects/${p.slug}/">${esc(p.title)}</a></h3><p>${esc(p.cvSummary)}</p></article>`).join("\n")}
  </div></section>
  <section class="cv-group"><h2>Selected talks</h2><div>${talks.map(t=>`<article><p class="small-label">${t.year}</p><h3>${t.link?`<a href="${esc(t.link)}">${esc(t.title)}</a>`:esc(t.title)}</h3><p>${esc(t.authors)}</p><p>${esc(t.venue)}</p></article>`).join("\n")}
    <article><p class="small-label">2022 · Coauthor</p><h3>Low-cost Handheld Spectral Sensing Tool Development for Vegetation Index Capturing</h3><p>Nipuna Chamara (presenter), Yufeng Ge, Geng Bai, and Bidhan Ghimire.</p><p>ASABE Annual International Meeting · Houston, Texas</p></article>
  </div></section>
  <section class="cv-group"><h2>Selected honors</h2><div><article><p class="small-label">2022</p><h3>Milton E. Mohr Fellowship</h3><p>University of Nebraska–Lincoln</p></article><article><p class="small-label">2022</p><h3>David H. and Annie E. Larrick Memorial Grant</h3><p>University of Nebraska–Lincoln</p></article></div></section>
</main>`;
  await save("cv/index.html",layout({prefix:"../",path:"/cv/",title:"Curriculum vitae | Bidhan Ghimire",description:"Bidhan Ghimire’s education, engineering experience, livestock research, graduate work, talks, and selected honors.",body:cv}));
  function vttTime(seconds) {
    const ms = Math.round(seconds * 1000);
    const pad = (n,w=2)=>String(n).padStart(w,"0");
    return `${pad(Math.floor(ms/3600000))}:${pad(Math.floor(ms/60000)%60)}:${pad(Math.floor(ms/1000)%60)}.${pad(ms%1000,3)}`;
  }
  for (const p of projects) {
    const film = films[p.slug];
    const base = `../../media/${p.slug}`;
    const line = film.captionLine == null ? "" : ` line:${film.captionLine}%`;
    const captions = film.scenes.map(s=>`${vttTime(s.start)} --> ${vttTime(s.end)}${line}\n${s.caption}`).join("\n\n");
    await save(`media/${p.slug}.vtt`,`WEBVTT\n\n${captions}`);
    const body = `<main id="main" class="wrap project-page">
      <a class="back-link" href="../../#projects">All research projects</a>
      <div class="detail-heading"><p class="eyebrow ruled">${esc(p.label)} <span> / </span> ${esc(p.type)}</p><h1>${esc(p.title)}</h1><p class="detail-intro">${esc(p.summary)}</p></div>
      <div class="project-layout">
        <div class="film-block" id="film"><video controls playsinline preload="none" poster="${base}.webp" width="1024" height="576" aria-label="${esc(p.title)} project film" aria-description="${esc(film.posterAlt)}">
          <source src="${base}.mp4" type="video/mp4"><track kind="captions" src="${base}.vtt" srclang="en" label="English">
          <a href="${base}.mp4">Open project film</a>
        </video><div class="film-foot"><span>Project film · ${formatDuration(film.duration)} · Silent, captioned</span><a href="${base}.mp4">Open video file</a></div>
        <details class="transcript" id="transcript"><summary>Film transcript</summary><ol>${film.scenes.map(s=>`<li><span>${formatDuration(Math.floor(s.start))}</span><div><strong>${esc(s.label)}</strong><p>${esc(s.caption)}</p></div></li>`).join("\n")}</ol></details>
        </div>
        <aside class="project-resources"><p class="small-label">Project resources</p>${p.links.map(([label,href],i)=>`<a ${i===0?'class="resource-main" ':''}href="${esc(href)}">${esc(label)}</a>`).join("\n")}</aside>
      </div>
      <section class="findings"><div class="metric"><span>${esc(p.value)}</span><p>${esc(p.metric)}</p></div><div><h2>Research question</h2><p class="question">${esc(p.question)}</p><h2>Approach</h2>${paragraphs(p.method)}<h2>Results</h2>${paragraphs(p.result)}${comparison(p.comparison)}</div></section>
      <aside class="credits"><h2>Credits</h2><p>${esc(p.credit)}</p></aside>
    </main>`;
    await save(`projects/${p.slug}/index.html`,layout({prefix:"../../",path:`/projects/${p.slug}/`,title:`${p.title} | Bidhan Ghimire`,description:p.summary,body,socialImage:`media/${p.slug}.webp`}));
  }
}

await build();
