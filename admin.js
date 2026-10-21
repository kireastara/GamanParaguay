const config = window.SURCAPITAL_SUPABASE;
const loginPanel = document.querySelector("#login-panel");
const dashboard = document.querySelector("#dashboard");
const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");
const dashboardNotice = document.querySelector("#dashboard-notice");
const leadsBody = document.querySelector("#leads-body");
const emptyState = document.querySelector("#empty-state");
const noResults = document.querySelector("#no-results");
const searchInput = document.querySelector("#search-input");
const statusFilter = document.querySelector("#status-filter");
const leadModal = document.querySelector("#lead-modal");
let client = null;
let leads = [];
let busy = false;

const statusLabels = {
  new: "Nuevo",
  contacted: "Contactado",
  follow_up: "En seguimiento",
  converted: "Convertido",
  closed: "Cerrado"
};

function setMessage(element, text, type = "error") {
  element.textContent = text;
  element.className = `admin-message ${type}`;
  element.hidden = !text;
}

function showDashboardNotice(text, type = "error") {
  dashboardNotice.textContent = text;
  dashboardNotice.className = `dashboard-notice ${type}`;
  dashboardNotice.hidden = !text;
}

function showLogin(message = "") {
  dashboard.hidden = true;
  loginPanel.hidden = false;
  setMessage(loginMessage, message);
}

function showDashboard() {
  loginPanel.hidden = true;
  dashboard.hidden = false;
}

function formatDate(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("es-PY", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  }).format(date);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderMetrics() {
  document.querySelector("#metric-total").textContent = leads.length;
  document.querySelector("#metric-new").textContent = leads.filter(lead => lead.status === "new").length;
  document.querySelector("#metric-follow-up").textContent = leads.filter(lead => lead.status === "follow_up").length;
  document.querySelector("#metric-investment").textContent = leads.filter(lead =>
    /alquiler|inversi|proyecto/i.test(lead.interest)
  ).length;
}

function getVisibleLeads() {
  const term = searchInput.value.trim().toLocaleLowerCase("es");
  const status = statusFilter.value;
  return leads.filter(lead => {
    const matchesStatus = status === "all" || lead.status === status;
    const searchable = [
      lead.full_name, lead.email, lead.phone, lead.country,
      lead.interest, lead.budget, lead.timeline, lead.details
    ].join(" ").toLocaleLowerCase("es");
    return matchesStatus && (!term || searchable.includes(term));
  });
}

