export type Language = "es" | "en";

export type ProjectId = "cobrewash" | "cado" | "nuamtax" | "acg";

export type ArchitectureNode = {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "core" | "data";
};

export type ProjectCaseStudy = {
  id: ProjectId;
  index: string;
  org: string;
  teamRole: string;
  name: string;
  tagline: string;
  year: string;
  status: string;
  flagship?: boolean;
  flagshipBadge?: string;
  category: string;
  image: string;
  liveUrl: string;
  repoUrl: string;
  liveLabel: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  domains: ("web" | "data" | "multiplatform" | "qa")[];
  blueprint: {
    nodes: ArchitectureNode[];
    flowNote: string;
  };
};

export type StackDomain = {
  id: "web" | "data" | "multiplatform" | "qa";
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  technologies: string[];
  relatedProjects: ProjectId[];
};

export type TrajectoryNode = {
  year: string;
  phase: string;
  title: string;
  org: string;
  description: string;
  current?: boolean;
};

export type PortfolioDictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    work: string;
    architecture: string;
    trajectory: string;
    contact: string;
    cta: string;
    cmdHint: string;
  };
  intro: {
    label: string;
    skip: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    sectionsGroup: string;
    projectsGroup: string;
    actionsGroup: string;
    toggleLang: string;
    openGithub: string;
    openCobretech: string;
    hint: string;
  };
  hero: {
    location: string;
    status: string;
    eyebrow: string;
    firstName: string;
    lastName: string;
    role: string;
    positioning: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollHint: string;
    liveCountLabel: string;
    liveCountValue: string;
    flagshipLabel: string;
    flagshipValue: string;
    interactiveHint: string;
  };
  manifesto: {
    eyebrow: string;
    headline: string;
    lead: string;
    ribbonText: string;
    pillars: {
      index: string;
      title: string;
      description: string;
      metricTag: string;
    }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inspectLabel: string;
    visitLabel: string;
    repoLabel: string;
    problemLabel: string;
    solutionLabel: string;
    deliverablesLabel: string;
    teamRoleLabel: string;
    stackLabel: string;
    closeLabel: string;
    expandImageLabel: string;
    tabPreview: string;
    tabBlueprint: string;
    activeStageLabel: string;
    items: ProjectCaseStudy[];
  };
  architecture: {
    eyebrow: string;
    title: string;
    subtitle: string;
    appliedInLabel: string;
    graphTitle: string;
    layersLabel: string;
    systemsLabel: string;
    domains: StackDomain[];
  };
  trajectory: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    nodes: TrajectoryNode[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    privacyNote: string;
    tracks: {
      title: string;
      description: string;
    }[];
    profilesLabel: string;
    form: {
      topicLabel: string;
      topics: string[];
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitIdle: string;
      submitLoading: string;
      successTitle: string;
      successBody: string;
      errorFallback: string;
      resetButton: string;
    };
  };
  footer: {
    statement: string;
    builtWith: string;
    backToTop: string;
    rights: string;
  };
};

export const SOCIAL_LINKS = {
  github: "https://github.com/RyuDakai",
  cobretech: "https://github.com/CobreTech",
  novacore: "https://github.com/NovaCore-TI",
} as const;

