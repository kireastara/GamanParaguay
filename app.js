const leadForm = document.querySelector("#lead-form");
const formFeedback = document.querySelector("#form-feedback");

const investmentInput = document.querySelector("#investment");
const rentInput = document.querySelector("#monthly-rent");
const occupancyInput = document.querySelector("#occupancy");
const investmentOutput = document.querySelector("#investment-output");
const rentOutput = document.querySelector("#rent-output");
const yieldOutput = document.querySelector("#yield-rate");
const annualOutput = document.querySelector("#annual-income");

const numberLocale = () => ({
  en: "en-US",
  pt: "pt-BR",
  es: "es-PY"
}[window.gamaOakLanguage ? window.gamaOakLanguage() : "es"]);
const money = value => `$ ${Math.round(value).toLocaleString(numberLocale())}`;

function updateCalculator() {
  const investment = Number(investmentInput.value);
  const rent = Number(rentInput.value);
  const occupancy = Number(occupancyInput.value);
  const annualIncome = rent * 12 * occupancy;
  const grossYield = investment ? annualIncome / investment * 100 : 0;
  investmentOutput.value = money(investment);
  rentOutput.value = money(rent);
  annualOutput.textContent = money(annualIncome);
  yieldOutput.textContent = grossYield.toLocaleString(numberLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

[investmentInput, rentInput, occupancyInput].forEach(input => input.addEventListener("input", updateCalculator));
updateCalculator();
document.addEventListener("gamaoak:languagechange", updateCalculator);

document.querySelector("#year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  primaryNav.classList.remove("is-open");
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

leadForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!leadForm.reportValidity()) return;

  const data = new FormData(leadForm);
  const config = window.GAMAOAK_SUPABASE;
  if (!config || !config.url || !config.anonKey || !window.supabase) {
    formFeedback.textContent = window.gamaOakTranslate("El formulario no está disponible todavía. El equipo debe completar la configuración de Supabase antes de recibir consultas.");
    formFeedback.classList.add("is-visible");
    return;
  }

  const submitButton = leadForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  formFeedback.classList.remove("is-visible");

  try {
    const client = window.supabase.createClient(config.url, config.anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
      }
    });
    const { error } = await client.from("leads").insert({
      full_name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      country: data.get("country"),
      interest: data.get("interest"),
      budget: data.get("budget"),
      timeline: data.get("timeline"),
      details: data.get("details") || null,
      consent_at: new Date().toISOString()
    });
    submitButton.disabled = false;
    if (error) {
      if (error.code === "42501" || error.code === "PGRST301") {
        formFeedback.textContent = window.gamaOakTranslate("Supabase rechazó el registro por permisos. El administrador debe volver a aplicar las políticas de inserción del archivo supabase-schema.sql.");
      } else if (error.code === "23514" || error.code === "22001") {
        formFeedback.textContent = window.gamaOakTranslate("Revisá la longitud de los datos ingresados e intentá nuevamente.");
      } else {
        const code = error.code ? ` (código ${error.code})` : "";
        formFeedback.textContent = `${window.gamaOakTranslate("No pudimos registrar tu consulta")}${code}. ${window.gamaOakTranslate("Intentá nuevamente o contactanos directamente por WhatsApp.")}`;
      }
      formFeedback.classList.add("is-visible");
      console.error("No se pudo guardar la consulta en Supabase:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint
      });
      return;
    }

    leadForm.reset();
    formFeedback.replaceChildren(
      document.createTextNode(`${window.gamaOakTranslate("¡Gracias! Tu consulta quedó registrada. Recibirás por correo información aprobada relacionada con tu búsqueda. La disponibilidad y los precios serán confirmados por un asesor. ")} `)
    );
    const continueLink = document.createElement("a");
    continueLink.href = "https://wa.me/?text=Hola%20Gama%20Oak%2C%20acabo%20de%20enviar%20una%20consulta%20desde%20la%20web.";
    continueLink.target = "_blank";
    continueLink.rel = "noopener noreferrer";
    continueLink.textContent = window.gamaOakTranslate("Continuar por WhatsApp ↗");
    formFeedback.append(continueLink);
    formFeedback.classList.add("is-visible");
  } catch (error) {
    submitButton.disabled = false;
    formFeedback.textContent = window.gamaOakTranslate("No pudimos conectar con el servicio de consultas. Verificá tu conexión e intentá nuevamente.");
    formFeedback.classList.add("is-visible");
    console.error("Error de conexión al guardar la consulta:", error);
  }
});