function renderLeads() {
  const visibleLeads = getVisibleLeads();
  leadsBody.replaceChildren();
  document.querySelector("#results-label").textContent =
    `${visibleLeads.length} ${visibleLeads.length === 1 ? "solicitud" : "solicitudes"}${visibleLeads.length !== leads.length ? ` de ${leads.length}` : ""}`;

  visibleLeads.forEach(lead => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><button class="client-cell" type="button" data-open-lead="${escapeHtml(lead.id)}">
        <span class="client-avatar">${escapeHtml((lead.full_name || "?").trim().charAt(0).toLocaleUpperCase("es"))}</span>
        <span><strong>${escapeHtml(lead.full_name)}</strong><small>${escapeHtml(lead.email)}</small></span>
      </button></td>
      <td>${escapeHtml(lead.interest)}</td>
      <td>${escapeHtml(lead.budget)}</td>
      <td>${escapeHtml(lead.country)}</td>
      <td class="date-cell">${escapeHtml(formatDate(lead.created_at))}</td>
      <td><select class="status-select status-${escapeHtml(lead.status)}" data-status-id="${escapeHtml(lead.id)}" aria-label="Estado de ${escapeHtml(lead.full_name)}">
        ${Object.entries(statusLabels).map(([value, label]) => `<option value="${value}" ${lead.status === value ? "selected" : ""}>${label}</option>`).join("")}
      </select></td>
      <td><button class="row-detail" type="button" data-open-lead="${escapeHtml(lead.id)}" aria-label="Ver detalle de ${escapeHtml(lead.full_name)}">↗</button></td>`;
    leadsBody.append(row);
  });

  const noLeads = leads.length === 0;
  emptyState.hidden = !noLeads;
  noResults.hidden = noLeads || visibleLeads.length > 0;
  document.querySelector(".table-scroll").hidden = noLeads || visibleLeads.length === 0;
}

async function verifyAdminAndLoad() {
  showDashboard();
  showDashboardNotice("Verificando permisos…", "info");

  const { data: userData, error: userError } = await client.auth.getUser();
  if (userError || !userData.user) {
    showLogin("Tu sesión no está activa. Iniciá sesión nuevamente.");
    return;
  }

  const { data: adminRow, error: adminError } = await client
    .from("lead_admins").select("user_id").eq("user_id", userData.user.id).maybeSingle();
  if (adminError) {
    showDashboardNotice("No se pudieron verificar tus permisos. Revisá la configuración de acceso en Supabase.");
    console.error("Error al verificar el rol de administrador:", adminError.message);
    return;
  }
  if (!adminRow) {
    await client.auth.signOut();
    showLogin("Esta cuenta no tiene permisos de administración. Contactá al responsable del proyecto.");
    return;
  }

  const { data, error } = await client.from("leads").select("*").order("created_at", { ascending: false });
  if (error) {
    showDashboardNotice("No se pudieron cargar las consultas. Verificá las políticas de acceso y volvé a intentarlo.");
    console.error("Error al cargar consultas:", error.message);
    return;
  }

  leads = data || [];
  showDashboardNotice("");
  renderMetrics();
  renderLeads();
}

if (!config?.url || !config?.anonKey || !window.supabase) {
  showLogin("Falta configurar Supabase. Completá la URL y la clave pública en supabase-config.js.");
} else {
  client = window.supabase.createClient(config.url, config.anonKey);
  client.auth.getSession().then(({ data, error }) => {
    if (error) {
      showLogin("No pudimos verificar la sesión. Intentá iniciar sesión.");
      console.error("Error al cargar sesión:", error.message);
      return;
    }
    if (data.session) verifyAdminAndLoad();
  });
}

loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!client) {
    setMessage(loginMessage, "Supabase no está configurado. Revisá supabase-config.js.");
    return;
  }
  if (busy) return;

  busy = true;
  const button = loginForm.querySelector('button[type="submit"]');
  button.disabled = true;
  setMessage(loginMessage, "Verificando acceso…", "info");
  const formData = new FormData(loginForm);
  const { error } = await client.auth.signInWithPassword({
    email: formData.get("email"),
    password: formData.get("password")
  });
  busy = false;
  button.disabled = false;
  if (error) {
    setMessage(loginMessage, "No pudimos iniciar sesión. Revisá tus datos o contactá al administrador.");
    console.error("Error de inicio de sesión:", error.message);
    return;
  }
  setMessage(loginMessage, "");
  await verifyAdminAndLoad();
});

document.querySelector("#logout-button").addEventListener("click", async () => {
  const { error } = await client.auth.signOut();
  if (error) {
    showDashboardNotice("No se pudo cerrar la sesión. Intentá nuevamente.");
    console.error("Error al cerrar sesión:", error.message);
    return;
  }
  showLogin();
});

document.querySelector("#refresh-button").addEventListener("click", verifyAdminAndLoad);
searchInput.addEventListener("input", renderLeads);
statusFilter.addEventListener("change", renderLeads);

leadsBody.addEventListener("change", async event => {
  const select = event.target.closest("[data-status-id]");
  if (!select) return;
  const lead = leads.find(item => item.id === select.dataset.statusId);
  if (!lead || lead.status === select.value) return;

  const previousStatus = lead.status;
  select.disabled = true;
  const { error } = await client.from("leads")
    .update({ status: select.value }).eq("id", lead.id);
  select.disabled = false;
  if (error) {
    select.value = previousStatus;
    showDashboardNotice("No se pudo actualizar el estado. Verificá tu conexión e intentá otra vez.");
    console.error("Error al actualizar estado:", error.message);
    return;
  }
  lead.status = select.value;
  showDashboardNotice("Estado actualizado.", "success");
  renderMetrics();
  renderLeads();
});

leadsBody.addEventListener("click", event => {
  const button = event.target.closest("[data-open-lead]");
  if (button) openLeadDetails(button.dataset.openLead);
});

function openLeadDetails(id) {
  const lead = leads.find(item => item.id === id);
  if (!lead) return;
  document.querySelector("#detail-name").textContent = lead.full_name;
  document.querySelector("#detail-grid").innerHTML = [
    ["Correo", `<a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a>`],
    ["Teléfono", escapeHtml(lead.phone)],
    ["País", escapeHtml(lead.country)],
    ["Presupuesto", escapeHtml(lead.budget)],
    ["Plazo", escapeHtml(lead.timeline)],
    ["Interés", escapeHtml(lead.interest)],
    ["Estado", escapeHtml(statusLabels[lead.status] || lead.status)],
    ["Fecha de ingreso", escapeHtml(formatDate(lead.created_at))]
  ].map(([label, value]) => `<div class="detail-field"><span>${label}</span><strong>${value}</strong></div>`).join("");
  document.querySelector("#detail-notes").textContent = lead.details || "El cliente no agregó comentarios adicionales.";
  document.querySelector("#detail-consent").textContent =
    `Consentimiento registrado · ${formatDate(lead.consent_at)}`;
  document.querySelector("#detail-whatsapp").href =
    `https://wa.me/${String(lead.phone).replace(/\D/g, "")}?text=${encodeURIComponent("Hola " + lead.full_name + ", te contacto de Sur Capital para responder tu consulta inmobiliaria.")}`;
  leadModal.hidden = false;
  document.querySelector(".detail-close").focus();
}

leadModal.addEventListener("click", event => {
  if (event.target.closest("[data-close-modal]")) {
    leadModal.hidden = true;
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") leadModal.hidden = true;
});

document.querySelector("#export-button").addEventListener("click", () => {
  const visibleLeads = getVisibleLeads();
  if (!visibleLeads.length) {
    showDashboardNotice("No hay consultas para exportar con los filtros actuales.", "info");
    return;
  }
  if (!window.XLSX) {
    showDashboardNotice("No se pudo cargar el generador de Excel. Verificá tu conexión e intentá nuevamente.");
    return;
  }

  const headers = ["Nombre", "Correo", "Teléfono", "País", "Interés", "Presupuesto", "Plazo", "Detalles", "Estado", "Fecha de ingreso", "Consentimiento"];
  const rows = visibleLeads.map(lead => [
    lead.full_name, lead.email, lead.phone, lead.country, lead.interest, lead.budget,
    lead.timeline, lead.details || "", statusLabels[lead.status], formatDate(lead.created_at), formatDate(lead.consent_at)
  ]);
  const worksheet = window.XLSX.utils.aoa_to_sheet([headers, ...rows]);
  worksheet["!cols"] = [
    { wch: 24 }, { wch: 30 }, { wch: 20 }, { wch: 18 }, { wch: 32 },
    { wch: 24 }, { wch: 24 }, { wch: 50 }, { wch: 18 }, { wch: 24 }, { wch: 24 }
  ];
  worksheet["!autofilter"] = { ref: `A1:K${rows.length + 1}` };

  const workbook = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(workbook, worksheet, "Consultas");
  window.XLSX.writeFile(workbook, `sur-capital-consultas-${new Date().toISOString().slice(0, 10)}.xlsx`);
});
