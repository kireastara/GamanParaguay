(() => {
  const translations = new Map([
    ["Inversiones inmobiliarias con visión local", ["Real estate investment with local insight", "Investimentos imobiliários com visão local"]],
    ["Agenda una conversación", ["Schedule a conversation", "Agende uma conversa"]],
    ["Invertir en Paraguay", ["Invest in Paraguay", "Investir no Paraguai"]],
    ["Rentabilidad", ["Returns", "Rentabilidade"]],
    ["Equipo", ["Our team", "Equipe"]],
    ["Servicios", ["Services", "Serviços"]],
    ["Propiedades", ["Properties", "Imóveis"]],
    ["Tu recorrido 3D", ["Your 3D tour", "Seu tour 3D"]],
    ["Hablemos", ["Let's talk", "Vamos conversar"]],
    ["Abrir menú", ["Open menu", "Abrir menu"]],
    ["Gama Oak — Inversión inmobiliaria en Paraguay", ["Gama Oak — Real Estate Investment in Paraguay", "Gama Oak — Investimento imobiliário no Paraguai"]],
    ["Inversión inmobiliaria en Paraguay con criterio, acompañamiento integral y oportunidades seleccionadas en Asunción.", ["Thoughtful real estate investment in Paraguay, with comprehensive guidance and selected opportunities in Asunción.", "Investimento imobiliário criterioso no Paraguai, com acompanhamento completo e oportunidades selecionadas em Assunção."]],
    ["Vista arquitectónica de Asunción al atardecer", ["Architectural view of Asunción at sunset", "Vista arquitetônica de Assunção ao entardecer"]],
    ["Tu próximo capítulo empieza aquí", ["Your next chapter starts here", "Seu próximo capítulo começa aqui"]],
    ["Invertí con visión.", ["Invest with vision.", "Invista com visão."]],
    ["Viví Paraguay.", ["Experience Paraguay.", "Viva o Paraguai."]],
    ["Te acercamos a oportunidades inmobiliarias seleccionadas y te acompañamos en cada decisión, desde la primera consulta hasta la gestión de tu inversión.", ["We connect you with carefully selected real estate opportunities and guide you through every decision, from your first inquiry to managing your investment.", "Aproximamos você a oportunidades imobiliárias selecionadas e acompanhamos cada decisão, da primeira consulta à gestão do seu investimento."]],
    ["Encontrá tu oportunidad", ["Find your opportunity", "Encontre sua oportunidade"]],
    ["ASESORÍA INMOBILIARIA · ASUNCIÓN Y ALREDEDORES", ["REAL ESTATE GUIDANCE · ASUNCIÓN AND SURROUNDING AREAS", "CONSULTORIA IMOBILIÁRIA · ASSUNÇÃO E REGIÃO"]],
    ["Descubrí Paraguay", ["Discover Paraguay", "Descubra o Paraguai"]],
    ["01 — El destino", ["01 — The destination", "01 — O destino"]],
    ["Una mirada más amplia", ["A broader perspective", "Uma visão mais ampla"]],
    ["Un mercado que invita", ["A market that invites you", "Um mercado que convida"]],
    ["a", ["to", "a"]],
    ["mirar de cerca.", "take a closer look.", "olhar mais de perto."],
    ["Paraguay combina estabilidad macroeconómica, una población joven y una capital en transformación. Asunción concentra la actividad corporativa, universitaria y de servicios: factores que sostienen la demanda de vivienda y espacios comerciales.", ["Paraguay combines macroeconomic stability, a young population, and a capital city in transformation. Asunción concentrates corporate, university, and service activity—factors that support demand for housing and commercial spaces.", "O Paraguai combina estabilidade macroeconômica, uma população jovem e uma capital em transformação. Assunção concentra atividades corporativas, universitárias e de serviços, fatores que sustentam a demanda por moradias e espaços comerciais."]],
    ["Invertir bien empieza por entender el barrio, el producto y los números. Por eso acercamos información verificable y oportunidades concretas, sin promesas de rentabilidad garantizada.", ["Investing well starts with understanding the neighborhood, the property, and the numbers. That's why we provide verifiable information and concrete opportunities, without promises of guaranteed returns.", "Investir bem começa por entender o bairro, o imóvel e os números. Por isso, oferecemos informações verificáveis e oportunidades concretas, sem promessas de rentabilidade garantida."]],
    ["Conocé nuestras fuentes", ["Explore our sources", "Conheça nossas fontes"]],
    ["Grado de inversión", ["Investment grade", "Grau de investimento"]],
    ["Paraguay alcanzó grado de inversión con S&P, en diciembre de 2025.", ["Paraguay achieved investment-grade status from S&P in December 2025.", "O Paraguai alcançou grau de investimento pela S&P em dezembro de 2025."]],
    ["Fuente: Banco Mundial · actualización país", ["Source: World Bank · country update", "Fonte: Banco Mundial · atualização do país"]],
    ["Ampliar información", ["Learn more", "Saiba mais"]],
    ["Principal polo urbano, corporativo y de servicios del país.", ["The country's main urban, corporate, and services hub.", "Principal polo urbano, corporativo e de serviços do país."]],
    ["Fuente: INE Paraguay · Censo 2022", ["Source: Paraguay's INE · 2022 Census", "Fonte: INE Paraguai · Censo 2022"]],
    ["A tu medida", ["Tailored to you", "Feito para você"]],
    ["Departamentos, renta, vivienda propia y activos comerciales.", ["Apartments, rentals, homeownership, and commercial properties.", "Apartamentos, locação, moradia própria e imóveis comerciais."]],
    ["Selección de Gama Oak · sujeto a disponibilidad", ["Selected by Gama Oak · subject to availability", "Seleção da Gama Oak · sujeita à disponibilidade"]],
    ["La calificación soberana describe riesgo país y no garantiza el desempeño de una inversión inmobiliaria. El contexto y los activos deben evaluarse individualmente.", ["A sovereign credit rating describes country risk and does not guarantee the performance of a real estate investment. Each property and its context should be assessed individually.", "A classificação soberana descreve o risco-país e não garante o desempenho de um investimento imobiliário. O contexto e cada imóvel devem ser avaliados individualmente."]],
    ["Arquitectura contemporánea y verde urbano en Asunción", ["Contemporary architecture and urban greenery in Asunción", "Arquitetura contemporânea e áreas verdes urbanas em Assunção"]],
    ["Una ciudad en movimiento", ["A city in motion", "Uma cidade em movimento"]],
    ["El lugar importa.", ["Location matters.", "A localização importa."]],
    ["La estrategia también.", ["Strategy does too.", "A estratégia também."]],
    ["Asunción se expande hacia nuevos corredores residenciales y corporativos. Analizamos conectividad, servicios, demanda y etapa del proyecto antes de recomendarte una visita.", ["Asunción is expanding into new residential and business corridors. We assess connectivity, services, demand, and project stage before recommending a visit.", "Assunção se expande para novos corredores residenciais e corporativos. Analisamos conectividade, serviços, demanda e estágio do projeto antes de recomendar uma visita."]],
    ["Explorar oportunidades", ["Explore opportunities", "Explore oportunidades"]],
    ["02 — Los números", ["02 — The numbers", "02 — Os números"]],
    ["Tu inversión,", ["Your investment,", "Seu investimento,"]],
    ["en perspectiva.", "in perspective.", "em perspectiva."],
    ["Explorá un escenario de renta bruta anual con valores que podés ajustar. Es una herramienta de referencia, no una oferta ni una proyección garantizada.", ["Explore a gross annual rental scenario with adjustable values. This is a reference tool, not an offer or a guaranteed projection.", "Explore um cenário de renda bruta anual com valores ajustáveis. Esta é uma ferramenta de referência, não uma oferta nem uma projeção garantida."]],
    ["Precio de compra", ["Purchase price", "Preço de compra"]],
    ["Alquiler mensual estimado", ["Estimated monthly rent", "Aluguel mensal estimado"]],
    ["Ocupación estimada", ["Estimated occupancy", "Ocupação estimada"]],
    ["80% · Conservador", ["80% · Conservative", "80% · Conservador"]],
    ["90% · Intermedio", ["90% · Moderate", "90% · Intermediário"]],
    ["95% · Optimista", ["95% · Optimistic", "95% · Otimista"]],
    ["El cálculo no incluye impuestos, vacancia real, expensas, mantenimiento, financiación, costos de compra ni variación cambiaria.", ["The calculation excludes taxes, actual vacancy, condo fees, maintenance, financing, purchase costs, and exchange-rate fluctuations.", "O cálculo não inclui impostos, vacância real, condomínio, manutenção, financiamento, custos de compra nem variação cambial."]],
    ["ESCENARIO ANUAL BRUTO", ["GROSS ANNUAL SCENARIO", "CENÁRIO ANUAL BRUTO"]],
    ["● Estimación", ["● Estimate", "● Estimativa"]],
    ["Rendimiento bruto estimado", ["Estimated gross return", "Retorno bruto estimado"]],
    ["sobre el precio de compra", ["on purchase price", "sobre o preço de compra"]],
    ["Gráfico estimativo de ingresos anuales por alquiler", ["Estimated annual rental income chart", "Gráfico estimativo de renda anual de aluguel"]],
    ["Mes 1", ["Month 1", "Mês 1"]],
    ["Mes 6", ["Month 6", "Mês 6"]],
    ["Mes 12", ["Month 12", "Mês 12"]],
    ["Ingreso anual bruto estimado", ["Estimated gross annual income", "Renda bruta anual estimada"]],
    ["LECTURAS Y REFERENCIAS", ["READING AND REFERENCES", "LEITURAS E REFERÊNCIAS"]],
    ["Numbeo es una base colaborativa y sus datos de Asunción pueden tener muestras limitadas. No existe en esta página un promedio de rentabilidad verificado para todos los proyectos vigentes; solicitá comparables y costos actualizados para cada inmueble.", ["Numbeo is a collaborative database, and its Asunción data may be based on limited samples. This page does not provide a verified average return for all current projects; request up-to-date comparables and costs for each property.", "O Numbeo é uma base colaborativa e seus dados de Assunção podem ter amostras limitadas. Esta página não apresenta uma média de rentabilidade verificada para todos os projetos atuais; solicite comparáveis e custos atualizados para cada imóvel."]],
    ["03 — La selección", ["03 — The selection", "03 — A seleção"]],
    ["Encontrá tu próximo", ["Find your next", "Encontre seu próximo"]],
    ["punto de partida.", "starting point.", "ponto de partida."],
    ["Proyectos y zonas para explorar en Asunción. La disponibilidad, etapa constructiva, precios y condiciones deben confirmarse directamente con cada desarrollador.", ["Projects and areas to explore in Asunción. Availability, construction stage, prices, and terms must be confirmed directly with each developer.", "Projetos e regiões para explorar em Assunção. A disponibilidade, a etapa da obra, os preços e as condições devem ser confirmados diretamente com cada incorporadora."]],
    ["Explorar la vitrina de proyectos ficticios de Gama Oak", ["Explore Gama Oak's fictional project showcase", "Explore a vitrine de projetos fictícios da Gama Oak"]],
    ["Complejo de arquitectura moderna en entorno urbano", ["Modern architectural complex in an urban setting", "Complexo de arquitetura moderna em ambiente urbano"]],
    ["VITRINA · 10 PROYECTOS", ["SHOWCASE · 10 PROJECTS", "VITRINE · 10 PROJETOS"]],
    ["EDIFICIOS · LOTES · NUEVOS DESARROLLOS", ["BUILDINGS · LAND · NEW DEVELOPMENTS", "EDIFÍCIOS · TERRENOS · NOVOS EMPREENDIMENTOS"]],
    ["Vitrina Gama Oak", ["Gama Oak Showcase", "Vitrine Gama Oak"]],
    ["Explorá diez proyectos ficticios de demostración, con galerías de diez imágenes ilustrativas y fichas editables.", ["Explore ten fictional sample projects, each with a gallery of ten illustrative images and editable details.", "Explore dez projetos fictícios de demonstração, com galerias de dez imagens ilustrativas e fichas editáveis."]],
    ["Explorar los proyectos", ["Explore projects", "Explorar projetos"]],
    ["Consultar opciones de inversión en Asunción", ["Ask about investment options in Asunción", "Consultar opções de investimento em Assunção"]],
    ["Interior contemporáneo con ventanales y luz natural", ["Contemporary interior with large windows and natural light", "Interior contemporâneo com grandes janelas e luz natural"]],
    ["OPORTUNIDAD · A CONSULTAR", ["OPPORTUNITY · INQUIRE", "OPORTUNIDADE · CONSULTE"]],
    ["RESIDENCIAL · GRAN ASUNCIÓN", ["RESIDENTIAL · GREATER ASUNCIÓN", "RESIDENCIAL · GRANDE ASSUNÇÃO"]],
    ["Tu búsqueda, nuestro radar", ["Your search, on our radar", "Sua busca, no nosso radar"]],
    ["Obra nueva, unidades listas para renta o vivienda propia: armamos una selección según tu presupuesto y horizonte.", ["New developments, move-in-ready rental units, or a home of your own: we curate options based on your budget and timeline.", "Novos empreendimentos, unidades prontas para locação ou moradia própria: selecionamos opções de acordo com seu orçamento e prazo."]],
    ["Contanos qué buscás", ["Tell us what you're looking for", "Conte o que você procura"]],
    ["Las imágenes son ilustrativas y no representan necesariamente las unidades anunciadas. Confirmá características, titularidad, permisos, entrega, gastos y condiciones contractuales antes de reservar.", ["Images are illustrative and may not depict the listed units. Confirm features, ownership, permits, delivery, costs, and contract terms before making a reservation.", "As imagens são ilustrativas e não representam necessariamente as unidades anunciadas. Confirme características, titularidade, licenças, entrega, custos e condições contratuais antes de reservar."]],
    ["04 — Acompañamiento", ["04 — Guidance", "04 — Acompanhamento"]],
    ["Más que encontrar", ["More than finding", "Mais do que encontrar"]],
    ["un inmueble.", "a property.", "um imóvel."],
    ["Un equipo cercano para acompañarte antes, durante y después de la compra, con profesionales especializados según cada necesidad.", ["A dedicated team to support you before, during, and after your purchase, with specialists for each need.", "Uma equipe próxima para acompanhar você antes, durante e depois da compra, com profissionais especializados para cada necessidade."]],
    ["Asesoría y búsqueda", ["Advisory and search", "Consultoria e busca"]],
    ["Definimos objetivos, presupuesto y criterios; relevamos alternativas y coordinamos visitas y consultas con desarrolladores.", ["We define your goals, budget, and criteria; research alternatives; and coordinate visits and inquiries with developers.", "Definimos objetivos, orçamento e critérios; pesquisamos alternativas e coordenamos visitas e consultas com incorporadoras."]],
    ["Conocer el acompañamiento", ["Learn about our support", "Conheça nosso acompanhamento"]],
    ["Gestión de compra y venta", ["Purchase and sale coordination", "Gestão de compra e venda"]],
    ["Acompañamiento documental y coordinación con escribanos, abogados y asesores habilitados. La revisión legal corresponde a profesionales independientes.", ["Document support and coordination with notaries, lawyers, and licensed advisors. Legal reviews are handled by independent professionals.", "Acompanhamento documental e coordenação com tabeliães, advogados e consultores habilitados. A revisão jurídica cabe a profissionais independentes."]],
    ["Alquiler y administración", ["Rentals and property management", "Locação e administração"]],
    ["Publicación, selección de inquilinos, coordinación de contratos y gestión operativa, sujeto a mandato y alcance acordado.", ["Listings, tenant selection, contract coordination, and operational management, subject to an agreed mandate and scope.", "Anúncios, seleção de inquilinos, coordenação de contratos e gestão operacional, conforme mandato e escopo acordados."]],
    ["Residencia fiscal: orientación", ["Tax residency: guidance", "Residência fiscal: orientação"]],
    ["Te conectamos con especialistas locales para revisar requisitos migratorios y tributarios. No prestamos asesoría jurídica ni fiscal.", ["We connect you with local specialists to review immigration and tax requirements. We do not provide legal or tax advice.", "Conectamos você a especialistas locais para analisar requisitos migratórios e tributários. Não prestamos consultoria jurídica nem fiscal."]],
    ["Diseño y amueblado", ["Interior design and furnishing", "Design e mobiliário"]],
    ["Propuesta de interiorismo, selección de equipamiento y coordinación de puesta a punto para vivienda o alquiler.", ["Interior design proposals, furnishing selection, and setup coordination for a home or rental property.", "Proposta de design de interiores, seleção de mobiliário e coordenação da preparação para moradia ou locação."]],
    ["Evaluación de inversión", ["Investment assessment", "Avaliação de investimento"]],
    ["Estimación de ingresos y gastos, lectura de comparables disponibles y análisis de escenarios antes de tomar una decisión.", ["Income and expense estimates, review of available comparables, and scenario analysis to support your decision.", "Estimativa de receitas e despesas, análise de comparáveis disponíveis e avaliação de cenários antes de uma decisão."]],
    ["05 — Las personas", ["05 — The people", "05 — As pessoas"]],
    ["Un equipo para", ["A team to", "Uma equipe para"]],
    ["abrir posibilidades.", "open possibilities.", "abrir possibilidades."],
    ["Personas reales, criterio local y atención cercana. Este espacio está listo para presentar a tus cuatro profesionales.", ["Real people, local insight, and personal service. This space is ready to introduce your four professionals.", "Pessoas reais, conhecimento local e atendimento próximo. Este espaço está pronto para apresentar seus quatro profissionais."]],
    ["Pablo Perez, dirección comercial", ["Pablo Perez, commercial director", "Pablo Perez, direção comercial"]],
    ["Dirección comercial", ["Commercial director", "Direção comercial"]],
    ["Experiencia en inversión y desarrollo inmobiliario.", ["Experience in real estate investment and development.", "Experiência em investimento e desenvolvimento imobiliário."]],
    ["Ana Molina, asesoría de inversiones", ["Ana Molina, investment advisor", "Ana Molina, consultoria de investimentos"]],
    ["05 — Equipo directivo", ["05 — Leadership team", "05 — Equipe de liderança"]],
    ["Visión y gestión", ["Vision and execution", "Visão e gestão"]],
    ["para cada inversión.", "for every investment.", "para cada investimento."],
    ["Dirección estratégica y operación coordinada para acompañar inversiones inmobiliarias en Paraguay.", ["Strategic leadership and coordinated operations to support real estate investment in Paraguay.", "Liderança estratégica e operações coordenadas para apoiar investimentos imobiliários no Paraguai."]],
    ["Valdo, director ejecutivo de Gama Oak", ["Valdo, Chief Executive Officer of Gama Oak", "Valdo, diretor executivo da Gama Oak"]],
    ["Director ejecutivo (CEO)", ["Chief Executive Officer (CEO)", "Diretor executivo (CEO)"]],
    ["Define la estrategia de inversión, evalúa oportunidades y alianzas, y guía el crecimiento sostenible de la empresa en el mercado inmobiliario paraguayo.", ["Sets the investment strategy, evaluates opportunities and partnerships, and guides the company's sustainable growth in Paraguay's real estate market.", "Define a estratégia de investimento, avalia oportunidades e parcerias e orienta o crescimento sustentável da empresa no mercado imobiliário paraguaio."]],
    ["Jorge, director de operaciones de Gama Oak", ["Jorge, Chief Operating Officer of Gama Oak", "Jorge, diretor de operações da Gama Oak"]],
    ["Director de operaciones (COO)", ["Chief Operating Officer (COO)", "Diretor de operações (COO)"]],
    ["Coordina la ejecución de las operaciones, el seguimiento de proyectos y la atención al cliente, articulando procesos y equipos para cada inversión.", ["Coordinates operational execution, project follow-up, and client service, aligning processes and teams for each investment.", "Coordena a execução das operações, o acompanhamento dos projetos e o atendimento ao cliente, integrando processos e equipes em cada investimento."]],
    ["Asesoría de inversiones", ["Investment advisory", "Consultoria de investimentos"]],
    ["Su trayectoria, especialidad y certificaciones deben añadirse con autorización.", ["Her background, specialty, and certifications should be added with authorization.", "Sua trajetória, especialidade e certificações devem ser adicionadas com autorização."]],
    ["Profesional de gestión de propiedades", ["Property management professional", "Profissional de gestão de imóveis"]],
    ["Gestión de propiedades", ["Property management", "Gestão de imóveis"]],
    ["Presentá aquí su experiencia profesional y las áreas que acompaña.", ["Add their professional experience and areas of expertise here.", "Apresente aqui sua experiência profissional e as áreas em que atua."]],
    ["Profesional de diseño e interiores", ["Interior design professional", "Profissional de design de interiores"]],
    ["Diseño e interiores", ["Interior design", "Design de interiores"]],
    ["Añadí una biografía aprobada, una foto del equipo y datos de contacto profesionales.", ["Add an approved biography, a team photo, and professional contact details.", "Adicione uma biografia aprovada, uma foto da equipe e dados de contato profissionais."]],
    ["Las fotos y biografías son ficticias y son espacios reservados para el contenido real de la empresa.", ["Photos and biographies are fictional placeholders for the company's actual content.", "As fotos e biografias são fictícias e reservadas para o conteúdo real da empresa."]],
    ["06 — Ideas con fundamento", ["06 — Informed ideas", "06 — Ideias com fundamento"]],
    ["Una buena inversión", ["A good investment", "Um bom investimento"]],
    ["también se informa.", "is also informed.", "também se informa."],
    ["NOTAS · 01—03", ["ARTICLES · 01—03", "ARTIGOS · 01—03"]],
    ["01 / CONTEXTO", ["01 / CONTEXT", "01 / CONTEXTO"]],
    ["¿Por qué mirar a Paraguay?", ["Why look at Paraguay?", "Por que olhar para o Paraguai?"]],
    ["Estabilidad macroeconómica, actividad urbana y demanda: cómo leer las señales sin confundir el contexto país con una promesa de retorno.", ["Macroeconomic stability, urban activity, and demand: how to read the signals without mistaking country context for a promise of returns.", "Estabilidade macroeconômica, atividade urbana e demanda: como interpretar os sinais sem confundir o contexto do país com uma promessa de retorno."]],
    ["Leer más sobre Paraguay en el Banco Mundial", ["Read more about Paraguay at the World Bank", "Leia mais sobre o Paraguai no Banco Mundial"]],
    ["02 / UBICACIÓN", ["02 / LOCATION", "02 / LOCALIZAÇÃO"]],
    ["El barrio es parte del activo", ["The neighborhood is part of the asset", "O bairro faz parte do ativo"]],
    ["Conectividad, comercios, empleo y servicios: preguntas clave para evaluar una propiedad y su potencial de alquiler.", ["Connectivity, retail, jobs, and services: key questions when assessing a property and its rental potential.", "Conectividade, comércio, empregos e serviços: questões importantes para avaliar um imóvel e seu potencial de locação."]],
    ["Consultar datos del INE Paraguay", ["View data from Paraguay's INE", "Consultar dados do INE Paraguai"]],
    ["03 / DECISIÓN", ["03 / DECISION", "03 / DECISÃO"]],
    ["Rentabilidad: mirar más allá del alquiler", ["Returns: look beyond rent", "Rentabilidade: olhar além do aluguel"]],
    ["Vacancia, mantenimiento, gastos de cierre e impuestos pueden cambiar el resultado. Prepará un escenario completo antes de comprar.", ["Vacancy, maintenance, closing costs, and taxes can change the outcome. Build a complete scenario before buying.", "Vacância, manutenção, custos de fechamento e impostos podem alterar o resultado. Prepare um cenário completo antes de comprar."]],
    ["Ir a la calculadora de rentabilidad", ["Go to the returns calculator", "Ir para a calculadora de rentabilidade"]],
    ["Tu próximo paso", ["Your next step", "Seu próximo passo"]],
    ["Empecemos por", ["Let's start with", "Vamos começar pelo"]],
    ["lo que buscás.", "what you're looking for.", "que você procura."],
    ["Dejanos tus datos y contanos qué tenés en mente. Un asesor puede ayudarte a explorar opciones, resolver dudas y ordenar los próximos pasos.", ["Leave your details and tell us what you have in mind. An advisor can help you explore options, answer questions, and plan next steps.", "Deixe seus dados e conte o que tem em mente. Um consultor pode ajudar a explorar opções, esclarecer dúvidas e organizar os próximos passos."]],
    ["Sin compromiso", ["No obligation", "Sem compromisso"]],
    ["Conversación confidencial", ["Confidential conversation", "Conversa confidencial"]],
    ["FORMULARIO DE INVERSIÓN", ["INVESTMENT INQUIRY FORM", "FORMULÁRIO DE INVESTIMENTO"]],
    ["Nombre y apellido", ["Full name", "Nome completo"]],
    ["¿Cómo te llamás?", ["What is your name?", "Como você se chama?"]],
    ["Correo electrónico", ["Email address", "E-mail"]],
    ["WhatsApp / teléfono", ["WhatsApp / phone", "WhatsApp / telefone"]],
    ["País de residencia", ["Country of residence", "País de residência"]],
    ["Tu país", ["Your country", "Seu país"]],
    ["¿Qué estás buscando?", ["What are you looking for?", "O que você está procurando?"]],
    ["Elegí una opción", ["Choose an option", "Escolha uma opção"]],
    ["Invertir para alquiler", ["Invest in a rental property", "Investir para locação"]],
    ["Comprar vivienda", ["Buy a home", "Comprar uma moradia"]],
    ["Proyecto en pozo / en desarrollo", ["Pre-construction / development project", "Projeto na planta / em desenvolvimento"]],
    ["Propiedad comercial", ["Commercial property", "Imóvel comercial"]],
    ["Vender o alquilar un inmueble", ["Sell or rent out a property", "Vender ou alugar um imóvel"]],
    ["Residencia y orientación local", ["Residency and local guidance", "Residência e orientação local"]],
    ["Otro objetivo", ["Another goal", "Outro objetivo"]],
    ["Presupuesto aproximado", ["Approximate budget", "Orçamento aproximado"]],
    ["Seleccioná un rango", ["Select a range", "Selecione uma faixa"]],
    ["Menos de USD 50.000", ["Under USD 50,000", "Menos de USD 50.000"]],
    ["USD 50.000 – 100.000", ["USD 50,000 – 100,000", "USD 50.000 – 100.000"]],
    ["USD 100.000 – 250.000", ["USD 100,000 – 250,000", "USD 100.000 – 250.000"]],
    ["USD 250.000 – 500.000", ["USD 250,000 – 500,000", "USD 250.000 – 500.000"]],
    ["Más de USD 500.000", ["Over USD 500,000", "Mais de USD 500.000"]],
    ["Por definir", ["To be determined", "A definir"]],
    ["Plazo estimado", ["Estimated timeline", "Prazo estimado"]],
    ["¿Cuándo te gustaría avanzar?", ["When would you like to move forward?", "Quando gostaria de avançar?"]],
    ["En los próximos 3 meses", ["Within the next 3 months", "Nos próximos 3 meses"]],
    ["En 3 a 6 meses", ["In 3 to 6 months", "Em 3 a 6 meses"]],
    ["En 6 a 12 meses", ["In 6 to 12 months", "Em 6 a 12 meses"]],
    ["Solo estoy explorando", ["I'm just exploring", "Estou apenas pesquisando"]],
    ["¿Qué es importante para vos?", ["What's important to you?", "O que é importante para você?"]],
    ["Zona, tipo de propiedad, objetivo, dudas...", ["Area, property type, goals, questions...", "Região, tipo de imóvel, objetivo, dúvidas..."]],
    ["Acepto que Gama Oak me contacte para responder esta consulta. Mis datos no se usarán para otros fines sin mi autorización.", ["I agree that Gama Oak may contact me regarding this inquiry. My data will not be used for other purposes without my authorization.", "Autorizo a Gama Oak a entrar em contato para responder a esta consulta. Meus dados não serão usados para outros fins sem minha autorização."]],
    ["Enviar mi consulta", ["Send my inquiry", "Enviar minha consulta"]],
    ["Tus datos se enviarán de forma segura a Gama Oak para gestionar esta consulta. No compartas información financiera sensible.", ["Your information will be securely sent to Gama Oak to handle this inquiry. Do not share sensitive financial information.", "Seus dados serão enviados com segurança à Gama Oak para tratar desta consulta. Não compartilhe informações financeiras confidenciais."]],
    ["¿Preferís conversar directamente?", ["Would you rather talk directly?", "Prefere conversar diretamente?"]],
    ["La inversión correcta", ["The right investment", "O investimento certo"]],
    ["empieza con", "starts with", "começa com"],
    ["una charla.", "a conversation.", "uma conversa."],
    ["Hablar con un asesor", ["Talk to an advisor", "Fale com um consultor"]],
    ["El enlace abre WhatsApp. Para dirigirlo a un asesor específico, configurá el número de la empresa.", ["This link opens WhatsApp. To direct it to a specific advisor, configure the company's phone number.", "Este link abre o WhatsApp. Para direcioná-lo a um consultor específico, configure o telefone da empresa."]],
    ["Inversión inmobiliaria,", ["Real estate investment,", "Investimento imobiliário,"]],
    ["con mirada local.", "with local insight.", "com visão local."],
    ["Paraguay", ["Paraguay", "Paraguai"]],
    ["Contacto", ["Contact", "Contato"]],
    ["Administración ↗", ["Administration ↗", "Administração ↗"]],
    ["Volver arriba ↑", ["Back to top ↑", "Voltar ao topo ↑"]],
    ["© ", ["© ", "© "]],
    ["Todos los derechos reservados.", ["All rights reserved.", "Todos os direitos reservados."]],
    ["La información es general y no constituye asesoramiento financiero, legal o tributario.", ["This information is general and does not constitute financial, legal, or tax advice.", "As informações são gerais e não constituem aconselhamento financeiro, jurídico ou tributário."]],
    ["Asistente virtual", ["Virtual assistant", "Assistente virtual"]],
    ["Asistente Gama Oak", ["Gama Oak Assistant", "Assistente Gama Oak"]],
    ["Información general · Paraguay", ["General information · Paraguay", "Informações gerais · Paraguai"]],
    ["¡Hola! Puedo orientarte sobre nuestros servicios, propiedades y cómo empezar. ¿Qué te gustaría saber?", ["Hello! I can guide you through our services, properties, and how to get started. What would you like to know?", "Olá! Posso orientar você sobre nossos serviços, imóveis e como começar. O que gostaria de saber?"]],
    ["Preguntas frecuentes", ["Frequently asked questions", "Perguntas frequentes"]],
    ["Invertir en alquiler", ["Invest in a rental property", "Investir para locação"]],
    ["Quiero invertir en alquiler", ["I want to invest in a rental property", "Quero investir para locação"]],
    ["¿Hay propiedades disponibles?", ["Are any properties available?", "Há imóveis disponíveis?"]],
    ["¿Qué rentabilidad puedo esperar?", ["What return can I expect?", "Que rentabilidade posso esperar?"]],
    ["Escribí tu consulta", ["Enter your question", "Digite sua consulta"]],
    ["Escribí tu consulta...", ["Type your question...", "Digite sua consulta..."]],
    ["Enviar", ["Send", "Enviar"]],
    ["Cerrar chat", ["Close chat", "Fechar conversa"]],
    ["Asistente automático; los mensajes no se guardan ni se envían. No compartas datos personales o financieros sensibles.", ["Automated assistant; messages are not saved or sent. Do not share sensitive personal or financial information.", "Assistente automático; as mensagens não são salvas nem enviadas. Não compartilhe dados pessoais ou financeiros confidenciais."]],
    ["Abrir asistente virtual", ["Open virtual assistant", "Abrir assistente virtual"]],
    ["¿Te ayudamos?", ["How can we help?", "Podemos ajudar?"]],
    ["Cerrar asistente virtual", ["Close virtual assistant", "Fechar assistente virtual"]],
    ["Gama Oak, inicio", ["Gama Oak, home", "Gama Oak, início"]],
    ["Navegación principal", ["Main navigation", "Navegação principal"]],
    ["Enviar mensaje", ["Send message", "Enviar mensagem"]],
    ["Banco Mundial · Paraguay", ["World Bank · Paraguay", "Banco Mundial · Paraguai"]],
    ["Banco Central del Paraguay", ["Central Bank of Paraguay", "Banco Central do Paraguai"]],
    ["Numbeo · Asunción", ["Numbeo · Asunción", "Numbeo · Assunção"]],
    [" Gama Oak. Todos los derechos reservados.", [" Gama Oak. All rights reserved.", " Gama Oak. Todos os direitos reservados."]],
    ["25° 16′ S 57° 38′ O", ["25° 16′ S 57° 38′ W", "25° 16′ S 57° 38′ O"]],
    ["El formulario no está disponible todavía. El equipo debe completar la configuración de Supabase antes de recibir consultas.", ["The form is not available yet. The team must complete the Supabase setup before inquiries can be received.", "O formulário ainda não está disponível. A equipe precisa concluir a configuração do Supabase antes de receber consultas."]],
    ["Supabase rechazó el registro por permisos. El administrador debe volver a aplicar las políticas de inserción del archivo supabase-schema.sql.", ["Supabase rejected the submission due to permissions. The administrator must reapply the insert policies from supabase-schema.sql.", "O Supabase rejeitou o envio por falta de permissões. O administrador deve reaplicar as políticas de inserção do arquivo supabase-schema.sql."]],
    ["Revisá la longitud de los datos ingresados e intentá nuevamente.", ["Check the length of the information entered and try again.", "Verifique o tamanho dos dados inseridos e tente novamente."]],
    ["No pudimos registrar tu consulta", ["We couldn't submit your inquiry", "Não foi possível registrar sua consulta"]],
    ["Intentá nuevamente o contactanos directamente por WhatsApp.", ["Please try again or contact us directly on WhatsApp.", "Tente novamente ou fale conosco diretamente pelo WhatsApp."]],
    ["¡Gracias! Tu consulta quedó registrada. Recibirás por correo información aprobada relacionada con tu búsqueda. La disponibilidad y los precios serán confirmados por un asesor.", ["Thank you! Your inquiry has been received. You'll receive approved information related to your search by email. An advisor will confirm availability and prices.", "Obrigado! Sua consulta foi registrada. Você receberá por e-mail informações aprovadas relacionadas à sua busca. Um consultor confirmará a disponibilidade e os preços."]],
    ["Continuar por WhatsApp ↗", ["Continue on WhatsApp ↗", "Continuar pelo WhatsApp ↗"]],
    ["No pudimos conectar con el servicio de consultas. Verificá tu conexión e intentá nuevamente.", ["We couldn't connect to the inquiry service. Check your connection and try again.", "Não foi possível conectar ao serviço de consultas. Verifique sua conexão e tente novamente."]],
    ["Te acompañamos en la búsqueda y evaluación de opciones para renta. Revisamos el objetivo, presupuesto, ubicación y gastos; los ingresos y la ocupación dependen de cada inmueble y no están garantizados.", ["We support your search and assessment of rental options. We review your goals, budget, location, and costs; income and occupancy depend on each property and are not guaranteed.", "Acompanhamos sua busca e avaliação de opções para locação. Analisamos objetivos, orçamento, localização e custos; a renda e a ocupação dependem de cada imóvel e não são garantidas."]],
    ["Conocer nuestros servicios", ["Learn about our services", "Conheça nossos serviços"]],
    ["La web muestra ejemplos y enlaces de referencia, no un inventario actualizado. Precios, características y disponibilidad deben confirmarse para cada opción con un asesor.", ["This website shows examples and reference links, not an up-to-date inventory. Prices, features, and availability must be confirmed for each option with an advisor.", "O site apresenta exemplos e links de referência, não um inventário atualizado. Preços, características e disponibilidade devem ser confirmados com um consultor para cada opção."]],
    ["Consultar opciones", ["Ask about options", "Consultar opções"]],
    ["La calculadora del sitio estima renta bruta usando los valores que ingreses. No incluye impuestos, vacancia, expensas, mantenimiento ni otros costos, y no es una proyección ni una garantía.", ["The site's calculator estimates gross rent using the values you enter. It excludes taxes, vacancy, condo fees, maintenance, and other costs, and is not a projection or guarantee.", "A calculadora do site estima a renda bruta usando os valores informados. Não inclui impostos, vacância, condomínio, manutenção ou outros custos, e não é uma projeção nem garantia."]],
    ["Abrir calculadora", ["Open calculator", "Abrir calculadora"]],
    ["Ofrecemos asesoría y búsqueda, acompañamiento en compra/venta, administración de alquileres, orientación para conectar con especialistas y evaluación de escenarios. La asesoría legal y tributaria corresponde a profesionales independientes.", ["We offer advisory and property search, purchase and sale support, rental management, connections to specialists, and scenario assessments. Legal and tax advice is provided by independent professionals.", "Oferecemos consultoria e busca, acompanhamento de compra e venda, administração de locações, conexão com especialistas e avaliação de cenários. A consultoria jurídica e tributária cabe a profissionais independentes."]],
    ["Ver todos los servicios", ["View all services", "Ver todos os serviços"]],
    ["Podés dejar tus datos y preferencias en el formulario. El equipo podrá contactarte para responder tu consulta.", ["You can leave your details and preferences in the form. The team can contact you to respond to your inquiry.", "Você pode deixar seus dados e preferências no formulário. A equipe poderá entrar em contato para responder à sua consulta."]],
    ["Ir al formulario", ["Go to the form", "Ir para o formulário"]],
    ["Nos enfocamos en Asunción y alrededores. La ubicación, conectividad, servicios y demanda son factores que conviene revisar para cada propiedad; no garantizamos resultados de inversión.", ["We focus on Asunción and surrounding areas. Location, connectivity, services, and demand should be reviewed for each property; investment results are not guaranteed.", "Atuamos em Assunção e região. Localização, conectividade, serviços e demanda devem ser avaliados para cada imóvel; não garantimos resultados de investimento."]],
    ["Conocer Paraguay", ["Learn about Paraguay", "Conheça o Paraguai"]],
    ["Los precios y costos dependen del inmueble y deben confirmarse directamente; la web no publica una lista de precios vigente. Si compartís un rango aproximado, el equipo puede orientarte.", ["Prices and costs depend on the property and should be confirmed directly; this website does not publish a current price list. Share an approximate range and the team can guide you.", "Preços e custos dependem do imóvel e devem ser confirmados diretamente; o site não publica uma tabela de preços atualizada. Se você informar uma faixa aproximada, a equipe poderá orientar."]],
    ["Compartir mi búsqueda", ["Share my search", "Compartilhar minha busca"]],
    ["No tengo información suficiente para responder eso. Puedo orientarte sobre propiedades, servicios, rentabilidad o cómo contactar al equipo.", ["I don't have enough information to answer that. I can help with properties, services, returns, or contacting the team.", "Não tenho informações suficientes para responder. Posso orientar sobre imóveis, serviços, rentabilidade ou como falar com a equipe."]],
    ["Contactar al equipo", ["Contact the team", "Falar com a equipe"]]
  ].map(([key, english, portuguese]) => [
    key,
    Array.isArray(english) ? english : [english, portuguese]
  ]));

  const attributeNames = ["aria-label", "alt", "placeholder", "title", "data-chat-question"];
  const storageKey = "gamaoak-language";
  const selector = document.querySelector("#language-select");
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();

  function getLanguage() {
    return selector ? selector.value : "es";
  }

  function translate(value, language = getLanguage()) {
    const entry = translations.get(value.trim().replace(/\s+/g, " "));
    if (!entry || language === "es") return value;
    const leading = value.match(/^\s*/)[0];
    const trailing = value.match(/\s*$/)[0];
    return `${leading}${entry[language === "pt" ? 1 : 0]}${trailing}`;
  }

  function updateDocumentLanguage(language) {
    document.documentElement.lang = language === "pt" ? "pt-BR" : language;
    const translatedTitle = translate("Gama Oak — Inversión inmobiliaria en Paraguay", language);
    document.title = translatedTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = translate(
        "Inversión inmobiliaria en Paraguay con criterio, acompañamiento integral y oportunidades seleccionadas en Asunción.",
        language
      );
    }
  }

  function translatePage(language) {
    document.querySelectorAll("option:not([value])").forEach(option => {
      option.value = option.textContent.trim();
    });

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest("script, style, option, #chat-input, textarea")) continue;
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      node.nodeValue = translate(originalText.get(node), language);
    }

    document.body.querySelectorAll("*").forEach(element => {
      if (!originalAttributes.has(element)) originalAttributes.set(element, new Map());
      const savedAttributes = originalAttributes.get(element);
      attributeNames.forEach(attribute => {
        if (element.hasAttribute(attribute)) {
          if (!savedAttributes.has(attribute)) savedAttributes.set(attribute, element.getAttribute(attribute));
          element.setAttribute(attribute, translate(savedAttributes.get(attribute), language));
        }
      });

      if (element instanceof HTMLOptionElement) {
        if (!originalText.has(element)) originalText.set(element, element.textContent);
        element.textContent = translate(originalText.get(element), language);
      }
    });

    updateDocumentLanguage(language);
    const whatsappMessages = {
      es: "Hola Gama Oak, quiero conversar sobre una inversión inmobiliaria en Paraguay.",
      en: "Hello Gama Oak, I would like to discuss a real estate investment in Paraguay.",
      pt: "Olá Gama Oak, gostaria de conversar sobre um investimento imobiliário no Paraguai."
    };
    document.querySelectorAll("[data-language-whatsapp]").forEach(link => {
      link.href = `https://wa.me/?text=${encodeURIComponent(whatsappMessages[language])}`;
    });
  }

  window.gamaOakLanguage = getLanguage;
  window.gamaOakTranslate = translate;

  if (selector) {
    const savedLanguage = localStorage.getItem(storageKey);
    if (savedLanguage && ["es", "en", "pt"].includes(savedLanguage)) selector.value = savedLanguage;
    translatePage(selector.value);
    selector.addEventListener("change", () => {
      localStorage.setItem(storageKey, selector.value);
      translatePage(selector.value);
      document.dispatchEvent(new CustomEvent("gamaoak:languagechange", { detail: { language: selector.value } }));
    });
  }
})();
