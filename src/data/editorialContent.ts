import type {LangCode} from '@/src/constants/seo';
import type {FaqEntry, SeoArticleSection} from '@/src/types/course';

export interface BenchmarkRow {
  trackLabel: string;
  draftingShare: string;
  humanQaShare: string;
  typicalFirstUnit: string;
  primaryFailureMode: string;
  mitigationRule: string;
}

export interface RoadmapRow {
  phase: string;
  focus: string;
  deliverable: string;
  gate: string;
}

export interface EditorialBundle {
  guideTitle: string;
  guideIntro: string;
  comparisonTitle: string;
  benchmarkTitle: string;
  benchmarkIntro: string;
  benchmarkCols: {
    track: string;
    drafting: string;
    qa: string;
    firstUnit: string;
    risk: string;
    mitigation: string;
  };
  benchmarkRows: BenchmarkRow[];
  roadmapTitle: string;
  roadmapIntro: string;
  roadmapCols: {
    phase: string;
    focus: string;
    deliverable: string;
    gate: string;
  };
  roadmapRows: RoadmapRow[];
  seoSections: SeoArticleSection[];
  faqs: FaqEntry[];
}

const EDITORIAL_EN: EditorialBundle = {
  guideTitle:
    'Comprehensive Editorial Guide: Building Verifiable Income Systems with AI Across 5 Practical Tracks',
  guideIntro:
    'A sober, technical reference analyzing how to select the right monetization path, maintain strict human quality assurance, verify unit economics before scaling, and avoid empty low-value output.',
  comparisonTitle: 'Side-by-Side Comparison of the 5 Specialized Tracks',
  benchmarkTitle: 'Realistic Effort, Human QA Ratio & Risk Benchmarks by Track',
  benchmarkIntro:
    'Most public income claims ignore editing, fact-checking, client communication, and platform friction. Use these operational benchmarks alongside the margin simulator above to stress-test your plan.',
  benchmarkCols: {
    track: 'Track',
    drafting: 'Assisted Build Share',
    qa: 'Human QA & Verification',
    firstUnit: 'Time to First Validated Unit',
    risk: 'Primary Failure Mode',
    mitigation: 'Control Gate',
  },
  benchmarkRows: [
    {
      trackLabel: '01 · Books & Guides',
      draftingShare: '50%–60%',
      humanQaShare: '40%–50%',
      typicalFirstUnit: '3–8 weeks',
      primaryFailureMode: 'Generic filler prose and high refund rate',
      mitigationRule: 'Primary-source dossier + worked numerical examples',
    },
    {
      trackLabel: '02 · Niche Sites & SEO',
      draftingShare: '45%–55%',
      humanQaShare: '45%–55%',
      typicalFirstUnit: '4–9 months',
      primaryFailureMode: 'Thin summaries with zero utility or retention',
      mitigationRule: 'Upfront direct answer + verified tables + browser tool',
    },
    {
      trackLabel: '03 · Micro-Apps & Tools',
      draftingShare: '55%–65%',
      humanQaShare: '35%–45%',
      typicalFirstUnit: '2–6 weeks',
      primaryFailureMode: 'Recurring API bills or unverified edge-case math',
      mitigationRule: 'Deterministic client-side logic + boundary test suite',
    },
    {
      trackLabel: '04 · B2B Workflows',
      draftingShare: '35%–45%',
      humanQaShare: '55%–65%',
      typicalFirstUnit: '2–4 weeks',
      primaryFailureMode: 'Data-privacy exposure or unmeasured ROI pitch',
      mitigationRule: 'PII redaction protocol + baseline hours measurement',
    },
    {
      trackLabel: '05 · Freelance & Courses',
      draftingShare: '40%–50%',
      humanQaShare: '50%–60%',
      typicalFirstUnit: '1–3 weeks',
      primaryFailureMode: 'Scope creep eroding effective hourly rate',
      mitigationRule: 'Fixed deliverable brief + 1-round revision boundary',
    },
  ],
  roadmapTitle: '30–60–90 Day Practical Validation Roadmap',
  roadmapIntro:
    'Rather than launching five tracks simultaneously, complete one bounded validation cycle and verify real demand before expanding.',
  roadmapCols: {
    phase: 'Window',
    focus: 'Operational Focus',
    deliverable: 'Concrete Deliverable',
    gate: 'Go / No-Go Verification Gate',
  },
  roadmapRows: [
    {
      phase: 'Days 1–30',
      focus: 'Problem discovery & single-track scoping',
      deliverable: 'Validated brief, 1 sample deliverable, and baseline margin simulation',
      gate: 'At least 5 real reader complaints or 3 B2B bottleneck interviews confirmed',
    },
    {
      phase: 'Days 31–60',
      focus: 'Controlled production & human QA pass',
      deliverable: 'First published guide, live static utility, or delivered pilot package',
      gate: '100% factual verification completed; net hourly rate above $25/h floor',
    },
    {
      phase: 'Days 61–90',
      focus: 'Distribution, feedback iteration & retention',
      deliverable: 'Updated v1.1 asset, documented case metric, or recurring monthly retainer',
      gate: 'Repeatable acquisition channel without paid ads exceeding unit margin',
    },
  ],
  seoSections: [
    {
      id: 'fit-profile',
      question:
        'Which monetization track fits your profile, weekly time budget, and risk tolerance?',
      lead: 'Every sustainable model falls into one of two capital profiles: upfront digital asset building (Tracks 1, 2, and 3) or direct service cashflow anchored to measurable business savings (Tracks 4 and 5).',
      paragraphs: [
        'Digital asset tracks—practical books, search-focused thematic websites, and client-side web utilities—require front-loaded effort with zero guaranteed revenue in week one. Their strength is asymmetric leverage: once validated, formatted, and indexed, an additional reader or visitor adds near-zero marginal cost. Choose these tracks if you already have stable baseline income and can commit 6 to 10 focused hours per week over several months.',
        'Direct B2B workflows and productized freelance packages invert that curve. You do not need an audience, domain authority, or marketplace ranking to close a pilot client in 2 to 4 weeks. Instead, your constraint is sales clarity and scope discipline: you trade structured execution hours for immediate invoice revenue while building reusable templates that raise your effective hourly rate over time.',
        'A pragmatic sequence for many solo operators is to validate domain knowledge via Track 4 or Track 5 first (getting paid to learn real client bottlenecks), then codify those exact checklists and formulas into a Track 1 handbook or Track 3 static micro-app.',
      ],
    },
    {
      id: 'books-value',
      question:
        'How do you create books and practical guides that deliver verifiable utility instead of empty filler?',
      lead: 'Readers immediately spot and refund unedited prose. Durable non-fiction solves one narrow operational problem with verified primary data, worked examples, and printable checklists.',
      paragraphs: [
        'Begin with friction research rather than brainstorming. Read 2-star and 3-star reviews of established paid books in your niche to catalog recurring frustrations: outdated regulatory references, missing spreadsheet formulas, vague high-level advice, or lack of worked examples. Those gaps define your exact table of contents.',
        'Lock a deterministic chapter architecture before drafting a single sentence: reader state before, concrete deliverable after, primary-source citations, a worked numerical case, and a 5-point verification checklist. Use software strictly to accelerate formatting and first-pass structuring from your verified dossier—never to invent facts or legal citations.',
        'Reserve at least 40% of total project hours for human voice editing, cliché removal, typography verification in EPUB/PDF previewers, commercial asset licensing checks, and transparent platform compliance disclosures.',
      ],
      bullets: [
        'Restrict scope to one clear reader outcome rather than an unfocused encyclopedia.',
        'Cross-check every number, tax threshold, formula, or technical procedure against official primary documentation.',
        'Test thumbnail legibility at 150px width and verify reflowable tables on mobile screens before publishing.',
      ],
    },
    {
      id: 'web-seo-ux',
      question:
        'How do you architect thematic websites and web tools for lasting search visibility and user trust?',
      lead: 'Search engines increasingly filter out repetitive summaries, rewarding pages that combine direct upfront answers, structured comparison matrices, fast static performance, and working browser utilities.',
      paragraphs: [
        'Generic informational articles are easily compressed into search snippets. By contrast, decision-support pages—where users compare two tax regimes, verify thresholds, or simulate scenarios with their own inputs—require interactive engagement that static snippets cannot replace.',
        'Organize every site into tight topical clusters: one authoritative pillar guide linked cleanly to focused comparison pages and a fast, zero-login browser simulator. Keep bundle size minimal, deploy as static assets on edge CDNs, maintain clean canonical URLs with strict trailing-slash consistency, and ensure full WCAG AA readability on 375px mobile viewports.',
      ],
      bullets: [
        'Answer the primary query directly within the first 45 words below the H1.',
        'Back every comparative claim with explicit units, timeframes, and transparent caveats.',
        'Provide clean @media print views and local JSON backups so users retain full ownership of their notes.',
      ],
    },
    {
      id: 'micro-apps-architecture',
      question:
        'Why do deterministic client-side micro-apps outperform API-dependent prototypes on unit economics?',
      lead: 'Running deterministic TypeScript logic locally in the browser eliminates recurring per-request server and API bills, turning free organic traffic into a sustainable, zero-marginal-cost asset.',
      paragraphs: [
        'Many builders wrap paid remote APIs inside free web tools, only to discover that heavy usage spikes their monthly infrastructure bill faster than revenue grows. Worse, client-side exposure of API keys creates severe security liabilities.',
        'When your micro-app executes verified formulas, structured datasets, and interactive validation strictly in the browser—persisting state in localStorage and encoding shareable configurations inside URL hashes (#e=...)—you can serve 100,000 monthly sessions from static edge hosting for pennies while preserving complete user privacy.',
      ],
    },
    {
      id: 'b2b-packaging',
      question:
        'How do you package operational audits and workflow kits for SMEs with clear ROI and privacy guardrails?',
      lead: 'Small and mid-sized businesses rarely buy abstract technology pitches—they invest in fewer administrative errors, faster response cycles, and documented procedures that recover measurable staff hours.',
      paragraphs: [
        'Start with a 15-minute bottleneck audit focused on one repetitive weekly process: quote drafting, customer support triage, onboarding documentation, or spreadsheet reconciliation. Quantify the baseline cost using exact weekly frequency, minutes per task, and loaded staff hourly cost.',
        'Package your solution as a standardized operational kit: explicit trigger rules ("when to use and when NOT to use"), pre-tested prompt/template libraries, spreadsheet cleanup structures, a mandatory PII redaction checklist, and a 60-second human sign-off protocol before anything reaches an external client.',
        'Anchor fixed project fees to 10%–25% of measurable first-year time and error savings, paired with a 14-day post-handoff check-in to confirm actual minutes recovered.',
      ],
    },
    {
      id: 'freelance-productized',
      question:
        'How do you productize freelance services and pre-validate micro-courses without wasting production months?',
      lead: 'Replace open-ended hourly consulting with fixed-scope deliverables, and validate training demand via a paid live pilot session before recording self-paced lessons.',
      paragraphs: [
        'Ambiguous freelance offers trigger price resistance and endless revision loops. Defining exact inputs required from the client, exact deliverables, turnaround window, and a strict 1-round revision policy makes purchasing effortless while protecting your margin.',
        'For micro-courses, write a focused 4-module syllabus solving one job task and sell 5 to 10 founding seats to a live 90-minute working session first. Every question raised during the live session shows you where learners actually get stuck—allowing you to record crisp, high-retention modules afterward with proven market demand.',
      ],
    },
    {
      id: 'unit-economics',
      question:
        'How should you audit real project margins so hidden QA and admin hours do not erode your hourly rate?',
      lead: 'Gross revenue figures are meaningless until you subtract tool overhead and divide net proceeds by total human hours—including discovery calls, editing, fact-checking, revisions, and client communication.',
      paragraphs: [
        'A common trap is celebrating a 20-minute draft while ignoring 4 hours of source verification, formatting cleanup, and back-and-forth emails. Always log full end-to-end hours across your first three deliveries and enter realistic values into the Margin Simulator above.',
        'If your effective hourly rate falls below your minimum sustainability floor, resist working faster by cutting QA—instead narrow deliverable scope, standardize reusable templates, raise fixed pricing, or transition clients into predictable monthly maintenance retainers.',
      ],
    },
    {
      id: 'risk-and-hype',
      question:
        'How do you protect your reputation against hallucinations, copyright disputes, and unrealistic income hype?',
      lead: 'Treat every automated draft as an untrusted first pass requiring human accountability, never make unverified claims in regulated domains, and reject any promise of effortless passive income.',
      paragraphs: [
        'Medical, legal, tax, and financial outputs carry real liability if published unverified. Cite primary official rules, date-stamp your verification passes, and provide transparent educational disclaimers so readers know the exact scope and limits of your work.',
        'Durable businesses compound through verifiable usefulness, repeatable distribution, and disciplined cost control—not shortcuts or mass-published noise.',
      ],
    },
  ],
  faqs: [
    {
      id: 'faq-no-code',
      question: 'Can I execute these monetization tracks without programming or paid API subscriptions?',
      answer:
        'Yes. Tracks 1, 4, and 5 (practical books, B2B operational audits/SOP kits, and productized freelance services) require zero programming. Even Track 3 micro-apps run 100% deterministically in the browser without recurring AI API billing.',
    },
    {
      id: 'faq-track-choice',
      question: 'Which track typically generates the fastest first verifiable revenue?',
      answer:
        'Tracks 4 and 5 (B2B operational workflow kits and fixed-scope freelance packages) usually validate fastest—often within 1 to 4 weeks—because they solve an immediate bottleneck for a specific business without waiting months for organic search indexing.',
    },
    {
      id: 'faq-human-qa',
      question: 'How much human review time should I budget when simulating project margins?',
      answer:
        'Plan for 35% to 60% of total project hours to go toward fact-checking, editing, testing edge cases, and client alignment. Underestimating human QA is the leading cause of unprofitable fixed-price offers.',
    },
    {
      id: 'faq-youtube',
      question: 'Why does each lesson provide a curated YouTube search link and a local video field instead of fixed embeds?',
      answer:
        'Hardcoded external video IDs frequently break or become obsolete. Curated YouTube search queries stay fresh, while the local embed input lets you paste and play any verified 11-character YouTube ID directly in your browser.',
    },
    {
      id: 'faq-privacy',
      question: 'Where are my completed lessons, project notes, and simulation numbers stored?',
      answer:
        'Everything stays 100% local in your browser localStorage. No backend server receives your inputs. You can export/import a JSON backup anytime or share your active state via the #e= URL hash.',
    },
    {
      id: 'faq-b2b-confidentiality',
      question: 'How should I protect client confidentiality when building B2B workflow kits?',
      answer:
        'Always anonymize personal names, tax IDs, account numbers, and proprietary pricing before processing text, use business tiers that disable model training on inputs, and enforce mandatory human sign-off before external delivery.',
    },
    {
      id: 'faq-seo-quality',
      question: 'Can AI-assisted guides still rank organically in search engines?',
      answer:
        'Yes—when they solve concrete decision or calculation problems using verified primary data, clean structured comparisons, fast static load times, and genuinely useful browser tools rather than mass-generated filler.',
    },
    {
      id: 'faq-legal',
      question: 'Are AI-assisted books safe from copyright or publishing platform rejections?',
      answer:
        'Platform safety depends on substantive human editing, original structure, verified commercial licenses for covers and fonts, accurate completion of platform AI-disclosure fields, and avoiding unedited mass publishing.',
    },
    {
      id: 'faq-taxes-ecosystem',
      question: 'How do I estimate taxes and net take-home pay once a track generates revenue?',
      answer:
        'Use the complementary regional simulators in the bastelar.com ecosystem (accessible from the top navigation menu and Next Steps section below), such as W2Vs1099Cue (US), TrimestreClaro (ES), AngestelltVsSelbstCue (DE), or UkApril5Cue (UK).',
    },
    {
      id: 'faq-income',
      question: 'Does completing these 20 lessons guarantee a specific monthly income?',
      answer:
        'No. EarnAICue is an educational learning path and planning simulator. Real outcomes depend on market demand, niche selection, human execution quality, pricing discipline, and consistent distribution.',
    },
  ],
};

