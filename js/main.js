const year = document.querySelector("#current-year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const tools = [
  { name: "Premiere Pro", desde: 2020, icon: "Pr", className: "premiere" },
  { name: "After Effects", desde: 2020, icon: "Ae", className: "after-effects" },
  { name: "Photoshop", desde: 2020, icon: "Ps", className: "photoshop" },
  { name: "Illustrator", desde: 2020, icon: "Ai", className: "illustrator" },
  { name: "Audition", desde: 2020, icon: "Au", className: "audition" },
];

const stackTools = document.querySelector("#stack-tools");
const createToolCard = (tool) => `
  <article class="tool-card">
    <span class="tool-card__icon tool-card__icon--${tool.className}" aria-hidden="true">${tool.icon}</span>
    <h3>${tool.name}</h3>
    <p class="tool-card__since">Desde ${tool.desde}</p>
  </article>
`;

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (stackTools) {
  const renderToolMarquee = () => {
    const gap = 72;
    const estimatedItemWidth = 120;
    const estimatedSetWidth = tools.length * estimatedItemWidth + (tools.length - 1) * gap;
    const repetitions = motionPreference.matches
      ? 1
      : Math.max(2, Math.ceil((window.innerWidth * 2) / estimatedSetWidth));
    const toolSet = tools.map(createToolCard).join("");

    stackTools.innerHTML = `
      <div class="tools-marquee__track">
        ${Array.from(
          { length: repetitions },
          (_, index) => `<div class="tools-marquee__group"${index ? ' aria-hidden="true"' : ""}>${toolSet}</div>`,
        ).join("")}
      </div>
    `;

    requestAnimationFrame(() => {
      const firstGroup = stackTools.querySelector(".tools-marquee__group");
      if (firstGroup) {
        stackTools.style.setProperty("--tools-loop-distance", `${firstGroup.getBoundingClientRect().width + gap}px`);
      }
    });
  };

  let resizeFrame;
  renderToolMarquee();
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(renderToolMarquee);
  });
  motionPreference.addEventListener("change", renderToolMarquee);
}

const videoProjects = [
  {
    title: "Pixilation",
    category: "Proyecto académico",
    poster: "assets/videos/universidad/proyecto-01.png",
    video: "assets/videos/universidad/proyecto-01.mp4",
    description: "Edición de video, diseño sonoro y créditos finales de una narrativa en pixilación inspirada en el universo de GTA: San Andreas.",
  },
  {
    title: "El entrenamiento",
    category: "Proyecto académico",
    poster: "assets/videos/universidad/proyecto-02.png",
    video: "assets/videos/universidad/proyecto-02.mp4",
    description: "Proyecto desarrollado de forma íntegra: concepto, escenarios, animación, edición y sonido de una animación 2D de un minuto.",
  },
  // TODO: reemplazar video local por embed de YouTube (proyecto-03)
  {
    title: "Aventuras gastronómicas",
    category: "Proyecto académico",
    poster: "assets/videos/universidad/proyecto-03.png",
    video: "assets/videos/universidad/proyecto-03.mp4",
    youtubeId: "aT5_rS_OsYQ",
    description: "Captura de video, montaje audiovisual y selección musical para un video sobre la vida universitaria.",
  },
  // TODO: reemplazar video local por embed de YouTube (proyecto-04)
  {
    title: "Bloopers",
    category: "Proyecto académico",
    poster: "assets/videos/universidad/proyecto-04.png",
    video: "assets/videos/universidad/proyecto-04.mp4",
    youtubeId: "d3wBf-AL5NI",
    description: "Proyecto personal: recopilación de las tomas más divertidas, montaje y efectos de sonido con tono humorístico.",
  },
  // TODO: reemplazar video local por embed de YouTube (vlog-personal)
  {
    title: "MeDELLíN",
    category: "Proyecto personal",
    poster: "assets/videos/vlog/vlog-personal.png",
    video: "assets/videos/vlog/vlog-personal.mp4",
    youtubeId: "ijcDwZA5Yts",
    description: "Registro audiovisual de mi primer concierto, documentando el viaje y la experiencia desde una perspectiva personal.",
    featured: true,
  },
];

const instagramProjects = [
  ...Array.from({ length: 8 }, (_, index) => ({
    type: "video",
    title: `Anuncio para Instagram ${String(index + 1).padStart(2, "0")}`,
    file: `assets/videos/instagram-ads/anuncio-${String(index + 1).padStart(2, "0")}.mp4`,
    poster: `assets/videos/instagram-ads/anuncio-${String(index + 1).padStart(2, "0")}.png`,
  })),
  ...Array.from({ length: 3 }, (_, index) => ({
    type: "imagen",
    title: `Pieza gráfica ${String(index + 1).padStart(2, "0")}`,
    file: `assets/images/piezas-graficas/pieza-${String(index + 1).padStart(2, "0")}.png`,
  })),
];

