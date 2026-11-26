/* Gaman Oak · Artículos del blog de inversión (noviembre 2026) y contenidos fijos del blog
   (glosario y descargables). Cada artículo se publica solo cuando llega su fecha.
   Estructura de cada apartado: { h, p: [párrafos], items: [lista], ordered: true|false, tip: 'consejo', hist: true (bloque de historia) } */
(function () {
  var D = window.AQ_DATA; if (!D) return;
  var img = function (p) { return { img: 'assets/img/' + p + '.webp', credit: '', creditHref: '' }; };
  var AUTOR = 'Equipo de análisis de mercado · Gaman Oak';

  var magnets = {
    plusvalia: { guide: 'Reporte de plusvalía y precios por m² en Paraguay 2026', title: 'Descarga gratis el Reporte de Plusvalía y Precios por m² en Paraguay 2026', desc: 'Precios por zona, evolución reciente y dónde se concentra la revalorización. Te lo enviamos por correo.' },
    checklist: { guide: 'Checklist legal: 7 puntos antes de firmar un boleto de compraventa', title: 'Checklist legal: 7 puntos clave antes de firmar un boleto de compraventa de un lote en pozo', desc: 'Lo que tu escribano debería comprobar antes de que pagues la primera cuota.' },
    macro: { guide: 'Guía macroeconómica e impuestos en Paraguay', title: 'Guía macroeconómica e impuestos en Paraguay (PDF)', desc: 'Régimen 10-10-10, moneda, repatriación de capitales y costes de una compraventa, en un documento.' }
  };

  var nuevos = [
    {
      slug: 'plusvalia-vs-cash-flow-rentabilidad-paraguay', cat: 'Estrategias de inversión', author: AUTOR,
      title: 'Plusvalía vs. cash flow: ¿dónde está la verdadera rentabilidad inmobiliaria en Paraguay?',
      excerpt: 'Renta inmediata por alquiler o ganancia de capital por revalorización: dos caminos con métricas y zonas muy distintas.',
      date: '2026-10-29', updated: '2026-11-11', mins: 6, photo: img('asuncion-1'), legal: true, published: true,
      sections: [
        { h: 'Dos caminos para el mismo dólar', p: ['Cuando un inversor analiza el mercado inmobiliario paraguayo suele encontrarse con dos caminos bien definidos: buscar renta inmediata por alquileres (cash flow) o apostar por la ganancia de capital que llega con la apreciación del suelo (plusvalía).', 'Ninguno es mejor en abstracto. Cambian el horizonte, el riesgo, la liquidez y, sobre todo, la zona donde tiene sentido comprar.'] },
        { hist: true, h: 'Un poco de historia: de ciudad jardín a eje corporativo', p: ['Asunción, fundada en 1537 y conocida como «Madre de Ciudades», creció durante siglos como una ciudad baja de casas con patio y grandes arboledas. Durante buena parte del siglo XX apenas tuvo edificios en altura fuera del centro histórico.', 'El cambio llegó en las últimas dos décadas: barrios como Villa Morra, Manorá o Ykua Satí pasaron de ser zonas de quintas a concentrar torres de oficinas, hoteles y viviendas. Ese salto explica por qué hoy conviven en la misma ciudad oportunidades de renta (en zonas ya consolidadas) y de plusvalía (en las que todavía se están transformando).'] },
        { h: '1. Cash flow: renta residencial y alquiler temporal', p: ['Según los datos de mercado recopilados por nuestro equipo, el volumen de inversión inmobiliaria en Asunción supera los US$ 3.250 millones en la última década, con barrios estratégicos como Villa Morra, Manorá e Ykua Satí a la cabeza.'], items: ['Alquiler tradicional de larga estancia: rendimientos brutos de entre el 6 % y el 8 % anual en USD, apoyados en la demanda de ejecutivos y de la clase media urbana.', 'Alquiler temporal (Airbnb, Booking): en monoambientes y unidades de un dormitorio la rentabilidad bruta puede situarse entre el 10 % y el 14 % anual, impulsada por el turismo corporativo y los eventos internacionales.'], tip: 'Rentabilidad bruta no es neta: resta gastos de comunidad, mantenimiento, gestión, vacíos e impuestos antes de comparar.' },
        { h: '2. Plusvalía: terrenos y unidades en pozo', p: ['Para quien busca maximizar el retorno del capital inicial en lugar de un flujo mensual, el potencial está en comprar en etapas tempranas.'], items: ['Compra en pozo (preventa): adquirir unidades sobre plano puede ofrecer revalorizaciones de entre el 10 % y el 15 % anual durante la construcción (24 a 36 meses).', 'Lotes urbanizados y barrios cerrados: comprar suelo en municipios en expansión, como San Bernardino o las zonas periurbanas de Asunción, puede generar plusvalías de hasta el 15 %–20 % anual cuando llegan nuevas infraestructuras viales.'], tip: 'La plusvalía se cobra al vender. Calcula también cuánto tardarías en encontrar comprador y qué costes tiene la reventa.' },
        { h: 'Cómo decidir', p: ['Si necesitas ingresos desde el primer mes, prioriza zonas consolidadas y unidades fáciles de alquilar. Si puedes inmovilizar capital varios años, la plusvalía en zonas en transformación suele compensar mejor.', 'Muchos inversores combinan ambas: una unidad que genere renta y un lote o preventa que trabaje a medio plazo. Prueba los dos escenarios en el simulador del blog.'] }
      ],
      magnet: magnets.plusvalia,
      ask: '¿Quieres calcular la rentabilidad de un lote o de un departamento según tu presupuesto? Habla ahora con nuestro asesor virtual.',
      askQ: 'Tengo un presupuesto de 80.000 USD: ¿me conviene más renta por alquiler o plusvalía en Paraguay?',
      faq: [{ q: '¿Qué rentabilidad da un alquiler en Asunción?', a: 'Según datos de mercado, entre el 6 % y el 8 % bruto anual en USD en alquiler tradicional, y entre el 10 % y el 14 % en alquiler temporal de unidades pequeñas.' }, { q: '¿Qué es comprar en pozo?', a: 'Comprar una vivienda sobre plano, antes o durante su construcción, normalmente a un precio menor que el de la unidad terminada.' }]
    },
    {
      slug: 'analisis-macroeconomico-2026-capital-internacional-paraguay', cat: 'Mercado y economía', author: AUTOR,
      title: 'Análisis macroeconómico 2026: ¿por qué el capital internacional migra hacia Paraguay?',
      excerpt: 'Régimen 10-10-10, estabilidad cambiaria y energía abundante: los motivos detrás del interés inversor, con sus matices.',
      date: '2026-11-03', updated: '2026-11-03', mins: 6, photo: img('asuncion-3'), legal: true, published: true,
      sections: [
        { h: 'Un país pequeño que se ha vuelto visible', p: ['Paraguay lleva años apareciendo en los informes de inversión de la región. No por un único factor, sino por una combinación: impuestos bajos y simples, una moneda relativamente estable, energía abundante y un mercado inmobiliario todavía joven.'] },
        { hist: true, h: 'Un poco de historia: del guaraní a Itaipú', p: ['El guaraní, la moneda nacional, se introdujo en 1943 en sustitución del antiguo peso. A finales del siglo XX, la puesta en marcha de la central hidroeléctrica de Itaipú, compartida con Brasil y en funcionamiento desde 1984, convirtió a Paraguay en uno de los mayores exportadores de electricidad del mundo.', 'Esa energía limpia y barata es hoy uno de los argumentos que atraen industria, centros de datos y, con ellos, demanda de vivienda y oficinas.'] },
        { h: 'El régimen 10-10-10', p: ['Se conoce como «10-10-10» a la combinación de tres impuestos con un tipo general del 10 %:'], items: ['IVA: 10 % (con tipos reducidos para algunos bienes).', 'Impuesto a la renta empresarial (IRE): 10 %.', 'Impuesto a la renta personal (IRP): hasta el 10 %.'], tip: 'Los tipos y exenciones cambian con las reformas. Confirma siempre la situación vigente con un asesor fiscal, también en España.' },
        { h: 'Moneda y repatriación de capitales', p: ['Paraguay no aplica cepos ni controles cambiarios restrictivos: es posible operar en dólares y repatriar el capital y los beneficios a cuentas en el extranjero. Para un inversor que vive en España, eso reduce uno de los grandes riesgos de invertir fuera.'] },
        { h: 'Lo que conviene vigilar', p: ['Un mercado joven también tiene riesgos: menor liquidez en la reventa, información de precios menos transparente que en Europa y dependencia de pocos promotores en algunas zonas. Por eso insistimos en verificar la documentación y comparar fuentes antes de decidir.'] }
      ],
      magnet: magnets.macro,
      ask: '¿Quieres saber cómo te afectaría el régimen 10-10-10 si vives en España? Pregúntale a nuestro asesor virtual.',
      askQ: '¿Cómo funciona el régimen 10-10-10 de Paraguay para un residente en España?',
      faq: [{ q: '¿Qué es el sistema 10-10-10 de Paraguay?', a: 'La combinación de IVA, impuesto a la renta empresarial e impuesto a la renta personal con un tipo general del 10 %.' }, { q: '¿Puedo sacar mi dinero de Paraguay?', a: 'Sí. Paraguay permite la libre repatriación de capitales y dividendos en divisas a cuentas en el extranjero.' }]
    },
    {
      slug: 'comprar-inmuebles-ultimo-trimestre-negociar-noviembre-diciembre', cat: 'Estrategias de inversión', author: AUTOR,
      title: 'Comprar inmuebles en el último trimestre: claves para negociar en noviembre y diciembre',
      excerpt: 'Mientras muchos compradores pausan su búsqueda, la motivación de ciertos vendedores se multiplica. Cómo aprovecharlo.',
      date: '2026-11-05', updated: '2026-11-05', mins: 5, photo: img('asuncion-6'), legal: false, published: true,
      sections: [
        { h: 'La ventana que casi nadie mira', p: ['El último trimestre suele percibirse como un periodo de desaceleración: con las fiestas a la vuelta de la esquina, muchos compradores deciden pausar su búsqueda.', 'Para el inversor con visión estratégica, noviembre y diciembre son una de las ventanas más rentables del año para conseguir activos por debajo de su precio de mercado.'] },
        { hist: true, h: 'Un poco de historia: el ritmo del calendario', p: ['En Paraguay el año fiscal coincide con el año natural, y el verano austral —diciembre a febrero— es tradicionalmente la época de vacaciones y menor actividad. Desde hace décadas, promotoras y particulares intentan cerrar operaciones antes de fin de año para cuadrar balances y no arrastrar cargas al siguiente ejercicio.', 'Ese patrón, que también existe en España, es el que crea la oportunidad: el calendario presiona al vendedor, no al comprador.'] },
        { h: 'La psicología del vendedor', p: ['Durante noviembre destacan dos perfiles:'], items: ['Particulares con urgencia fiscal o personal: herencias, reorganización patrimonial o el deseo de no arrastrar cargas tributarias al año siguiente.', 'Promotoras y fondos: entidades con objetivos anuales de ventas que necesitan liquidar stock o cuadrar balances antes del cierre.'], tip: 'Regla de oro: un vendedor presionado por el calendario no busca exprimir el último dólar, sino certeza y rapidez.' },
        { h: '3 estrategias de negociación', items: ['Ofertas vinculadas a la rapidez de cierre: con liquidez o financiación preconcedida, una oferta formal con escritura antes de fin de año puede permitir descuentos de entre el 5 % y el 12 % sobre el precio publicado.', 'Asumir pequeñas cargas o gestiones pendientes: en inmuebles heredados o con reformas pendientes, ofrecerte a resolver trámites o deudas menores a cambio de una rebaja desbloquea negociaciones estancadas.', 'Arras en noviembre con cierre en el primer trimestre: si la firma no llega antes del 31 de diciembre, un contrato de arras con una señal sólida congela el precio acordado.'], ordered: true },
        { h: 'Cómo identificar estas oportunidades', items: ['Anuncios con más de 90 días publicados sin cambios de precio.', 'Inmuebles de vendedores corporativos o promotoras con unidades sueltas.', 'Propiedades vacías cuyos costes de mantenimiento anuales vencen el 31 de diciembre.'], ordered: true },
        { h: 'Conclusión', p: ['Noviembre no es un mes para esperar al año siguiente, sino para auditar el mercado en busca de activos atascados. Con una oferta rápida y estructurada, la recta final del año puede marcar la diferencia en la rentabilidad de tu cartera.'] }
      ],
      magnet: magnets.plusvalia,
      ask: '¿Quieres que revisemos qué unidades llevan tiempo publicadas y admiten negociación? Habla con nuestro asesor virtual.',
      askQ: '¿Qué inmuebles del catálogo podrían admitir negociación antes de fin de año?',
      faq: [{ q: '¿Es buen momento comprar en noviembre?', a: 'Puede serlo: algunos vendedores priorizan cerrar antes de fin de año y aceptan descuentos a cambio de rapidez y certeza.' }]
    },
    {
      slug: 'guia-loteamientos-san-bernardino-plusvalia', cat: 'Zonas y mercado', author: AUTOR,
      title: 'Guía de loteamientos en San Bernardino: plusvalía, proyectos en pozo y zonas con mayor proyección',
      excerpt: 'El destino de verano clásico de Asunción, junto al lago Ypacaraí, vive un nuevo ciclo de barrios cerrados y lotes urbanizados.',
      date: '2026-11-10', updated: '2026-11-10', mins: 6, photo: img('proyectos/md/lambare-1'), legal: true, published: true,
      sections: [
        { h: 'Por qué se habla tanto de San Bernardino', p: ['A unos 50 kilómetros de Asunción, a orillas del lago Ypacaraí, San Bernardino combina tres cosas que buscan los compradores de lotes: naturaleza, cercanía a la capital y una oferta de barrios cerrados que se ha multiplicado en los últimos años.'] },
        { hist: true, h: 'Un poco de historia: la colonia junto al lago', p: ['San Bernardino nació en 1881 como colonia de inmigrantes, en su mayoría de origen alemán, y recibió su nombre en honor al entonces presidente Bernardino Caballero.', 'Con el tiempo se convirtió en el destino de veraneo de las familias de Asunción: casonas de verano, clubes junto al lago y una tradición que todavía hoy marca su carácter. Esa memoria es parte del valor del suelo: es un lugar con identidad, no solo un loteamiento nuevo.'] },
        { h: 'Qué es un loteamiento', p: ['En Paraguay se llama loteamiento a la división de un terreno grande en parcelas (lotes) para su venta. Cuando además se cerca, se dota de seguridad y servicios comunes, se habla de barrio cerrado.'], tip: 'Comprueba que el loteamiento está aprobado por la municipalidad y que el lote tiene título individual, no solo un boleto de compraventa.' },
        { h: 'Zonas con mayor proyección', items: ['Zona lago: lotes con vista o acceso al Ypacaraí; los de precio más alto y mayor demanda en temporada.', 'Corredores con nuevos accesos viales: la mejora de las rutas hacia Luque y Asunción acerca la zona y suele anticipar revalorizaciones.', 'Barrios cerrados en preventa: precio de entrada menor a cambio de esperar a que se completen los servicios.'] },
        { h: 'Riesgos a vigilar', items: ['Servicios todavía no ejecutados (agua, electricidad, calles).', 'Planes de pago largos con el promotor sin garantías claras.', 'Liquidez: vender un lote puede llevar más tiempo que vender un departamento en Asunción.'] }
      ],
      magnet: magnets.checklist,
      ask: '¿Quieres calcular la plusvalía de un lote en San Bernardino según tu presupuesto? Habla ahora con nuestro asesor virtual.',
      askQ: 'Quiero comprar un lote en San Bernardino con 30.000 USD: ¿qué debería comprobar?',
      faq: [{ q: '¿Puedo comprar un terreno en Paraguay si no soy residente?', a: 'Con carácter general, sí: un extranjero puede comprar inmuebles urbanos a su nombre. Existen limitaciones para ciertos inmuebles rurales en zonas de frontera.' }]
    },
    {
      slug: 'como-calcular-rentabilidad-neta-cap-rate', cat: 'Educación y métricas', author: AUTOR,
      title: 'Cómo calcular la rentabilidad neta real (cap rate) de un inmueble, paso a paso',
      excerpt: 'La métrica que separa un buen anuncio de una buena inversión, con un ejemplo en dólares.',
      date: '2026-11-12', updated: '2026-11-12', mins: 5, photo: img('asuncion-2'), legal: false, published: true,
      sections: [
        { h: 'Bruta, neta y cap rate', p: ['La rentabilidad bruta divide el alquiler anual entre el precio. Es la cifra que aparece en los anuncios, pero ignora los gastos.', 'El cap rate (tasa de capitalización) usa el ingreso operativo neto: alquiler anual menos todos los gastos de explotación, sin contar la financiación. Es la forma estándar de comparar inmuebles entre sí.'] },
        { hist: true, h: 'Un poco de historia: una métrica de tasadores', p: ['La idea de «capitalizar» una renta para estimar el valor de un inmueble viene de la tasación clásica: si un activo produce cierta renta neta cada año, su valor es esa renta dividida por la rentabilidad que exige el mercado.', 'Los fondos inmobiliarios la popularizaron en la segunda mitad del siglo XX y hoy es el idioma común entre inversores de cualquier país.'] },
        { h: 'Paso a paso', items: ['Calcula el alquiler anual realista (12 meses menos un mes de vacío, por prudencia).', 'Resta gastos: comunidad, mantenimiento, seguro, impuesto inmobiliario, gestión y reparaciones.', 'El resultado es el ingreso operativo neto (NOI).', 'Divide el NOI entre el precio total de compra, incluidos escribano e impuestos.'], ordered: true },
        { h: 'Ejemplo', p: ['Departamento de 120.000 USD (más 4.000 USD de gastos de compra) alquilado a 900 USD al mes: 11 meses cobrados son 9.900 USD. Gastos anuales: 2.100 USD. NOI = 7.800 USD. Cap rate = 7.800 / 124.000 = 6,3 %.'], tip: 'Compara siempre cap rates de inmuebles similares y en la misma zona; uno muy alto suele esconder un riesgo.' }
      ],
      magnet: magnets.plusvalia,
      ask: '¿Quieres calcular el cap rate de un inmueble concreto del catálogo? Habla con nuestro asesor virtual.',
      askQ: 'Ayúdame a calcular el cap rate de un departamento de 120.000 USD alquilado a 900 USD al mes.',
      faq: [{ q: '¿Qué es el cap rate?', a: 'La rentabilidad neta de explotación de un inmueble: ingreso operativo neto anual dividido entre el precio total de compra.' }]
    },
    {
      slug: 'marco-legal-extranjeros-comprar-paraguay', cat: 'Guías y aspectos legales', author: AUTOR,
      title: 'De la selección a la titulación: cómo invertir en bienes raíces en Paraguay de forma segura',
      excerpt: 'Mismos derechos para nacionales y extranjeros, el paso a paso de la compra y la repatriación de capitales.',
      date: '2026-11-17', updated: '2026-11-17', mins: 5, photo: img('asuncion-4'), legal: true, published: true,
      sections: [
        { h: 'Seguridad jurídica ante todo', p: ['Uno de los mayores temores al invertir fuera es la seguridad jurídica. El marco normativo paraguayo es claro y otorga garantías tanto a residentes como a inversores extranjeros.'] },
        { hist: true, h: 'Un poco de historia: escribanos y registros', p: ['El sistema notarial paraguayo hereda la tradición hispánica: igual que en España, un fedatario público —aquí, el escribano— da forma a la compraventa en escritura pública.', 'Paraguay se independizó en 1811 y su Código Civil vigente data de 1985. La inscripción de la propiedad corresponde a la Dirección General de los Registros Públicos, dependiente del Poder Judicial.'] },
        { h: 'Mismos derechos para nacionales y extranjeros', p: ['El Código Civil y la Constitución garantizan el derecho a la propiedad privada. Un ciudadano extranjero no necesita un socio local, ni crear una sociedad, ni tener residencia previa para titular a su nombre un inmueble urbano.'] },
        { h: 'El paso a paso de la compra', items: ['Due diligence (verificación de títulos): antes de entregar dinero se solicita el certificado de condiciones de dominio a la Dirección General de los Registros Públicos para confirmar que no hay gravámenes, embargos ni pleitos.', 'Reserva y boleto de compraventa: se formaliza la intención de compra con un pago inicial (típicamente desde el 10 % en preventas o lotes). El contrato detalla plazos de pago, metraje y especificaciones.', 'Escritura pública y titulación: la transferencia se otorga ante escribano. Firmada la escritura, se inscribe en el Registro Público y se emite el título a nombre del comprador.'], ordered: true },
        { h: 'Repatriación de capitales sin trabas', p: ['A diferencia de mercados con cepos o controles cambiarios, Paraguay permite el libre giro de dividendos y la repatriación del capital en divisas (USD) a cuentas internacionales.'] }
      ],
      magnet: magnets.checklist,
      ask: '¿Tienes dudas sobre la documentación de un inmueble? Pregúntale a nuestro asesor virtual.',
      askQ: '¿Qué documentos debo pedir antes de pagar la reserva de un inmueble en Paraguay?',
      faq: [{ q: '¿Puedo comprar en Paraguay sin ser residente?', a: 'Sí. Un extranjero puede titular a su nombre un inmueble urbano sin socio local ni residencia previa.' }, { q: '¿Qué impuestos se pagan al vender una propiedad en Paraguay?', a: 'Depende de si el vendedor es persona física o empresa y de la ganancia obtenida. Consulta a un escribano o asesor fiscal para tu caso.' }]
    },
    {
      slug: 'coliving-alquiler-temporal-rentabilidad-asuncion', cat: 'Tendencias y nuevos modelos', author: AUTOR,
      title: 'Inversión en coliving y alquiler temporal: rentabilidad frente al residencial habitual',
      excerpt: 'Nuevos modelos de alta rentabilidad urbana: qué ganan, qué exigen y cuándo tienen sentido en Asunción.',
      date: '2026-11-19', updated: '2026-11-19', mins: 5, photo: img('asuncion-7'), legal: false, published: true,
      sections: [
        { h: 'Más ingreso por metro cuadrado, más gestión', p: ['El coliving (habitaciones privadas con zonas comunes y servicios) y el alquiler temporal suelen producir más ingreso por metro cuadrado que el alquiler tradicional. A cambio, exigen gestión diaria, mobiliario y una ocupación que hay que trabajar.'] },
        { hist: true, h: 'Un poco de historia: de la pensión al coliving', p: ['Compartir vivienda no es nuevo en Asunción. Durante décadas, estudiantes y trabajadores llegados del interior del país se alojaron en pensiones y casas de huéspedes cercanas al centro y a las universidades.', 'El coliving actual recupera esa idea con contratos flexibles, espacios de trabajo y servicios incluidos, pensada para profesionales jóvenes y trabajadores en remoto.'] },
        { h: 'Comparativa rápida', items: ['Residencial de larga estancia: 6 %–8 % bruto, poca gestión, ingresos estables.', 'Alquiler temporal: 10 %–14 % bruto en unidades pequeñas, más gestión y estacionalidad.', 'Coliving: ingresos altos por habitación, pero requiere operador profesional y normativa clara del edificio.'] },
        { h: 'Antes de lanzarte', p: ['Revisa que el reglamento de copropiedad permita alquileres cortos, calcula la ocupación realista y decide si gestionarás tú o un operador.'], tip: 'Una comisión de gestión del 15 %–25 % puede convertir un 12 % bruto en un 7 % neto. Haz las cuentas con los gastos reales.' }
      ],
      ask: '¿Quieres comparar alquiler tradicional y temporal para una unidad concreta? Habla con nuestro asesor virtual.',
      askQ: '¿Me conviene alquilar un monoambiente en Asunción por temporadas o de forma tradicional?',
      faq: [{ q: '¿Qué es el coliving?', a: 'Un modelo de vivienda con habitaciones privadas y zonas comunes compartidas, normalmente con servicios incluidos y contratos flexibles.' }]
    },
    {
      slug: 'departamentos-vs-lotes-urbanizados-rendimiento-usd', cat: 'Zonas y mercado', author: AUTOR,
      title: 'Departamentos vs. lotes urbanizados: ¿qué opción ofrece mejor rendimiento en USD?',
      excerpt: 'Asunción consolidada frente a zonas periurbanas en expansión: liquidez, renta y plusvalía cara a cara.',
      date: '2026-11-24', updated: '2026-11-24', mins: 5, photo: img('proyectos/md/fdm-0'), legal: false, published: true,
      sections: [
        { h: 'Dos activos, dos lógicas', p: ['Un departamento en Asunción (Villa Morra, eje corporativo) es un activo de renta: se alquila desde el primer mes y se vende con relativa facilidad. Un lote en una zona periurbana es un activo de plusvalía: no produce ingresos, pero puede revalorizarse con fuerza.'] },
        { hist: true, h: 'Un poco de historia: la ciudad que se expande', p: ['El Gran Asunción ha crecido hacia fuera durante décadas: ciudades como Lambaré, Fernando de la Mora, Luque o San Lorenzo pasaron de ser localidades vecinas a formar una sola mancha urbana con la capital.', 'Cada nueva avenida o ruta ha movido la frontera del suelo urbano, y con ella el precio de los lotes cercanos.'] },
        { h: 'Cara a cara', items: ['Liquidez: ventaja para el departamento.', 'Renta mensual: ventaja para el departamento.', 'Plusvalía potencial: ventaja para el lote, sobre todo con nuevas infraestructuras.', 'Mantenimiento: el lote apenas tiene; el departamento sí (comunidad, reparaciones).', 'Ticket de entrada: los lotes suelen permitir entrar con menos capital.'] },
        { h: 'Nuestra recomendación', p: ['Si es tu primera inversión y vives en España, un departamento o dúplex en zona consolidada es más fácil de gestionar a distancia. Si ya tienes renta asegurada, un lote bien elegido puede complementar tu cartera.'] }
      ],
      magnet: magnets.plusvalia,
      ask: '¿Quieres consultar la disponibilidad del catálogo con el asesor en vivo?',
      askQ: '¿Qué me recomiendas: un departamento en Asunción o un lote en las afueras?',
      faq: [{ q: '¿Qué es más rentable en Paraguay, un departamento o un lote?', a: 'Depende del objetivo: el departamento da renta y liquidez; el lote, mayor plusvalía potencial a medio plazo.' }]
    },
    {
      slug: 'cierre-fiscal-inmobiliario-deducciones-31-diciembre', cat: 'Fiscalidad y finanzas', author: AUTOR,
      title: 'Cierre fiscal inmobiliario: deducciones y gastos que debes revisar antes del 31 de diciembre',
      excerpt: 'Si tienes inmuebles alquilados en España, noviembre es el mes clave para planificar la tributación del año.',
      date: '2026-11-26', updated: '2026-11-26', mins: 6, photo: img('asuncion-0'), legal: true, published: true,
      sections: [
        { h: 'Planificar antes de que acabe el año', p: ['Para cualquier inversor con inmuebles en alquiler, noviembre es el mes clave para planificar la tributación del año. Dejarlo para la declaración de la renta en primavera es un error común que suele costar dinero.', 'Una buena planificación permite reducir legalmente el rendimiento neto del alquiler y maximizar el retorno. Este artículo se refiere a la fiscalidad española, la que aplica si resides en España.'] },
        { hist: true, h: 'Un poco de historia: el IRPF en España', p: ['El impuesto sobre la renta de las personas físicas se implantó en España con la reforma fiscal de 1978, durante la Transición. Desde entonces, los rendimientos del capital inmobiliario han tenido sus propias reglas de gastos deducibles y amortización.', 'Conocerlas bien sigue siendo una de las formas más sencillas de mejorar la rentabilidad real de un alquiler.'] },
        { h: '1. Gastos deducibles en el alquiler residencial', p: ['Si tienes viviendas alquiladas como vivienda habitual, puedes descontar los gastos necesarios para obtener esos ingresos:'], items: ['Intereses de la hipoteca (no la amortización de capital) y gastos de financiación.', 'Suministros y servicios que asumas como propietario: agua, luz, gas, internet, limpieza.', 'Tributos y tasas locales: IBI, basuras, vados o contribuciones especiales.', 'Seguros: hogar, impago de alquiler o responsabilidad civil.', 'Comunidad y administración: cuotas ordinarias y honorarios de la gestora.'] },
        { h: '2. Amortización: el gran deducible ignorado', p: ['Hacienda permite amortizar el 3 % anual del valor de construcción del inmueble (excluido el suelo).'], tip: 'Revisa la ficha del IBI para saber qué porcentaje corresponde a construcción y cuál al suelo, y aplícalo bien en tu contabilidad.' },
        { h: '3. Adelantar reparaciones antes del 31 de diciembre', items: ['Reparación y conservación (pintura, tuberías, calderas): deducibles al 100 % en el año en que se realizan.', 'Mejoras de eficiencia energética: pueden tener deducciones estatales y autonómicas, que suelen exigir certificado energético previo y posterior.'] },
        { h: '4. Saldos de dudoso cobro', p: ['Si un inquilino te ha dejado de pagar, los saldos de dudoso cobro pueden ser deducibles si, antes del cierre del año, se cumple alguna de estas condiciones:'], items: ['Han pasado más de 6 meses entre la primera gestión de cobro y el 31 de diciembre.', 'El deudor está en concurso de acreedores.'], ordered: true },
        { h: 'Checklist de noviembre', items: ['Recopila y clasifica las facturas de reparaciones y suministros del año.', 'Pide al banco el certificado anual de intereses de la hipoteca.', 'Comprueba los recibos pagados de IBI, basuras y seguro de hogar.', 'Calcula la amortización anual (3 % sobre construcción).', 'Valora adelantar reparaciones pendientes antes del 31 de diciembre.'], ordered: true },
        { h: 'Conclusión', p: ['La rentabilidad real de una inversión inmobiliaria no se mide solo en ingresos brutos, sino en la eficiencia fiscal al cerrar el año. Dedicar unas horas este mes a ordenar facturas puede marcar una diferencia directa en tu resultado neto.'] }
      ],
      ask: '¿Quieres que un asesor revise tu caso fiscal antes de fin de año? Habla con nuestro asesor virtual.',
      askQ: '¿Qué gastos de mi alquiler puedo deducir antes del 31 de diciembre?',
      faq: [{ q: '¿Cuánto se puede amortizar de un inmueble alquilado en España?', a: 'El 3 % anual del valor de construcción, excluido el valor del suelo.' }]
    }
  ];

  // Calendario editorial: noviembre 2026
  var calendar = [
    ['2026-11-03', 'analisis-macroeconomico-2026-capital-internacional-paraguay', 'Paraguay · régimen 10-10-10'],
    ['2026-11-05', 'comprar-inmuebles-ultimo-trimestre-negociar-noviembre-diciembre', 'Estrategia de inversión'],
    ['2026-11-10', 'guia-loteamientos-san-bernardino-plusvalia', 'San Bernardino · lago Ypacaraí'],
    ['2026-11-12', 'como-calcular-rentabilidad-neta-cap-rate', 'Educación y métricas'],
    ['2026-11-17', 'marco-legal-extranjeros-comprar-paraguay', 'Leyes · Registros Públicos · escribanía'],
    ['2026-11-19', 'coliving-alquiler-temporal-rentabilidad-asuncion', 'Tendencias y nuevos modelos'],
    ['2026-11-24', 'departamentos-vs-lotes-urbanizados-rendimiento-usd', 'Asunción vs. zonas periurbanas'],
    ['2026-11-26', 'cierre-fiscal-inmobiliario-deducciones-31-diciembre', 'Fiscalidad y finanzas']
  ];

  var glossary = [
    { t: 'Inversión en pozo', d: 'Compra de una vivienda sobre plano, antes o durante su construcción, normalmente a un precio inferior al de la unidad terminada.' },
    { t: 'Loteamiento / barrio cerrado', d: 'División de un terreno en parcelas para su venta. Si se cerca y dispone de seguridad y servicios comunes, se habla de barrio cerrado.' },
    { t: 'Escrituración e impuesto a la transferencia', d: 'Formalización de la compraventa en escritura pública ante escribano y pago de los tributos asociados, antes de inscribirla en Registros Públicos.' },
    { t: 'Sistema 10-10-10', d: 'Régimen fiscal paraguayo con un tipo general del 10 % en IVA, renta empresarial (IRE) y renta personal (IRP).' },
    { t: 'Boleto de compraventa', d: 'Contrato privado previo a la escritura en el que se fijan precio, plazos y condiciones de la compra.' },
    { t: 'Certificado de condiciones de dominio', d: 'Informe de Registros Públicos que acredita quién es el titular y si el inmueble tiene gravámenes, embargos o litigios.' },
    { t: 'Cap rate', d: 'Rentabilidad neta de explotación: ingreso operativo neto anual dividido entre el precio total de compra.' },
    { t: 'Plusvalía', d: 'Ganancia de valor de un inmueble entre su compra y su venta.' }
  ];

  // Un bloque de historia también en los artículos anteriores
  var historia = {
    'comprar-inmueble-en-paraguay-desde-espana': { h: 'Un poco de historia: España y Paraguay, un vínculo antiguo', p: ['Asunción fue fundada en 1537 por expedicionarios españoles y durante décadas fue el centro desde el que partieron las fundaciones de otras ciudades del Río de la Plata, de ahí su apodo de «Madre de Ciudades».', 'Ese origen común se nota todavía hoy: el idioma, buena parte del derecho civil y figuras como el escribano resultan familiares a quien compra desde España.'] },
    'como-leer-un-precio-en-paraguay': { h: 'Un poco de historia: por qué se anuncia en dólares', p: ['El guaraní es la moneda oficial de Paraguay desde 1943. Sin embargo, en el mercado inmobiliario se generalizó la costumbre de fijar precios en dólares estadounidenses para protegerse de la inflación y facilitar la inversión extranjera.', 'Por eso hoy conviven las dos monedas: muchos gastos se pagan en guaraníes, pero el precio del inmueble suele pactarse en USD.'] },
    'escribano-y-registros-publicos': { h: 'Un poco de historia: una figura de tradición hispánica', p: ['El escribano público paraguayo procede de la misma tradición notarial que el notario español: un profesional del derecho que da fe pública a los contratos.', 'Tras la independencia en 1811, Paraguay mantuvo esa institución, y hoy la inscripción de la propiedad corresponde a la Dirección General de los Registros Públicos, dependiente del Poder Judicial.'] },
    'comprar-a-distancia-desde-espana': { h: 'Un poco de historia: de las cartas a la videollamada', p: ['Durante generaciones, los paraguayos emigrados a España y a Argentina gestionaron herencias y compras en su país mediante poderes notariales y cartas. España llegó a ser uno de los principales destinos de la emigración paraguaya a comienzos del siglo XXI.', 'Hoy el poder notarial con apostilla sigue siendo la herramienta clave, pero las visitas por videollamada y la firma coordinada a distancia han simplificado mucho el proceso.'] },
    'preguntas-antes-de-pagar-una-reserva': { h: 'Un poco de historia: el boleto de compraventa', p: ['En Paraguay, como en otros países del Río de la Plata, es costumbre firmar un «boleto de compraventa» antes de la escritura: un contrato privado que fija precio y condiciones.', 'Es una práctica muy arraigada que da agilidad a las operaciones, pero precisamente por eso conviene revisarlo con calma antes de pagar.'] }
  };
  D.articles.forEach(function (a) { var hh = historia[a.slug]; if (hh && !a.sections.some(function (s) { return s.hist; })) { a.sections.splice(1, 0, { hist: true, h: hh.h, p: hh.p }); } });


  // Artículos del documento «Blog» (noviembre 2026): mercado, alquiler, zonas, aspectos legales y terrenos
  var extra = [
    {
      slug: 'por-que-inversores-miran-mercado-inmobiliario-paraguay', cat: 'Mercado y economía', author: AUTOR,
      title: 'Paraguay: por qué cada vez más inversores miran su mercado inmobiliario',
      excerpt: 'Crecimiento económico, garantías para el inversor extranjero y nuevos proyectos urbanos: qué hay detrás del interés por Paraguay.',
      date: '2026-11-06', updated: '2026-11-06', mins: 5, photo: img('asuncion-5'), legal: true, published: true,
      sections: [
        { h: 'Un destino que gana peso en Sudamérica', p: ['Durante los últimos años, Paraguay comenzó a posicionarse como un destino atractivo para quienes buscan diversificar su patrimonio e invertir en bienes raíces en Sudamérica. Su crecimiento económico, un entorno favorable para los negocios y el desarrollo de nuevos proyectos urbanos están despertando el interés de inversores nacionales y extranjeros.', 'Pero ¿qué hace que Paraguay sea una alternativa interesante para invertir en propiedades?'] },
        { hist: true, h: 'Un poco de historia: de economía agraria a polo de servicios', p: ['Durante buena parte del siglo XX, la economía paraguaya giró en torno al campo y a la energía de las grandes represas binacionales de Itaipú y Yacyretá, que todavía hoy convierten al país en uno de los mayores exportadores de electricidad limpia del mundo.', 'En las últimas décadas, Asunción y su área metropolitana sumaron servicios, comercio y construcción, y la ciudad empezó a crecer en altura: ese cambio es el que hoy atrae al inversor inmobiliario.'] },
        { h: 'Una economía que genera nuevas oportunidades', p: ['Uno de los factores que explica el atractivo paraguayo es su desempeño económico. Según el Fondo Monetario Internacional, la economía del país creció un 6,6 % en 2025 y mantiene perspectivas positivas para 2026.', 'El dinamismo de los servicios, la construcción, la industria y la energía genera nuevas oportunidades comerciales y residenciales, y puede favorecer la demanda de viviendas, oficinas, locales y espacios para alquilar.'] },
        { h: 'Un mercado inmobiliario en desarrollo', p: ['Asunción y su área metropolitana concentran buena parte de la actividad inmobiliaria del país, con una transformación urbana impulsada por nuevos desarrollos residenciales, edificios corporativos, centros comerciales e infraestructuras. Para el inversor, esto abre distintas alternativas:'], items: ['Departamentos destinados al alquiler residencial.', 'Unidades para alquiler temporal.', 'Locales comerciales en zonas de actividad económica.', 'Terrenos con potencial de desarrollo.', 'Propiedades para reventa a medio y largo plazo.'], tip: 'Cada alternativa tiene características, costes y niveles de riesgo diferentes: compáralas con números antes de decidir.' },
        { h: '¿Por qué puede resultar atractivo para un inversor extranjero?', p: ['La legislación paraguaya contempla garantías para la inversión nacional y extranjera. La Ley 117/91 establece un tratamiento igualitario para ambos tipos de inversores, dentro de los límites que fijen las leyes, de modo que la nacionalidad no es, por sí sola, una barrera general para invertir.', 'Además, en 2026 Paraguay presentó el programa Paraguay Investor Pass, que contempla una vía de acceso a la residencia permanente para determinadas inversiones inmobiliarias que cumplan sus requisitos, incluido un importe mínimo de 200.000 USD. Comprar una propiedad no otorga automáticamente la residencia: hay que cumplir las condiciones del programa y los trámites migratorios.'] },
        { h: 'Invertir con estrategia, no solo por tendencia', p: ['Que un mercado esté creciendo no significa que cualquier propiedad sea una buena inversión. Antes de comprar es fundamental analizar la ubicación, el precio por metro cuadrado, la demanda de alquiler, los gastos de mantenimiento, la documentación y la posibilidad de vender el inmueble en el futuro.', 'Una inversión inmobiliaria acertada empieza con información y una estrategia clara.'] }
      ],
      magnet: magnets.macro,
      ask: '¿Quieres saber qué tipo de inmueble encaja con tu presupuesto en Paraguay? Pregúntale a nuestro asesor virtual.',
      askQ: 'Tengo 100.000 USD: ¿qué tipo de inmueble me conviene comprar en Paraguay?',
      faq: [{ q: '¿Cuánto creció la economía de Paraguay en 2025?', a: 'Según el Fondo Monetario Internacional, un 6,6 %, con perspectivas positivas para 2026.' }, { q: '¿Comprar una propiedad da la residencia en Paraguay?', a: 'No automáticamente. El programa Paraguay Investor Pass contempla la residencia permanente para inversiones inmobiliarias desde 200.000 USD que cumplan sus requisitos, pero es un trámite migratorio aparte.' }]
    },
    {
      slug: 'rentabilidad-departamentos-alquilar-paraguay', cat: 'Estrategias de inversión', author: AUTOR,
      title: '¿Es rentable invertir en departamentos para alquilar en Paraguay?',
      excerpt: 'Ubicación, tipo de unidad, alquiler tradicional o temporal y cómo calcular la rentabilidad bruta con un ejemplo.',
      date: '2026-11-07', updated: '2026-11-07', mins: 6, photo: img('asuncion-6'), legal: false, published: true,
      sections: [
        { h: 'Un activo tangible que genera ingresos', p: ['Comprar un departamento para alquilar es una de las estrategias más conocidas del mercado inmobiliario: permite adquirir un activo tangible y generar ingresos periódicos mediante contratos de alquiler.', 'En Paraguay, esta alternativa despierta el interés de quienes buscan diversificar y obtener rentabilidad en el mercado residencial. Antes de comprar, conviene entender qué factores determinan de verdad el rendimiento.'] },
        { hist: true, h: 'Un poco de historia: Asunción aprende a vivir en altura', p: ['Hasta hace pocas décadas, Asunción era una ciudad de casas bajas con patio. Los primeros edificios de departamentos se concentraban en el centro histórico.', 'El auge de barrios como Villa Morra, Recoleta o Carmelitas trajo torres residenciales pensadas para profesionales y familias pequeñas, y con ellas un mercado de alquiler cada vez más profesionalizado.'] },
        { h: 'La ubicación es uno de los factores más importantes', p: ['No todos los departamentos tienen el mismo potencial de alquiler. La ubicación influye en el perfil del inquilino, el precio que está dispuesto a pagar y el tiempo que se tarda en encontrarlo.', 'En Asunción, las zonas con acceso a centros de trabajo, universidades, comercios, servicios y buenas vías de circulación son las primeras que conviene estudiar. También merece la pena mirar ciudades del área metropolitana, con otros precios de compra y otros perfiles de demanda.'] },
        { h: '¿Cómo calcular la rentabilidad de un departamento?', p: ['La primera herramienta es la rentabilidad bruta anual: (alquiler mensual × 12 ÷ inversión total) × 100. Un ejemplo hipotético:'], items: ['Precio de compra: 75.000 USD.', 'Alquiler mensual estimado: 500 USD.', 'Ingreso anual: 6.000 USD.', 'Rentabilidad bruta anual: 8 %.'], tip: 'Es un ejemplo ilustrativo, no una rentabilidad garantizada ni un promedio del mercado. Para el rendimiento real descuenta impuestos, expensas, mantenimiento, seguros, meses sin inquilino y administración.' },
        { h: '¿Qué tipo de departamento conviene comprar?', p: ['Depende del público al que quieras llegar:'], items: ['Monoambientes: estudiantes, jóvenes profesionales y personas que viven solas.', 'Un dormitorio: parejas y trabajadores que buscan una vivienda funcional.', 'Dos dormitorios: familias pequeñas y profesionales que necesitan espacio adicional.', 'Unidades amuebladas: alquiler temporal o corporativo, con más gestión y un análisis específico de la demanda.'] },
        { h: 'Alquiler tradicional o alquiler temporal', p: ['El alquiler tradicional ofrece más previsibilidad con un buen inquilino y un contrato adecuado. El temporal puede generar ingresos superiores en ciertos periodos, pero implica más gastos de limpieza, mantenimiento y administración.', 'No hay una modalidad mejor en abstracto: la elección depende de la ubicación del inmueble y del comportamiento de la demanda.'] },
        { h: 'Cinco aspectos que conviene revisar antes de invertir', items: ['Precio de compra y costes adicionales.', 'Alquileres reales de propiedades comparables.', 'Demanda de alquiler en la zona.', 'Gastos mensuales y mantenimiento.', 'Facilidad para revender el inmueble.'], ordered: true }
      ],
      magnet: magnets.plusvalia,
      ask: '¿Quieres calcular la rentabilidad de un departamento concreto? Habla ahora con nuestro asesor virtual.',
      askQ: '¿Qué rentabilidad tendría un departamento de 75.000 USD alquilado en Asunción?',
      faq: [{ q: '¿Cómo se calcula la rentabilidad bruta de un alquiler?', a: 'Alquiler mensual por 12, dividido entre la inversión total y multiplicado por 100. Para la neta hay que descontar impuestos, gastos y meses sin inquilino.' }, { q: '¿Qué departamento es más fácil de alquilar en Asunción?', a: 'Depende de la zona: cerca de centros de trabajo y universidades suelen funcionar los monoambientes y los de uno o dos dormitorios.' }]
    },
    {
      slug: 'mejores-zonas-inversion-inmobiliaria-paraguay', cat: 'Zonas y mercado', author: AUTOR,
      title: 'Las mejores zonas para analizar una inversión inmobiliaria en Paraguay',
      excerpt: 'Asunción, Luque, San Lorenzo, Encarnación y Ciudad del Este: qué ofrece cada una y cómo elegir según tu objetivo.',
      date: '2026-11-08', updated: '2026-11-08', mins: 6, photo: img('asuncion-3'), legal: false, published: true,
      sections: [
        { h: 'La ubicación sigue mandando', p: ['En el negocio inmobiliario hay una regla que no pasa de moda: la ubicación puede determinar gran parte del éxito de una inversión.', 'Paraguay tiene ciudades y zonas con perfiles muy distintos: unas concentran actividad corporativa y comercial; otras ofrecen oportunidades ligadas al crecimiento residencial, la logística o los nuevos desarrollos.'] },
        { hist: true, h: 'Un poco de historia: Asunción, «Madre de Ciudades»', p: ['Fundada en 1537, Asunción fue el punto de partida de expediciones que dieron origen a otras ciudades del Río de la Plata, de ahí su apodo.', 'Hoy su área metropolitana —Luque, San Lorenzo, Lambaré, Fernando de la Mora o Mariano Roque Alonso— forma una sola mancha urbana donde se concentra buena parte de la actividad inmobiliaria del país.'] },
        { h: '1. Asunción: el principal centro corporativo y residencial', p: ['Su concentración de oficinas, comercios, instituciones, universidades y servicios genera distintos perfiles de demanda. Zonas como Villa Morra, Carmelitas, Recoleta y el eje de la avenida Aviadores del Chaco suelen protagonizar los proyectos residenciales y corporativos.'], items: ['Departamentos para profesionales.', 'Unidades residenciales de categoría.', 'Oficinas corporativas.', 'Locales comerciales.', 'Propiedades para alquiler.'], tip: 'Compara siempre el precio de compra con la demanda y los alquileres efectivos de cada zona.' },
        { h: '2. Luque: conectividad y crecimiento urbano', p: ['Su cercanía a Asunción, al aeropuerto internacional y a importantes vías de circulación la hacen interesante para proyectos residenciales, comerciales y logísticos.', 'La ubicación exacta es determinante: no todos los barrios de Luque tienen la misma conectividad ni la misma demanda.'] },
        { h: '3. San Lorenzo: actividad comercial y demanda residencial', p: ['Destaca por su actividad comercial, educativa y de servicios. La presencia de universidades permite estudiar viviendas para estudiantes, trabajadores y familias, en un segmento distinto al de los barrios más exclusivos de Asunción.'] },
        { h: '4. Encarnación: turismo y mercado residencial', p: ['Su costanera, su atractivo turístico y su comercio abren oportunidades en alojamiento temporal, departamentos y vivienda.', 'Aquí es clave analizar la estacionalidad: no proyectes los ingresos de temporada alta como si duraran todo el año.'] },
        { h: '5. Ciudad del Este: comercio, servicios y frontera', p: ['Uno de los principales centros comerciales del país, en plena Triple Frontera. Su dinámica permite analizar locales, espacios de servicios, depósitos y viviendas, estudiando con cuidado el entorno comercial y la demanda concreta de cada inmueble.'] },
        { h: '¿Cómo elegir la zona adecuada?', p: ['No hay una ubicación ideal para todos. Si buscas renta residencial, prioriza la cercanía a centros de trabajo y educativos; para locales, el movimiento económico y la accesibilidad; para turismo, la ocupación y la estacionalidad.', 'Revisa también los planes urbanos, las infraestructuras, los servicios disponibles y las condiciones legales del terreno.'] }
      ],
      magnet: magnets.plusvalia,
      ask: '¿Dudas entre varias zonas? Cuéntale a nuestro asesor virtual tu objetivo y tu presupuesto.',
      askQ: '¿Qué zona de Paraguay me conviene para comprar un departamento y alquilarlo?',
      faq: [{ q: '¿Cuáles son las mejores zonas de Asunción para invertir?', a: 'Villa Morra, Carmelitas, Recoleta y el eje de Aviadores del Chaco concentran buena parte de los proyectos residenciales y corporativos, aunque la elección depende de tu objetivo y tu presupuesto.' }, { q: '¿Merece la pena invertir fuera de Asunción?', a: 'Puede tenerla: Luque y San Lorenzo ofrecen otros precios y perfiles de demanda, y Encarnación funciona para alquiler turístico teniendo en cuenta la estacionalidad.' }]
    },
    {
      slug: 'comprar-propiedad-paraguay-extranjero-aspectos-legales', cat: 'Guías y aspectos legales', author: AUTOR,
      title: 'Cómo comprar una propiedad en Paraguay siendo extranjero: aspectos legales que debes conocer',
      excerpt: 'Ley 117/91, estudio de títulos, escritura e inscripción, impuestos, Paraguay Investor Pass y compra a distancia.',
      date: '2026-11-09', updated: '2026-11-09', mins: 6, photo: img('asuncion-4'), legal: true, published: true,
      sections: [
        { h: 'Proteger el capital desde el primer paso', p: ['Invertir en bienes raíces en otro país puede ser una excelente forma de diversificar, pero cuando la operación se hace en el extranjero es fundamental conocer las normas y los procedimientos que protegen tu dinero.', 'Paraguay contempla la participación de inversores extranjeros y reconoce garantías para las inversiones nacionales e internacionales.'] },
        { hist: true, h: 'Un poco de historia: la escribanía, una herencia compartida', p: ['El escribano público paraguayo procede de la misma tradición notarial que el notario español: un profesional del derecho que da fe pública a los contratos.', 'Por eso la escritura pública y la inscripción en un registro resultan familiares a quien compra desde España.'] },
        { h: '¿Un extranjero puede comprar propiedades en Paraguay?', p: ['En términos generales, sí. La Ley 117/91 establece que los inversores extranjeros y las sociedades en las que participen tienen los mismos derechos, garantías y obligaciones que los nacionales, con las limitaciones que fijen las leyes.', 'Aun así, hay situaciones particulares, restricciones legales y requisitos documentales que deben verificarse según el tipo de propiedad y la operación.'] },
        { h: 'El estudio de títulos: un paso fundamental', p: ['Uno de los errores más graves es comprar sin verificar la situación jurídica del inmueble. Antes de firmar, pide un estudio de títulos a un profesional habilitado que contemple:'], items: ['Titularidad registral del inmueble.', 'Hipotecas o embargos.', 'Posibles restricciones de dominio.', 'Situación tributaria.', 'Coincidencia entre los datos registrales y catastrales.', 'Restricciones urbanísticas o ambientales.', 'Situación de ocupación y posesión.'], tip: 'Revisa la documentación antes de entregar sumas importantes de dinero.' },
        { h: '¿Cómo se formaliza la compra?', p: ['La transferencia de dominio se formaliza mediante escritura pública ante escribano y su posterior inscripción en los Registros Públicos. Si no resides en Paraguay, es muy recomendable contar además con asesoramiento jurídico independiente.'] },
        { h: 'Impuestos y gastos que debes contemplar', p: ['El precio publicado no es necesariamente el coste final. Una operación puede incluir:'], items: ['Honorarios notariales.', 'Gastos de escrituración e inscripción.', 'Impuestos aplicables a la transferencia.', 'Certificados y documentación.', 'Honorarios profesionales.', 'Gastos administrativos.'], tip: 'La carga tributaria depende de la operación, del vendedor y de la normativa vigente; súmale los tributos y gastos periódicos del inmueble.' },
        { h: 'Paraguay Investor Pass: inversión inmobiliaria y residencia', p: ['En abril de 2026, Paraguay presentó el programa Paraguay Investor Pass para facilitar la residencia permanente a inversores extranjeros. Una de sus modalidades es la inversión inmobiliaria desde 200.000 USD, según los requisitos del programa.', 'Comprar un inmueble y obtener la residencia son procedimientos distintos: la compra no garantiza por sí sola la aprobación de la residencia.'] },
        { h: '¿Es posible comprar a distancia?', p: ['Sí, es posible gestionar la operación sin estar presente en todas las etapas, verificando los requisitos de identificación, documentación, representación y poderes. Contar con profesionales locales independientes facilita el proceso y reduce riesgos.'] }
      ],
      magnet: magnets.checklist,
      ask: '¿Quieres revisar los pasos legales para tu caso? Pregúntale a nuestro asesor virtual.',
      askQ: '¿Qué necesito para comprar una propiedad en Paraguay viviendo en España?',
      faq: [{ q: '¿Un extranjero puede comprar propiedades en Paraguay?', a: 'En general, sí: la Ley 117/91 da a los inversores extranjeros los mismos derechos y garantías que a los nacionales, con las limitaciones que fijen las leyes.' }, { q: '¿Qué es el Paraguay Investor Pass?', a: 'Un programa presentado en 2026 que facilita la residencia permanente a inversores extranjeros; una modalidad es la inversión inmobiliaria desde 200.000 USD, con sus propios requisitos.' }]
    },
    {
      slug: 'invertir-en-terrenos-paraguay-patrimonio-largo-plazo', cat: 'Estrategias de inversión', author: AUTOR,
      title: 'Invertir en terrenos en Paraguay: una estrategia para construir patrimonio a largo plazo',
      excerpt: 'Por qué comprar tierra, qué revisar en un terreno, comprar y mantener frente a comprar y desarrollar, y errores frecuentes.',
      date: '2026-11-11', updated: '2026-11-11', mins: 6, photo: img('proyectos/md/fdm-2'), legal: false, published: true,
      sections: [
        { h: 'Departamentos para renta, terrenos para patrimonio', p: ['Mientras algunos inversores compran departamentos para obtener ingresos por alquiler, otros eligen terrenos con la expectativa de que ganen valor a medida que se desarrolla la zona.', 'En Paraguay, esta estrategia merece atención por el crecimiento de sus centros urbanos y la expansión del área metropolitana. Eso sí: invertir en tierra exige mirada de largo plazo y un análisis cuidadoso de cada ubicación.'] },
        { hist: true, h: 'Un poco de historia: del campo al loteamiento', p: ['Gran parte del área metropolitana actual eran quintas y campos hace apenas unas décadas. La llegada de rutas y servicios fue convirtiéndolos en loteamientos y barrios residenciales.', 'Ese proceso, que sigue en marcha en ciudades del departamento Central, es el que explica el interés actual por la compra de terrenos.'] },
        { h: '¿Por qué invertir en terrenos?', p: ['Un terreno no suele tener los gastos de mantenimiento de una construcción y ofrece varias posibilidades:'], items: ['Conservarlo como reserva de valor.', 'Revenderlo cuando aumente su atractivo comercial.', 'Desarrollar viviendas.', 'Construir locales comerciales.', 'Destinarlo a proyectos inmobiliarios.', 'Incorporarlo a un emprendimiento productivo.'], tip: 'La elección depende de tu capital, tu horizonte de inversión y tu perfil de riesgo.' },
        { h: 'El crecimiento urbano como oportunidad', p: ['Cuando una ciudad se expande, la llegada de infraestructuras, servicios, comercios e industria puede elevar el interés por terrenos que antes tenían poca demanda. Luque, San Lorenzo, Mariano Roque Alonso y otras localidades del departamento Central justifican seguir su evolución.', 'Eso no significa que todos los terrenos vayan a subir de precio: depende de la ubicación concreta, la infraestructura disponible y la demanda futura.'] },
        { h: '¿Qué debe tener un buen terreno?', items: ['Ubicación y accesibilidad: cercanía a rutas, avenidas, centros urbanos y servicios.', 'Documentación legal: titularidad, antecedentes registrales y ausencia de problemas jurídicos.', 'Servicios: electricidad, agua, saneamiento y conectividad.', 'Zonificación: qué construcción o actividad permite la normativa municipal.', 'Riesgos ambientales: suelo, drenaje, antecedentes de inundaciones y restricciones.'], ordered: true },
        { h: '¿Comprar para vender o comprar para desarrollar?', p: ['Comprar y mantener consiste en conservar el terreno varios años esperando que la zona mejore; requiere paciencia y capacidad para sostener un activo sin ingresos.', 'Comprar y desarrollar implica construir viviendas, locales u otro proyecto; puede ofrecer más rentabilidad, pero exige más capital, planificación, permisos y gestión, y debe apoyarse en un estudio de viabilidad.'] },
        { h: 'Errores frecuentes al invertir en terrenos', p: ['El más habitual es comprar solo porque el vendedor promete una revalorización futura. Evita también:'], items: ['Comprar sin verificar la titularidad.', 'Confundir cercanía a una ruta con potencial comercial.', 'Ignorar las restricciones municipales.', 'No calcular los costes de escrituración y mantenimiento.', 'Invertir todo el capital en una única propiedad.', 'Comprar sin investigar la demanda real de la zona.'], tip: 'Una buena oportunidad debe poder justificarse con información concreta.' }
      ],
      magnet: magnets.plusvalia,
      ask: '¿Estás valorando un terreno? Pregúntale a nuestro asesor virtual qué revisar primero.',
      askQ: '¿Qué tengo que comprobar antes de comprar un terreno en Paraguay?',
      faq: [{ q: '¿Es buena inversión comprar un terreno en Paraguay?', a: 'Puede serlo a largo plazo en zonas en crecimiento, siempre que verifiques la documentación, la zonificación, los servicios y la demanda real de la zona.' }, { q: '¿Qué hay que revisar antes de comprar un terreno?', a: 'Titularidad y antecedentes registrales, accesos, servicios disponibles, zonificación municipal y riesgos ambientales como inundaciones.' }]
    }
  ];
  D.articles = D.articles.concat(nuevos, extra);
  // Una imagen distinta para cada artículo, relacionada con lo que cuenta
  var P = function (p) { return { img: 'assets/img/' + p + '.webp', credit: '', creditHref: '' }; };
  var FOTO = {
    'comprar-inmueble-en-paraguay-desde-espana': 'asuncion-0',                 // Palacio de López: llegar a Asunción
    'como-leer-un-precio-en-paraguay': 'proyectos/md/limpio-1',                // casas nuevas con precio por unidad
    'escribano-y-registros-publicos': 'asuncion-3',                            // edificio institucional histórico
    'comprar-a-distancia-desde-espana': 'asuncion-2',                          // la ciudad vista desde lejos
    'preguntas-antes-de-pagar-una-reserva': 'proyectos/md/limpio-12',          // vivienda vacía antes de reservar
    'plusvalia-vs-cash-flow-rentabilidad-paraguay': 'proyectos/md/aregua-30',  // obra en curso: compra en pozo
    'analisis-macroeconomico-2026-capital-internacional-paraguay': 'asuncion-4', // eje corporativo
    'comprar-inmuebles-ultimo-trimestre-negociar-noviembre-diciembre': 'proyectos/md/lambare-2', // casa terminada lista para vender
    'guia-loteamientos-san-bernardino-plusvalia': 'proyectos/md/aregua-19',   // country junto al lago Ypacaraí
    'como-calcular-rentabilidad-neta-cap-rate': 'proyectos/md/lambare-30',     // cocina equipada para alquilar
    'marco-legal-extranjeros-comprar-paraguay': 'proyectos/md/nanawa-2',       // proyecto en pozo: boleto y titulación
    'coliving-alquiler-temporal-rentabilidad-asuncion': 'proyectos/md/lambare-23', // salón compartido
    'departamentos-vs-lotes-urbanizados-rendimiento-usd': 'asuncion-6',        // torre de departamentos
    'cierre-fiscal-inmobiliario-deducciones-31-diciembre': 'asuncion-5',       // atardecer: cierre del año
    'por-que-inversores-miran-mercado-inmobiliario-paraguay': 'proyectos/md/aregua-0', // nuevos proyectos
    'rentabilidad-departamentos-alquilar-paraguay': 'proyectos/md/lambare-24', // salón listo para alquilar
    'mejores-zonas-inversion-inmobiliaria-paraguay': 'asuncion-1',             // vista aérea de los barrios
    'comprar-propiedad-paraguay-extranjero-aspectos-legales': 'proyectos/md/fdm-8', // vivienda con su cerramiento
    'invertir-en-terrenos-paraguay-patrimonio-largo-plazo': 'proyectos/md/fdm-5'   // lote sin construir
  };
  D.articles.forEach(function (a) { if (FOTO[a.slug]) a.photo = P(FOTO[a.slug]); });
  D.blogCalendar = calendar;
  D.glossary = glossary;
  D.leadMagnets = magnets;
})();