const EDITORIAL_ES: EditorialBundle = {
  guideTitle:
    'Guía Editorial Completa: Cómo Construir Sistemas de Ingresos Verificables con IA en 5 Vías Prácticas',
  guideIntro:
    'Referencia técnica y sobria para elegir la vía adecuada según tu perfil, aplicar control de calidad humano, contrastar la economía unitaria antes de escalar y evitar contenido vacío.',
  comparisonTitle: 'Comparativa Práctica de las 5 Vías Especializadas',
  benchmarkTitle: 'Referencias Realistas de Esfuerzo, Revisión Humana y Riesgo por Vía',
  benchmarkIntro:
    'La mayoría de promesas públicas omiten edición, verificación de datos, reuniones y fricción comercial. Usa estas referencias operativas junto al simulador de margen superior.',
  benchmarkCols: {
    track: 'Vía',
    drafting: 'Construcción asistida',
    qa: 'QA y revisión humana',
    firstUnit: 'Plazo primera unidad',
    risk: 'Principal fallo habitual',
    mitigation: 'Control preventivo',
  },
  benchmarkRows: [
    {
      trackLabel: '01 · Libros y Guías',
      draftingShare: '50%–60%',
      humanQaShare: '40%–50%',
      typicalFirstUnit: '3–8 semanas',
      primaryFailureMode: 'Texto genérico y alta tasa de devoluciones',
      mitigationRule: 'Dossier de fuentes primarias + ejemplos con cifras',
    },
    {
      trackLabel: '02 · Webs y SEO',
      draftingShare: '45%–55%',
      humanQaShare: '45%–55%',
      typicalFirstUnit: '4–9 meses',
      primaryFailureMode: 'Resúmenes superficiales sin retención',
      mitigationRule: 'Respuesta directa inicial + tablas + herramienta web',
    },
    {
      trackLabel: '03 · Micro-Apps',
      draftingShare: '55%–65%',
      humanQaShare: '35%–45%',
      typicalFirstUnit: '2–6 semanas',
      primaryFailureMode: 'Costes recurrentes de API o errores en casos límite',
      mitigationRule: 'Lógica determinista en cliente + pruebas extremas',
    },
    {
      trackLabel: '04 · Flujos B2B',
      draftingShare: '35%–45%',
      humanQaShare: '55%–65%',
      typicalFirstUnit: '2–4 semanas',
      primaryFailureMode: 'Exposición de datos privados o propuesta sin ROI medido',
      mitigationRule: 'Protocolo de anonimización + medición base de horas',
    },
    {
      trackLabel: '05 · Freelance y Cursos',
      draftingShare: '40%–50%',
      humanQaShare: '50%–60%',
      typicalFirstUnit: '1–3 semanas',
      primaryFailureMode: 'Desbordamiento de alcance que hunde la tarifa/hora',
      mitigationRule: 'Entregable cerrado + límite de 1 ronda de ajustes',
    },
  ],
  roadmapTitle: 'Hoja de Ruta Práctica de Validación a 30–60–90 Días',
  roadmapIntro:
    'En lugar de abrir cinco frentes a la vez, completa un ciclo acotado de validación y confirma demanda real antes de ampliar.',
  roadmapCols: {
    phase: 'Ventana',
    focus: 'Foco Operativo',
    deliverable: 'Entregable Concreto',
    gate: 'Criterio de Validación',
  },
  roadmapRows: [
    {
      phase: 'Días 1–30',
      focus: 'Descubrimiento de problema y alcance de una sola vía',
      deliverable: 'Brief validado, 1 muestra práctica y simulación base de margen',
      gate: 'Mínimo 5 quejas reales de lectores o 3 entrevistas B2B confirmadas',
    },
    {
      phase: 'Días 31–60',
      focus: 'Producción controlada y auditoría de calidad humana',
      deliverable: 'Primera guía publicada, micro-utilidad activa o piloto entregado',
      gate: '100% de verificación factual y tarifa efectiva superior a 25 $/h',
    },
    {
      phase: 'Días 61–90',
      focus: 'Distribución, mejora iterativa y recurrencia',
      deliverable: 'Versión v1.1 mejorada, caso documentado o iguala mensual',
      gate: 'Canal repetible de captación sin costes publicitarios que anulen el margen',
    },
  ],
  seoSections: [
    {
      id: 'fit-profile',
      question:
        '¿Qué vía encaja mejor según tu perfil, disponibilidad semanal y tolerancia al riesgo?',
      lead: 'Todos los modelos viables se dividen en dos perfiles económicos: construcción previa de activos digitales (Vías 1, 2 y 3) o generación directa de caja resolviendo problemas concretos de empresas y clientes (Vías 4 y 5).',
      paragraphs: [
        'Las vías basadas en activos —libros prácticos, webs temáticas orientadas a intención de búsqueda y micro-herramientas en navegador— requieren trabajo por adelantado sin ingresos garantizados la primera semana. Su ventaja es el apalancamiento: una vez verificadas y posicionadas, cada nuevo lector o visitante añade un coste marginal prácticamente nulo.',
        'Los flujos operativos B2B y los servicios freelance paquetizados invierten esa curva. No necesitas audiencia previa ni meses de posicionamiento SEO para cerrar un primer proyecto piloto en 2 a 4 semanas. Aquí la disciplina clave es acotar entregables y reutilizar plantillas probadas para proteger tu tarifa efectiva por hora.',
        'Una secuencia especialmente sólida consiste en validar necesidades reales mediante la Vía 4 o la Vía 5 (cobrando mientras resuelves fricciones concretas de clientes) y transformar después esas mismas checklists y fórmulas en una guía editorial (Vía 1) o un simulador estático (Vía 3).',
      ],
    },
    {
      id: 'books-value',
      question:
        '¿Cómo crear libros y guías prácticas con valor verificable en lugar de texto genérico?',
      lead: 'El lector detecta y devuelve de inmediato los textos sin editar. Una guía sólida resuelve una necesidad acotada con datos primarios comprobados, ejemplos numéricos y listas de verificación.',
      paragraphs: [
        'Empieza analizando reseñas de 2 y 3 estrellas en libros de pago ya existentes dentro de tu nicho. Esos comentarios muestran exactamente qué echan en falta los compradores: normativa actualizada, ejemplos reales con cifras, hojas de trabajo o pasos concretos.',
        'Bloquea una estructura fija antes de redactar cada capítulo: situación inicial del lector, entregable al terminar, fuentes oficiales contrastadas, caso práctico trabajado y checklist de 5 puntos. Dedica al menos un 40% del tiempo total a edición con criterio humano, eliminación de muletillas, comprobación de maquetación EPUB/PDF y verificación de licencias comerciales.',
      ],
      bullets: [
        'Delimita una promesa concreta en lugar de abarcar un tema enciclopédico sin foco.',
        'Contrasta cada cifra, requisito legal, fórmula o paso técnico en documentación oficial.',
        'Comprueba legibilidad de portada en miniatura de 150px y tablas en pantallas móviles antes de publicar.',
      ],
    },
    {
      id: 'web-seo-ux',
      question:
        '¿Cómo diseñar webs temáticas y utilidades web que conserven posicionamiento y confianza?',
      lead: 'Los buscadores filtran los resúmenes repetitivos y premian páginas rápidas que resuelven la intención de búsqueda desde el primer párrafo con tablas verificadas y simuladores interactivos.',
      paragraphs: [
        'Las consultas puramente definitorias se resuelven en la propia página de resultados. En cambio, los recorridos de decisión —comparar escenarios fiscales, estimar márgenes, verificar umbrales o exportar planes propios— requieren interacción directa en el navegador.',
        'Agrupa cada proyecto en clusters coherentes: una guía pilar detallada conectada a comparativas verificadas y a un simulador client-side sin registro. Mantén arquitectura estática ligera, URLs canónicas limpias con barra final consistente, contraste WCAG AA y vista limpia de impresión (@media print).',
      ],
      bullets: [
        'Responde a la consulta principal en menos de 45 palabras justo debajo del H1.',
        'Respalda toda comparativa con unidades explícitas, plazos y supuestos claros.',
        'Ofrece exportación/importación JSON para que el usuario conserve el control total de sus datos.',
      ],
    },
    {
      id: 'micro-apps-architecture',
      question:
        '¿Por qué las micro-apps deterministas en navegador superan en rentabilidad a prototipos dependientes de APIs?',
      lead: 'Ejecutar lógica TypeScript determinista en el navegador del usuario elimina las facturas recurrentes por petición y evita exponer claves privadas en cliente.',
      paragraphs: [
        'Envolver APIs remotas de pago dentro de herramientas gratuitas suele destruir la economía unitaria en cuanto sube el tráfico. Por el contrario, una aplicación estática que almacena el progreso en localStorage y comparte escenarios mediante hash de URL (#e=...) puede atender decenas de miles de sesiones desde un CDN estático con coste cercano a cero y máxima privacidad.',
      ],
    },
    {
      id: 'b2b-packaging',
      question:
        '¿Cómo empaquetar auditorías y kits operativos para pymes con ROI claro y garantías de privacidad?',
      lead: 'Las pymes no compran tecnología abstracta: invierten en reducir errores administrativos, acelerar respuestas y recuperar horas semanales medibles de su equipo.',
      paragraphs: [
        'Realiza primero un diagnóstico de 15 minutos centrado en un solo cuello de botella semanal (presupuestos, clasificación de incidencias, manuales internos o limpieza de hojas de cálculo) y calcula su coste mensual real en horas.',
        'Entrega un kit estandarizado con reglas de cuándo usar y cuándo no usar el flujo, biblioteca probada de plantillas, protocolo escrito de anonimización de datos personales (RGPD) y revisión humana obligatoria antes de cualquier envío a clientes.',
        'Ancla el precio cerrado entre el 10% y el 25% del ahorro anual medido e incluye una revisión a 14 días para validar los minutos ahorrados en operación real.',
      ],
    },
    {
      id: 'freelance-productized',
      question:
        '¿Cómo paquetizar servicios freelance y pre-validar micro-formación sin perder meses de producción?',
      lead: 'Sustituye la consultoría abierta por entregables de alcance cerrado y valida la demanda formativa con un taller piloto en directo antes de grabar lecciones.',
      paragraphs: [
        'Definir exactamente qué insumos aporta el cliente, qué entregables recibe, el plazo de entrega y un límite explícito de una ronda de ajustes elimina dudas comerciales y protege tus márgenes.',
        'Antes de grabar un curso completo, redacta un temario de 4 bloques y vende de 5 a 10 plazas fundadoras para una sesión práctica de 90 minutos. Las preguntas reales de los asistentes te indicarán exactamente qué ejemplos grabar después.',
      ],
    },
    {
      id: 'unit-economics',
      question:
        '¿Cómo auditar márgenes reales para que las horas ocultas de revisión y gestión no hundan tu tarifa?',
      lead: 'El ingreso bruto engaña si no restas costes de herramientas y divides el beneficio neto entre el total real de horas humanas: llamadas, edición, verificación de datos y administración.',
      paragraphs: [
        'Un error habitual es medir solo 20 minutos de borrador inicial y omitir 4 horas de contraste factual, maquetación y correos con el cliente. Registra el tiempo íntegro de tus tres primeras entregas y compruébalo en el Simulador de Viabilidad superior.',
        'Si la tarifa efectiva cae por debajo de tu umbral mínimo, no recortes calidad humana: estrecha el alcance, reutiliza plantillas estandarizadas, ajusta el precio cerrado o evoluciona hacia igualas mensuales de mantenimiento.',
      ],
    },
    {
      id: 'risk-and-hype',
      question:
        '¿Cómo proteger tu reputación frente a alucinaciones, conflictos de derechos y promesas irreales?',
      lead: 'Trata cualquier borrador automático como una primera versión sujeta a auditoría humana, nunca publiques sin verificar en ámbitos regulados y descarta cualquier promesa de ingresos automáticos sin esfuerzo.',
      paragraphs: [
        'Los contenidos fiscales, jurídicos, médicos o financieros implican responsabilidad real. Cita fuentes primarias oficiales, indica la fecha de comprobación y acompaña tus herramientas de avisos educativos transparentes.',
        'Un negocio digital sólido se construye con utilidad verificable, distribución constante y disciplina de costes, no con volumen masivo sin criterio.',
      ],
    },
  ],
  faqs: [
    {
      id: 'faq-no-code',
      question: '¿Puedo aplicar estas 5 vías sin saber programar ni pagar APIs costosas?',
      answer:
        'Sí. Las vías 1, 4 y 5 (guías prácticas, auditorías operativas B2B y servicios freelance paquetizados) no requieren programación, y la vía 3 funciona de forma determinista en el navegador sin facturas recurrentes de API.',
    },
    {
      id: 'faq-track-choice',
      question: '¿Qué vía suele generar los primeros ingresos verificables en menos tiempo?',
      answer:
        'Las vías 4 y 5 (kits operativos para pymes y servicios freelance acotados) suelen validarse en 1 a 4 semanas porque resuelven un problema concreto sin depender de meses de posicionamiento orgánico.',
    },
    {
      id: 'faq-human-qa',
      question: '¿Qué porcentaje de horas debo reservar para revisión humana al simular márgenes?',
      answer:
        'Conviene presupuestar entre el 35% y el 60% del tiempo total para verificación de datos, edición, pruebas límite y seguimiento con el cliente.',
    },
    {
      id: 'faq-youtube',
      question: '¿Por qué hay búsquedas curadas en YouTube y un campo local para probar IDs?',
      answer:
        'Así se evitan vídeos rotos o enlaces obsoletos: las búsquedas curadas se mantienen actualizadas y puedes pegar localmente cualquier ID oficial de 11 caracteres para ver el reproductor.',
    },
    {
      id: 'faq-privacy',
      question: '¿Dónde se guardan mis lecciones completadas, notas y simulaciones?',
      answer:
        'Todo permanece 100 % en el localStorage de tu navegador sin backend propio. Puedes exportar o importar un respaldo JSON o compartir tu avance mediante el hash #e=.',
    },
    {
      id: 'faq-b2b-confidentiality',
      question: '¿Cómo proteger la confidencialidad de clientes al implantar flujos en pymes?',
      answer:
        'Anonimiza nombres, NIF/DNI, cuentas y tarifas antes de procesar textos, utiliza planes profesionales sin entrenamiento sobre datos y exige firma humana antes de enviar documentación externa.',
    },
    {
      id: 'faq-seo-quality',
      question: '¿Pueden seguir posicionando en buscadores las guías asistidas?',
      answer:
        'Sí, siempre que aporten respuestas directas, tablas comparativas contrastadas, carga estática rápida y herramientas útiles en el navegador en lugar de relleno repetitivo.',
    },
    {
      id: 'faq-legal',
      question: '¿Cómo evitar problemas de derechos o rechazos al publicar libros?',
      answer:
        'Asegura edición humana sustancial, estructura original, licencias comerciales válidas para portadas y tipografías, y declara con transparencia el nivel de asistencia cuando la plataforma lo solicite.',
    },
    {
      id: 'faq-taxes-ecosystem',
      question: '¿Cómo estimar impuestos y neto real una vez que una vía genera ingresos?',
      answer:
        'Puedes continuar en los simuladores regionales de bastelar.com (en el menú superior y en "Siguientes pasos"), como TrimestreClaro, RentaClara o IrpfCierreCue en España, W2Vs1099Cue en EE. UU. o AngestelltVsSelbstCue en Alemania.',
    },
    {
      id: 'faq-income',
      question: '¿Completar las 20 lecciones garantiza unos ingresos mensuales concretos?',
      answer:
        'No. EarnAICue es un recorrido formativo y un simulador de planificación. Los resultados reales dependen de la demanda del nicho, la calidad humana y la constancia comercial.',
    },
  ],
};

