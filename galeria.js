(() => {
  const evento = window.EVENTO;
  if (!evento) return;

  document.title = `${evento.nombre} | Eventos Amy`;
  document.getElementById("eventName").textContent = evento.nombre;
  document.getElementById("eventCategory").textContent = evento.categoria;
  document.getElementById("eventDescription").textContent = evento.descripcion;
  document.getElementById("galleryHeading").textContent = `Galería de ${evento.nombre.toLowerCase()}`;

  const grid = document.getElementById("mediaGrid");
  const dialog = document.getElementById("galleryDialog");
  const stage = document.getElementById("galleryStage");
  const title = document.getElementById("galleryTitle");
  const count = document.getElementById("galleryCount");
  const caption = document.getElementById("galleryCaption");
  let activeIndex = 0;

  grid.innerHTML = evento.medios.map((media, index) => `
    <button class="media-card" type="button" data-index="${index}" aria-label="Abrir ${media.tipo === "video" ? "video" : "foto"}: ${media.texto}">
      <img src="${media.poster || media.src}" alt="${media.texto}" loading="lazy" onerror="this.style.display='none'">
      ${media.tipo === "video" ? '<span class="media-card__play" aria-hidden="true">▶</span>' : ""}
      <span class="media-card__label">${media.texto}</span>
    </button>
  `).join("");

  grid.addEventListener("click", event => {
    const card = event.target.closest("[data-index]");
    if (!card) return;
    activeIndex = Number(card.dataset.index);
    title.textContent = evento.nombre;
    showMedia();
    dialog.showModal();
  });

  function showMedia() {
    stage.querySelectorAll("img.gallery-media, video.gallery-media").forEach(node => node.remove());
    const media = evento.medios[activeIndex];
    let element;
    if (media.tipo === "video") {
      element = document.createElement("video");
      element.controls = true;
      element.playsInline = true;
      element.preload = "metadata";
      if (media.poster) element.poster = media.poster;
    } else {
      element = document.createElement("img");
      element.alt = media.texto;
    }
    element.className = "gallery-media";
    element.src = media.src;
    stage.insertBefore(element, document.getElementById("nextMedia"));
    count.textContent = `${activeIndex + 1} de ${evento.medios.length}`;
    caption.textContent = media.texto;
    document.getElementById("previousMedia").hidden = evento.medios.length < 2;
    document.getElementById("nextMedia").hidden = evento.medios.length < 2;
  }

  function move(step) {
    if (!evento.medios.length) return;
    activeIndex = (activeIndex + step + evento.medios.length) % evento.medios.length;
    showMedia();
  }

  document.getElementById("previousMedia").addEventListener("click", () => move(-1));
  document.getElementById("nextMedia").addEventListener("click", () => move(1));
  document.getElementById("closeGallery").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    const video = stage.querySelector("video");
    if (video) video.pause();
  });
  document.addEventListener("keydown", event => {
    if (!dialog.open) return;
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  });
})();