const createVideoCard = (project, index) => `
  <article class="video-card${project.featured ? " video-card--featured" : ""}">
    <button class="video-card__trigger" type="button" data-video-index="${index}" aria-label="Reproducir ${project.title}">
      <span class="video-card__thumbnail">
        <video poster="${project.poster}" preload="none" aria-hidden="true"></video>
        <span class="video-card__play" aria-hidden="true">▶</span>
      </span>
    </button>
    <div class="video-card__content">
      <p class="video-card__category">${project.category}</p>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
    </div>
  </article>
`;

const videoGrid = document.querySelector("#grid-videos");
const vlogProject = document.querySelector("#vlog-project");

if (videoGrid) {
  videoGrid.innerHTML = videoProjects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => !project.featured)
    .map(({ project, index }) => createVideoCard(project, index))
    .join("");
}

if (vlogProject) {
  const vlogIndex = videoProjects.findIndex((project) => project.featured);
  const vlog = videoProjects[vlogIndex];
  vlogProject.innerHTML = `
    <div class="vlog-project__heading">
      <p class="eyebrow">Proyecto personal</p>
      <h3>Vlog</h3>
    </div>
    <div class="vlog-project__card">${createVideoCard(vlog, vlogIndex)}</div>
  `;
}

const videoModal = document.createElement("dialog");
videoModal.className = "video-modal";
videoModal.setAttribute("aria-label", "Reproductor de video");
videoModal.innerHTML = `
  <div class="video-modal__content">
    <button class="video-modal__close" type="button" aria-label="Cerrar video">×</button>
    <video class="video-modal__player" controls playsinline></video>
    <img class="video-modal__image" alt="" />
    <iframe class="video-modal__player video-modal__youtube" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen hidden></iframe>
  </div>
`;
document.body.append(videoModal);

const modalPlayer = videoModal.querySelector(".video-modal__player");
const modalImage = videoModal.querySelector(".video-modal__image");
const modalYoutube = videoModal.querySelector(".video-modal__youtube");
const closeVideoModal = () => {
  modalPlayer.pause();
  modalPlayer.removeAttribute("src");
  modalPlayer.load();
  modalImage.removeAttribute("src");
  modalYoutube.removeAttribute("src");
  modalYoutube.hidden = true;
  videoModal.close();
};

document.querySelector("#videos")?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-video-index]");
  if (!trigger) return;

const project = videoProjects[Number(trigger.dataset.videoIndex)];
  modalImage.hidden = true;
  if (project.youtubeId) {
    modalPlayer.hidden = true;
    modalYoutube.hidden = false;
    modalYoutube.src = `https://www.youtube.com/embed/${project.youtubeId}?autoplay=1`;
    videoModal.showModal();
  } else {
    modalYoutube.hidden = true;
    modalPlayer.hidden = false;
    modalPlayer.src = project.video;
    modalPlayer.poster = project.poster;
    videoModal.showModal();
    modalPlayer.play().catch(() => {});
  }
});

videoModal.querySelector(".video-modal__close").addEventListener("click", closeVideoModal);
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) closeVideoModal();
});
videoModal.addEventListener("close", () => {
  modalPlayer.pause();
  modalPlayer.removeAttribute("src");
  modalPlayer.load();
  modalImage.removeAttribute("src");
  modalYoutube.removeAttribute("src");
  modalYoutube.hidden = true;
});

const instagramVideoGrid = document.querySelector("#grid-videos-ig");
const instagramImageGrid = document.querySelector("#grid-fotos-ig");
const activeInstagramVideos = new Set();
const maxInstagramVideos = 3;

const stopInstagramVideo = (video) => {
  video.pause();
  activeInstagramVideos.delete(video);
};

const playInstagramVideo = (video) => {
  if (!video.src) {
    video.src = video.dataset.src;
    video.load();
  }

  if (!activeInstagramVideos.has(video) && activeInstagramVideos.size >= maxInstagramVideos) {
    stopInstagramVideo(activeInstagramVideos.values().next().value);
  }

  activeInstagramVideos.add(video);
  video.play().catch(() => stopInstagramVideo(video));
};