const EDITORIAL_DE: EditorialBundle = {
  guideTitle:
    'Umfassender Leitfaden: Überprüfbare KI-Einkommensmodelle über 5 praxisnahe Wege aufbauen',
  guideIntro:
    'Sachliche, technische Referenz zur Wahl des passenden Geschäftsmodells, menschlicher Qualitätssicherung, realistischer Unit-Economics-Simulation und sauberer Risikokontrolle.',
  comparisonTitle: 'Direktvergleich der 5 spezialisierten Wege',
  benchmarkTitle: 'Realistische Aufwands-, QA- und Risikowerte je Weg',
  benchmarkIntro:
    'Viele öffentliche Einkommensbeispiele blenden Lektorat, Faktenprüfung und Kundenkommunikation aus. Nutzen Sie diese Richtwerte gemeinsam mit dem Margensimulator oben.',
  benchmarkCols: {
    track: 'Weg',
    drafting: 'Assistierte Erstellung',
    qa: 'Menschliche QA',
    firstUnit: 'Zeit bis erste Einheit',
    risk: 'Häufigste Fehlerquelle',
    mitigation: 'Prüfschranke',
  },
  benchmarkRows: [
    {
      trackLabel: '01 · Bücher & Guides',
      draftingShare: '50%–60%',
      humanQaShare: '40%–50%',
      typicalFirstUnit: '3–8 Wochen',
      primaryFailureMode: 'Austauschbare Floskeln und hohe Rückgabequote',
      mitigationRule: 'Primärquellen-Dossier + konkrete Zahlenbeispiele',
    },
    {
      trackLabel: '02 · Websites & SEO',
      draftingShare: '45%–55%',
      humanQaShare: '45%–55%',
      typicalFirstUnit: '4–9 Monate',
      primaryFailureMode: 'Dünne Zusammenfassungen ohne Nutzwert',
      mitigationRule: 'Direkte Antwort + geprüfte Tabellen + Browser-Tool',
    },
    {
      trackLabel: '03 · Mikro-Apps',
      draftingShare: '55%–65%',
      humanQaShare: '35%–45%',
      typicalFirstUnit: '2–6 Wochen',
      primaryFailureMode: 'Laufende API-Kosten oder ungeprüfte Grenzfälle',
      mitigationRule: 'Deterministische Client-Logik + Grenzfalltests',
    },
    {
      trackLabel: '04 · B2B-Workflows',
      draftingShare: '35%–45%',
      humanQaShare: '55%–65%',
      typicalFirstUnit: '2–4 Wochen',
      primaryFailureMode: 'Datenschutzrisiken oder fehlende ROI-Messung',
      mitigationRule: 'Anonymisierungs-Checkliste + Stunden-Baseline',
    },
    {
      trackLabel: '05 · Freelance & Kurse',
      draftingShare: '40%–50%',
      humanQaShare: '50%–60%',
      typicalFirstUnit: '1–3 Wochen',
      primaryFailureMode: 'Ausfransender Umfang drückt den Stundensatz',
      mitigationRule: 'Festes Lieferpaket + maximal 1 Korrekturschleife',
    },
  ],
  roadmapTitle: 'Praktischer 30–60–90-Tage-Validierungsfahrplan',
  roadmapIntro:
    'Starten Sie nicht fünf Modelle gleichzeitig, sondern schließen Sie erst einen sauberen Prüfzyklus ab.',
  roadmapCols: {
    phase: 'Zeitfenster',
    focus: 'Operativer Fokus',
    deliverable: 'Konkretes Ergebnis',
    gate: 'Prüfkriterium',
  },
  roadmapRows: [
    {
      phase: 'Tage 1–30',
      focus: 'Problemvalidierung & Eingrenzung auf einen Weg',
      deliverable: 'Geprüftes Konzept, 1 Musterbeispiel, Basis-Margensimulation',
      gate: 'Mind. 5 reale Leserbeschwerden oder 3 KMU-Interviews bestätigt',
    },
    {
      phase: 'Tage 31–60',
      focus: 'Kontrollierte Umsetzung & menschliche QA',
      deliverable: 'Erster veröffentlichter Guide, Live-Tool oder Pilotpaket',
      gate: '100% Faktenprüfung abgeschlossen; Stundensatz über 25 $/h',
    },
    {
      phase: 'Tage 61–90',
      focus: 'Distribution, Überarbeitung & Kundenbindung',
      deliverable: 'Überarbeitete Version v1.1, Fallstudie oder Monats-Retainer',
      gate: 'Wiederholbarer Vertriebskanal ohne margenzerstörende Werbekosten',
    },
  ],
  seoSections: [
    {
      id: 'fit-profile',
      question: 'Welcher Weg passt am besten zu Profil, Zeitbudget und Risikobereitschaft?',
      lead: 'Unterscheiden Sie zwischen dem Aufbau langfristiger digitaler Assets (Wege 1–3) und direktem Cashflow über B2B-Prozesse sowie Freelance-Pakete (Wege 4–5).',
      paragraphs: [
        'Digitale Assets wie Fachratgeber, thematische SEO-Seiten und statische Web-Utilities erfordern Vorleistung ohne Soforteinnahmen, skalieren danach jedoch fast ohne variable Kosten.',
        'B2B-Workflow-Kits und fest definierte Freelance-Pakete liefern deutlich schneller erste Rechnungen, da sie konkrete Engpässe in Unternehmen lösen, ohne auf organische Reichweite warten zu müssen.',
      ],
    },
    {
      id: 'books-value',
      question: 'Wie entstehen Fachbücher und Leitfäden mit echtem Nutzwert statt leerer Fülltexte?',
      lead: 'Leser erkennen unredigierte Entwürfe sofort. Nachhaltige Ratgeber lösen ein enges Problem mit geprüften Primärdaten, Rechenbeispielen und Checklisten.',
      paragraphs: [
        'Analysieren Sie 2- und 3-Sterne-Bewertungen bestehender Kaufbücher, legen Sie je Kapitel ein konkretes Arbeitsergebnis fest und reservieren Sie 40 % bis 50 % der Zeit für menschliches Lektorat, Faktenprüfung und sauberen EPUB/PDF-Satz.',
      ],
    },
    {
      id: 'web-seo-ux',
      question: 'Wie baut man thematische Websites und Browser-Tools für dauerhafte Sichtbarkeit?',
      lead: 'Suchmaschinen bevorzugen schnelle statische Seiten, die direkte Antworten, strukturierte Vergleiche und echte Browser-Simulatoren verbinden.',
      paragraphs: [
        'Bündeln Sie jede Nische in saubere Themen-Cluster aus Leitfaden, Vergleichstabelle und interaktivem Simulator ohne Login-Hürde, mit konsistenten kanonischen URLs und sauberer Druckansicht.',
      ],
    },
    {
      id: 'micro-apps-architecture',
      question: 'Warum sind deterministische Client-Side-Mikro-Apps wirtschaftlicher als API-Wrapper?',
      lead: 'Deterministische TypeScript-Logik im Browser vermeidet laufende Server- und API-Rechnungen pro Nutzer und schützt vertrauliche Eingaben lokal.',
      paragraphs: [
        'Mit lokaler Speicherung (localStorage) und zustandsloser URL-Hash-Weitergabe (#e=...) lassen sich zehntausende Sitzungen statisch über Edge-CDNs nahezu kostenfrei betreiben.',
      ],
    },
    {
      id: 'b2b-packaging',
      question: 'Wie schnürt man B2B-Workflow-Kits für KMU mit klarem ROI und Datenschutz?',
      lead: 'Unternehmen investieren in weniger Fehler, klare DSGVO-Hygiene und messbar eingesparte Arbeitsstunden.',
      paragraphs: [
        'Messen Sie zunächst Minuten pro Woche und Fehlerquote eines Engpasses, liefern Sie Anonymisierungsregeln sowie eine menschliche Freigabepflicht und setzen Sie Festpreise auf 10 %–25 % der jährlichen Einsparung.',
      ],
    },
    {
      id: 'freelance-productized',
      question: 'Wie produktisiert man Freelance-Leistungen und validiert Mikro-Kurse vorab?',
      lead: 'Definieren Sie feste Lieferpakete mit klaren Grenzen und testen Sie Kursnachfrage über einen bezahlten 90-Minuten-Live-Piloten.',
      paragraphs: [
        'Ein klarer Leistungsumfang mit einer gebündelten Korrekturschleife verhindert Scope Creep. Ein bezahlter Live-Workshop zeigt reale Fragen, bevor Sie Video-Module produzieren.',
      ],
    },
    {
      id: 'unit-economics',
      question: 'Wie prüft man reale Projektmargen inklusive versteckter QA- und Abstimmungsstunden?',
      lead: 'Bruttoumsatz täuscht, wenn Prüfzeit, Kundengespräche und Toolkosten nicht vollständig eingerechnet werden.',
      paragraphs: [
        'Erfassen Sie bei den ersten drei Projekten sämtliche Minuten und prüfen Sie den effektiven Stundensatz im Simulator oben, bevor Sie Preise festlegen.',
      ],
    },
    {
      id: 'risk-and-hype',
      question: 'Wie schützt man sich vor Halluzinationen, Rechtsrisiken und unrealistischen Versprechen?',
      lead: 'Prüfen Sie jeden Entwurf gegen Primärquellen, datieren Sie Überprüfungen und meiden Sie jedes Versprechen auf müheloses automatisches Einkommen.',
      paragraphs: [
        'Seriöse Projekte beruhen auf verifizierbarem Nutzen, transparenter Methodik und kontrollierten Kosten.',
      ],
    },
  ],
  faqs: [
    {
      id: 'faq-no-code',
      question: 'Kann man diese Wege ohne Programmierung und laufende API-Gebühren umsetzen?',
      answer:
        'Ja. Wege 1, 4 und 5 benötigen keinen Code, und Weg 3 läuft deterministisch im Browser ohne laufende API-Abrechnung.',
    },
    {
      id: 'faq-track-choice',
      question: 'Welcher Weg liefert typischerweise am schnellsten erste Umsätze?',
      answer:
        'Wege 4 und 5 (B2B-Workflow-Kits und fest geschnürte Freelance-Pakete) validieren meist in 1 bis 4 Wochen, ohne auf organische SEO-Reifezeit zu warten.',
    },
    {
      id: 'faq-human-qa',
      question: 'Welcher Zeitanteil sollte für menschliche Qualitätssicherung eingeplant werden?',
      answer:
        'Rechnen Sie mit 35 % bis 60 % der Gesamtstunden für Faktenprüfung, Lektorat, Grenzfalltests und Abstimmung.',
    },
    {
      id: 'faq-youtube',
      question: 'Warum gibt es YouTube-Suchlinks und ein lokales Video-ID-Feld?',
      answer:
        'So bleiben Suchanfragen aktuell ohne defekte Links, und verifizierte 11-stellige YouTube-IDs lassen sich lokal einbetten.',
    },
    {
      id: 'faq-privacy',
      question: 'Wo werden Fortschritt, Notizen und Simulationen gespeichert?',
      answer:
        'Ausschließlich im localStorage Ihres Browsers. Es erfolgt keine Übertragung an einen Server; JSON-Export/Import und #e=-Teilen funktionieren vollständig lokal.',
    },
    {
      id: 'faq-b2b-confidentiality',
      question: 'Wie schützt man Kundendaten bei KMU-Projekten?',
      answer:
        'Personendaten vorab schwärzen, Geschäftstarife ohne Modell-Training nutzen und menschliche Endfreigabe verbindlich festlegen.',
    },
    {
      id: 'faq-taxes-ecosystem',
      question: 'Wie lassen sich Steuern und Netto-Ergebnis im Anschluss simulieren?',
      answer:
        'Nutzen Sie die ergänzenden regionalen Simulatoren im bastelar.com-Ökosystem (im oberen Menü und unter „Nächste Schritte“), etwa AngestelltVsSelbstCue, BruttoNettoCue oder DeJahresCue.',
    },
    {
      id: 'faq-income',
      question: 'Garantiert der Abschluss der 20 Lektionen ein festes Monatseinkommen?',
      answer:
        'Nein. EarnAICue ist ein Lernpfad und Planungssimulator. Ergebnisse hängen von Marktnachfrage, menschlicher Qualität und konsequentem Vertrieb ab.',
    },
  ],
};

export function getEditorialBundle(lang: LangCode): EditorialBundle {
  if (lang === 'es') return EDITORIAL_ES;
  if (lang === 'de') return EDITORIAL_DE;
  return EDITORIAL_EN;
}
