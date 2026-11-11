const chatPanel = document.querySelector("#chat-panel");
const chatLauncher = document.querySelector(".chat-launcher");
const chatClose = document.querySelector(".chat-close");
const chatMessages = document.querySelector("#chat-messages");
const chatForm = document.querySelector(".chat-form");
const chatInput = document.querySelector("#chat-input");

if (chatPanel && chatLauncher && chatClose && chatMessages && chatForm && chatInput) {
  const normalize = value => value
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const answers = [
    {
      matches: /\b(alquiler|renta|arrendar|rent|rental|lease|aluguel|locação|locacao)\b/,
      text: "Te acompañamos en la búsqueda y evaluación de opciones para renta. Revisamos el objetivo, presupuesto, ubicación y gastos; los ingresos y la ocupación dependen de cada inmueble y no están garantizados.",
      link: "Conocer nuestros servicios",
      href: "index.html#servicios"
    },
    {
      matches: /\b(propiedad|propiedades|inmueble|inmuebles|disponibilidad|disponible|proyecto|proyectos|property|properties|real estate|available|project|projects|imóvel|imoveis|propriedade|propriedades|disponível|disponivel|projeto|projetos)\b/,
      text: "La web muestra ejemplos y enlaces de referencia, no un inventario actualizado. Precios, características y disponibilidad deben confirmarse para cada opción con un asesor.",
      link: "Consultar opciones",
      href: "index.html#contacto"
    },
    {
      matches: /\b(rentabilidad|rendimiento|retorno|ganancia|rentable|yield|return|returns|profit|rentabilidade|rendimento|retorno)\b/,
      text: "La calculadora del sitio estima renta bruta usando los valores que ingreses. No incluye impuestos, vacancia, expensas, mantenimiento ni otros costos, y no es una proyección ni una garantía.",
      link: "Abrir calculadora",
      href: "index.html#rentabilidad"
    },
    {
      matches: /\b(servicio|servicios|asesoria|acompanamiento|compra|comprar|venta|administracion|residencia|fiscal|legal|tributari[oa]s?|invertir|inversion|inversiones|service|services|advice|support|buy|purchase|sale|management|invest|investment|investments|serviço|servico|serviços|servicos|consultoria|acompanhamento|comprar|venda|administração|administracao|investir|investimento|investimentos)\b/,
      text: "Ofrecemos asesoría y búsqueda, acompañamiento en compra/venta, administración de alquileres, orientación para conectar con especialistas y evaluación de escenarios. La asesoría legal y tributaria corresponde a profesionales independientes.",
      link: "Ver todos los servicios",
      href: "index.html#servicios"
    },
    {
      matches: /\b(contacto|contactar|hablar|conversar|persona|humano|asesor|whatsapp|consulta|contact|talk|speak|person|human|advisor|inquiry|contacto|falar|pessoa|consultor|consulta)\b/,
      text: "Podés dejar tus datos y preferencias en el formulario. El equipo podrá contactarte para responder tu consulta.",
      link: "Ir al formulario",
      href: "index.html#contacto"
    },
    {
      matches: /\b(paraguay|asuncion|zona|ubicacion|barrio|location|area|neighborhood|paraguai|assuncao|região|regiao|localização|localizacao|bairro)\b/,
      text: "Nos enfocamos en Asunción y alrededores. La ubicación, conectividad, servicios y demanda son factores que conviene revisar para cada propiedad; no garantizamos resultados de inversión.",
      link: "Conocer Paraguay",
      href: "index.html#paraguay"
    },
    {
      matches: /\b(presupuesto|precio|precios|costo|costos|usd|dolar|dolares|budget|price|prices|cost|costs|dollar|dollars|orçamento|orcamento|preço|preco|preços|precos|custo|custos)\b/,
      text: "Los precios y costos dependen del inmueble y deben confirmarse directamente; la web no publica una lista de precios vigente. Si compartís un rango aproximado, el equipo puede orientarte.",
      link: "Compartir mi búsqueda",
      href: "index.html#contacto"
    }
  ];

  function addMessage(text, sender, link) {
    const message = document.createElement("p");
    message.className = `chat-message chat-message-${sender}`;
    message.textContent = sender === "bot" && window.gamaOakTranslate ? window.gamaOakTranslate(text) : text;
    chatMessages.append(message);

    if (link) {
      const anchor = document.createElement("a");
      anchor.className = "chat-message-link";
      anchor.href = link.href;
      anchor.textContent = sender === "bot" && window.gamaOakTranslate
        ? window.gamaOakTranslate(link.label)
        : link.label;
      chatMessages.append(anchor);
    }
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function replyTo(question) {
    const normalizedQuestion = normalize(question);
    const answer = answers.find(item => item.matches.test(normalizedQuestion));
    if (answer) {
      addMessage(answer.text, "bot", { label: answer.link, href: answer.href });
      return;
    }
    addMessage("No tengo información suficiente para responder eso. Puedo orientarte sobre propiedades, servicios, rentabilidad o cómo contactar al equipo.", "bot", {
      label: "Contactar al equipo",
      href: "index.html#contacto"
    });
  }

  function sendMessage(text) {
    const question = text.trim();
    if (!question) return;
    addMessage(question, "user");
    replyTo(question);
  }

  function setChatOpen(isOpen) {
    chatPanel.hidden = !isOpen;
    chatLauncher.setAttribute("aria-expanded", String(isOpen));
    const label = isOpen ? "Cerrar asistente virtual" : "Abrir asistente virtual";
    chatLauncher.setAttribute("aria-label", window.gamaOakTranslate ? window.gamaOakTranslate(label) : label);
    if (isOpen) chatInput.focus();
    else chatLauncher.focus();
  }

  chatLauncher.addEventListener("click", () => setChatOpen(chatPanel.hidden));
  chatClose.addEventListener("click", () => setChatOpen(false));
  chatForm.addEventListener("submit", event => {
    event.preventDefault();
    sendMessage(chatInput.value);
    chatForm.reset();
    chatInput.focus();
  });
  chatPanel.querySelector(".chat-topics").addEventListener("click", event => {
    const button = event.target.closest("[data-chat-question]");
    if (!button) return;
    sendMessage(button.dataset.chatQuestion);
  });
  chatPanel.addEventListener("keydown", event => {
    if (event.key === "Escape") setChatOpen(false);
  });
}
