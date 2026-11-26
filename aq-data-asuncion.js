/* Gaman Oak Paraguay (solo Asunción) — fuente de contenido del prototipo.
   TODOS los inmuebles, precios y fotos son DATOS DE DEMOSTRACIÓN.
   En producción esta capa se sustituye por la API (base de datos propia), ver docs/ARCHITECTURE.md */
window.AQ_DATA = (function () {
    var M = {
    asuncion: [["1708007736300-89c16fa57b40","Tobias Meza","tobimezaa"],["1649275579015-5092d2ffcf2b","Alan Martinez","alansmart"],["1655775130751-981a0e343d6f","Anton Lukin","antonlukin"],["1732357284464-c9e438f2934e","André Piske","andrepiske"],["1646837599653-e39f2be8a310","Alan Martinez","alansmart"],["1600299712992-9619c73f63f3","Maurício Guardiano","duascaras"],["1548438195-5c4d002c69b0","Diego Rodriguez","diegorodriguez"],["1620736663824-18f7d3a79d54","Diego Allen","dalleng"]]
  };
  function ph(set, i) {
    if (!set || !M[set] || !M[set][i]) return { img: '', credit: '', creditHref: '' };
    return { img: 'assets/img/' + set + '-' + i + '.webp', credit: '', creditHref: '' };
  }

  // Fotos de los proyectos (renders y fotos reales de obra), en assets/img/proyectos/
  function G(pre, n, renders, caps) {
    var out = [];
    for (var i = 0; i < n; i++) {
      var r = renders.indexOf(i) >= 0;
      out.push({ img: 'assets/img/proyectos/' + pre + '-' + i + '.webp', mid: 'assets/img/proyectos/md/' + pre + '-' + i + '.webp', thumb: 'assets/img/proyectos/sm/' + pre + '-' + i + '.webp', kind: r ? 'render' : 'real', cap: (caps && caps[i]) || (r ? 'Render' : 'Foto real'), credit: '', creditHref: '' });
    }
    return out;
  }
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }

  var zones = [
    { slug: 'asuncion', name: 'Asunción', dept: 'Asunción', lat: -25.2930, lng: -57.6100, photo: ph('asuncion', 5), text: 'Capital de Paraguay. Barrios residenciales consolidados, servicios, comercios y buena conexión con el resto del Gran Asunción.' },
    { slug: 'lambare', name: 'Lambaré', dept: 'Central', lat: -25.3440, lng: -57.6190, photo: { img: 'assets/img/proyectos/md/lambare-0.webp', credit: '', creditHref: '' }, text: 'Ciudad del Gran Asunción, al sur de la capital y junto al río Paraguay. Zona residencial de casas y dúplex, con acceso rápido al centro de Asunción.' },
    { slug: 'fernando-de-la-mora', name: 'Fernando de la Mora', dept: 'Central', lat: -25.3290, lng: -57.5420, photo: { img: 'assets/img/proyectos/md/fdm-0.webp', credit: '', creditHref: '' }, text: 'Ciudad del Gran Asunción, al este de la capital, sobre el eje de la avenida Mariscal López. Barrios residenciales en crecimiento con nuevos complejos de viviendas.' },
    { slug: 'limpio', name: 'Limpio', dept: 'Central', lat: -25.1660, lng: -57.4860, photo: { img: 'assets/img/proyectos/md/limpio-1.webp', credit: '', creditHref: '' }, text: 'Ciudad del departamento Central, al norte de Asunción. Zona residencial en expansión, con casas de una planta a precios más accesibles que en la capital.' },
    { slug: 'aregua', name: 'Areguá', dept: 'Central', lat: -25.3120, lng: -57.3840, photo: { img: 'assets/img/proyectos/md/aregua-19.webp', credit: '', creditHref: '' }, text: 'Ciudad junto al lago Ypacaraí, a unos 30 km de Asunción. Entorno verde y tranquilo, con barrios cerrados y casas de country para vivir o como segunda residencia.' }
  ];

  function P(o) { o.published = o.published !== false; return o; }
  var properties = [
    P({ id: 'AQ-101', slug: 'nanawa', title: 'Nanawa', type: 'Proyecto', zone: 'asuncion', barrio: 'Asunción', status: 'En construcción', developer: '', price: null, beds: 3, baths: null, area: 170, lot: null, year: null, delivery: 'En proceso (consultar plazo)', updated: '2026-11-11', featured: true,
      photos: G('nanawa', 23, range(0, 17), { 0: 'Vista exterior · render', 1: 'Render arquitectónico', 2: 'Render arquitectónico', 3: 'Render en alta definición', 4: 'Render en alta definición' }),
      desc: 'Housing Nanawa: complejo cerrado de 9 viviendas dúplex de 170 m². Viviendas modernas, con diseño eficiente y funcional, pensadas para familias que buscan calidad de vida en un entorno residencial cerrado.',
      feats: ['Complejo cerrado de 9 viviendas dúplex', '3 dormitorios', 'Garaje', 'Cocina', 'Living-comedor', 'Área de asador', 'Pileta opcional'],
      docs: ['Planos de planta baja y planta alta, escala 1:50 (bajo solicitud)', 'Disponibilidad y precios: consultar'] }),
    P({ id: 'AQ-102', slug: 'lambare', title: 'Lambaré', type: 'Casa', zone: 'lambare', barrio: 'Lambaré', status: 'Finalizado', developer: '', price: null, beds: 3, baths: null, area: 180, lot: null, year: null, updated: '2026-11-11', featured: true,
      photos: G('lambare', 35, [0, 1]),
      desc: 'Dúplex de 180 m² en un complejo de 2 viviendas, ya finalizado. El diseño del complejo proporciona un entorno residencial cómodo y funcional, ideal para familias que buscan un estilo de vida moderno y accesible.',
      feats: ['Dúplex de 180 m²', 'Complejo de 2 viviendas', '3 dormitorios', 'Garaje', 'Cocina', 'Living-comedor', 'Área de asador', 'Pileta opcional'],
      docs: ['Planos de planta baja y planta alta, escala 1:50 (bajo solicitud)'] }),
    P({ id: 'AQ-103', slug: 'fernando-de-la-mora', title: 'Fernando de la Mora', type: 'Proyecto', zone: 'fernando-de-la-mora', barrio: 'Fernando de la Mora', status: 'En construcción', developer: '', price: null, beds: 2, baths: null, area: 150, lot: null, year: null, delivery: 'En construcción (consultar plazo)', updated: '2026-11-11', featured: true,
      photos: G('fdm', 15, [0, 1, 2], { 0: 'Fachada · render', 1: 'Vista lateral · render', 2: 'Render 3D', 3: 'Foto real · vista exterior', 4: 'Foto real · fachada', 5: 'Foto real · interior', 6: 'Foto real · detalle', 7: 'Foto real · exterior', 8: 'Foto real · área social', 9: 'Foto real · comedor', 10: 'Foto real · living', 11: 'Foto real · cocina', 12: 'Foto real · dormitorio', 13: 'Foto real · baño', 14: 'Foto real · área de pileta' }),
      desc: 'Housing Fernando de la Mora: complejo de 9 viviendas dúplex de 150 m². El diseño del complejo proporciona un entorno residencial cómodo y funcional, ideal para familias que buscan un estilo de vida moderno y accesible. Planes de financiación propia.',
      feats: ['Complejo housing de 9 viviendas dúplex', '2 dormitorios', 'Garaje', 'Cocina', 'Living-comedor', 'Asador', 'Pileta', 'Financiación propia del desarrollador'],
      docs: ['Disponibilidad y precios: consultar', 'Planes de financiación propia (bajo solicitud)'] }),
    P({ id: 'AQ-104', slug: 'aregua-forest', title: 'Areguá Forest', type: 'Casa', zone: 'aregua', barrio: 'Areguá', status: 'En construcción', developer: '', price: null, beds: 3, baths: null, area: 150, lot: null, year: null, delivery: 'En construcción (consultar plazo)', updated: '2026-11-16', featured: true,
      photos: G('aregua', 34, range(0, 22), { 0: 'Fachada · render', 9: 'Conjunto con pileta · render', 12: 'Área de asador · render', 19: 'Fachada y pileta · render', 23: 'Foto real · fachada', 24: 'Foto real', 25: 'Foto real', 26: 'Foto real', 27: 'Foto real · jardín', 28: 'Avance de obra', 29: 'Avance de obra', 30: 'Avance de obra', 31: 'Avance de obra', 32: 'Avance de obra', 33: 'Avance de obra' }),
      desc: 'Areguá Forest: casas de country club en Areguá, junto al lago Ypacaraí, con tres tipologías de 150, 170 y 200 m². Cada vivienda tiene 3 dormitorios, garaje, cocina, living-comedor, área de asador y pileta, en un entorno residencial cómodo y funcional.',
      feats: ['Casas de country club', '3 tipologías: 150, 170 y 200 m²', '3 dormitorios', 'Garaje (doble en la tipología de 200 m²)', 'Cocina', 'Living-comedor', 'Área de asador', 'Pileta'],
      docs: ['Tipología 1 — 150 m²: 3 dormitorios, garaje y área social', 'Tipología 2 — 170 m²: 3 dormitorios, garaje y área social ampliada', 'Tipología 3 — 200 m²: 3 dormitorios, garaje doble y área social premium', 'Disponibilidad y precios: consultar'] }),
    P({ id: 'AQ-105', slug: 'casas-limpio', title: 'Casas Limpio', type: 'Casa', zone: 'limpio', barrio: 'Limpio', status: 'En construcción', developer: '', price: null, beds: 3, baths: null, area: 86, lot: null, year: null, delivery: 'En proceso (consultar plazo)', updated: '2026-11-16', featured: true,
      photos: G('limpio', 19, range(0, 5), { 0: 'Render exterior', 1: 'Render 3D', 2: 'Vista de fachada · render', 3: 'Fachada lateral · render', 4: 'Vista del conjunto · render', 5: 'Vista aérea · render', 6: 'Foto real · avance de obra', 7: 'Foto real · fachada', 8: 'Foto real · exterior', 9: 'Foto real · construcción', 10: 'Foto real · estructura', 11: 'Foto real · interior', 12: 'Foto real · avance', 13: 'Foto real · detalle', 14: 'Foto real · obra', 15: 'Foto real · área social', 16: 'Foto real · espacio exterior', 17: 'Foto real · jardín', 18: 'Foto real · acabados' }),
      desc: 'Casas Limpio: complejo de 6 casas de una planta de 86 m² en Limpio. Cada vivienda tiene 3 dormitorios, garaje, cocina, living-comedor y área de asador, con pileta opcional. Planes de financiación propia.',
      feats: ['Complejo de 6 casas', '86 m²', '3 dormitorios', 'Garaje', 'Cocina', 'Living-comedor', 'Área de asador', 'Pileta opcional', 'Financiación propia del desarrollador'],
      docs: ['Disponibilidad y precios: consultar', 'Planes de financiación propia (bajo solicitud)'] })
  ];

  var articles = [
    { slug: 'comprar-inmueble-en-paraguay-desde-espana', cat: 'Proceso', title: 'Comprar un inmueble en Paraguay desde España: el proceso, paso a paso', excerpt: 'De la primera consulta a la inscripción en Registros Públicos: qué ocurre en cada fase y quién interviene.', date: '2026-06-12', updated: '2026-09-30', mins: 7, photo: ph('asuncion', 0), legal: true, published: true, sections: [
      { h: 'Antes de mirar fichas', p: ['Define para qué quieres el inmueble —vivienda, segunda residencia o inversión— y con qué plazo. Esa decisión cambia la zona, el tipo de inmueble y las preguntas que conviene hacer.', 'Si resides en España, ten en cuenta también tus obligaciones fiscales allí. Consulta con un asesor fiscal antes de comprometerte.'] },
      { h: 'Selección y verificación', p: ['Una ficha no sustituye a la documentación. Antes de reservar, pide el título de propiedad y un informe actualizado de condiciones de dominio emitido por la Dirección General de los Registros Públicos.', 'Lo recomendable es que un escribano público independiente revise la documentación por ti.'] },
      { h: 'Firma e inscripción', p: ['En Paraguay, la transmisión de inmuebles se formaliza en escritura pública ante escribano y se inscribe en Registros Públicos. Si no puedes viajar, puedes otorgar un poder; normalmente requiere apostilla de La Haya. Confírmalo con el escribano.'] }
    ] },
    { slug: 'como-leer-un-precio-en-paraguay', cat: 'Costes y trámites', title: 'Cómo leer un precio inmobiliario en Paraguay', excerpt: 'Dólares, guaraníes y lo que suele quedar fuera del precio anunciado.', date: '2026-07-03', updated: '2026-09-12', mins: 5, photo: ph('asuncion', 2), legal: true, published: true, sections: [
      { h: 'La moneda', p: ['La moneda oficial de Paraguay es el guaraní (PYG), pero muchos inmuebles se anuncian en dólares estadounidenses (USD). En esta web, todos los precios se expresan en USD e indican su fecha de actualización.', 'Si piensas en euros, recuerda que el tipo de cambio varía: cualquier conversión es orientativa.'] },
      { h: 'Qué suele no estar incluido', p: ['Honorarios del escribano, impuestos y tasas de inscripción, gastos de transferencia bancaria internacional y, en su caso, comisión de intermediación. Pide siempre un desglose por escrito.'] },
      { h: 'Precios en proyectos', p: ['En proyectos en preventa, el precio «desde» corresponde a la unidad más económica. Comprueba el plan de pagos, el plazo de entrega comprometido y qué ocurre si se retrasa.'] }
    ] },
    { slug: 'escribano-y-registros-publicos', cat: 'Costes y trámites', title: 'El escribano y los Registros Públicos: quién hace qué', excerpt: 'Las figuras que dan seguridad jurídica a una compraventa en Paraguay, explicadas para lectores españoles.', date: '2026-07-21', updated: '2026-07-21', mins: 6, photo: ph('asuncion', 4), legal: true, published: true, sections: [
      { h: 'El escribano público', p: ['Es el profesional que autoriza la escritura pública de compraventa. Su papel recuerda al del notario en España, aunque las funciones no son idénticas. Puedes elegir un escribano de tu confianza.'] },
      { h: 'Registros Públicos', p: ['La Dirección General de los Registros Públicos inscribe la titularidad de los inmuebles. Un informe de condiciones de dominio permite conocer el titular registral y si existen gravámenes.'] },
      { h: 'Qué pedir', p: ['Título de propiedad, informe de condiciones de dominio reciente, certificado de no adeudo de impuesto inmobiliario municipal y, en propiedad horizontal, el reglamento de copropiedad.'] }
    ] },
    { slug: 'comprar-a-distancia-desde-espana', cat: 'Guías prácticas', title: 'Comprar a distancia: visitas, poderes y comunicación', excerpt: 'Si no puedes viajar en cada fase, estas son las piezas que conviene organizar con tiempo.', date: '2026-08-19', updated: '2026-08-19', mins: 6, photo: ph('asuncion', 6), legal: false, published: true, sections: [
      { h: 'Visitas por videollamada', p: ['Pide una visita en directo, no un vídeo editado. Solicita ver los accesos, el entorno, los medidores y las zonas comunes.'] },
      { h: 'Diferencia horaria', p: ['Paraguay mantiene el horario UTC−3 todo el año; la diferencia con la España peninsular es de 4 o 5 horas según la época del año. Agenda las llamadas a primera hora de la tarde en España.'] },
      { h: 'Poderes y documentos', p: ['Un poder otorgado en España suele necesitar apostilla para tener efectos en Paraguay. Prepara también copias legalizadas de tu documentación. Tu escribano te dirá exactamente qué necesita.'] }
    ] },
    { slug: 'preguntas-antes-de-pagar-una-reserva', cat: 'Guías prácticas', title: 'Diez preguntas antes de pagar una reserva', excerpt: 'Una reserva compromete dinero. Estas preguntas evitan la mayoría de sorpresas.', date: '2026-10-01', updated: '2026-10-01', mins: 4, photo: ph('asuncion', 7), legal: true, published: true, sections: [
      { h: 'Sobre el inmueble', p: ['¿Quién es el titular registral? ¿Existen gravámenes o embargos? ¿Coincide la superficie construida con la documentada?'] },
      { h: 'Sobre la reserva', p: ['¿Es reembolsable y en qué supuestos? ¿Quién custodia el dinero? ¿Qué plazo hay hasta la escritura? ¿Qué gastos asume cada parte?'] },
      { h: 'Sobre ti', p: ['¿Cómo vas a transferir los fondos? ¿Has consultado tus obligaciones fiscales en España? ¿Quién te representará si no puedes viajar?'] }
    ] }
  ];

  var guides = [
    { id: 'checklist', title: 'Checklist antes de comprar', desc: 'Los documentos y comprobaciones que conviene tener antes de cualquier pago.', items: ['Título de propiedad e informe de condiciones de dominio', 'Certificado de no adeudo del impuesto inmobiliario', 'Plano y superficie verificada', 'Desglose de gastos por escrito', 'Escribano independiente elegido por ti'] },
    { id: 'precio', title: 'Cómo leer un precio en Paraguay', desc: 'Monedas, qué incluye el precio y qué no, y cómo comparar entre zonas.', items: ['USD frente a guaraníes (PYG)', 'Gastos que no suelen estar incluidos', 'Precios «desde» en proyectos', 'Conversiones a euros: siempre orientativas'] },
    { id: 'distancia', title: 'Comprar a distancia desde España', desc: 'Visitas, poderes, apostilla y comunicación con diferencia horaria.', items: ['Visitas en directo por videollamada', 'Poder notarial y apostilla de La Haya', 'Calendario con 4–5 h de diferencia', 'Transferencias internacionales'] }
  ];

  // Equipo de Gaman Oak. Para poner la foto: guarda la imagen en assets/img/equipo/ y escribe su ruta en «photo».
  var team = [
    { name: 'Valdo Pérez', role: 'CEO de Gaman Oak', photo: 'assets/img/equipo/valdo-perez.webp' },
    { name: 'Jorge Tomás', role: 'COO de Gaman Oak', photo: 'assets/img/equipo/jorge-tomas.webp' }
  ];

  var faqs = [
    { id: 'f1', cat: 'Sobre Gaman Oak', q: '¿Qué es Gaman Oak Paraguay?', a: 'Somos un equipo que selecciona casas, departamentos y terrenos en el Gran Asunción para personas que viven en España. Te explicamos cada inmueble con precio, moneda, documentación y plazos, y te acompañamos por escrito desde la primera pregunta hasta la firma ante escribano.', visible: true },
    { id: 'f2', cat: 'Sobre Gaman Oak', q: '¿Los inmuebles de esta web son reales?', a: 'Sí. Los proyectos publicados (Nanawa, Lambaré, Fernando de la Mora, Casas Limpio y Areguá Forest) son desarrollos reales en Asunción y el departamento Central. Cada galería indica qué imágenes son renders y cuáles son fotografías reales. Precios y disponibilidad, a consultar.', visible: true },
    { id: 'f3', cat: 'Sobre Gaman Oak', q: '¿Cuánto cuesta la consulta?', a: 'Consultar no cuesta nada y no te compromete a nada. Si decides avanzar con un inmueble, antes de firmar te enviamos por escrito qué incluye nuestro acompañamiento y cuánto cuesta, sin sorpresas.', visible: true },
    { id: 'f4', cat: 'Proceso desde España', q: '¿Puedo comprar en Paraguay sin residir allí?', a: 'Sí. Una persona extranjera puede comprar inmuebles urbanos en Paraguay con las mismas condiciones que un paraguayo. La única limitación conocida es la Ley 2532/05: en la franja de 50 km junto a las fronteras, los ciudadanos de países limítrofes no pueden ser propietarios de inmuebles rurales; como residente en España no te afecta, y las casas y departamentos del Gran Asunción quedan fuera. Dato orientativo, pendiente de verificar con tu escribano para tu caso.', visible: true },
    { id: 'f5', cat: 'Proceso desde España', q: '¿En qué moneda se paga?', a: 'La moneda oficial es el guaraní (PYG), pero muchos inmuebles se anuncian y pagan en dólares (USD). En esta web, todos los precios están en USD.', visible: true },
    { id: 'f6', cat: 'Proceso desde España', q: '¿Tengo que viajar para firmar?', a: 'No necesariamente. Puedes otorgar un poder a una persona de confianza; un poder otorgado en España suele requerir apostilla. Tu escribano te indicará los requisitos.', visible: true },
    { id: 'f7', cat: 'Proceso desde España', q: '¿Cómo compruebo que el vendedor es el titular?', a: 'Con un informe de condiciones de dominio reciente de la Dirección General de los Registros Públicos, revisado por un escribano.', visible: true },
    { id: 'f8', cat: 'Propiedades', q: '¿Los precios están actualizados?', a: 'Cada ficha indica su fecha de actualización. Los precios pueden cambiar y solo son firmes cuando el vendedor los confirma por escrito.', visible: true },
    { id: 'f9', cat: 'Propiedades', q: '¿Por qué algunas fichas no tienen mapa?', a: 'Solo mostramos el mapa cuando las coordenadas están verificadas. Mientras tanto, indicamos la zona y el barrio.', visible: true },
    { id: 'f10', cat: 'Privacidad', q: '¿Qué hacéis con mis datos?', a: 'Solo los usamos para responder a tu solicitud, con tu consentimiento. Puedes consultar la política de privacidad y pedir su supresión en cualquier momento.', visible: true },
    { id: 'f11', cat: 'Privacidad', q: '¿El asistente guarda mis conversaciones?', a: 'La conversación se guarda solo en tu navegador para que no pierdas el hilo; no usamos inteligencia artificial ni servicios externos para responderte. Si pides que te contactemos, enviamos tu consulta y el resumen a nuestro equipo con tu consentimiento. Puedes borrarla cuando quieras con el botón para empezar de nuevo.', visible: true },
    { id: 'f13', cat: 'Proceso desde España', q: '¿Cuánto cuesta en total comprar, además del precio?', a: 'Como referencia, entre un 3 % y un 5 % sobre el precio. Incluye los honorarios del escribano (arancel de la Ley 1307/87; las guías del sector citan entre un 0,75 % y un 2,5 %, más IVA del 10 %), la inscripción en Registros Públicos y certificados (entre un 0,2 % y un 1 %) y las tasas de transferencia, que varían según el municipio y quién las asuma. Súmale las comisiones de tu banco por enviar el dinero. Cifras orientativas de fuentes del sector (2025-2026), pendientes de verificar: para el inmueble que te interese te enviamos un desglose por escrito confirmado por el escribano.', visible: true },
    { id: 'f14', cat: 'Proceso desde España', q: '¿Puedo ver la casa sin viajar?', a: 'Sí. Organizamos una visita por videollamada en directo para que recorras el inmueble y la zona, y te enviamos fotos y vídeos actuales. Si prefieres verla en persona, te ayudamos a cuadrar el viaje para aprovecharlo al máximo.', visible: true },
    { id: 'f15', cat: 'Proceso desde España', q: '¿Cuánto tarda todo, desde que elijo hasta que es mío?', a: 'Depende del inmueble y de la documentación, pero una compra de un inmueble terminado suele cerrarse en pocas semanas; la inscripción posterior en Registros Públicos lleva algo más. Te damos un calendario por escrito para tu caso.', visible: true },
    { id: 'f16', cat: 'Propiedades', q: '¿Y si compro en pozo y la obra se retrasa?', a: 'Antes de reservar revisamos contigo el contrato: fechas de entrega, qué pasa si hay retrasos y cómo se escalonan los pagos. Te recomendamos que tu escribano lo revise también. Así sabes desde el principio qué te protege.', visible: true },
    { id: 'f17', cat: 'Propiedades', q: '¿Quién se ocupa del alquiler si no vivo en Paraguay?', a: 'Puedes delegar la búsqueda de inquilinos, el cobro y el mantenimiento en una administradora local. Te ponemos en contacto con opciones y te explicamos qué suele incluir el servicio para que compares.', visible: true },
    { id: 'f18', cat: 'Proceso desde España', q: '¿Comprar una casa me da la residencia en Paraguay?', a: 'No automáticamente: la residencia es un trámite aparte ante la Dirección Nacional de Migraciones. Los españoles no entran en el acuerdo de residencia Mercosur, sino en el régimen general de la Ley 6984/22: primero una residencia temporal (hasta dos años, prorrogable) y después la permanente, que exige acreditar solvencia económica (Resolución DNM 407/2026). Información orientativa, pendiente de verificar con Migraciones o con la Embajada de España en Asunción; si te interesa, te orientamos sobre los pasos.', visible: true },
    { id: 'f19', cat: 'Sobre Gaman Oak', q: '¿Cómo puedo hablar con vosotros?', a: 'Escríbenos desde el formulario de contacto o el asistente y te respondemos por correo con la información de tu caso. Si lo prefieres, propón una videollamada en el mensaje y la agendamos en tu horario de España.', visible: true },
    { id: 'f12', cat: 'Privacidad', q: '¿Cómo cambio mis preferencias de cookies?', a: 'En cualquier momento desde «Preferencias de cookies», en el pie de página.', visible: true }
  ];

  var steps = [
    { n: '01', t: 'Explora', d: 'Filtra el catálogo por zona, tipo y presupuesto. Cada ficha indica moneda y fecha de actualización.' },
    { n: '02', t: 'Pregunta', d: 'Un asesor responde por escrito con la información disponible y lo que falta por confirmar.' },
    { n: '03', t: 'Verifica', d: 'Un escribano independiente revisa título, condiciones de dominio y deudas antes de cualquier pago.' },
    { n: '04', t: 'Visita', d: 'En persona o por videollamada en directo, con acceso al entorno y zonas comunes.' },
    { n: '05', t: 'Firma', d: 'Escritura pública ante escribano e inscripción en Registros Públicos, presencial o mediante poder.' }
  ];

  var compare = [
    { k: 'Moneda', es: 'Euro (EUR)', py: 'Guaraní (PYG). Muchos inmuebles se anuncian en USD', src: 'Banco de España · Banco Central del Paraguay' },
    { k: 'Fedatario', es: 'Notario', py: 'Escribano público', src: 'Consejo General del Notariado · Colegio de Escribanos del Paraguay' },
    { k: 'Registro de inmuebles', es: 'Registro de la Propiedad', py: 'Dirección General de los Registros Públicos', src: 'Colegio de Registradores · Poder Judicial del Paraguay' },
    { k: 'Administración tributaria', es: 'Agencia Tributaria (AEAT)', py: 'Dirección Nacional de Ingresos Tributarios (DNIT)', src: 'agenciatributaria.gob.es · dnit.gov.py' },
    { k: 'Huso horario', es: 'CET / CEST (UTC+1 / +2)', py: 'UTC−3 todo el año', src: 'Calculado en tu navegador (IANA tz)' }
  ];

  var site = {
    brand: 'Gaman Oak Paraguay',
    legalName: null, taxId: null, address: null, email: null, phoneES: null, phonePY: null, whatsapp: null, hours: null, socials: [],
    origin: 'https://www.TU-DOMINIO.com'
  };

  var routes = [
    { path: '#/', label: 'Inicio', what: 'Portada con buscador rápido, propiedades destacadas, zonas, proceso y contacto.', how: ['Elige zona y tipo en el buscador de la portada y pulsa «Buscar».', 'Desliza para ver destacadas, zonas, el proceso y el formulario de contacto.'] },
    { path: '#/propiedades', label: 'Propiedades', what: 'Catálogo con búsqueda por texto, filtros, orden y paginación.', how: ['Escribe una palabra clave (barrio, tipo…) en «Buscar».', 'Combina zona, tipo, precio mínimo/máximo y dormitorios; el contador se actualiza al instante.', 'Cambia el orden en «Ordenar».', 'Usa «Limpiar filtros» para volver al listado completo.', 'La dirección de la página guarda tus filtros: puedes copiarla y compartirla.'] },
    { path: '#/propiedad/…', label: 'Ficha de propiedad', what: 'Galería, datos, descripción, documentación, propiedades relacionadas y formulario de consulta.', how: ['Abre una ficha desde cualquier tarjeta («Ver ficha»).', 'Revisa el bloque «Antes de decidir»: moneda, jurisdicción y recomendaciones.', 'Envía tu pregunta con el formulario lateral; la referencia del inmueble se adjunta sola.'] },
    { path: '#/zonas', label: 'Zonas', what: 'Los barrios de Asunción con oferta publicada y acceso al catálogo filtrado.', how: ['Pulsa «Ver inmuebles» en un barrio para abrir el catálogo ya filtrado.'] },
    { path: '#/espana-paraguay', label: 'Desde España', what: 'Globo interactivo, comparativa de jurisdicciones, proceso a distancia y solicitud de asesoramiento.', how: ['Arrastra el globo o usa las flechas del teclado para girarlo.', 'Consulta la tabla comparativa: cada fila indica jurisdicción y fuente oficial.', 'Pide asesoramiento con el formulario final.'] },
    { path: '#/guias', label: 'Guías', what: 'Guías prácticas y solicitud de guía descargable.', how: ['Despliega una guía para ver su contenido.', 'Pide la versión descargable con el formulario (se avisará al publicarla).'] },
    { path: '#/blog', label: 'Blog', what: 'Artículos con buscador y categorías.', how: ['Filtra por categoría o escribe en el buscador.', 'Dentro de un artículo, usa el índice lateral para saltar entre apartados.'] },
    { path: '#/faq', label: 'Preguntas frecuentes', what: 'Respuestas agrupadas por tema con buscador.', how: ['Escribe una palabra para filtrar las preguntas.'] },
    { path: '#/contacto', label: 'Contacto', what: 'Formulario de consulta general y canales oficiales.', how: ['Rellena nombre, correo y mensaje, acepta la política de privacidad y envía.', 'Los errores se señalan junto a cada campo.'] },
    { path: '#/cookies', label: 'Preferencias de cookies', what: 'Activa o desactiva categorías opcionales en cualquier momento.', how: ['Elige «Aceptar todo», «Rechazar todo» o configura cada categoría y guarda.'] },
    { path: 'Asistente', label: 'Asistente', what: 'Botón redondo abajo a la derecha. Responde al momento con la información de esta web y, si lo necesitas, pasa tu consulta a un asesor.', how: ['Abre el asistente y escribe tu pregunta o pulsa una sugerencia.', 'Si necesitas a una persona, pulsa «Hablar con un asesor» dentro del chat.', 'No compartas datos bancarios ni documentos de identidad.'] }
  ];

  var adminManual = [
    { label: 'Acceso', how: ['Entra en /admin con tu usuario. En el prototipo: admin@demo.local / demo1234 (administrador) o editor@demo.local / demo1234 (editor).', 'El editor no ve solicitudes ni ajustes.'] },
    { label: 'Solicitudes', how: ['Filtra por estado o tipo, abre una fila para ver el mensaje y el registro de consentimiento.', 'Cambia el estado: Nuevo → Pendiente de revisión → Contactado → En seguimiento → Cerrado.', 'Exporta CSV o elimina una solicitud si el interesado lo pide.'] },
    { label: 'Propiedades', how: ['«Nueva propiedad» abre el formulario; los campos obligatorios se validan.', 'Publica, despublica o archiva; el catálogo público se actualiza al momento.'] },
    { label: 'Artículos y FAQ', how: ['Cambia un artículo entre Publicado y Borrador.', 'Añade preguntas frecuentes o ocúltalas.'] },
    { label: 'Ajustes', how: ['Muestra u oculta el aviso de demostración, consulta los eventos de analítica registrados con consentimiento y restablece los datos demo.'] }
  ];

  var legal = {
    aviso: { title: 'Aviso legal', blocks: [
      { h: 'Titular del sitio web', p: ['Denominación social: Gaman Oak. Identificación fiscal (EIN, Estados Unidos): 35-2844366. Domicilio: 5203 Juan Tabo Blvd NE, Ste 2B, Albuquerque, NM 87111, Estados Unidos. Correo de contacto: [PENDIENTE]. Datos registrales: [PENDIENTE].'] },
      { h: 'Objeto', p: ['Este sitio ofrece información sobre inmuebles situados en la República del Paraguay y permite solicitar información. No constituye oferta vinculante ni asesoramiento jurídico, fiscal o financiero.'] },
      { h: 'Responsabilidad', p: ['Los datos de cada inmueble proceden de sus propietarios o promotores y se publican con su fecha de actualización. Deben verificarse documentalmente antes de cualquier decisión.'] },
      { h: 'Legislación aplicable', p: ['[PENDIENTE de determinar por asesoría jurídica: jurisdicción del titular y marco aplicable (p. ej., LSSI-CE en España).]'] }
    ] },
    privacidad: { title: 'Política de privacidad', blocks: [
      { h: 'Responsable del tratamiento', p: ['[PENDIENTE: identidad y datos de contacto del responsable y, en su caso, del delegado de protección de datos.]'] },
      { h: 'Qué datos tratamos y para qué', p: ['Nombre, correo electrónico, teléfono (opcional), país y el contenido de tu mensaje, con la única finalidad de responder a tu solicitud.', 'Si usas el asistente con IA, el texto que escribes se envía al proveedor de IA para generar la respuesta.'] },
      { h: 'Base jurídica', p: ['Tu consentimiento, que puedes retirar en cualquier momento. Registramos la fecha y la versión del texto aceptado.'] },
      { h: 'Conservación', p: ['[PENDIENTE: plazo de conservación definido por el responsable.]'] },
      { h: 'Destinatarios y transferencias', p: ['[PENDIENTE: proveedores de alojamiento, base de datos, correo e IA, y garantías aplicables a transferencias internacionales, incluidas las que puedan realizarse a Paraguay.]'] },
      { h: 'Tus derechos', p: ['Acceso, rectificación, supresión, oposición, limitación y portabilidad, escribiendo a [PENDIENTE]. Si resides en España, puedes reclamar ante la Agencia Española de Protección de Datos.'] }
    ] },
    cookies: { title: 'Política de cookies', blocks: [
      { h: 'Qué usamos', p: ['Este sitio usa almacenamiento local del navegador. No carga publicidad ni analítica de terceros. La analítica propia solo se activa si la aceptas.'] }
    ], table: [
      ['aq_consent', 'Necesaria', 'Guarda tus preferencias de cookies', '12 meses'],
      ['aq_leads · aq_submit_log', 'Necesaria (prototipo)', 'Guarda en este navegador las solicitudes enviadas y limita envíos repetidos', 'Hasta borrar el navegador'],
      ['aq_session', 'Necesaria', 'Mantiene la sesión del panel de administración', 'Sesión'],
      ['aq_cms_*', 'Necesaria (prototipo)', 'Cambios realizados desde el panel', 'Hasta restablecer'],
      ['aq_events', 'Analítica', 'Eventos de uso anónimos (páginas vistas, búsquedas, envíos)', '30 días']
    ] },
    condiciones: { title: 'Condiciones de uso', blocks: [
      { h: 'Uso del sitio', p: ['El usuario se compromete a facilitar datos veraces y a no utilizar los formularios o el asistente con fines ilícitos o para enviar contenido malicioso.'] },
      { h: 'Contenidos', p: ['Las guías y artículos son informativos y generales. Las cuestiones jurídicas, fiscales o financieras deben consultarse con un profesional habilitado.'] },
      { h: 'Propiedad intelectual', p: ['[PENDIENTE: titularidad de marca, textos e imágenes. Las fotografías de ambiente son de Unsplash y se muestran con atribución.]'] }
    ] }
  };

  return { zones: zones, properties: properties, team: team, articles: articles, guides: guides, faqs: faqs, steps: steps, compare: compare, site: site, routes: routes, adminManual: adminManual, legal: legal, version: '0.3.0', updated: '2026-10-16' };
})();