export const PORTFOLIO_DATA: Record<Language, PortfolioDictionary> = {
  es: {
    meta: {
      title: "Benjamín Morales (@RyuDakai) — Ingeniería en Informática & Desarrollo Full-Stack",
      description:
        "Portafolio de Benjamín Morales, Ingeniero en Informática en proceso de titulación y Co-Founder en CobreTech. Proyecto de título CobreWash, cadocalama.cl, NuamTax y ACG.",
    },
    nav: {
      work: "Proyectos",
      architecture: "Arquitectura",
      trajectory: "Trayectoria",
      contact: "Contacto",
      cta: "Hablemos",
      cmdHint: "Buscar",
    },
    intro: {
      label: "BENJAMÍN MORALES // CALAMA, CL",
      skip: "Saltar",
    },
    commandPalette: {
      placeholder: "Escribe un proyecto, sección o acción…",
      empty: "Sin coincidencias para esa búsqueda.",
      sectionsGroup: "Navegación",
      projectsGroup: "Casos de Estudio",
      actionsGroup: "Acciones rápidas",
      toggleLang: "Cambiar idioma (ES / EN)",
      openGithub: "Abrir GitHub personal (@RyuDakai)",
      openCobretech: "Abrir organización CobreTech",
      hint: "ESC para cerrar · ENTER para ejecutar",
    },
    hero: {
      location: "22°27′S 68°55′W · CALAMA, CHILE",
      status: "INGENIERÍA EN INFORMÁTICA · EN PROCESO DE TITULACIÓN",
      eyebrow: "CO-FOUNDER EN COBRETECH · @RYUDAKAI",
      firstName: "BENJAMÍN",
      lastName: "MORALES",
      role: "Desarrollo Full-Stack · Arquitectura Web & Multiplataforma",
      positioning:
        "Diseño y desarrollo software real junto a equipos de ingeniería: intranets operacionales con QR, ecosistemas Web + Móvil KMP, plataformas clínicas en producción y procesamiento masivo de datos.",
      ctaPrimary: "Explorar casos de estudio",
      ctaSecondary: "Iniciar conversación",
      scrollHint: "Desliza o haz clic en el campo 3D",
      liveCountLabel: "PROYECTO DE TÍTULO",
      liveCountValue: "COBREWASH · WEB + KMP",
      flagshipLabel: "ECOSISTEMA VERIFICABLE",
      flagshipValue: "04 SISTEMAS · COBRETECH · NOVACORE-TI",
      interactiveHint: "CLIC EN EL FONDO 3D PARA PULSO TOPOGRÁFICO",
    },
    manifesto: {
      eyebrow: "ENFOQUE DE INGENIERÍA",
      headline: "Código claro, diseño con intención y sistemas que responden en producción.",
      lead: "No mostramos demos vacías: cada sistema nació en equipo a partir de un problema operativo real, con usuarios reales y restricciones concretas de negocio.",
      ribbonText: "INGENIERÍA · ARQUITECTURA · PRODUCCIÓN · COBRETECH · CALAMA · ",
      pillars: [
        {
          index: "01",
          title: "Proyecto de título y producción real",
          description:
            "Co-desarrollamos CobreWash (Proyecto de Título junto al equipo de CobreTech para Lavandería El Cobre), además de colaborar en cadocalama.cl, NuamTax y ACG Desktop.",
          metricTag: "4 SISTEMAS EN EQUIPO",
        },
        {
          index: "02",
          title: "Full-Stack Web, Móvil y Escritorio",
          description:
            "Domino el ciclo completo: interfaces modernas en Next.js 16 y React 19, esquemas relacionales en PostgreSQL y clientes en Kotlin Multiplatform y Flutter.",
          metricTag: "WEB · KMP · WINDOWS",
        },
        {
          index: "03",
          title: "Validación de datos y concurrencia",
          description:
            "Carga masiva probada con más de 5,000 registros CSV en NuamTax, pruebas de concurrencia de reservas en PGlite y suites tipadas con Vitest.",
          metricTag: "5,000+ REGISTROS · QA",
        },
      ],
    },
    projects: {
      eyebrow: "CASOS DE ESTUDIO SELECCIONADOS",
      title: "Sistemas construidos",
      subtitle:
        "Comenzando por CobreWash (nuestro Proyecto de Título en CobreTech), recorre cuatro sistemas reales desarrollados en equipo con su vista en producción y diagrama de arquitectura.",
      inspectLabel: "Inspeccionar arquitectura",
      visitLabel: "Abrir en producción",
      repoLabel: "Ver código en GitHub",
      problemLabel: "Desafío operativo",
      solutionLabel: "Arquitectura implementada",
      deliverablesLabel: "Entregables verificables",
      teamRoleLabel: "Equipo & rol",
      stackLabel: "Stack principal",
      closeLabel: "Cerrar panel",
      expandImageLabel: "Ampliar captura",
      tabPreview: "Vista Real",
      tabBlueprint: "Diagrama Vivo",
      activeStageLabel: "ESCENARIO ACTIVO",
      items: [
        {
          id: "cobrewash",
          index: "01",
          org: "CobreTech",
          teamRole: "Co-Founder & Desarrollo Full-Stack (Equipo CobreTech)",
          name: "CobreWash · Lavandería El Cobre",
          tagline: "Proyecto de Título: sitio público, trazabilidad QR para clientes e intranet operativa sincronizada con app móvil KMP",
          year: "2026",
          status: "EN PRODUCCIÓN",
          flagship: true,
          flagshipBadge: "PROYECTO DE TÍTULO",
          category: "Operaciones · Web & Móvil KMP",
          image: "/img/cobrewash.png",
          liveUrl: "https://lavanderia-elcobre.vercel.app",
          repoUrl: "https://github.com/CobreTech/CobreWash-web",
          liveLabel: "lavanderia-elcobre.vercel.app",
          problem:
            "Coordinar comandas de lavandería industrial y residencial, stock de insumos, flota de despacho y consultas de estado de clientes generaba fricción operativa al depender de registros desconectados.",
          solution:
            "Como Proyecto de Título en CobreTech, diseñamos un ecosistema unificado: web pública, portal de seguimiento en vivo mediante códigos QR e intranet administrativa en Next.js 16 + Firebase Data Connect (PostgreSQL), sincronizado con una aplicación móvil en Kotlin Multiplatform (KMP).",
          highlights: [
            "Proyecto de Título en Ingeniería en Informática desplegado en producción para Lavandería El Cobre (Calama).",
            "Seguimiento en tiempo real por etapas (lavado, secado, planchado y entrega) consultable con comprobantes QR.",
            "Intranet operativa para comandas, stock de insumos, flota de vehículos y roles, respaldada por Vitest y cliente móvil Kotlin KMP.",
          ],
          stack: ["Next.js 16", "React 19", "TypeScript", "Firebase Data Connect", "PostgreSQL", "Kotlin KMP", "Vitest"],
          domains: ["web", "data", "multiplatform", "qa"],
          blueprint: {
            nodes: [
              { id: "n1", label: "Web & Portal QR", sublabel: "Next.js 16 · React 19", layer: "client" },
              { id: "n2", label: "App Móvil Operación", sublabel: "Kotlin Multiplatform (KMP)", layer: "client" },
              { id: "n3", label: "Intranet & Roles", sublabel: "Comandas · Insumos · Flota", layer: "core" },
              { id: "n4", label: "Firebase Data Connect", sublabel: "PostgreSQL Tipado + Vitest", layer: "data" },
            ],
            flowNote: "Sincronización bidireccional entre escaneo QR en planta/móvil, intranet administrativa y portal de clientes.",
          },
        },
        {
          id: "cado",
          index: "02",
          org: "NovaCore-TI",
          teamRole: "Desarrollo Full-Stack Colaborativo (Equipo NovaCore-TI)",
          name: "CADO Odontología",
          tagline: "Sitio clínico en producción, agenda con control de concurrencia y gestión documental PDF",
          year: "2026",
          status: "EN PRODUCCIÓN",
          category: "HealthTech · Web Clínica",
          image: "/img/cado.png",
          liveUrl: "https://www.cadocalama.cl",
          repoUrl: "https://github.com/NovaCore-TI/Cado-Calama",
          liveLabel: "cadocalama.cl",
          problem:
            "El Centro Avanzado de Dolor Orofacial en Calama necesitaba una presencia digital confiable para pacientes con urgencias o temor dental, respaldada por una plataforma capaz de evitar colisiones en reservas y manejar documentación clínica.",
          solution:
            "Construimos la plataforma en Next.js 16, React 19 y TypeScript sobre Supabase/PostgreSQL, incorporando editor clínico enriquecido con TipTap 3, generación y lectura de PDFs (PDFKit, pdf-lib y PDF.js), integración con Google APIs y pruebas de integración para control de concurrencia con PGlite.",
          highlights: [
            "Desplegado en producción en cadocalama.cl con rutas de urgencias, guía para pacientes y acompañamiento para temor dental.",
            "Pruebas automatizadas de concurrencia en reservas mediante Node Test Runner y PostgreSQL embebido (PGlite).",
            "Pipeline documental en PDF y edición estructurada de contenido clínico con TipTap 3 y Google APIs.",
          ],
          stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "TipTap 3", "PDFKit", "PGlite"],
          domains: ["web", "data", "qa"],
          blueprint: {
            nodes: [
              { id: "n1", label: "Portal Clínico", sublabel: "cadocalama.cl · Next.js 16", layer: "client" },
              { id: "n2", label: "Editor & Documentos", sublabel: "TipTap 3 · PDFKit / PDF.js", layer: "core" },
              { id: "n3", label: "Agenda Concurrente", sublabel: "Google APIs · PGlite Tests", layer: "core" },
              { id: "n4", label: "Supabase / PostgreSQL", sublabel: "Persistencia Relacional", layer: "data" },
            ],
            flowNote: "Reservas protegidas contra colisiones verificadas por suite de integración local en PGlite.",
          },
        },
        {
          id: "nuamtax",
          index: "03",
          org: "CobreTech",
          teamRole: "Co-Founder & Desarrollo Full-Stack (Equipo CobreTech)",
          name: "NuamTax · Gestión Tributaria + IA",
          tagline: "Validación masiva de 5,000+ registros CSV, reportes estilo DJ y asistente Gemini AI",
          year: "2025",
          status: "EN PRODUCCIÓN",
          category: "FinTech · Datos & IA",
          image: "/img/nuamtax.png",
          liveUrl: "https://nuamtax.vercel.app",
          repoUrl: "https://github.com/CobreTech/NuamTax",
          liveLabel: "nuamtax.vercel.app",
          problem:
            "Procesar planillas extensas de calificaciones tributarias manualmente dificultaba detectar inconsistencias de formato antes de emitir reportes estructurados para corredores.",
          solution:
            "Desarrollamos una aplicación web en Next.js, TypeScript y Firebase que automatiza la carga y validación estructural de archivos CSV masivos, genera vistas y reportes estilo Declaración Jurada con control de roles e integra un asistente contextual impulsado por Gemini AI.",
          highlights: [
            "Carga y validación masiva probada con más de 5,000 registros CSV en un solo flujo estructurado.",
            "Detección automática de inconsistencias de formato antes de consolidar reportes tributarios.",
            "Control de acceso por roles y asistente contextual integrado con Gemini AI sobre Firebase.",
          ],
          stack: ["Next.js", "TypeScript", "Firebase", "Gemini AI", "Tailwind CSS", "CSV Engine"],
          domains: ["web", "data", "qa"],
          blueprint: {
            nodes: [
              { id: "n1", label: "Ingesta Masiva CSV", sublabel: "5,000+ Registros · Validación", layer: "client" },
              { id: "n2", label: "Motor de Reportes DJ", sublabel: "Roles & Consistencia", layer: "core" },
              { id: "n3", label: "Asistente Contextual", sublabel: "Gemini AI Integration", layer: "core" },
              { id: "n4", label: "Firebase Cloud", sublabel: "Auth & Firestore", layer: "data" },
            ],
            flowNote: "Pipeline determinístico de validación de esquemas CSV previo a consolidación y consulta asistida con IA.",
          },
        },
        {
          id: "acg",
          index: "04",
          org: "AppaTec",
          teamRole: "Desarrollo Desktop & Backend (Equipo AppaTec)",
          name: "ACG · Contratos Electrónicos",
          tagline: "Software Windows Desktop para generación guiada y firma electrónica laboral",
          year: "2024",
          status: "RELEASE WINDOWS",
          category: "Desktop · Automatización",
          image: "/img/acg.png",
          liveUrl: "https://github.com/AppaTec-cl/Appatec-Web/blob/main/descargas/ACG-Setup.exe",
          repoUrl: "https://github.com/AppaTec-cl/Appa-Front",
          liveLabel: "Instalador Windows",
          problem:
            "La redacción manual de contratos laborales repetitivos exponía a errores de digitación y falta de trazabilidad sobre versiones firmadas.",
          solution:
            "Construimos una aplicación de escritorio para Windows con interfaz en Flutter/Dart conectada a un backend REST en Flask (Python) y base de datos relacional MySQL para parametrizar plantillas y auditar cada cambio de estado.",
          highlights: [
            "Generación automatizada de contratos laborales mediante plantillas dinámicas parametrizadas.",
            "Flujo guiado de firma electrónica con control de versiones y registro histórico.",
            "Empaquetado nativo para Windows conectado a API Flask en Python y persistencia MySQL.",
          ],
          stack: ["Flutter", "Dart", "Windows Desktop", "Flask", "Python", "MySQL"],
          domains: ["data", "multiplatform"],
          blueprint: {
            nodes: [
              { id: "n1", label: "Cliente Windows", sublabel: "Flutter & Dart Desktop", layer: "client" },
              { id: "n2", label: "Motor de Plantillas", sublabel: "Firma & Versionado", layer: "core" },
              { id: "n3", label: "API REST Backend", sublabel: "Python · Flask", layer: "core" },
              { id: "n4", label: "Base de Datos", sublabel: "MySQL Relacional", layer: "data" },
            ],
            flowNote: "Generación parametrizada de contratos con auditoría transaccional cliente-servidor.",
          },
        },
      ],
    },
    architecture: {
      eyebrow: "ARQUITECTURA & STACK",
      title: "Herramientas aplicadas en proyectos reales",
      subtitle:
        "Sin porcentajes inventados: explora cada capa técnica y observa el grafo de trazabilidad que la conecta directamente con los sistemas desplegados.",
      appliedInLabel: "Aplicado en:",
      graphTitle: "GRAFO DE TRAZABILIDAD // CAPAS → SISTEMAS",
      layersLabel: "CAPAS DE INGENIERÍA",
      systemsLabel: "SISTEMAS EN PRODUCCIÓN",
      domains: [
        {
          id: "web",
          index: "01",
          title: "Frontend & Sistemas Web",
          subtitle: "Interfaces rápidas, tipadas y orientadas a producto",
          summary:
            "Arquitectura con App Router, renderizado híbrido, validación estricta en TypeScript y diseño de interfaces interactivas sin perder rendimiento.",
          technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "GSAP", "Framer Motion"],
          relatedProjects: ["cobrewash", "cado", "nuamtax"],
        },
        {
          id: "data",
          index: "02",
          title: "Backend, Datos & Integraciones",
          subtitle: "Persistencia relacional, APIs y servicios en la nube",
          summary:
            "Modelado relacional en PostgreSQL y MySQL, consultas seguras con Supabase y Firebase Data Connect, APIs en Python/Flask e integración con Google APIs y Gemini AI.",
          technologies: ["PostgreSQL", "Supabase", "Firebase Data Connect", "Python / Flask", "MySQL", "Gemini AI"],
          relatedProjects: ["cobrewash", "cado", "nuamtax", "acg"],
        },
        {
          id: "multiplatform",
          index: "03",
          title: "Móvil & Escritorio",
          subtitle: "Experiencia nativa más allá del navegador",
          summary:
            "Desarrollo multiplataforma para sincronizar operaciones de campo en Android/iOS con Kotlin Multiplatform y aplicaciones de escritorio Windows en Flutter.",
          technologies: ["Kotlin Multiplatform (KMP)", "Jetpack Compose", "Flutter", "Dart", "Windows Desktop"],
          relatedProjects: ["cobrewash", "acg"],
        },
        {
          id: "qa",
          index: "04",
          title: "Calidad, Concurrencia & Deploy",
          subtitle: "Código mantenible y verificación antes de desplegar",
          summary:
            "Pruebas automatizadas con Vitest, tests de integración de concurrencia con Node Test Runner + PGlite, flujos limpios en Git/GitHub y despliegues continuos en Vercel.",
          technologies: ["Vitest", "Node Test Runner", "PGlite", "Git & GitHub", "Linux / Bash", "Vercel"],
          relatedProjects: ["cobrewash", "cado", "nuamtax"],
        },
      ],
    },
    trajectory: {
      eyebrow: "TRAYECTORIA & FORMACIÓN",
      title: "Evolución paso a paso",
      subtitle: "Del inicio en ingeniería a desarrollar en equipo nuestro Proyecto de Título y software en producción.",
      currentBadge: "ACTUALIDAD",
      nodes: [
        {
          year: "2023",
          phase: "FUNDAMENTOS",
          title: "Inicio de Ingeniería en Informática",
          org: "INACAP · Sede Calama",
          description:
            "Base sólida en estructuras de datos, arquitectura de software, modelado de bases de datos relacionales y desarrollo web.",
        },
        {
          year: "2024",
          phase: "PRIMER PRODUCTO",
          title: "ACG · Contratos Electrónicos",
          org: "AppaTec",
          description:
            "Desarrollo de aplicación de escritorio Windows con Flutter, Flask y MySQL para automatizar la generación y firma de contratos laborales.",
        },
        {
          year: "2025",
          phase: "DATOS & CLOUD",
          title: "NuamTax · Procesamiento Tributario",
          org: "CobreTech",
          description:
            "Plataforma web con Next.js, TypeScript, Firebase y Gemini AI para validar más de 5,000 registros CSV y emitir reportes estructurados.",
        },
        {
          year: "2026",
          phase: "PROYECTO DE TÍTULO & PRODUCCIÓN",
          title: "CobreWash, CADO y Titulación",
          org: "CobreTech · NovaCore-TI · INACAP",
          description:
            "Co-Founder en CobreTech desarrollando en equipo CobreWash como Proyecto de Título (Next.js 16 + Kotlin KMP) y colaborando en el lanzamiento de cadocalama.cl.",
          current: true,
        },
      ],
    },
    contact: {
      eyebrow: "CONTACTO DIRECTO",
      title: "Construyamos algo que funcione de verdad.",
      subtitle:
        "Si buscas sumar un desarrollador Full-Stack comprometido con la calidad técnica o necesitas diseñar y lanzar una plataforma web a medida, escríbeme por aquí.",
      privacyNote: "Canal protegido: tu mensaje se envía de forma segura sin exponer correos personales en público.",
      tracks: [
        {
          title: "Equipos de Ingeniería",
          description: "Roles Full-Stack / Software Engineer Jr. en equipos de producto, remoto o híbrido.",
        },
        {
          title: "Proyectos & CobreTech",
          description: "Desarrollo a medida de plataformas web, intranets operacionales, APIs y aplicaciones multiplataforma.",
        },
      ],
      profilesLabel: "ORGANIZACIONES Y PERFIL VERIFICADO",
      form: {
        topicLabel: "Tipo de consulta",
        topics: ["Oportunidad Laboral", "Proyecto a Medida", "Colaboración Técnica", "Otro"],
        nameLabel: "Tu nombre o empresa",
        namePlaceholder: "Ej. Camila Soto · Equipo de Producto",
        contactLabel: "Tu correo o contacto para responderte",
        contactPlaceholder: "nombre@empresa.com o @usuario",
        messageLabel: "Cuéntame qué tienes en mente",
        messagePlaceholder: "Breve contexto del rol, proyecto o desafío técnico...",
        submitIdle: "Enviar mensaje",
        submitLoading: "Enviando solicitud...",
        successTitle: "Mensaje recibido correctamente",
        successBody: "Gracias por escribir. Revisaré tu mensaje y te responderé a la brevedad. También puedes revisar mi trabajo reciente en GitHub.",
        errorFallback: "No pudimos procesar el formulario ahora mismo. Puedes encontrarme y revisar mis repositorios en GitHub (@RyuDakai).",
        resetButton: "Enviar otro mensaje",
      },
    },
    footer: {
      statement: "BENJAMÍN MORALES · CALAMA, CHILE",
      builtWith: "Construido con Next.js 16, Three.js, GSAP y TypeScript",
      backToTop: "Volver arriba",
      rights: "© 2026 Benjamín Morales (@RyuDakai). Ingeniería en Informática.",
    },
  },
  en: {
    meta: {
      title: "Benjamín Morales (@RyuDakai) — Computer Engineering & Full-Stack Developer",
      description:
        "Portfolio of Benjamín Morales, Computer Engineering graduating candidate and Co-Founder at CobreTech. Capstone project CobreWash, cadocalama.cl, NuamTax, and ACG.",
    },
    nav: {
      work: "Work",
      architecture: "Architecture",
      trajectory: "Journey",
      contact: "Contact",
      cta: "Let's Talk",
      cmdHint: "Search",
    },
    intro: {
      label: "BENJAMÍN MORALES // CALAMA, CL",
      skip: "Skip",
    },
    commandPalette: {
      placeholder: "Jump to a project, section, or action…",
      empty: "No matching items found.",
      sectionsGroup: "Navigation",
      projectsGroup: "Case Studies",
      actionsGroup: "Quick Actions",
      toggleLang: "Switch language (ES / EN)",
      openGithub: "Open personal GitHub (@RyuDakai)",
      openCobretech: "Open CobreTech organization",
      hint: "ESC to close · ENTER to run",
    },
    hero: {
      location: "22°27′S 68°55′W · CALAMA, CHILE",
      status: "COMPUTER ENGINEERING · GRADUATING CANDIDATE",
      eyebrow: "CO-FOUNDER AT COBRETECH · @RYUDAKAI",
      firstName: "BENJAMÍN",
      lastName: "MORALES",
      role: "Full-Stack Development · Web & Cross-Platform Architecture",
      positioning:
        "I design and build real software alongside engineering teams: QR-tracked operational intranets, Web + KMP mobile ecosystems, live clinical platforms, and bulk data pipelines.",
      ctaPrimary: "Explore case studies",
      ctaSecondary: "Start a conversation",
      scrollHint: "Scroll or click the 3D field",
      liveCountLabel: "CAPSTONE PROJECT",
      liveCountValue: "COBREWASH · WEB + KMP",
      flagshipLabel: "VERIFIABLE ECOSYSTEM",
      flagshipValue: "04 SYSTEMS · COBRETECH · NOVACORE-TI",
      interactiveHint: "CLICK THE 3D STAGE FOR A TOPOGRAPHIC PULSE",
    },
    manifesto: {
      eyebrow: "ENGINEERING APPROACH",
      headline: "Clear code, intentional craft, and software built to hold up in production.",
      lead: "No empty showcase mockups: every system featured here was engineered collaboratively around real operational bottlenecks, real users, and concrete business constraints.",
      ribbonText: "ENGINEERING · ARCHITECTURE · PRODUCTION · COBRETECH · CALAMA · ",
      pillars: [
        {
          index: "01",
          title: "Capstone & real production builds",
          description:
            "Co-developing CobreWash (our Capstone Project with the CobreTech team for Lavandería El Cobre), alongside team contributions to cadocalama.cl, NuamTax, and ACG Desktop.",
          metricTag: "4 TEAM-BUILT SYSTEMS",
        },
        {
          index: "02",
          title: "Full-Stack Web, Mobile & Desktop",
          description:
            "End-to-end ownership: modern Next.js 16 and React 19 interfaces, relational PostgreSQL modeling, and Kotlin Multiplatform or Flutter clients.",
          metricTag: "WEB · KMP · WINDOWS",
        },
        {
          index: "03",
          title: "Data validation & concurrency",
          description:
            "Bulk CSV ingestion tested with 5,000+ records in NuamTax, booking concurrency integration tests with PGlite, and typed Vitest suites.",
          metricTag: "5,000+ RECORDS · QA",
        },
      ],
    },
    projects: {
      eyebrow: "SELECTED CASE STUDIES",
      title: "Shipped systems",
      subtitle:
        "Starting with CobreWash (our Capstone Project at CobreTech), explore four real-world team-built systems with live production previews and interactive architecture diagrams.",
      inspectLabel: "Inspect architecture",
      visitLabel: "Open live site",
      repoLabel: "View GitHub repo",
      problemLabel: "Operational challenge",
      solutionLabel: "Implemented architecture",
      deliverablesLabel: "Verifiable deliverables",
      teamRoleLabel: "Team & role",
      stackLabel: "Core stack",
      closeLabel: "Close drawer",
      expandImageLabel: "Expand screenshot",
      tabPreview: "Live Preview",
      tabBlueprint: "Live Diagram",
      activeStageLabel: "ACTIVE STAGE",
      items: [
        {
          id: "cobrewash",
          index: "01",
          org: "CobreTech",
          teamRole: "Co-Founder & Full-Stack Development (CobreTech Team)",
          name: "CobreWash · Lavandería El Cobre",
          tagline: "Capstone Project: public storefront, QR order tracking, and operational intranet synced with a KMP mobile app",
          year: "2026",
          status: "IN PRODUCTION",
          flagship: true,
          flagshipBadge: "CAPSTONE PROJECT",
          category: "Operations · Web & Mobile KMP",
          image: "/img/cobrewash.png",
          liveUrl: "https://lavanderia-elcobre.vercel.app",
          repoUrl: "https://github.com/CobreTech/CobreWash-web",
          liveLabel: "lavanderia-elcobre.vercel.app",
          problem:
            "Coordinating commercial and residential laundry orders, supply inventory, delivery fleet tracking, and customer status updates caused bottlenecks across disconnected tools.",
          solution:
            "As my Computer Engineering Capstone Project at CobreTech, we engineered an integrated ecosystem: institutional website, QR receipt tracking portal, and internal intranet in Next.js 16 + Firebase Data Connect (PostgreSQL), synced with a Kotlin Multiplatform (KMP) mobile app.",
          highlights: [
            "Computer Engineering Capstone Project deployed in production for Lavandería El Cobre (Calama).",
            "Real-time order traceability across wash, dry, press, and delivery stages via scannable QR receipts.",
            "Internal operations intranet managing orders, supplies stock, delivery vehicles, and roles, backed by Vitest and Kotlin KMP.",
          ],
          stack: ["Next.js 16", "React 19", "TypeScript", "Firebase Data Connect", "PostgreSQL", "Kotlin KMP", "Vitest"],
          domains: ["web", "data", "multiplatform", "qa"],
          blueprint: {
            nodes: [
              { id: "n1", label: "Web & QR Portal", sublabel: "Next.js 16 · React 19", layer: "client" },
              { id: "n2", label: "Mobile Operations App", sublabel: "Kotlin Multiplatform (KMP)", layer: "client" },
              { id: "n3", label: "Intranet & Roles", sublabel: "Orders · Stock · Fleet", layer: "core" },
              { id: "n4", label: "Firebase Data Connect", sublabel: "Typed PostgreSQL + Vitest", layer: "data" },
            ],
            flowNote: "Bi-directional sync across floor/mobile QR scanning, operations intranet, and customer tracking portal.",
          },
        },
        {
          id: "cado",
          index: "02",
          org: "NovaCore-TI",
          teamRole: "Collaborative Full-Stack Engineering (NovaCore-TI Team)",
          name: "CADO Odontología",
          tagline: "Live clinical platform, concurrency-safe booking, and PDF document workflows",
          year: "2026",
          status: "IN PRODUCTION",
          category: "HealthTech · Clinical Web",
          image: "/img/cado.png",
          liveUrl: "https://www.cadocalama.cl",
          repoUrl: "https://github.com/NovaCore-TI/Cado-Calama",
          liveLabel: "cadocalama.cl",
          problem:
            "Calama's Advanced Orofacial Pain Center needed a trustworthy digital presence for urgent and anxious patients, backed by a platform capable of preventing booking race conditions and handling clinical PDFs.",
          solution:
            "We built the platform with Next.js 16, React 19, and TypeScript on Supabase/PostgreSQL, combining TipTap 3 structured editing, PDF pipelines (PDFKit, pdf-lib, PDF.js), Google APIs integration, and PGlite concurrency integration tests.",
          highlights: [
            "Live in production at cadocalama.cl with emergency pathways, patient guides, and dental-anxiety onboarding.",
            "Automated booking concurrency integration tests powered by Node Test Runner and embedded PostgreSQL (PGlite).",
            "Clinical PDF generation/parsing pipeline and TipTap 3 rich content workflows with Google APIs.",
          ],
          stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "TipTap 3", "PDFKit", "PGlite"],
          domains: ["web", "data", "qa"],
          blueprint: {
            nodes: [
              { id: "n1", label: "Clinical Portal", sublabel: "cadocalama.cl · Next.js 16", layer: "client" },
              { id: "n2", label: "Editor & Documents", sublabel: "TipTap 3 · PDFKit / PDF.js", layer: "core" },
              { id: "n3", label: "Concurrent Booking", sublabel: "Google APIs · PGlite Tests", layer: "core" },
              { id: "n4", label: "Supabase / PostgreSQL", sublabel: "Relational Persistence", layer: "data" },
            ],
            flowNote: "Race-condition protected booking flows verified via local embedded PGlite integration tests.",
          },
        },
        {
          id: "nuamtax",
          index: "03",
          org: "CobreTech",
          teamRole: "Co-Founder & Full-Stack Development (CobreTech Team)",
          name: "NuamTax · Tax Workflow + AI",
          tagline: "Bulk 5,000+ CSV record validation, structured tax reports, and Gemini AI assistant",
          year: "2025",
          status: "IN PRODUCTION",
          category: "FinTech · Data & AI",
          image: "/img/nuamtax.png",
          liveUrl: "https://nuamtax.vercel.app",
          repoUrl: "https://github.com/CobreTech/NuamTax",
          liveLabel: "nuamtax.vercel.app",
          problem:
            "Handling large tax qualification spreadsheets manually made it hard to catch structural formatting errors before consolidating broker reports.",
          solution:
            "We built a Next.js, TypeScript, and Firebase web application that automates bulk CSV ingestion and structural validation, generates role-gated DJ-style reports, and provides contextual assistance through Gemini AI.",
          highlights: [
            "Bulk CSV upload and structural validation tested with 5,000+ records in a single workflow.",
            "Automated format validation prior to consolidating structured tax reports.",
            "Role-based access control and contextual Gemini AI assistant running on Firebase.",
          ],
          stack: ["Next.js", "TypeScript", "Firebase", "Gemini AI", "Tailwind CSS", "CSV Engine"],
          domains: ["web", "data", "qa"],
          blueprint: {
            nodes: [
              { id: "n1", label: "Bulk CSV Ingestion", sublabel: "5,000+ Records · Validation", layer: "client" },
              { id: "n2", label: "DJ Report Engine", sublabel: "Roles & Schema Integrity", layer: "core" },
              { id: "n3", label: "Contextual Assistant", sublabel: "Gemini AI Integration", layer: "core" },
              { id: "n4", label: "Firebase Cloud", sublabel: "Auth & Firestore", layer: "data" },
            ],
            flowNote: "Deterministic CSV schema validation prior to structured report consolidation and AI guidance.",
          },
        },
        {
          id: "acg",
          index: "04",
          org: "AppaTec",
          teamRole: "Desktop & Backend Engineering (AppaTec Team)",
          name: "ACG · Electronic Contracts",
          tagline: "Windows Desktop application for guided employment contract generation and e-signature",
          year: "2024",
          status: "WINDOWS RELEASE",
          category: "Desktop · Automation",
          image: "/img/acg.png",
          liveUrl: "https://github.com/AppaTec-cl/Appatec-Web/blob/main/descargas/ACG-Setup.exe",
          repoUrl: "https://github.com/AppaTec-cl/Appa-Front",
          liveLabel: "Windows Installer",
          problem:
            "Manual drafting of repetitive employment contracts created clerical errors and poor auditability across signed revisions.",
          solution:
            "We built a native Windows desktop app in Flutter/Dart backed by a Python Flask REST API and MySQL database to drive parameterized templates and traceable signing workflows.",
          highlights: [
            "Automated labor document generation driven by parameterized templates.",
            "Guided electronic signing workflow with version history and state auditing.",
            "Packaged Windows installer connected to a Python Flask API and MySQL persistence.",
          ],
          stack: ["Flutter", "Dart", "Windows Desktop", "Flask", "Python", "MySQL"],
          domains: ["data", "multiplatform"],
          blueprint: {
            nodes: [
              { id: "n1", label: "Windows Client", sublabel: "Flutter & Dart Desktop", layer: "client" },
              { id: "n2", label: "Template Engine", sublabel: "Signing & Versioning", layer: "core" },
              { id: "n3", label: "REST API Backend", sublabel: "Python · Flask", layer: "core" },
              { id: "n4", label: "Relational Storage", sublabel: "MySQL Database", layer: "data" },
            ],
            flowNote: "Parameterized contract generation with end-to-end client-server state auditing.",
          },
        },
      ],
    },
    architecture: {
      eyebrow: "ARCHITECTURE & STACK",
      title: "Tools applied in real systems",
      subtitle:
        "No arbitrary percentage bars: explore each engineering layer and its live traceability graph connected to shipped production systems.",
      appliedInLabel: "Applied in:",
      graphTitle: "TRACEABILITY GRAPH // LAYERS → SYSTEMS",
      layersLabel: "ENGINEERING LAYERS",
      systemsLabel: "SHIPPED SYSTEMS",
      domains: [
        {
          id: "web",
          index: "01",
          title: "Frontend & Web Systems",
          subtitle: "Fast, strongly typed, product-grade interfaces",
          summary:
            "Next.js App Router architecture, hybrid rendering, strict TypeScript modeling, and fluid interactive UI engineered for clarity and speed.",
          technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "GSAP", "Framer Motion"],
          relatedProjects: ["cobrewash", "cado", "nuamtax"],
        },
        {
          id: "data",
          index: "02",
          title: "Backend, Data & Cloud",
          subtitle: "Relational modeling, APIs, and cloud integrations",
          summary:
            "Relational schemas in PostgreSQL and MySQL, typed queries with Supabase and Firebase Data Connect, Python/Flask APIs, Google APIs, and Gemini AI.",
          technologies: ["PostgreSQL", "Supabase", "Firebase Data Connect", "Python / Flask", "MySQL", "Gemini AI"],
          relatedProjects: ["cobrewash", "cado", "nuamtax", "acg"],
        },
        {
          id: "multiplatform",
          index: "03",
          title: "Mobile & Desktop",
          subtitle: "Native experiences beyond the browser",
          summary:
            "Cross-platform mobile apps syncing field operations on Android/iOS with Kotlin Multiplatform and native Windows desktop apps in Flutter.",
          technologies: ["Kotlin Multiplatform (KMP)", "Jetpack Compose", "Flutter", "Dart", "Windows Desktop"],
          relatedProjects: ["cobrewash", "acg"],
        },
        {
          id: "qa",
          index: "04",
          title: "Quality, Concurrency & Ops",
          subtitle: "Maintainable code verified before release",
          summary:
            "Automated test suites with Vitest, concurrency integration testing with Node Test Runner + PGlite, clean Git workflows, and Vercel deployments.",
          technologies: ["Vitest", "Node Test Runner", "PGlite", "Git & GitHub", "Linux / Bash", "Vercel"],
          relatedProjects: ["cobrewash", "cado", "nuamtax"],
        },
      ],
    },
    trajectory: {
      eyebrow: "JOURNEY & EDUCATION",
      title: "Step-by-step progression",
      subtitle: "From engineering foundations to building our Capstone Project and production software in teams.",
      currentBadge: "PRESENT",
      nodes: [
        {
          year: "2023",
          phase: "FOUNDATIONS",
          title: "Started Computer Engineering",
          org: "INACAP · Calama",
          description:
            "Core training in data structures, software architecture, relational databases, and full-stack web fundamentals.",
        },
        {
          year: "2024",
          phase: "FIRST RELEASE",
          title: "ACG · Electronic Contracts",
          org: "AppaTec",
          description:
            "Built a Windows desktop application with Flutter, Flask, and MySQL for automated contract drafting and e-signature flows.",
        },
        {
          year: "2025",
          phase: "DATA & CLOUD",
          title: "NuamTax · Bulk Tax Processing",
          org: "CobreTech",
          description:
            "Engineered a Next.js, TypeScript, Firebase, and Gemini AI web platform validating 5,000+ CSV records and generating tax reports.",
        },
        {
          year: "2026",
          phase: "CAPSTONE & PRODUCTION",
          title: "CobreWash, CADO & Graduation",
          org: "CobreTech · NovaCore-TI · INACAP",
          description:
            "Co-Founder at CobreTech co-developing CobreWash as our Capstone Project (Next.js 16 + Kotlin KMP) and collaborating on cadocalama.cl.",
          current: true,
        },
      ],
    },
    contact: {
      eyebrow: "DIRECT CONTACT",
      title: "Let's build software that actually ships.",
      subtitle:
        "Whether you are hiring a Full-Stack Engineer who cares deeply about craft, or need a custom web platform or operational intranet, reach out below.",
      privacyNote: "Privacy-first channel: your message is delivered securely without exposing personal email addresses publicly.",
      tracks: [
        {
          title: "Engineering Teams",
          description: "Full-Stack / Junior Software Engineer roles in product teams, remote or hybrid.",
        },
        {
          title: "Custom Builds & CobreTech",
          description: "Bespoke web platforms, operational intranets, APIs, and cross-platform apps.",
        },
      ],
      profilesLabel: "VERIFIED PROFILES & ORGANIZATIONS",
      form: {
        topicLabel: "Inquiry type",
        topics: ["Engineering Role", "Custom Project", "Technical Collaboration", "Other"],
        nameLabel: "Your name or company",
        namePlaceholder: "e.g. Alex Rivera · Product Engineering",
        contactLabel: "Your email or handle for reply",
        contactPlaceholder: "name@company.com or @handle",
        messageLabel: "Tell me what you are working on",
        messagePlaceholder: "Brief context on the role, project scope, or technical challenge...",
        submitIdle: "Send message",
        submitLoading: "Sending message...",
        successTitle: "Message received",
        successBody: "Thanks for reaching out. I will review your message and get back to you soon. You can also explore my repositories on GitHub.",
        errorFallback: "Could not deliver through the form right now. You can find my repositories and organizations on GitHub (@RyuDakai).",
        resetButton: "Send another message",
      },
    },
    footer: {
      statement: "BENJAMÍN MORALES · CALAMA, CHILE",
      builtWith: "Engineered with Next.js 16, Three.js, GSAP & TypeScript",
      backToTop: "Back to top",
      rights: "© 2026 Benjamín Morales (@RyuDakai). Computer Engineering.",
    },
  },
};
