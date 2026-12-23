function initializePortfolio() {
  const filterBar = document.querySelector(".filters");
  if (filterBar) {
    const cards = [...document.querySelectorAll(".project-card")];
    const count = document.querySelector(".project-count");
    const filterButtons = [...filterBar.querySelectorAll("button")];
    function selectTopic(topic) {
      let visible = 0;
      for (const card of cards) {
        card.hidden = topic !== "All" && !card.dataset.topics.split("|").includes(topic);
        if (!card.hidden) visible++;
      }
      for (const button of filterButtons) button.setAttribute("aria-pressed", String(button.dataset.filter === topic));
      count.textContent = `${visible} ${visible === 1 ? "project" : "projects"}`;
    }
    function followProjectLink() {
      if (location.hash === "#livestock") selectTopic("Livestock");
      else if (location.hash === "#projects" || !location.hash) selectTopic("All");
    }
    filterBar.addEventListener("click", event => {
      const selected = event.target.closest("button[data-filter]");
      if (!selected) return;
      const topic = selected.dataset.filter;
      selectTopic(topic);
      if (topic === "Livestock") history.replaceState(null, "", "#livestock");
      else if (location.hash === "#livestock") history.replaceState(null, "", "#projects");
    });
    window.addEventListener("hashchange", followProjectLink);
    followProjectLink();
    filterBar.hidden = false;
  }
  const featuredOptions = document.querySelector(".featured-options");
  if (featuredOptions) {
    const photo = document.getElementById("featured-image");
    featuredOptions.addEventListener("click", event => {
      const selected = event.target.closest("button[data-src]");
      if (!selected) return;
      photo.src = selected.dataset.src;
      photo.alt = selected.dataset.alt;
      for (const button of featuredOptions.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button === selected));
      }
    });
    featuredOptions.hidden = false;
  }
  const printButton = document.querySelector(".print-cv");
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener("click", () => window.print());
  }
  const dialog = document.querySelector(".film-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const video = dialog.querySelector("video");
  const closeButton = dialog.querySelector(".close-film");
  let opener;
  for (const link of document.querySelectorAll("[data-play]")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      const slug = link.dataset.play;
      const card = document.querySelector(`.project-card [data-play="${CSS.escape(slug)}"]`).closest("article");
      const title = card.querySelector(".card-title").textContent;
      const media = `media/${slug}`;
      dialog.querySelector("#dialog-title").textContent = title;
      dialog.querySelector("[data-project-link]").href = `projects/${slug}/#film`;
      dialog.querySelector(".direct-film").href = `${media}.mp4`;
      video.poster = `${media}.webp`;
      const captions = document.createElement("track");
      captions.kind = "captions";
      captions.label = "English";
      captions.srclang = "en";
      captions.src = `${media}.vtt`;
      video.replaceChildren(captions);
      video.src = `${media}.mp4`;
      dialog.showModal();
      closeButton.focus({preventScroll:true});
      video.play().catch(() => { /* Native controls also support manual playback. */ });
    });
  }
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.replaceChildren();
    video.load();
    opener?.focus({preventScroll:true});
  });
  window.addEventListener("pagehide", () => { if (dialog.open) dialog.close(); });
}

initializePortfolio();