const setupInstagramGrid = (grid, type) => {
  const projects = instagramProjects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => project.type === type);

  grid.innerHTML = projects
    .map(({ project, index }) => {
      const media = project.type === "video"
        ? `<video class="instagram-card__video" poster="${project.poster}" data-src="${project.file}" muted loop playsinline preload="none" aria-label="${project.title}"></video>`
        : `<img src="${project.file}" alt="${project.title}" loading="lazy" />`;

      return `
        <article class="instagram-card instagram-card--${project.type}">
          <button type="button" data-instagram-index="${index}" aria-label="Abrir ${project.title}">
            ${media}
            <span class="instagram-card__expand" aria-hidden="true">↗</span>
          </button>
        </article>
      `;
    })
    .join("");

  grid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-instagram-index]");
    if (!trigger) return;

    const project = instagramProjects[Number(trigger.dataset.instagramIndex)];
    if (project.type === "video") {
      modalImage.removeAttribute("src");
      modalPlayer.poster = project.poster;
      modalPlayer.src = project.file;
      modalPlayer.hidden = false;
      modalImage.hidden = true;
      modalPlayer.play().catch(() => {});
    } else {
      modalPlayer.pause();
      modalPlayer.removeAttribute("src");
      modalPlayer.load();
      modalImage.src = project.file;
      modalImage.alt = project.title;
      modalPlayer.hidden = true;
      modalImage.hidden = false;
    }
    videoModal.showModal();
  });

  const instagramVideos = [...grid.querySelectorAll(".instagram-card__video")];
  const hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (hoverCapable) {
    instagramVideos.forEach((video) => {
      const card = video.closest(".instagram-card");
      card.addEventListener("mouseenter", () => playInstagramVideo(video));
      card.addEventListener("mouseleave", () => stopInstagramVideo(video));
    });
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) playInstagramVideo(video);
          else stopInstagramVideo(video);
        });
      },
      { threshold: 0.6 },
    );
    instagramVideos.forEach((video) => observer.observe(video));
  }
};

if (instagramVideoGrid) setupInstagramGrid(instagramVideoGrid, "video");
if (instagramImageGrid) setupInstagramGrid(instagramImageGrid, "imagen");

const reducedMotion = motionPreference.matches;

if (window.gsap && window.ScrollTrigger && !reducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTimeline
    .fromTo(
      ".polaroid",
      { autoAlpha: 0, y: 48, rotation: 15 },
      { autoAlpha: 1, y: 0, rotation: 4, duration: 1.05, ease: "back.out(1.25)" },
    )
    .from(
      ".hero__content > *",
      { autoAlpha: 0, y: 26, duration: 0.62, stagger: 0.1 },
      "-=0.35",
    );

  const revealCards = (selector, trigger) => {
    const cards = gsap.utils.toArray(selector);
    if (!cards.length) return;

    gsap.from(cards, {
      autoAlpha: 0,
      y: 28,
      scale: 0.95,
      duration: 0.62,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger,
        start: "top 80%",
        once: true,
      },
    });
  };

  revealCards(".tool-card", "#yo");
  revealCards(".video-card", "#videos");
  revealCards(".instagram-card", "#piezas-graficas");

  gsap.utils.toArray(".section__glow").forEach((glow, index) => {
    gsap.to(glow, {
      yPercent: index % 2 === 0 ? -12 : 12,
      ease: "none",
      scrollTrigger: {
        trigger: glow.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6,
      },
    });
  });

  const navLinks = [...document.querySelectorAll(".navbar a")];
  const setActiveNavLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  ["yo", "videos", "piezas-graficas"].forEach((id) => {
    ScrollTrigger.create({
      trigger: `#${id}`,
      start: "top 55%",
      end: "bottom 45%",
      onEnter: () => setActiveNavLink(id),
      onEnterBack: () => setActiveNavLink(id),
    });
  });

  ScrollTrigger.create({
    trigger: "#hero",
    start: "top top",
    end: "bottom 55%",
    onEnter: () => setActiveNavLink(""),
    onEnterBack: () => setActiveNavLink(""),
  });
}

if (window.gsap && window.ScrollTrigger && reducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  const navLinks = [...document.querySelectorAll(".navbar a")];
  const setActiveNavLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  ["yo", "videos", "piezas-graficas"].forEach((id) => {
    ScrollTrigger.create({
      trigger: `#${id}`,
      start: "top 55%",
      end: "bottom 45%",
      onEnter: () => setActiveNavLink(id),
      onEnterBack: () => setActiveNavLink(id),
    });
  });
  ScrollTrigger.create({
    trigger: "#hero",
    start: "top top",
    end: "bottom 55%",
    onEnter: () => setActiveNavLink(""),
    onEnterBack: () => setActiveNavLink(""),
  });
}

