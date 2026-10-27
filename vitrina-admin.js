(() => {
  const projectStorageKey = "surcapital-showcase-projects-v1";
  const credentialStorageKey = "surcapital-showcase-local-admin-v1";
  const sessionStorageKey = "surcapital-showcase-local-session-v1";
  const iterations = 180000;
  const loginPanel = document.querySelector("#admin-access");
  const editorPanel = document.querySelector("#editor-panel");
  const setupForm = document.querySelector("#setup-form");
  const loginForm = document.querySelector("#login-form");
  const accessTitle = document.querySelector("#access-title");
  const accessDescription = document.querySelector("#access-description");
  const accessMessage = document.querySelector("#access-message");
  const editorMessage = document.querySelector("#editor-message");
  const projectList = document.querySelector("#admin-project-list");
  const projectForm = document.querySelector("#project-form");
  let projects = [];

  function setMessage(element, message, isError = false) {
    element.textContent = message;
    element.classList.toggle("is-error", isError);
  }

  function cloneSeedProjects() {
    return window.SURCAPITAL_DEMO_PROJECTS.map(project => ({ ...project, images: [...project.images] }));
  }

  function loadProjects() {
    const saved = localStorage.getItem(projectStorageKey);
    if (saved === null) return cloneSeedProjects();
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.some(project => !project || !Array.isArray(project.images))) {
      throw new Error("Los proyectos guardados tienen un formato inválido.");
    }
    return parsed;
  }

  function renderProjectList() {
    projectList.replaceChildren();
    projects.forEach(project => {
      const row = document.createElement("article");
      row.className = "showcase-admin-row";
      const image = document.createElement("img");
      image.className = "showcase-admin-thumb";
      image.src = project.images[0] || "";
      image.alt = "";
      image.loading = "lazy";
      const summary = document.createElement("div");
      const title = document.createElement("h2");
      title.textContent = project.title;
      const details = document.createElement("p");
      details.textContent = `${project.type} · ${project.zone} · ${project.images.length} imágenes`;
      summary.append(title, details);
      const actions = document.createElement("div");
      actions.className = "showcase-admin-row-actions";
      const edit = document.createElement("button");
      edit.type = "button";
      edit.dataset.editProject = project.id;
      edit.textContent = "Editar";
      actions.append(edit);
      row.append(image, summary, actions);
      projectList.append(row);
    });
  }

  function showEditor() {
    loginPanel.hidden = true;
    editorPanel.hidden = false;
    setMessage(editorMessage, "");
    try {
      projects = loadProjects();
      renderProjectList();
    } catch (error) {
      console.error("No se pudieron cargar los proyectos:", error);
      setMessage(editorMessage, "No se pudieron cargar los proyectos guardados. Restaurá la vitrina inicial si querés descartar el almacenamiento local dañado.", true);
    }
  }

  function showAccess() {
    editorPanel.hidden = true;
    loginPanel.hidden = false;
    const credential = localStorage.getItem(credentialStorageKey);
    setupForm.hidden = Boolean(credential);
    loginForm.hidden = !credential;
    const headingEmphasis = document.createElement("em");
    headingEmphasis.textContent = ".";
    accessTitle.replaceChildren(
      document.createTextNode(credential ? "Ingresar al editor" : "Configurar acceso"),
      headingEmphasis
    );
    accessDescription.textContent = credential
      ? "Ingresá con el usuario local configurado para este navegador."
      : "Crea el acceso local de este navegador antes de editar la vitrina.";
    setMessage(accessMessage, "");
  }

  function bytesToBase64(bytes) {
    let binary = "";
    bytes.forEach(byte => { binary += String.fromCharCode(byte); });
    return btoa(binary);
  }

  function base64ToBytes(value) {
    return Uint8Array.from(atob(value), character => character.charCodeAt(0));
  }

  async function passwordDigest(password, salt) {
    const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({
      name: "PBKDF2",
      salt,
      iterations,
      hash: "SHA-256"
    }, keyMaterial, 256);
    return new Uint8Array(bits);
  }

  function equalBytes(left, right) {
    if (left.length !== right.length) return false;
    let difference = 0;
    for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
    return difference === 0;
  }

  function saveProjects() {
    localStorage.setItem(projectStorageKey, JSON.stringify(projects));
    renderProjectList();
  }

  function openProjectForm(project) {
    projectForm.hidden = false;
    projectForm.elements.id.value = project.id;
    projectForm.elements.title.value = project.title;
    projectForm.elements.type.value = project.type;
    projectForm.elements.zone.value = project.zone;
    projectForm.elements.stage.value = project.stage;
    projectForm.elements.units.value = project.units;
    projectForm.elements.area.value = project.area;
    projectForm.elements.price.value = project.price;
    projectForm.elements.description.value = project.description;
    projectForm.elements.amenities.value = project.amenities;
    projectForm.elements.images.value = project.images.join("\n");
    document.querySelector("#form-title").textContent = `Editar: ${project.title}`;
    projectForm.scrollIntoView({ behavior: "smooth", block: "start" });
    projectForm.elements.title.focus({ preventScroll: true });
  }

  function validateAndSaveProject(form) {
    const values = new FormData(form);
    const images = String(values.get("images") || "")
      .split(/\r?\n/)
      .map(value => value.trim())
      .filter(Boolean);
    if (images.length !== 10) throw new Error("Cada proyecto debe tener exactamente 10 URLs de imágenes.");
    images.forEach((value, index) => {
      let url;
      try {
        url = new URL(value);
      } catch {
        throw new Error(`La URL de la fotografía ${index + 1} no es válida.`);
      }
      if (url.protocol !== "https:") throw new Error(`La fotografía ${index + 1} debe usar una URL HTTPS.`);
    });

    const project = projects.find(item => item.id === values.get("id"));
    if (!project) throw new Error("No se encontró el proyecto que querés editar.");
    const fields = ["title", "type", "zone", "stage", "units", "area", "price", "description", "amenities"];
    fields.forEach(field => { project[field] = String(values.get(field) || "").trim(); });
    project.images = images;
    saveProjects();
  }

  setupForm.addEventListener("submit", async event => {
    event.preventDefault();
    const formData = new FormData(setupForm);
    const username = String(formData.get("username") || "").trim();
    const password = String(formData.get("password") || "");
    const confirmation = String(formData.get("confirmPassword") || "");
    if (password.length < 8) {
      setMessage(accessMessage, "La contraseña local debe tener al menos 8 caracteres.", true);
      return;
    }
    if (password !== confirmation) {
      setMessage(accessMessage, "Las contraseñas no coinciden.", true);
      return;
    }
    try {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const digest = await passwordDigest(password, salt);
      localStorage.setItem(credentialStorageKey, JSON.stringify({
        username,
        salt: bytesToBase64(salt),
        digest: bytesToBase64(digest)
      }));
      sessionStorage.setItem(sessionStorageKey, "active");
      showEditor();
    } catch (error) {
      console.error("No se pudo configurar el acceso local:", error);
      setMessage(accessMessage, "El navegador no pudo configurar el acceso local. Abrí el sitio desde un servidor HTTPS o localhost y volvé a intentar.", true);
    }
  });

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    const credential = JSON.parse(localStorage.getItem(credentialStorageKey) || "null");
    if (!credential) {
      showAccess();
      return;
    }
    const formData = new FormData(loginForm);
    const username = String(formData.get("username") || "").trim();
    const password = String(formData.get("password") || "");
    try {
      const digest = await passwordDigest(password, base64ToBytes(credential.salt));
      const valid = username === credential.username && equalBytes(digest, base64ToBytes(credential.digest));
      if (!valid) {
        setMessage(accessMessage, "Usuario o contraseña incorrectos.", true);
        return;
      }
      sessionStorage.setItem(sessionStorageKey, "active");
      showEditor();
    } catch (error) {
      console.error("No se pudo verificar el acceso local:", error);
      setMessage(accessMessage, "No se pudo verificar el acceso local en este navegador.", true);
    }
  });

  projectList.addEventListener("click", event => {
    const button = event.target.closest("[data-edit-project]");
    if (!button) return;
    const project = projects.find(item => item.id === button.dataset.editProject);
    if (project) openProjectForm(project);
  });

  projectForm.addEventListener("submit", event => {
    event.preventDefault();
    try {
      validateAndSaveProject(projectForm);
      projectForm.hidden = true;
      setMessage(editorMessage, "Proyecto actualizado en este navegador.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setMessage(editorMessage, error.message || "No se pudo guardar el proyecto.", true);
    }
  });

  document.querySelector("#cancel-edit").addEventListener("click", () => {
    projectForm.hidden = true;
  });

  document.querySelector("#reset-projects").addEventListener("click", () => {
    if (!window.confirm("¿Restaurar las diez fichas iniciales? Se perderán las modificaciones guardadas en este navegador.")) return;
    try {
      projects = cloneSeedProjects();
      saveProjects();
      projectForm.hidden = true;
      setMessage(editorMessage, "Se restauraron las diez fichas iniciales.");
    } catch (error) {
      console.error("No se pudieron restaurar los proyectos:", error);
      setMessage(editorMessage, "No se pudieron restaurar los proyectos en el almacenamiento local.", true);
    }
  });

  document.querySelector("#logout").addEventListener("click", () => {
    sessionStorage.removeItem(sessionStorageKey);
    showAccess();
  });

  if (!crypto.subtle) {
    setMessage(accessMessage, "Este navegador requiere un contexto seguro (HTTPS o localhost) para configurar el acceso local.", true);
  } else if (sessionStorage.getItem(sessionStorageKey) === "active") {
    showEditor();
  } else {
    showAccess();
  }
})();
