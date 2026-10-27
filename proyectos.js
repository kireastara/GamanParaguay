(() => {
  const storageKey = "surcapital-showcase-projects-v1";
  const grid = document.querySelector("#showcase-grid");
  const search = document.querySelector("#showcase-search");
  const typeFilter = document.querySelector("#showcase-type");
  const count = document.querySelector("#showcase-count");
  const modal = document.querySelector("#project-modal");
  const galleryImage = document.querySelector("#gallery-image");
  const galleryIndex = document.querySelector("#gallery-index");
  let projects = [];
  let activeProject = null;
  let activePhoto = 0;
  let lastFocusedElement = null;

  function loadProjects() {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return window.SURCAPITAL_DEMO_PROJECTS.map(project => ({ ...project, images: [...project.images] }));
    try {
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || parsed.some(project => !project || !Array.isArray(project.images))) {
        throw new Error("El formato guardado no es válido.");
      }
      return parsed;
    } catch (error) {
      console.error("No se pudieron leer los proyectos guardados:", error);
      throw new Error("No se pudieron leer los proyectos de este navegador. Contactá al administrador local.");
    }
  }

  function makeText(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = value;
    return element;
  }

  function renderProjects() {
    const term = search.value.trim().toLocaleLowerCase("es");
    const selectedType = typeFilter.value;
    const matching = projects.filter(project => {
      const text = `${project.title} ${project.zone} ${project.type}`.toLocaleLowerCase("es");
      return (!term || text.includes(term)) && (!selectedType || project.type === selectedType);
    });
    grid.replaceChildren();
    count.textContent = `${matching.length} ${matching.length === 1 ? "proyecto" : "proyectos"} de ${projects.length}`;

    if (!matching.length) {
      grid.append(makeText("p", "showcase-empty", "No hay proyectos que coincidan con la búsqueda."));
      return;
    }

    matching.forEach(project => {
      const card = document.createElement("article");
      card.className = "showcase-card";
      const imageButton = document.createElement("button");
      imageButton.className = "showcase-card-image";
      imageButton.type = "button";
      imageButton.dataset.openProject = project.id;
      imageButton.setAttribute("aria-label", `Ver galería de ${project.title}`);
      const image = document.createElement("img");
      image.src = project.images[0];
      image.alt = `Imagen ilustrativa de ${project.title}`;
      image.loading = "lazy";
      imageButton.append(image, makeText("span", "showcase-card-type", project.type), makeText("span", "showcase-photo-count", `${project.images.length} fotos`));

      const body = document.createElement("div");
      body.className = "showcase-card-body";
      body.append(
        makeText("span", "showcase-card-zone", project.zone),
        makeText("h3", "", project.title),
        makeText("p", "", project.description)
      );
      const detailRow = document.createElement("div");
      detailRow.className = "showcase-card-details";
      detailRow.append(
        makeText("span", "", project.stage),
        makeText("span", "", project.area),
        makeText("span", "", project.price)
      );
      const openButton = makeText("button", "showcase-card-link", "Ver proyecto ↗");
      openButton.type = "button";
      openButton.dataset.openProject = project.id;
      body.append(detailRow, openButton);
      card.append(imageButton, body);
      grid.append(card);
    });
  }

  function updateGallery() {
    if (!activeProject) return;
    const url = activeProject.images[activePhoto];
    galleryImage.src = url;
    galleryImage.alt = `Imagen ilustrativa ${activePhoto + 1} de ${activeProject.images.length} de ${activeProject.title}`;
    galleryIndex.textContent = `${activePhoto + 1} / ${activeProject.images.length}`;
  }

  function openProject(projectId, trigger) {
    activeProject = projects.find(project => project.id === projectId);
    if (!activeProject) return;
    activePhoto = 0;
    lastFocusedElement = trigger;
    document.querySelector("#detail-kicker").textContent = `${activeProject.type} · ${activeProject.zone}`;
    document.querySelector("#detail-title").textContent = activeProject.title;
    document.querySelector("#detail-description").textContent = activeProject.description;
    document.querySelector("#detail-amenities").textContent = activeProject.amenities;
    const facts = [
      ["Etapa", activeProject.stage],
      ["Superficie / tipología", activeProject.area],
      ["Unidades / uso", activeProject.units],
      ["Precio", activeProject.price]
    ];
    const factsContainer = document.querySelector("#detail-facts");
    factsContainer.replaceChildren();
    facts.forEach(([label, value]) => {
      const item = document.createElement("div");
      item.append(makeText("span", "", label), makeText("strong", "", value));
      factsContainer.append(item);
    });
    updateGallery();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector("[data-close-project]").focus();
  }

  function closeProject() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
    activeProject = null;
  }

  function changePhoto(step) {
    if (!activeProject) return;
    activePhoto = (activePhoto + step + activeProject.images.length) % activeProject.images.length;
    updateGallery();
  }

  try {
    projects = loadProjects();
    renderProjects();
  } catch (error) {
    grid.replaceChildren(makeText("p", "showcase-empty", error.message));
    count.textContent = "Proyectos no disponibles";
  }

  search.addEventListener("input", renderProjects);
  typeFilter.addEventListener("change", renderProjects);
  grid.addEventListener("click", event => {
    const trigger = event.target.closest("[data-open-project]");
    if (trigger) openProject(trigger.dataset.openProject, trigger);
  });
  document.querySelector("#gallery-prev").addEventListener("click", () => changePhoto(-1));
  document.querySelector("#gallery-next").addEventListener("click", () => changePhoto(1));
  modal.addEventListener("click", event => {
    if (event.target === modal || event.target.closest("[data-close-project]")) closeProject();
  });
  document.addEventListener("keydown", event => {
    if (modal.hidden) return;
    if (event.key === "Escape") closeProject();
    if (event.key === "ArrowLeft") changePhoto(-1);
    if (event.key === "ArrowRight") changePhoto(1);
  });
})();
