(() => {
  const buildingPhotos = [
    "photo-1486406146926-c627a92ad1ab",
    "photo-1511818966892-d7d671e672a2",
    "photo-1518005020951-eccb494ad742",
    "photo-1487958449943-2429e8be8625",
    "photo-1497366754035-f200968a6e72",
    "photo-1497366811353-6870744d04b2",
    "photo-1497366216548-37526070297c",
    "photo-1449158743715-0a90ebb6d2d8",
    "photo-1497366858526-0766cadbe8fa",
    "photo-1484154218962-a197022b5858"
  ];
  const homePhotos = [
    "photo-1600607687939-ce8a6c25118c",
    "photo-1600607687920-4e2a09cf159d",
    "photo-1600585154340-be6161a56a0c",
    "photo-1600596542815-ffad4c1539a9",
    "photo-1600566753086-00f18fb6b3ea",
    "photo-1600210492486-724fe5c67fb0",
    "photo-1600047509807-ba8f99d2cdde",
    "photo-1600566753190-17f0baa2a6c3",
    "photo-1600585154526-990dced4db0d",
    "photo-1600607687743-8f63b4e1b8f3"
  ];
  const landPhotos = [
    "photo-1464822759023-fed622ff2c3b",
    "photo-1510798831971-661eb04b3739",
    "photo-1500382017468-9049fed747ef",
    "photo-1441974231531-c6227db76b6e",
    "photo-1470770841072-f978cf4d019e",
    "photo-1500530855697-b586d89ba3ee",
    "photo-1472396961693-142e6e269027",
    "photo-1501854140801-50d01698950b",
    "photo-1448375240586-882707db888b",
    "photo-1426604966848-d7adac402bff"
  ];

  const definitions = [
    ["Torre Jacarandá", "Edificio residencial", "Villa Morra", "En desarrollo", "1 a 3 dormitorios", "58–142 m²", "Un edificio residencial ficticio con unidades de distintas tipologías, espacios comunes y acceso a servicios urbanos.", "Terraza verde, salón multiuso, bicicletero, seguridad y estacionamiento sujeto a unidad.", buildingPhotos],
    ["Distrito Lapacho", "Proyecto mixto", "Las Lomas", "Conceptual", "Residencial y comercial", "45–210 m²", "Concepto ilustrativo de uso mixto que combina viviendas y espacios para actividades comerciales de escala barrial.", "Patio central, locales en planta baja, áreas comunes y recorridos peatonales.", buildingPhotos],
    ["Parque del Sol", "Lotes", "San Bernardino", "Loteamiento ficticio", "Lotes residenciales", "360–720 m²", "Propuesta ficticia de lotes para quienes desean planificar una vivienda; dimensiones y servicios son ilustrativos.", "Calles internas proyectadas, espacios verdes y acceso sujeto a las condiciones del proyecto.", landPhotos],
    ["Altos del Cedro", "Edificio residencial", "Recoleta", "En desarrollo", "Estudios y 1–2 dormitorios", "36–96 m²", "Edificio residencial de muestra pensado para distintos usos, desde vivienda individual hasta unidades compactas.", "Terraza, lavandería común, espacio de trabajo y control de acceso.", homePhotos],
    ["Brisas de Areguá", "Lotes", "Areguá", "Conceptual", "Lotes residenciales", "400–900 m²", "Idea de loteamiento ficticio en un entorno de baja densidad, para explorar opciones de vivienda fuera del centro urbano.", "Áreas abiertas, calles de acceso y arbolado sugerido en el concepto.", landPhotos],
    ["Naranjal 360", "Proyecto nuevo", "Ycuá Satí", "Anteproyecto", "1–3 dormitorios", "52–155 m²", "Proyecto residencial de demostración con distintas configuraciones y espacios flexibles para la vida urbana.", "Terraza panorámica, gimnasio compacto, salón social y estacionamiento por unidad.", buildingPhotos],
    ["Paseo del Río", "Proyecto mixto", "Costanera Norte", "Conceptual", "Residencial y servicios", "48–180 m²", "Concepto inmobiliario ficticio de viviendas y servicios; su ubicación y relación con el entorno son únicamente ilustrativas.", "Plaza interior, terrazas comunes y locales de conveniencia en el concepto.", homePhotos],
    ["Los Ceibos", "Lotes", "Limpio", "Loteamiento ficticio", "Lotes residenciales", "300–600 m²", "Alternativa conceptual de terrenos para construir a futuro, con superficies orientativas creadas para esta maqueta.", "Espacios comunes proyectados y trazado vial sujeto a aprobación y diseño definitivo.", landPhotos],
    ["Casa Río Estudio", "Edificio residencial", "Manorá", "En desarrollo", "Estudios y 1 dormitorio", "32–68 m²", "Edificio pequeño de muestra con unidades compactas y una propuesta de espacios compartidos.", "Bicicletero, patio, lavandería común y espacios de uso compartido.", homePhotos],
    ["Horizonte Central", "Proyecto nuevo", "Centro de Asunción", "Conceptual", "1–3 dormitorios y locales", "42–165 m²", "Desarrollo urbano ficticio para ilustrar cómo se presenta una combinación de viviendas y locales en una ficha inmobiliaria.", "Patio común, accesos diferenciados y espacios flexibles en el concepto.", buildingPhotos]
  ];

  window.SURCAPITAL_DEMO_PROJECTS = definitions.map((definition, index) => {
    const [title, type, zone, stage, units, area, description, amenities, photos] = definition;
    return {
      id: `sc-demo-${String(index + 1).padStart(2, "0")}`,
      title, type, zone, stage, units, area, description, amenities,
      price: "Consultar (dato ficticio)",
      images: photos.map((photo, photoIndex) =>
        `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=80&sig=${index}-${photoIndex}`
      )
    };
  });
})();
