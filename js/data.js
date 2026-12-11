/* ==========================================================================
   SoftTech Solutions — Datos estructurados SST, Organización, Video y 3D
   Coherente con ACT 1, ACT 2, ACT 3 SST y softtech-caso-07.mp4
   ========================================================================== */

window.SOFTTECH_DATA = {
  company: {
    name: "SoftTech Solutions",
    activity: "Desarrollo de software y prestación de servicios tecnológicos",
    totalWorkers: 25,
    officeArea: "18 × 12 m (216 m²)",
    workstations: 20,
    collabSeats: 5,
    normativeGroup: "11 a 50 trabajadores (Res. 0312 de 2019 · Art. 9 y 10)",
    arlClass: "Riesgo I (oficina/desarrollo) · Riesgo II/III (infraestructura técnica)"
  },

  /* ------------------------------------------------------------------------
     1. CARGOS DE LA EMPRESA (Exactamente 25 colaboradores en 4 áreas)
     ------------------------------------------------------------------------ */
  areas: ["Desarrollo", "Soporte técnico", "Infraestructura", "Administrativa"],

  hierarchyLevels: [
    { id: "Dirección", order: 1, tone: "blue", description: "Definición estratégica, asignación de recursos SG-SST y representación legal." },
    { id: "Coordinación", order: 2, tone: "purple", description: "Liderazgo operativo de equipos, planificación de cargas y control de procedimientos." },
    { id: "Profesional", order: 3, tone: "green", description: "Diseño, ingeniería de software, aseguramiento de calidad y gestión especializada." },
    { id: "Técnico / Apoyo", order: 4, tone: "amber", description: "Mesa de ayuda, mantenimiento de infraestructura, soporte en sitio y gestión administrativa." }
  ],

  areaProfiles: [
    {
      name: "Desarrollo",
      label: "Desarrollo de Software y Diseño UX/UI",
      tone: "blue",
      location: "Alas Norte y Sur (12 estaciones + teletrabajo)",
      summary: "Arquitectura, programación web/móvil, diseño de interfaces y control de calidad de software.",
      roles: [
        {
          title: "Líder Técnico / Arquitecto de Software",
          count: 1,
          level: "Coordinación",
          modality: "Híbrido",
          arl: "Clase I",
          committee: "Comité de Convivencia",
          risks: ["Psicosocial", "Biomecánico"],
          functions: "Define arquitectura técnica, revisa código crítico y distribuye cargas de sprint junto con el equipo."
        },
        {
          title: "Desarrolladores Backend (Senior y Semi-Senior)",
          count: 3,
          level: "Profesional",
          modality: "2 Híbrido · 1 Teletrabajo",
          arl: "Clase I",
          committee: null,
          risks: ["Biomecánico", "Fatiga visual", "Psicosocial"],
          functions: "Construcción de APIs, bases de datos y microservicios con jornadas frente a pantalla y pausas programadas."
        },
        {
          title: "Desarrolladores Frontend",
          count: 3,
          level: "Profesional",
          modality: "2 Presencial · 1 Teletrabajo",
          arl: "Clase I",
          committee: null,
          risks: ["Biomecánico", "Fatiga visual"],
          functions: "Desarrollo de interfaces responsivas y accesibles; exposición prolongada a monitores y digitación continua."
        },
        {
          title: "Desarrolladores Full-Stack",
          count: 2,
          level: "Profesional",
          modality: "1 Presencial · 1 Teletrabajo",
          arl: "Clase I",
          committee: null,
          risks: ["Biomecánico", "Psicosocial"],
          functions: "Integración extremo a extremo de módulos para clientes y mantenimiento evolutivo de aplicaciones."
        },
        {
          title: "Diseñadores UX/UI",
          count: 2,
          level: "Profesional",
          modality: "1 Presencial · 1 Híbrido",
          arl: "Clase I",
          committee: "Comité de Convivencia",
          risks: ["Fatiga visual", "Biomecánico"],
          functions: "Prototipado en Figma, pruebas de usabilidad y ergonomía cognitiva para productos digitales."
        },
        {
          title: "Ingeniero QA / Automatización de Pruebas",
          count: 1,
          level: "Profesional",
          modality: "Híbrido",
          arl: "Clase I",
          committee: "COPASST (Rep. Trabajadores)",
          risks: ["Biomecánico", "Ergonomía cognitiva"],
          functions: "Ejecución de suites automatizadas, aseguramiento de calidad y participación en inspecciones COPASST."
        }
      ]
    },
    {
      name: "Soporte técnico",
      label: "Soporte Técnico y Mesa de Ayuda",
      tone: "green",
      location: "Ala Sur y Mesa de Atención (5 estaciones)",
      summary: "Resolución de incidencias N1/N2, acompañamiento a usuarios finales e implementación en clientes.",
      roles: [
        {
          title: "Coordinador de Soporte Técnico",
          count: 1,
          level: "Coordinación",
          modality: "Presencial",
          arl: "Clase I",
          committee: "Comité de Convivencia",
          risks: ["Psicosocial", "Ruido ambiental"],
          functions: "Prioriza tickets, gestiona acuerdos de nivel de servicio (SLA) y equilibra la carga de atención."
        },
        {
          title: "Analistas de Soporte Técnico N1 y N2",
          count: 3,
          level: "Técnico / Apoyo",
          modality: "Presencial",
          arl: "Clase II",
          committee: "COPASST (Suplente Trabajadores)",
          risks: ["Psicosocial", "Biomecánico", "Manipulación de equipos"],
          functions: "Atención multicanal, alistamiento de equipos de cómputo y apoyo técnico en sitio con ayudas mecánicas."
        },
        {
          title: "Especialista en Implementación y Capacitación",
          count: 1,
          level: "Profesional",
          modality: "Híbrido",
          arl: "Clase I",
          committee: null,
          risks: ["Psicosocial", "Fatiga visual"],
          functions: "Puesta en marcha de software, formación a clientes y documentación de manuales operativos."
        }
      ]
    },
    {
      name: "Infraestructura",
      label: "Infraestructura, Redes y Cuarto de Servidores",
      tone: "amber",
      location: "Cuarto de Servidores, Comunicaciones y Redes",
      summary: "Operación de servidores, redes, UPS, ciberseguridad, climatización y gestión de residuos RAEE.",
      roles: [
        {
          title: "Coordinador de Infraestructura TI y Cloud",
          count: 1,
          level: "Coordinación",
          modality: "Presencial",
          arl: "Clase II",
          committee: "COPASST (Suplente Empleador)",
          risks: ["Eléctrico", "Psicosocial"],
          functions: "Planifica mantenimientos preventivos, protocolos de traslado de UPS y continuidad operativa."
        },
        {
          title: "Administradores de Servidores y Redes",
          count: 2,
          level: "Técnico / Apoyo",
          modality: "Presencial",
          arl: "Clase III",
          committee: "Brigada de Emergencias",
          risks: ["Eléctrico", "Manipulación de cargas", "Químico / Polvo"],
          functions: "Mantenimiento de racks, cableado estructurado, respaldo eléctrico (UPS) y acopio seguro de RAEE."
        },
        {
          title: "Especialista en Ciberseguridad y Continuidad",
          count: 1,
          level: "Profesional",
          modality: "Híbrido",
          arl: "Clase I",
          committee: null,
          risks: ["Fatiga visual", "Psicosocial"],
          functions: "Monitoreo de vulnerabilidades, copias de respaldo y auditorías de seguridad informática."
        }
      ]
    },
    {
      name: "Administrativa",
      label: "Dirección General, Talento Humano y SG-SST",
      tone: "purple",
      location: "Zona Administrativa, Recepción y Sala Colaborativa",
      summary: "Gobierno corporativo, administración financiera, gestión del SG-SST y bienestar organizacional.",
      roles: [
        {
          title: "Gerente General",
          count: 1,
          level: "Dirección",
          modality: "Presencial",
          arl: "Clase I",
          committee: "COPASST (Rep. Empleador)",
          risks: ["Psicosocial", "Biomecánico"],
          functions: "Aprobación de política y presupuesto del SG-SST, cumplimiento legal y revisión por la dirección."
        },
        {
          title: "Coordinadora de Talento Humano y Responsable SG-SST",
          count: 1,
          level: "Coordinación",
          modality: "Presencial",
          arl: "Clase I",
          committee: "Líder SG-SST · Comité Convivencia",
          risks: ["Psicosocial", "Locativo"],
          functions: "Diseño y ejecución del SG-SST (Res. 0312), matriz IPER, capacitaciones, afiliaciones ARL y teletrabajo seguro."
        },
        {
          title: "Analista Administrativo y Financiero",
          count: 1,
          level: "Profesional",
          modality: "Presencial",
          arl: "Clase I",
          committee: null,
          risks: ["Biomecánico", "Iluminación"],
          functions: "Gestión contable, nómina, pagos a seguridad social (EPS, AFP, ARL) y compras de mobiliario ergonómico."
        },
        {
          title: "Auxiliar Administrativo y Recepción",
          count: 1,
          level: "Técnico / Apoyo",
          modality: "Presencial",
          arl: "Clase I",
          committee: "Brigada de Emergencias",
          risks: ["Locativo", "Biomecánico"],
          functions: "Control de acceso y visitantes, orden de zonas comunes y apoyo logístico en simulacros de evacuación."
        }
      ]
    }
  ],

  sstCommittees: [
    {
      badge: "Resolución 2013 de 1986",
      tone: "blue",
      title: "COPASST (1 + 1 con suplentes)",
      description: "Al contar con 25 trabajadores (rango de 10 a 49), SoftTech Solutions conforma su comité con 1 representante del empleador y 1 de los trabajadores, cada uno con su respectivo suplente.",
      meta: "Reunión mensual obligatoria en horario laboral · Inspecciones de puestos y seguimiento IPER."
    },
    {
      badge: "Resolución 3461 de 2025 · Ley 1010",
      tone: "purple",
      title: "Comité de Convivencia Laboral",
      description: "Previene y atiende conductas de acoso laboral, protege el bienestar psicosocial y fomenta relaciones laborales respetuosas tanto en oficina como en teletrabajo.",
      meta: "Integrado paritariamente · Deroga las Resoluciones 652 y 1356 de 2012."
    },
    {
      badge: "Resolución 0312 de 2019",
      tone: "green",
      title: "Estándares Mínimos SG-SST",
      description: "Clasificada en el grupo de 11 a 50 trabajadores (Art. 9 y 10 para riesgo I, II y III), con responsable capacitado, afiliación integral a seguridad social y plan de emergencias.",
      meta: "25 trabajadores cubiertos: 15 presenciales, 7 híbridos y 3 en teletrabajo seguro."
    }
  ],

  /* ------------------------------------------------------------------------
     2. VIDEO EDUCATIVO (softtech-caso-07.mp4)
     ------------------------------------------------------------------------ */
  videoChapters: [
    { time: 0, label: "00:00", title: "Presentación del Caso 07", subtitle: "Sobreesfuerzo lumbar por levantamiento manual de UPS (> 28 kg)" },
    { time: 10, label: "00:10", title: "01 · Reconstrucción de los hechos", subtitle: "Postura forzada, dolor lumbar inmediato y lumbalgia aguda" },
    { time: 25, label: "00:25", title: "02 · Análisis de causas", subtitle: "Causas inmediatas, causas básicas y pregunta de los 5 Porqués" },
    { time: 40, label: "00:40", title: "03 · Plan de intervención", subtitle: "Jerarquía de controles: ayudas mecánicas, protocolo y capacitación" },
    { time: 60, label: "01:00", title: "Cierre y marco legal", subtitle: "Resolución 1401 de 2007 · Ley 1562 de 2012" }
  ],

  /* ------------------------------------------------------------------------
     3. PLANOS COMO MODELOS 3D EN BLENDER 4.2 (.GLB + .BLEND)
     ------------------------------------------------------------------------ */
  blenderProjectFile: "assets/models/softtech-oficina-sst.blend",
  blenderModels: [
    {
      id: "planta-general",
      code: "01",
      file: "assets/models/01-planta-general.glb",
      thumb: "assets/models/thumbs/01-planta-general.jpg",
      title: "Planta arquitectónica 3D (vista cenital)",
      category: "Distribución integral · 18 × 12 m",
      norm: "NTC 1461 · Res. 0312",
      sizeLabel: "18 × 12 m (216 m²)",
      improvement: "Modelo 3D completo de la oficina en Blender: organiza 20 estaciones TI, sala colaborativa de 5 plazas, cuarto de servidores cerrado y punto ecológico sin invadir el corredor central de evacuación.",
      highlights: ["20 puestos ergonómicos TI", "Corredor central 100% libre", "Salidas A (Oeste) y B (Este)", "Cuarto de servidores aislado"],
      camera: { pos: [0.01, 25.5, 0.5], target: [0, 0.2, 0.4] },
      altCamera: { pos: [17.0, 14.0, 18.0], target: [0, 0.6, 0.4] },
      labels3d: [
        { text: "Ala Desarrollo TI (20)", pos: [-4.0, 2.2, -3.5], tone: "blue" },
        { text: "Sala Colaborativa (5)", pos: [2.25, 2.2, -3.6], tone: "amber" },
        { text: "Servidores + UPS", pos: [6.4, 2.6, -4.1], tone: "blue" },
        { text: "Eje Evacuación NTC 1461", pos: [0.0, 1.3, 0.0], tone: "green" },
        { text: "Salida A (Oeste)", pos: [-9.0, 2.7, 0.0], tone: "green" },
        { text: "Salida B (Este)", pos: [9.0, 2.7, 0.0], tone: "green" },
        { text: "Extintor CO₂ + Botiquín", pos: [6.5, 2.0, -0.95], tone: "red" },
        { text: "Punto Ecológico + RAEE", pos: [6.1, 2.0, 5.3], tone: "green" },
        { text: "Encuentro A", pos: [-10.5, 1.9, 5.6], tone: "green" },
        { text: "Encuentro B", pos: [10.5, 1.9, 5.6], tone: "green" }
      ]
    },
    {
      id: "puesto-ergonomico",
      code: "02",
      file: "assets/models/02-puesto-ergonomico.glb",
      thumb: "assets/models/thumbs/02-puesto-ergonomico.jpg",
      title: "Estación de desarrollo ergonómica",
      category: "Detalle 3D · Prevención biomecánica y visual",
      norm: "Ergonomía TI · Regla 20-20-20",
      sizeLabel: "Módulo 1:1 · 3.8 × 3.2 m",
      improvement: "Modelado 3D a escala real en Blender con silla de 5 ruedas, soporte lumbar y cabecero, brazo articulado con doble monitor a altura ocular, barra de luz, bandeja pasacables inferior y reposapiés.",
      highlights: ["Soporte lumbar ajustable", "Doble monitor a nivel ocular", "Bandeja de cables oculta", "Reposapiés ergonómico"],
      camera: { pos: [2.3, 1.75, -2.2], target: [0.05, 0.72, 0.35] },
      altCamera: { pos: [0.1, 3.8, -0.1], target: [0.1, 0.6, 0.35] },
      labels3d: [
        { text: "Doble monitor elevado", pos: [0.12, 1.38, 0.75], tone: "blue" },
        { text: "Silla lumbar + cabecero", pos: [0.12, 1.28, -0.04], tone: "green" },
        { text: "Bandeja pasacables", pos: [0.12, 0.68, 0.78], tone: "amber" },
        { text: "Reposapiés ergonómico", pos: [0.12, 0.22, 0.60], tone: "green" }
      ]
    },
    {
      id: "cuarto-servidores-ups",
      code: "03",
      file: "assets/models/03-cuarto-servidores-ups.glb",
      thumb: "assets/models/thumbs/03-cuarto-servidores-ups.jpg",
      title: "Cuarto de servidores, UPS y equipos contra incendio",
      category: "Detalle 3D · Riesgo eléctrico y manejo de cargas",
      norm: "Caso 07 · NTC 1461",
      sizeLabel: "Recinto TI · 6.8 × 5.2 m",
      improvement: "Integra en 3D tres racks 42U con escalerilla aérea y climatización, la unidad UPS (> 28 kg) sobre carro metálico azul (control directo del Caso 07) y, fuera de la división en vidrio, el extintor CO₂ y el botiquín.",
      highlights: ["UPS sobre carro mecánico", "Extintor CO₂ riesgo eléctrico", "Botiquín señalizado", "Piso técnico antiestático"],
      camera: { pos: [4.7, 4.2, 6.0], target: [0.15, 1.05, -0.4] },
      altCamera: { pos: [0.0, 9.2, 0.2], target: [0.0, 0.5, 0.0] },
      labels3d: [
        { text: "Racks 42U estructurados", pos: [-1.0, 2.25, -1.25], tone: "blue" },
        { text: "UPS > 28 kg en carro (Caso 07)", pos: [-2.25, 1.38, 0.75], tone: "amber" },
        { text: "Extintor CO₂ (NTC 1461)", pos: [2.65, 1.65, -2.25], tone: "red" },
        { text: "Botiquín primeros auxilios", pos: [2.0, 1.65, -2.25], tone: "green" }
      ]
    },
    {
      id: "rutas-evacuacion-salidas",
      code: "04",
      file: "assets/models/04-rutas-evacuacion-salidas.glb",
      thumb: "assets/models/thumbs/04-rutas-evacuacion-salidas.jpg",
      title: "Pasillo central y salidas de emergencia A y B",
      category: "Perspectiva 3D · Evacuación y señalética",
      norm: "NTC 1461 · Plan de Emergencias",
      sizeLabel: "Corredor · 8.2 × 9.2 m",
      improvement: "Tramo arquitectónico 3D del corredor central despejado: franja verde NTC 1461 con flechas direccionales en relieve, señal luminosa superior, puertas acristaladas con barras antipánico y divisores de vidrio.",
      highlights: ["Franja verde con flechas 3D", "Barras antipánico dobles", "Señal luminosa superior", "Cero obstáculos locativos"],
      camera: { pos: [0.0, 1.95, 6.0], target: [0.0, 1.25, -3.5] },
      altCamera: { pos: [0.0, 11.5, 0.2], target: [0.0, 0.2, 0.0] },
      labels3d: [
        { text: "Señal luminosa NTC 1461", pos: [0.0, 2.85, -2.4], tone: "green" },
        { text: "Puertas con barra antipánico", pos: [0.0, 1.30, -4.35], tone: "green" },
        { text: "Franja de evacuación libre", pos: [0.0, 0.35, 1.2], tone: "green" },
        { text: "Puestos TI tras vidrio", pos: [-2.85, 1.35, 0.0], tone: "blue" }
      ]
    },
    {
      id: "punto-ecologico-raee",
      code: "05",
      file: "assets/models/05-punto-ecologico-raee.glb",
      thumb: "assets/models/thumbs/05-punto-ecologico-raee.jpg",
      title: "Punto ecológico, zona RAEE y punto de encuentro",
      category: "Gestión ambiental y seguridad exterior",
      norm: "Res. 2184/2019 · RAEE",
      sizeLabel: "Esquina · 8.6 × 6.8 m",
      improvement: "Modelado 3D de la zona ambiental y salida exterior: 3 contenedores en código de colores colombiano (blanco, negro y verde), gabinete metálico RAEE con periféricos obsoletos y terraza con punto de encuentro demarcado.",
      highlights: ["Código blanco / negro / verde", "Gabinete RAEE equipado", "Terraza y salida despejada", "Poste de punto de encuentro"],
      camera: { pos: [-5.8, 5.2, 6.8], target: [0.3, 0.9, 0.0] },
      altCamera: { pos: [0.0, 11.0, 0.2], target: [0.0, 0.2, 0.0] },
      labels3d: [
        { text: "Punto ecológico (3 colores)", pos: [2.65, 1.25, -2.25], tone: "green" },
        { text: "Gabinete acopio RAEE", pos: [1.0, 1.95, -2.25], tone: "amber" },
        { text: "Punto de encuentro exterior", pos: [-1.0, 1.95, 2.95], tone: "green" }
      ]
    },
    {
      id: "isometrica-completa",
      code: "06",
      file: "assets/models/06-isometrica-completa.glb",
      thumb: "assets/models/thumbs/06-isometrica-completa.jpg",
      title: "Vista isométrica arquitectónica completa",
      category: "Conjunto 3D exterior + interior · Diorama",
      norm: "NTC 1461 · SG-SST Integral",
      sizeLabel: "Plinto · 24.4 × 16.4 m",
      improvement: "Vista volumétrica 3/4 de todo el edificio SoftTech Solutions y su perímetro exterior: permite recorrer en 360° la relación entre oficinas, servidores, recorridos externos A/B y puntos de encuentro.",
      highlights: ["Recorrido orbital 360°", "Perímetro exterior señalizado", "Puntos de encuentro A y B", "Archivo .BLEND editable"],
      camera: { pos: [17.5, 14.5, 18.5], target: [0.0, 0.6, 0.5] },
      altCamera: { pos: [0.01, 25.5, 0.5], target: [0.0, 0.2, 0.4] },
      labels3d: [
        { text: "Puestos TI (20)", pos: [-4.0, 2.2, -3.5], tone: "blue" },
        { text: "Eje central de evacuación", pos: [0.0, 1.3, 0.0], tone: "green" },
        { text: "Cuarto de Servidores", pos: [6.4, 2.6, -4.1], tone: "blue" },
        { text: "Encuentro A (Oeste)", pos: [-10.5, 1.9, 5.6], tone: "green" },
        { text: "Encuentro B (Este)", pos: [10.5, 1.9, 5.6], tone: "green" }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     4. MATRIZ DE PELIGROS (IPER)
     ------------------------------------------------------------------------ */
  riskLevels: ["Alto", "Medio", "Bajo"],
  hazardColumns: ["Peligro", "Actividad", "Área", "Clasificación", "Nivel", "Control recomendado"],
  hazards: [
    ["Postura prolongada frente al computador", "Programación y desarrollo", "Desarrollo", "Biomecánico", "Alto", "Pausas activas, ajuste ergonómico de silla/monitor y alternancia postural."],
    ["Movimientos repetitivos de manos", "Digitación continua", "Desarrollo", "Biomecánico", "Medio", "Ejercicios de manos, pausas cada 2 h y periféricos ergonómicos."],
    ["Fatiga visual", "Uso prolongado de pantallas", "Desarrollo", "Físico", "Medio", "Regla 20-20-20, iluminación uniforme y brillo calibrado sin reflejos."],
    ["Estrés laboral", "Cumplimiento de entregas y sprints", "Desarrollo", "Psicosocial", "Alto", "Planificación realista, distribución de cargas y desconexión laboral."],
    ["Contacto con instalaciones eléctricas", "Revisión de racks y servidores", "Infraestructura", "Condiciones de seguridad", "Alto", "Mantenimiento preventivo, señalización y operación solo por personal autorizado."],
    ["Levantamiento manual de equipos pesados", "Traslado de UPS y servidores (> 28 kg)", "Infraestructura", "Biomecánico", "Alto", "Uso obligatorio de carro mecánico, procedimiento seguro y trabajo entre dos personas (Caso 07)."],
    ["Sobrecarga de trabajo", "Atención de solicitudes y tickets", "Soporte técnico", "Psicosocial", "Medio", "Priorización de cola de tickets, SLA claros y respaldo entre analistas."],
    ["Caídas al mismo nivel", "Desplazamiento por oficina", "Administrativa", "Condiciones de seguridad", "Medio", "Pasillos de evacuación libres, canaletas de cableado y orden locativo."],
    ["Ruido ambiental", "Trabajo en oficina compartida", "Soporte técnico", "Físico", "Bajo", "Control acústico, diademas con cancelación y zonas de concentración."],
    ["Iluminación inadecuada", "Gestión documental y pantallas", "Administrativa", "Físico", "Medio", "Luz natural controlada con persianas, luminarias LED uniformes y orientación lateral."]
  ],

  /* ------------------------------------------------------------------------
     4B. GALERÍA INTERACTIVA DE 20 PELIGROS (ANTES / DESPUÉS)
     ------------------------------------------------------------------------ */
  galleryCases: [
    {
      id: 1,
      code: "01",
      title: "Postura prolongada",
      area: "Desarrollo",
      category: "Biomecánico",
      level: "Alto",
      beforeImg: "assets/gallery/caso-01-antes.svg",
      afterImg: "assets/gallery/caso-01-despues.svg",
      beforeDesc: "Espalda encorvada, cuello adelantado y pies sin apoyo durante jornadas continuas frente al computador.",
      afterDesc: "Silla regulada con apoyo lumbar firme, espalda recta a 90°, monitor a altura ocular y pies apoyados en reposapiés.",
      relevance: "Previene lumbalgias, cervicalgias y fatiga muscular crónica en equipos de programación."
    },
    {
      id: 2,
      code: "02",
      title: "Fatiga visual",
      area: "Desarrollo",
      category: "Físico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-02-antes.svg",
      afterImg: "assets/gallery/caso-02-despues.svg",
      beforeDesc: "Pantalla con brillo excesivo y alto deslumbramiento durante horas continuas de lectura de código.",
      afterDesc: "Brillo y contraste calibrados con iluminación equilibrada y aplicación sistemática de la regla 20-20-20.",
      relevance: "Reduce el síndrome visual informático: sequedad ocular, ardor, visión borrosa y cefaleas."
    },
    {
      id: 3,
      code: "03",
      title: "Movimientos repetitivos",
      area: "Desarrollo",
      category: "Biomecánico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-03-antes.svg",
      afterImg: "assets/gallery/caso-03-despues.svg",
      beforeDesc: "Muñecas flexionadas y desviadas lateralmente durante la digitación continua y uso prolongado del ratón.",
      afterDesc: "Muñecas alineadas en posición neutra, apoyo ergonómico, periféricos próximos y pausas activas de manos.",
      relevance: "Disminuye el riesgo de tendinitis y síndrome del túnel carpiano por microtraumas repetitivos."
    },
    {
      id: 4,
      code: "04",
      title: "Estrés laboral",
      area: "Desarrollo",
      category: "Psicosocial",
      level: "Alto",
      beforeImg: "assets/gallery/caso-04-antes.svg",
      afterImg: "assets/gallery/caso-04-despues.svg",
      beforeDesc: "Múltiples entregas urgentes simultáneas y cambios de última hora sin priorización clara.",
      afterDesc: "Tablero de prioridades visible (Kanban), estimaciones realistas y distribución equilibrada de sprints.",
      relevance: "Protege la salud mental, evita el agotamiento (burnout) y reduce errores técnicos en producción."
    },
    {
      id: 5,
      code: "05",
      title: "Cableado desorganizado",
      area: "Infraestructura",
      category: "Condiciones de seguridad",
      level: "Medio",
      beforeImg: "assets/gallery/caso-05-antes.svg",
      afterImg: "assets/gallery/caso-05-despues.svg",
      beforeDesc: "Cables de energía y red sueltos atravesando las zonas de circulación entre puestos y racks.",
      afterDesc: "Cables recogidos en bandeja inferior y canaleta fija perimetral dejando el paso completamente libre.",
      relevance: "Elimina tropiezos, caídas al mismo nivel y desconexiones accidentales de equipos críticos."
    },
    {
      id: 6,
      code: "06",
      title: "Iluminación inadecuada",
      area: "Administrativa",
      category: "Físico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-06-antes.svg",
      afterImg: "assets/gallery/caso-06-despues.svg",
      beforeDesc: "Zona de trabajo en penumbra combinada con una fuente puntual mal ubicada que genera reflejos.",
      afterDesc: "Iluminación LED difusa y uniforme en toda el área de trabajo sin contrastes bruscos sobre la pantalla.",
      relevance: "Evita sobreesfuerzo visual, posturas forzadas para esquivar reflejos y cansancio prematuro."
    },
    {
      id: 7,
      code: "07",
      title: "Sobrecarga laboral",
      area: "Soporte técnico",
      category: "Psicosocial",
      level: "Medio",
      beforeImg: "assets/gallery/caso-07-antes.svg",
      afterImg: "assets/gallery/caso-07-despues.svg",
      beforeDesc: "Acumulación de solicitudes y tickets vencidos sin asignación ni clasificación por criticidad.",
      afterDesc: "Cola priorizada por niveles SLA con distribución equilibrada entre analistas N1 y N2.",
      relevance: "Controla la presión psicológica en mesa de ayuda y mantiene tiempos de respuesta sostenibles."
    },
    {
      id: 8,
      code: "08",
      title: "Riesgo eléctrico",
      area: "Infraestructura",
      category: "Condiciones de seguridad",
      level: "Alto",
      beforeImg: "assets/gallery/caso-08-antes.svg",
      afterImg: "assets/gallery/caso-08-despues.svg",
      beforeDesc: "Multitoma sobrecargada con múltiples adaptadores y cableado deteriorado con riesgo de cortocircuito.",
      afterDesc: "Equipo aislado, circuitos regulados con protección y mantenimiento validado por personal autorizado.",
      relevance: "Previene choques eléctricos, quemaduras e incendios en áreas con alta densidad de equipos TI."
    },
    {
      id: 9,
      code: "09",
      title: "Desorden en el puesto",
      area: "Administrativa",
      category: "Condiciones de seguridad",
      level: "Bajo",
      beforeImg: "assets/gallery/caso-09-antes.svg",
      afterImg: "assets/gallery/caso-09-despues.svg",
      beforeDesc: "Documentos apilados, tazas abiertas cerca del teclado y accesorios ocupando el área útil del escritorio.",
      afterDesc: "Superficie despejada solo con herramientas necesarias, organizador vertical y recipiente cerrado.",
      relevance: "Reduce derrames sobre equipos energizados, mejora la ergonomía del puesto y agiliza la limpieza."
    },
    {
      id: 10,
      code: "10",
      title: "Ruido ambiental",
      area: "Soporte técnico",
      category: "Físico",
      level: "Bajo",
      beforeImg: "assets/gallery/caso-10-antes.svg",
      afterImg: "assets/gallery/caso-10-despues.svg",
      beforeDesc: "Conversaciones simultáneas y llamadas en zona abierta superando niveles confortables para concentrarse.",
      afterDesc: "Paneles fonoabsorbentes, diademas con cancelación de ruido y espacios delimitados de foco.",
      relevance: "Disminuye la fatiga cognitiva, irritabilidad y errores durante tareas analíticas complejas."
    },
    {
      id: 11,
      code: "11",
      title: "Altura de pantalla",
      area: "Desarrollo",
      category: "Biomecánico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-11-antes.svg",
      afterImg: "assets/gallery/caso-11-despues.svg",
      beforeDesc: "Portátil usado directamente sobre el escritorio, obligando a inclinar el cuello unos 30° hacia abajo.",
      afterDesc: "Monitor elevado sobre soporte o brazo articulado con el borde superior alineado a la altura visual.",
      relevance: "Evita sobrecarga en vértebras cervicales, rigidez de cuello y dolores de cabeza tensionales."
    },
    {
      id: 12,
      code: "12",
      title: "Silla inadecuada",
      area: "Administrativa",
      category: "Biomecánico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-12-antes.svg",
      afterImg: "assets/gallery/caso-12-despues.svg",
      beforeDesc: "Asiento rígido sin ajuste de altura, sin apoyabrazos ni soporte para la curvatura lumbar.",
      afterDesc: "Silla ergonómica graduable con respaldo transpirable, soporte lumbar, apoyabrazos y base de 5 ruedas.",
      relevance: "Es la base del confort postural en jornadas de 8 horas y previene lesiones discales a mediano plazo."
    },
    {
      id: 13,
      code: "13",
      title: "Espacio reducido",
      area: "Soporte técnico",
      category: "Locativo",
      level: "Medio",
      beforeImg: "assets/gallery/caso-13-antes.svg",
      afterImg: "assets/gallery/caso-13-despues.svg",
      beforeDesc: "Mobiliario y equipos apilados reducen los pasillos y dificultan el desplazamiento entre estaciones.",
      afterDesc: "Distribución modular ordenada con corredores de circulación amplios (> 1.20 m) y accesos despejados.",
      relevance: "Previene golpes contra mobiliario, facilita el traslado con ayudas mecánicas y agiliza evacuaciones."
    },
    {
      id: 14,
      code: "14",
      title: "Reflejos en pantalla",
      area: "Desarrollo",
      category: "Físico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-14-antes.svg",
      afterImg: "assets/gallery/caso-14-despues.svg",
      beforeDesc: "Luz solar directa desde la ventana impactando la pantalla y reduciendo la legibilidad del texto.",
      afterDesc: "Persianas regulables ajustadas y monitor orientado perpendicularmente a la entrada de luz natural.",
      relevance: "Previene fatiga ocular y posturas compensatorias de cuello para evitar el encandilamiento."
    },
    {
      id: 15,
      code: "15",
      title: "Pausas insuficientes",
      area: "Desarrollo",
      category: "Biomecánico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-15-antes.svg",
      afterImg: "assets/gallery/caso-15-despues.svg",
      beforeDesc: "Bloques de más de 4 horas sin levantarse ni realizar movilidad articular o descanso ocular.",
      afterDesc: "Pausas activas breves programadas cada bloque de trabajo con estiramientos suaves y cambio postural.",
      relevance: "Mejora la circulación periférica, reduce tensión muscular acumulada y sostiene la productividad."
    },
    {
      id: 16,
      code: "16",
      title: "Pasillos obstruidos",
      area: "Administrativa",
      category: "Locativo",
      level: "Medio",
      beforeImg: "assets/gallery/caso-16-antes.svg",
      afterImg: "assets/gallery/caso-16-despues.svg",
      beforeDesc: "Cajas de suministros y equipos bloqueando parcialmente la ruta de evacuación señalizada.",
      afterDesc: "Obstáculos retirados a bodega y eje verde NTC 1461 despejado de forma permanente hasta la salida.",
      relevance: "Garantiza una evacuación rápida y sin tropiezos ante sismos, incendios u otras emergencias."
    },
    {
      id: 17,
      code: "17",
      title: "Periféricos mal ubicados",
      area: "Desarrollo",
      category: "Biomecánico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-17-antes.svg",
      afterImg: "assets/gallery/caso-17-despues.svg",
      beforeDesc: "Teclado y ratón colocados demasiado lejos del borde, obligando a extender continuamente brazos y hombros.",
      afterDesc: "Periféricos acercados al cuerpo manteniendo codos a 90°, antebrazos apoyados y hombros relajados.",
      relevance: "Evita sobrecarga en trapecios, manguito rotador y fatiga en antebrazos durante la digitación."
    },
    {
      id: 18,
      code: "18",
      title: "Manipulación de equipos",
      area: "Infraestructura",
      category: "Seguridad / biomecánico",
      level: "Alto",
      beforeImg: "assets/gallery/caso-18-antes.svg",
      afterImg: "assets/gallery/caso-18-despues.svg",
      beforeDesc: "Un trabajador flexiona la espalda para levantar solo una UPS pesada (> 28 kg) desde el suelo.",
      afterDesc: "Traslado planificado usando carro metálico de apoyo mecánico con espalda erguida y procedimiento seguro.",
      relevance: "Previene lumbalgias agudas y hernias discales, lección principal del Caso 07 de SoftTech Solutions."
    },
    {
      id: 19,
      code: "19",
      title: "Distribución de tareas",
      area: "Soporte técnico",
      category: "Psicosocial",
      level: "Medio",
      beforeImg: "assets/gallery/caso-19-antes.svg",
      afterImg: "assets/gallery/caso-19-despues.svg",
      beforeDesc: "Responsabilidades críticas concentradas en una sola persona mientras el resto del equipo carece de visibilidad.",
      afterDesc: "Cargas balanceadas entre los integrantes del área con asignaciones claras y respaldo mutuo.",
      relevance: "Previene inequidad laboral, desgaste emocional y cuellos de botella operativos."
    },
    {
      id: 20,
      code: "20",
      title: "Condiciones del escritorio",
      area: "Administrativa",
      category: "Biomecánico",
      level: "Medio",
      beforeImg: "assets/gallery/caso-20-antes.svg",
      afterImg: "assets/gallery/caso-20-despues.svg",
      beforeDesc: "Cajas, torre y archivadores bajo la mesa impiden acercar la silla y restringen el movimiento de piernas.",
      afterDesc: "Espacio inferior despejado con cajonera lateral externa y reposapiés para alternar postura libremente.",
      relevance: "Permite acercarse correctamente al teclado sin encorvar el tronco y favorece el retorno venoso."
    }
  ],

  /* ------------------------------------------------------------------------
     5. PAUSAS ACTIVAS
     ------------------------------------------------------------------------ */
  activePauses: [
    {
      name: "Manos y muñecas",
      icon: "hand",
      tone: "blue",
      duration: "2–3 min",
      steps: [
        "Abre y cierra las manos lentamente manteniendo los dedos extendidos.",
        "Estira suavemente cada dedo hacia atrás sin generar dolor.",
        "Realiza círculos amplios y suaves con ambas muñecas en ambos sentidos.",
        "Sacude ligeramente las manos y relaja los antebrazos y hombros."
      ]
    },
    {
      name: "Cuello y hombros",
      icon: "activity",
      tone: "green",
      duration: "2–3 min",
      steps: [
        "Eleva los hombros hacia las orejas durante 4 segundos y suéltalos despacio.",
        "Realiza rotaciones suaves de hombros hacia atrás para abrir el pecho.",
        "Inclina la cabeza suavemente hacia un lado y luego al otro sin forzar."
      ]
    },
    {
      name: "Tronco y espalda",
      icon: "person",
      tone: "purple",
      duration: "3–4 min",
      steps: [
        "Ponte de pie con los pies separados al ancho de los hombros.",
        "Entrelaza los dedos y extiende los brazos hacia arriba respirando profundo.",
        "Rota suavemente el tronco a derecha e izquierda y camina unos pasos."
      ]
    },
    {
      name: "Descanso visual",
      icon: "eye",
      tone: "amber",
      duration: "20 s",
      steps: [
        "Aparta la vista de todos los monitores y dispositivos.",
        "Enfoca durante 20 segundos un punto lejano ubicado a unos 6 metros.",
        "Parpadea suavemente varias veces para lubricar los ojos antes de retomar."
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     6. PUESTO DE TRABAJO IDEAL
     ------------------------------------------------------------------------ */
  workstationItems: [
    ["Silla ergonómica", "Usa una silla con altura regulable, soporte lumbar firme y base estable de cinco ruedas. Apoya completamente los pies en el suelo o en un reposapiés."],
    ["Pantalla y monitor", "Ubica la pantalla frente a ti a una distancia de 50 a 70 cm, con el borde superior a la altura de los ojos para mantener el cuello neutro."],
    ["Teclado y ratón", "Acerca ambos periféricos al cuerpo para mantener los codos cercanos al torso, hombros relajados y muñecas en línea recta."],
    ["Escritorio", "Reserva una superficie despejada para trabajar y deja espacio libre bajo la mesa para mover las piernas y alternar la postura."],
    ["Iluminación", "Prioriza luz uniforme de incidencia lateral. Controla entradas de sol con persianas y evita reflejos directos en los monitores."],
    ["Gestión de cables", "Utiliza bandejas inferiores o canaletas para que ningún cable quede tenso ni cruce las rutas de circulación o evacuación."],
    ["Ambiente y orden", "Mantén ventilación confortable, limpieza de superficies compartidas (riesgo biológico) y un nivel acústico adecuado para la concentración."]
  ],

  /* ------------------------------------------------------------------------
     7. GLOSARIO SST (30 términos completos desde ACT 2 SST (1).pdf)
     ------------------------------------------------------------------------ */
  glossaryTerms: [
    ["Peligro", "Fuente, situación o acto con capacidad de causar daño a las personas, equipos o al entorno de trabajo.", "Un cable de energía atravesado en el paso entre los puestos de programación puede provocar tropiezos y caídas."],
    ["Riesgo", "Combinación de la probabilidad de que ocurra un evento peligroso y la gravedad de sus posibles consecuencias.", "Trabajar muchas horas en una silla sin ajuste lumbar aumenta el riesgo de lumbalgia si no se corrige."],
    ["Accidente de trabajo", "Suceso repentino que ocurre por causa o con ocasión del trabajo y que produce una lesión, perturbación funcional o psiquiátrica, invalidez o muerte.", "Un técnico se lesiona la espalda al levantar una UPS de más de 28 kg sin ayuda mecánica (Caso 07)."],
    ["Enfermedad laboral", "Enfermedad contraída como resultado de la exposición a factores de riesgo propios de la actividad laboral o del ambiente de trabajo.", "Lesión musculoesquelética en muñecas desarrollada por digitación repetitiva prolongada sin pausas ni ergonomía."],
    ["Incidente de trabajo", "Suceso relacionado con el trabajo que pudo causar un accidente, aunque no produjo lesión ni daño en esa ocasión.", "Un colaborador tropieza con un cable suelto en el pasillo, logra sostenerse y reporta el hallazgo para corregirlo."],
    ["Acto inseguro o subestándar", "Acción de una persona que se aparta de una forma segura de realizar una tarea y puede generar un accidente.", "Conectar múltiples equipos a una multitoma sobrecargada en lugar de solicitar una toma regulada."],
    ["Condición insegura o subestándar", "Estado del lugar, equipo o instalación que puede causar un accidente o afectar la salud.", "Cables sin organizar y salida parcialmente obstruida en la sala de servidores."],
    ["Identificación de peligros", "Proceso de reconocer qué puede causar daño, dónde puede presentarse y quiénes pueden estar expuestos.", "Inspección de puestos de programación que detecta reflejos en pantalla, sillas sin ajuste y cables en zonas de paso."],
    ["Evaluación y valoración de riesgos", "Proceso para estimar el nivel de riesgo teniendo en cuenta la probabilidad y las consecuencias, y decidir qué controles se necesitan.", "Priorizar la revisión eléctrica del cuarto de servidores tras valorar su riesgo como alto."],
    ["Matriz de peligros y riesgos (IPER)", "Herramienta que registra los peligros identificados, las personas expuestas, la valoración del riesgo y las medidas de intervención.", "SoftTech Solutions registra el riesgo biomecánico de los 12 puestos de desarrollo y define ajustes y pausas activas."],
    ["Seguridad y Salud en el Trabajo (SST)", "Disciplina que busca prevenir lesiones y enfermedades relacionadas con el trabajo y promover condiciones laborales seguras y saludables.", "Establecer normas de uso de equipos, pausas activas y revisiones periódicas de las áreas TI."],
    ["Sistema de Gestión de SST (SG-SST)", "Proceso organizado y continuo (PHVA) para planear, aplicar, evaluar y mejorar acciones de prevención y protección en el trabajo.", "Definir responsable del SG-SST, capacitar a los 25 trabajadores, investigar incidentes y revisar resultados."],
    ["COPASST", "Comité Paritario de Seguridad y Salud en el Trabajo que apoya la promoción y vigilancia de las actividades de SST.", "Representantes de empleador y trabajadores acompañan la inspección mensual de iluminación, sillas y cableado."],
    ["Comité de Convivencia Laboral", "Instancia encargada de promover relaciones laborales respetuosas y prevenir y atender situaciones de acoso laboral.", "Atiende de forma confidencial reportes por trato irrespetuoso o sobrecargas injustificadas en reuniones de equipo."],
    ["Riesgo biomecánico", "Posibilidad de sufrir daños por posturas prolongadas, movimientos repetitivos, esfuerzos o manipulación manual de cargas.", "Desarrolladora encorvada frente al portátil por varias horas; se ajusta altura del monitor y se programan pausas."],
    ["Ergonomía", "Disciplina que adapta el trabajo, los equipos y el entorno a las capacidades y necesidades físicas y mentales de las personas.", "Regular la altura de la silla, apoyabrazos y doble monitor para trabajar sin forzar cuello ni hombros."],
    ["Ergonomía cognitiva", "Área de la ergonomía que estudia atención, memoria y toma de decisiones en relación con el diseño de sistemas y trabajo.", "Reorganizar el tablero de alertas de soporte técnico para reducir la sobrecarga informativa."],
    ["Pausa activa", "Descanso breve acompañado de movimientos suaves o ejercicios que ayudan a cambiar de postura y reducir fatiga.", "Estiramientos de manos, muñecas y cuello tras bloques continuos de programación."],
    ["Riesgo psicosocial", "Condiciones de organización, contenido del trabajo y relaciones laborales que pueden afectar la salud mental y física.", "Cambios constantes de última hora y plazos imposibles; se revisan estimaciones y distribución de sprints."],
    ["Estrés laboral", "Respuesta física y mental que aparece cuando las exigencias del trabajo superan los recursos o capacidades de la persona.", "Redistribuir incidencias críticas en soporte y definir prioridades claras para evitar agotamiento."],
    ["Síndrome visual informático", "Conjunto de molestias oculares asociadas al uso prolongado de pantallas: cansancio, sequedad o visión borrosa.", "Diseñadora UX con fatiga ocular; se corrigen reflejos, distancia de pantalla y pausas 20-20-20."],
    ["Síndrome del túnel carpiano", "Afección causada por la compresión del nervio mediano en la muñeca, produciendo hormigueo, dolor o debilidad en la mano.", "Hormigueo frecuente en dedos al digitar; requiere evaluación médica ocupacional y ajuste ergonómico."],
    ["Riesgo eléctrico", "Posibilidad de lesión por contacto directo o indirecto con energía eléctrica o por fallas en instalaciones y equipos.", "Aislar inmediatamente un cable deteriorado en el rack de servidores y escalarlo a mantenimiento autorizado."],
    ["Riesgo locativo", "Posibilidad de accidente por condiciones físicas de las instalaciones, como pisos, escaleras, pasillos y distribución del espacio.", "Retirar cajas de equipos de los pasillos para mantener despejadas las rutas de evacuación."],
    ["Elementos de Protección Personal (EPP)", "Equipos o dispositivos que protegen al trabajador frente a riesgos residuales cuando los controles previos no son suficientes.", "Uso de guantes dieléctricos o calzado de seguridad definidos en el procedimiento de mantenimiento eléctrico."],
    ["Jerarquía de controles", "Orden de preferencia para intervenir riesgos: eliminación, sustitución, controles de ingeniería, controles administrativos y EPP.", "Antes de depender de tapones auditivos, evaluar aislar o reemplazar equipos ruidosos en infraestructura."],
    ["Plan de emergencias", "Conjunto de procedimientos, recursos y responsabilidades para prevenir, prepararse y responder ante emergencias.", "Rutas de evacuación A y B, extintor CO₂, botiquín y puntos de encuentro exteriores ante sismo o incendio."],
    ["Señalización de seguridad", "Señales visuales normalizadas (NTC 1461) que advierten peligros, prohibiciones, obligaciones, rutas o equipos de emergencia.", "Señal de riesgo eléctrico en sala de servidores y pictogramas verdes hacia salidas A y B."],
    ["Inspección de seguridad", "Revisión planificada de lugares, equipos y condiciones de trabajo para detectar peligros y corregirlos oportunamente.", "Inspección mensual documentada de puestos, multitomas, extintor CO₂ y orden del cuarto de servidores."],
    ["Teletrabajo seguro", "Organización del trabajo a distancia con condiciones ergonómicas, tecnológicas y preventivas adecuadas.", "Orientación y lista de chequeo ergonómica para los 3 colaboradores en teletrabajo y 7 en modalidad híbrida."]
  ],

  /* ------------------------------------------------------------------------
     8. MARCO LEGAL (Síntesis de ACT 3 SST (1).pdf)
     ------------------------------------------------------------------------ */
  legalFramework: [
    {
      code: "Ley 100 de 1993",
      tone: "blue",
      title: "Sistema de Seguridad Social Integral",
      summary: "Estructura la protección en Pensiones, Salud, Riesgos Laborales y Servicios Sociales Complementarios para todos los trabajadores presenciales y remotos."
    },
    {
      code: "Ley 1562 de 2012",
      tone: "green",
      title: "Sistema General de Riesgos Laborales",
      summary: "Actualiza el concepto de SST, accidente de trabajo (incluido trabajo en casa), enfermedad laboral y afiliación obligatoria a la ARL."
    },
    {
      code: "Resolución 0312 de 2019",
      tone: "purple",
      title: "Estándares Mínimos del SG-SST",
      summary: "Define los requisitos según tamaño y riesgo. SoftTech (25 trabajadores) aplica al grupo de 11 a 50 trabajadores (Art. 9 y 10 para riesgos I, II y III)."
    },
    {
      code: "Resolución 1401 de 2007",
      tone: "amber",
      title: "Investigación de Incidentes y Accidentes",
      summary: "Reglamenta la metodología, equipo investigador (jefe, COPASST y responsable SG-SST) e informe de causas y acciones correctivas, como en el Caso 07."
    },
    {
      code: "Resolución 2013 de 1986",
      tone: "blue",
      title: "Organización del COPASST",
      summary: "Regula la conformación paritaria, elección libre de representantes de trabajadores y reuniones mensuales obligatorias en horario laboral."
    },
    {
      code: "Resolución 3461 de 2025",
      tone: "purple",
      title: "Comité de Convivencia Laboral",
      summary: "Establece lineamientos vigentes para prevenir y atender el acoso laboral, derogando las Resoluciones 652 y 1356 de 2012."
    },
    {
      code: "Ley 1010 de 2006",
      tone: "amber",
      title: "Prevención del Acoso Laboral",
      summary: "Tipifica seis modalidades: maltrato, persecución, discriminación, entorpecimiento, inequidad y desprotección laboral."
    },
    {
      code: "Decreto 1477 de 2014",
      tone: "green",
      title: "Tabla de Enfermedades Laborales",
      summary: "Identifica enfermedades derivadas de la exposición ocupacional (como trastornos musculoesqueléticos en TI) y permite demostrar relación causal."
    }
  ],

  sstAcronyms: [
    ["EPS", "Entidad Promotora de Salud"],
    ["ARL", "Administradora de Riesgos Laborales"],
    ["IPS", "Institución Prestadora de Servicios de Salud"],
    ["PBS", "Plan de Beneficios en Salud"],
    ["ADRES", "Administradora de Recursos del SGSSS"],
    ["AFP", "Administradora de Fondos de Pensiones"]
  ],

  projectDocuments: [
    {
      file: "ACT 1 SST (1).pdf",
      tag: "Actividad 1",
      title: "Caracterización de SoftTech Solutions y diagnóstico de peligros",
      desc: "Perfil de empresa TI (25 trabajadores), peligros laborales e impactos ambientales (RAEE y energía)."
    },
    {
      file: "ACT 2 SST (1).pdf",
      tag: "Actividad 2",
      title: "Glosario de 30 términos SST orientados al desarrollo de software",
      desc: "Definiciones normativas acompañadas de ejemplos reales aplicados a SoftTech Solutions."
    },
    {
      file: "ACT 3 SST (1).pdf",
      tag: "Actividad 3",
      title: "Taller sobre Legislación Básica de Seguridad y Salud en el Trabajo",
      desc: "Ley 100/93, Ley 1562/12, COPASST, Comité de Convivencia, Res. 1401/07 y Res. 0312/19."
    }
  ],

  /* ------------------------------------------------------------------------
     9. LISTA DE CHEQUEO QA (Autoevaluación interactiva)
     ------------------------------------------------------------------------ */
  qaGroups: [
    {
      title: "Ergonomía física",
      items: [
        "La silla tiene altura ajustable y soporte lumbar.",
        "Los pies están apoyados en piso o reposapiés.",
        "La pantalla está frente al usuario y a altura cómoda.",
        "El teclado y el ratón están cerca del cuerpo.",
        "Las muñecas se mantienen en posición neutra.",
        "El escritorio ofrece espacio suficiente.",
        "Se alterna la postura y se realizan pausas activas."
      ]
    },
    {
      title: "Ergonomía visual y ambiental",
      items: [
        "La iluminación es suficiente y no produce reflejos.",
        "El brillo y el contraste están ajustados.",
        "Se aplica la regla 20-20-20 durante la jornada.",
        "La ventilación permite trabajar cómodamente.",
        "El ruido no interfiere constantemente con la concentración."
      ]
    },
    {
      title: "Ergonomía cognitiva y psicosocial",
      items: [
        "Las tareas y prioridades están claramente definidas.",
        "La carga de trabajo se distribuye razonablemente.",
        "Los tiempos de entrega son realistas.",
        "Se cuenta con pausas y desconexión razonables.",
        "Existe comunicación respetuosa y apoyo para resolver bloqueos.",
        "Las interrupciones se gestionan para proteger la concentración.",
        "Se conoce cómo reportar sobrecarga o malestar laboral."
      ]
    },
    {
      title: "Seguridad y organización",
      items: [
        "Los cables están organizados y fuera del paso.",
        "Los pasillos y salidas permanecen despejados.",
        "Los equipos y conexiones eléctricas están en buen estado.",
        "El puesto se mantiene limpio y ordenado.",
        "Los equipos pesados (como UPS) se manipulan con ayuda mecánica.",
        "Las señales y elementos de emergencia están visibles."
      ]
    }
  ]
};
