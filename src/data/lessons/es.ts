import type {LessonContent} from '@/src/types/course';

export const LESSONS_ES: LessonContent[] = [
  // VÍA 1: LIBROS Y GUÍAS PRÁCTICAS
  {
    id: 'books-1',
    trackId: 'books',
    order: 1,
    title: 'Validar un Problema Real del Lector y el Ángulo del Libro',
    seoQuestion: '¿Cómo crear y vender libros con IA que tengan demanda real sin caer en temas genéricos?',
    directAnswer:
      'Elige un problema concreto y urgente con fricción verificable —detectado en reseñas de 2 estrellas y foros— en lugar de títulos amplios tipo "guía completa".',
    deepExplanation:
      'La mayoría de ebooks con IA fracasan porque el autor pide un tema genérico y publica un resumen vacío. El lector paga por precisión: una guía para reducir mermas en restaurantes o preparar inspecciones técnicas vende porque resuelve un problema específico de inmediato.',
    steps: [
      'Anota 3 sectores o aficiones donde la gente compra manuales, checklists o guías de certificación.',
      'Lee 15 reseñas de 2 y 3 estrellas en libros líderes y apunta qué echan en falta ("demasiado teórico", "sin plantillas", "normativa antigua").',
      'Redacta la promesa del libro en una frase: lector objetivo + tarea exacta que resuelve + criterio medible.',
      'Verifica competencia y búsquedas: prioriza nichos donde el top 10 tenga ediciones antiguas o menos de 300 reseñas.',
    ],
    templateTitle: 'Prompt y Ficha de Validación de Libro',
    templateContent: `Actúa como editor de no ficción práctica.
Nicho candidato: [INSERTAR NICHO]
Quejas reales recogidas en reseñas:
- [PEGAR 3-5 QUEJAS]

1. Propón 3 ángulos acotados que resuelvan esas quejas.
2. Para cada ángulo indica: lector exacto, resultado medible y 5 ejemplos o checklists que verificaré manualmente.
3. Señala qué datos técnicos o legales exigen consulta en fuentes oficiales.`,
    youtubeSearchQuery: 'como validar nicho libro amazon kdp reseñas 2 estrellas',
    quiz: {
      question: '¿Cuál es la señal más sólida de que un ángulo de libro práctico tiene demanda real?',
      options: [
        'Un chat de IA dice que el tema es tendencia este año',
        'Reseñas de 2 estrellas en libros de pago reclaman ejemplos paso a paso y plantillas que faltan',
        'Un título amplio abarca diez temas distintos para principiantes',
      ],
      correctIndex: 1,
      explanation:
        'Las quejas concretas en libros ya comprados confirman que hay público dispuesto a pagar y muestran el hueco exacto.',
    },
    keywords: ['libro', 'book', 'kdp', 'ebook', 'nicho', 'validación', 'reseñas'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'books-2',
    trackId: 'books',
    order: 2,
    title: 'Diseñar Índice Orientado a Resultados y Dossier Verificado',
    seoQuestion: '¿Cómo estructurar un libro con IA paso a paso para que no parezca relleno repetitivo?',
    directAnswer:
      'Organiza cada capítulo en torno a una decisión o entregable del lector y adjunta datos, tablas y ejemplos reales antes de redactar un solo párrafo.',
    deepExplanation:
      'Sin una estructura fija, la IA repite introducciones vacías. Al imponer una plantilla por capítulo —Objetivo, Error Común, Método Paso a Paso, Ejemplo con Cifras y Checklist— obligas a que cada página aporte utilidad real.',
    steps: [
      'Traza de 6 a 9 capítulos ordenados cronológicamente según el flujo real del lector.',
      'Asigna un entregable tangible a cada capítulo (hoja de trabajo, guion, tabla de cálculo o checklist).',
      'Reúne fuentes primarias (manuales oficiales, estadísticas, casos reales) en un dossier por capítulo.',
      'Revisa el índice para fusionar capítulos redundantes antes de generar borradores.',
    ],
    templateTitle: 'Plantilla de Capítulo Orientado a Acción',
    templateContent: `Capítulo [N]: [Tarea o Decisión Concreta]
- Situación inicial del lector: [Bloqueo actual]
- Entregable al terminar: [Artefacto completado]
- Datos / Normas verificadas a citar: [Enlaces o fuentes primarias]
- Ejemplo trabajado con cifras reales: [Escenario]
- Checklist de verificación de 5 puntos`,
    youtubeSearchQuery: 'estructura indice libro practico no ficcion metodologia',
    quiz: {
      question: '¿Por qué conviene reunir hechos y ejemplos reales antes de redactar con IA?',
      options: [
        'Evita alucinaciones y relleno genérico anclando cada capítulo en datos reales',
        'Reduce el tamaño del archivo PDF en megabytes',
        'Elimina la necesidad de revisar ortografía o estilo',
      ],
      correctIndex: 0,
      explanation:
        'Anclar el borrador en un dossier comprobado elimina muletillas vacías e inventos del modelo.',
    },
    keywords: ['libro', 'índice', 'capítulos', 'dossier', 'investigación', 'estructura'],
    defaultExecHours: 5,
    defaultReviewHours: 3,
  },
  {
    id: 'books-3',
    trackId: 'books',
    order: 3,
    title: 'Redacción Asistida, Edición con Voz Humana y Verificación',
    seoQuestion: '¿Cómo escribir libros con IA con calidad editorial y sin errores ni tono robótico?',
    directAnswer:
      'Redacta subsección por subsección desde tu dossier verificado, elimina muletillas típicas de IA en una pasada de estilo y comprueba cada dato manualmente.',
    deepExplanation:
      'Publicar texto generado sin edición dispara devoluciones y reseñas negativas. Usa la IA como mecanógrafo rápido sobre tus notas y dedica al menos un 40% del tiempo total a reescribir arranques, añadir criterio propio y verificar cifras.',
    steps: [
      'Genera bloques cortos (400–600 palabras) entregando tu dossier y restricciones claras de tono.',
      'Haz una limpieza de clichés: elimina fórmulas vacías y resúmenes repetitivos al final de cada epígrafe.',
      'Añade fricción real: explica qué suele fallar en la práctica y cómo corregirlo.',
      'Contrasta cada cifra, fórmula, paso técnico o aviso legal y lee el capítulo en voz alta.',
    ],
    templateTitle: 'Prompt de Redacción Controlada y Limpieza',
    templateContent: `Redacta SOLO la sección [X.Y] usando estrictamente las notas verificadas.
Reglas:
- Tono directo, claro y práctico; cero exageraciones.
- Sin introducción genérica ni párrafo final repetitivo.
- Mantén intacto el ejemplo numérico.
- Marca con [VERIFICAR] cualquier punto dudoso.

Notas verificadas:
[PEGAR NOTAS]`,
    youtubeSearchQuery: 'editar y humanizar libro escrito con ia verificacion datos',
    quiz: {
      question: '¿Qué porcentaje aproximado del tiempo debería ir a edición humana y verificación de datos?',
      options: [
        '0%, publicar nada más generar',
        'Entre el 35% y el 50% de las horas totales del proyecto',
        'Solo revisar el título de la portada',
      ],
      correctIndex: 1,
      explanation:
        'La edición humana y el contraste factual convierten un borrador rápido en una obra recomendable.',
    },
    keywords: ['libro', 'redacción', 'edición', 'prompts', 'verificación', 'calidad'],
    defaultExecHours: 8,
    defaultReviewHours: 7,
  },
  {
    id: 'books-4',
    trackId: 'books',
    order: 4,
    title: 'Maquetación, Portada Legible, Derechos y Publicación',
    seoQuestion: '¿Cómo maquetar y publicar un libro con IA en KDP o venta directa sin problemas legales?',
    directAnswer:
      'Cuida jerarquía tipográfica y tablas limpias, verifica licencias comerciales de fuentes e imágenes, declara con honestidad el uso de IA si la plataforma lo pide y ofrece una muestra.',
    deepExplanation:
      'La maquetación transmite profesionalidad en segundos. Evita portadas con texto deformado por IA; usa tipografía nítida e imágenes con licencia comercial clara. Cumple siempre las políticas de declaración de Amazon KDP u otras tiendas.',
    steps: [
      'Aplica estilos consistentes en Word, Google Docs o Atticus: márgenes limpios, H1/H2 y cifras tabulares en tablas.',
      'Diseña una portada con alto contraste legible incluso en miniatura móvil de 150px.',
      'Exporta EPUB adaptable y PDF para impresión; compruébalos en visor móvil y escritorio.',
      'Completa las declaraciones de contenido asistido por IA con veracidad y ofrece un capítulo de muestra para validar.',
    ],
    templateTitle: 'Checklist Pre-Publicación y Cumplimiento',
    templateContent: `[ ] Tablas, listas numeradas y saltos revisados en visor EPUB y PDF
[ ] Título de portada legible en tamaño miniatura
[ ] Tipografías, iconos e ilustraciones con licencia comercial verificada
[ ] Declaración sobre uso de IA completada según normas de la plataforma
[ ] Página legal y aviso educativo incluidos
[ ] Sinopsis orientada a beneficios y entregables reales`,
    youtubeSearchQuery: 'maquetar epub pdf amazon kdp portada tipografia declaracion ia',
    quiz: {
      question: '¿Qué práctica protege tu cuenta editorial y la confianza del comprador al publicar?',
      options: [
        'Ocultar el uso de IA cuando la tienda exige declararlo',
        'Comprobar EPUB/PDF, verificar licencias comerciales y declarar con honestidad según las normas',
        'Llenar el subtítulo de palabras clave sin relación',
      ],
      correctIndex: 1,
      explanation:
        'El control técnico, las licencias en regla y la transparencia evitan suspensiones y malas reseñas.',
    },
    keywords: ['libro', 'kdp', 'epub', 'pdf', 'portada', 'derechos', 'publicación'],
    defaultExecHours: 5,
    defaultReviewHours: 3,
  },

  // VÍA 2: WEBS TEMÁTICAS, SEO, AFILIACIÓN Y DISPLAY
  {
    id: 'sites-1',
    trackId: 'sites',
    order: 1,
    title: 'Arquitectura por Intención de Búsqueda y Clusters Sin Relleno',
    seoQuestion: '¿Cómo elegir temáticas rentables para monetizar webs con IA y SEO orgánico?',
    directAnswer:
      'Apunta a clusters de "cómo hacer + simulación + comparativa" donde el usuario busca datos estructurados y herramientas rápidas, evitando definiciones enciclopédicas genéricas.',
    deepExplanation:
      'Las búsquedas superficiales quedan absorbidas por respuestas automáticas. Las webs nicho sostenibles ganan resolviendo decisiones concretas: compatibilidades, comparativas con cifras reales, normativa local y simuladores útiles.',
    steps: [
      'Elige un subnicho acotado (ej. dimensionado solar doméstico, costes de envíos para tiendas, trámites regionales).',
      'Agrupa 15–25 consultas por intención: guía práctica, tabla comparativa y utilidad interactiva.',
      'Revisa manualmente el top 5 actual en Google para detectar foros pobres o PDFs desactualizados superables.',
      'Enlaza internamente todas las guías satélite hacia la página pilar y tu herramienta interactiva.',
    ],
    templateTitle: 'Mapa de Cluster Temático e Intención',
    templateContent: `Dominio Temático: [TEMA]
Página Pilar (/guia): [Consulta principal]
Artículos de Soporte (Respuesta + Tabla):
1. [Cómo estimar / elegir X] -> enlaza a Pilar + Herramienta
2. [Comparativa X vs Y con especificaciones reales] -> enlaza a Pilar
3. [Errores frecuentes y checklist] -> enlaza a Pilar
Utilidad Interactiva (/simulador): [Resuelve el escenario al instante]`,
    youtubeSearchQuery: 'arquitectura seo clusters intencion de busqueda web nicho',
    quiz: {
      question: '¿Qué tipo de consulta ofrece mayor resiliencia SEO hoy para una web temática?',
      options: [
        'Definiciones de diccionario de una frase',
        'Flujos de decisión, comparativa y simulación apoyados en tablas verificadas y utilidades',
        'Noticias diarias sin relación entre sí',
      ],
      correctIndex: 1,
      explanation:
        'Las comparativas verificadas y herramientas prácticas motivan clics, permanencia y enlaces naturales.',
    },
    keywords: ['web', 'seo', 'nicho', 'clusters', 'intención', 'arquitectura'],
    defaultExecHours: 6,
    defaultReviewHours: 2,
  },
  {
    id: 'sites-2',
    trackId: 'sites',
    order: 2,
    title: 'Guías Verificables Combinadas con Utilidades Interactivas',
    seoQuestion: '¿Cómo crear contenido SEO con IA que cumpla con los criterios de contenido útil?',
    directAnswer:
      'Empieza con una respuesta directa en las dos primeras líneas, respalda cada afirmación con tablas verificadas e integra una checklist o minisimulador en la misma página.',
    deepExplanation:
      'La IA ayuda a estructurar esquemas y ordenar especificaciones, pero el valor diferencial está en contrastar datos reales y ofrecer una herramienta ejecutable en el navegador.',
    steps: [
      'Redacta la respuesta directa en máximo 45 palabras justo debajo del H1.',
      'Usa la IA para convertir especificaciones dispersas en tablas comparativas limpias y revisa cada celda.',
      'Añade un asistente client-side (conversor, checklist con guardado local o estimador de costes).',
      'Elimina párrafos redundantes para agilizar la lectura móvil.',
    ],
    templateTitle: 'Brief de Artículo SEO Útil + Herramienta',
    templateContent: `Consulta objetivo: [QUERY EXACTA]
H1: [Título orientado a resultado]
Respuesta directa arriba del pliegue (máx. 45 palabras): [Síntesis clara]
Columnas de la tabla comparativa: [Opción | Coste | Tiempo | Mejor para | Límite]
Elemento interactivo: [Checklist / Simulador]
Fecha de verificación manual: [AAAA-MM-DD]`,
    youtubeSearchQuery: 'contenido util seo tablas comparativas herramientas web',
    quiz: {
      question: '¿Qué distingue una página SEO asistida por IA de valor real frente al spam masivo?',
      options: [
        'Publicar 500 textos sin revisar en un fin de semana',
        'Respuesta directa inicial, datos comparativos contrastados y una utilidad interactiva real',
        'Repetir la palabra clave 40 veces en texto oculto',
      ],
      correctIndex: 1,
      explanation:
        'Resolver la duda rápido con datos reales y herramientas eleva la satisfacción del usuario y la retención.',
    },
    keywords: ['web', 'seo', 'contenido', 'tablas', 'utilidad', 'tráfico'],
    defaultExecHours: 8,
    defaultReviewHours: 4,
  },
  {
    id: 'sites-3',
    trackId: 'sites',
    order: 3,
    title: 'Diseño Sin Saltos Visuales (CLS) y Patrocinios Nativos Limpios',
    seoQuestion: '¿Cómo integrar patrocinios o menciones comerciales en una web sin degradar Core Web Vitals?',
    directAnswer:
      'Usa tarjetas estáticas ligeras con altura definida entre secciones principales, evita scripts externos pesados y mantén la navegación y las herramientas interactivas totalmente despejadas.',
    deepExplanation:
      'El CLS empeora cuando scripts externos cargan tarde y desplazan el texto bajo el dedo del usuario. Las menciones estáticas de patrocinadores directos o productos propios mantienen CLS cercano a cero y velocidad instantánea.',
    steps: [
      'Evita redes publicitarias pesadas que inyecten JavaScript lento o provoquen saltos visuales.',
      'Reserva dimensiones explícitas y espaciado limpio para cualquier mención de socio directo solo entre bloques principales.',
      'Mantén el H1, la cabecera y los controles interactivos libres de distracciones promocionales.',
      'Añade display: none en @media print sobre avisos comerciales y valida CLS < 0.1 en DevTools.',
    ],
    templateTitle: 'Patrón de Tarjeta de Patrocinio Sin CLS',
    templateContent: `<aside
  aria-label="Recurso de socio editorial"
  class="my-8 min-h-[112px] rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-center print:hidden"
>
  <span class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
    Recurso Patrocinado
  </span>
  <p class="mt-1 text-sm text-slate-700">
    [Herramienta o recurso B2B verificado directamente por el equipo editorial]
  </p>
</aside>`,
    youtubeSearchQuery: 'evitar cls cumulative layout shift core web vitals webs rapidas',
    quiz: {
      question: '¿Por qué las menciones estáticas ligeras protegen mejor los Core Web Vitals que los banners externos pesados?',
      options: [
        'Porque cargan más scripts de seguimiento',
        'Porque preservan la carga instantánea, cero saltos visuales (CLS) y la confianza del lector',
        'Porque desactivan el diseño adaptable móvil',
      ],
      correctIndex: 1,
      explanation:
        'Evitar scripts pesados de terceros mantiene textos y botones inmóviles y protege la experiencia móvil.',
    },
    keywords: ['web', 'patrocinios', 'cls', 'ux', 'core web vitals'],
    defaultExecHours: 3,
    defaultReviewHours: 2,
  },
  {
    id: 'sites-4',
    trackId: 'sites',
    order: 4,
    title: 'Productos Digitales Propios, Transparencia Editorial y Recurrencia',
    seoQuestion: '¿Cómo monetizar webs temáticas directamente con guías y plantillas propias sin perder credibilidad?',
    directAnswer:
      'Ofrece hojas de cálculo, cuadernos de trabajo o plantillas descargables directamente ligadas a la guía, etiqueta con transparencia cualquier oferta comercial y mantén la utilidad principal gratuita.',
    deepExplanation:
      'Depender únicamente de redes de terceros expone tus márgenes a recortes repentinos. Combinar guías y utilidades gratuitas con recursos propios de pago o patrocinios directos conserva mejores márgenes y control total.',
    steps: [
      'Audita tus páginas con más tráfico orgánico e identifica la plantilla, pack de procedimientos o PDF que el lector necesita después.',
      'Ubica un único bloque discreto de recurso propio debajo de la herramienta principal sin interrumpir el tutorial.',
      'Usa rel="sponsored noopener" en cualquier enlace patrocinado y explica las condiciones comerciales con claridad.',
      'Revisa trimestralmente devoluciones y actualizaciones para mantener la vigencia técnica del recurso.',
    ],
    templateTitle: 'Checklist de Monetización Editorial Directa',
    templateContent: `[ ] Recurso digital o patrocinador coherente con la guía de la página
[ ] Aviso comercial transparente junto a la recomendación
[ ] Herramienta gratuita principal rápida y sin obstrucciones
[ ] Enlaces patrocinados con target="_blank" rel="sponsored noopener"
[ ] Sin cuentas atrás falsas ni promesas engañosas`,
    youtubeSearchQuery: 'monetizar web nicho productos digitales propios patrocinios seo',
    quiz: {
      question: '¿Qué ventaja ofrece monetizar una web con productos propios o patrocinios directos frente a redes publicitarias de terceros?',
      options: [
        'Control directo del precio, mayor margen por visita y cero scripts externos que degraden la velocidad',
        'Obliga al usuario a instalar extensiones en el navegador',
        'Elimina la necesidad de revisar datos',
      ],
      correctIndex: 0,
      explanation:
        'Un recurso propio bien alineado ofrece mayor retorno por visitante manteniendo una experiencia rápida y sobria.',
    },
    keywords: ['web', 'monetización', 'productos digitales', 'patrocinios', 'seo'],
    defaultExecHours: 3,
    defaultReviewHours: 2,
  },

  // VÍA 3: MICRO-APPS Y HERRAMIENTAS WEB
  {
    id: 'apps-1',
    trackId: 'apps',
    order: 1,
    title: 'Acotar una Micro-App Enfocada en un Problema Repetitivo',
    seoQuestion: '¿Cómo crear micro apps y herramientas web con IA que atraigan usuarios sin complejidad SaaS?',
    directAnswer:
      'Diseña utilidades de una sola pantalla —simuladores, conversores, planificadores o validadores— que ahorren 10 minutos en una tarea recurrente sin exigir registro.',
    deepExplanation:
      'Intentar lanzar un SaaS completo con usuarios, pagos y 20 pantallas frena la mayoría de proyectos. Una micro-herramienta directa entrega valor en menos de 5 segundos tras cargar.',
    steps: [
      'Localiza una hoja de cálculo o fórmula que un gremio o estudiante repita cada semana.',
      'Define una especificación de 1 página: 3–6 entradas, 3–5 salidas claras y 1 acción de exportar/compartir.',
      'Elimina muros de registro o ventanas emergentes iniciales.',
      'Valida búsquedas del tipo "simulador [tarea] online" antes de programar.',
    ],
    templateTitle: 'Especificación de Micro-App en 1 Página',
    templateContent: `Nombre: [HERRAMIENTA]
Usuario y tarea semanal: [Quién + escenario recurrente]
Entradas (máx. 6): [Campo 1, Campo 2, Campo 3]
Salidas (tabular-nums): [Métrica principal, Margen, Estado]
Persistencia sin servidor: [localStorage + hash #e= + Impresión]
Monetización compatible: [Patrocinios directos / Licencias B2B / Packs pro]`,
    youtubeSearchQuery: 'crear micro aplicaciones web simuladores trafico seo',
    quiz: {
      question: '¿Por qué suelen captar mejor tráfico orgánico las micro-apps sin registro obligatorio?',
      options: [
        'El usuario prueba y resuelve su escenario en segundos, aumentando favoritos y compartidos',
        'Los buscadores priorizan muros de inicio de sesión',
        'Exigen mantener cinco bases de datos',
      ],
      correctIndex: 0,
      explanation:
        'La utilidad inmediata sin fricción impulsa enlaces naturales y recurrencia.',
    },
    keywords: ['app', 'micro-app', 'simulador', 'herramienta', 'utilidad', 'alcance'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'apps-2',
    trackId: 'apps',
    order: 2,
    title: 'Arquitectura Determinista en Cliente (Sin Coste Recurrente de API)',
    seoQuestion: '¿Cómo crear aplicaciones web útiles con IA sin pagar facturas mensuales de API por cada visita?',
    directAnswer:
      'Apóyate en la IA durante el desarrollo para diseñar fórmulas, datos curados y código TypeScript, pero ejecuta lógica 100 % determinista en el navegador del usuario.',
    deepExplanation:
      'Llamar a APIs de pago en cada clic arruina la rentabilidad de utilidades gratuitas. Una SPA estática con datos curados y cómputo local escala a decenas de miles de visitas con coste casi nulo.',
    steps: [
      'Traslada simulaciones, filtros y validaciones a funciones puras en TypeScript.',
      'Empaqueta bases de conocimiento curadas de forma estática en lugar de consultar LLMs en tiempo real.',
      'Guarda progreso y notas en localStorage con saneamiento ante JSON inválido.',
      'Aplica tabular-nums en cifras y porcentajes para evitar saltos horizontales al editar.',
    ],
    templateTitle: 'Checklist de Arquitectura Zero-API',
    templateContent: `[ ] Cero llamadas en ejecución a APIs de IA de pago ni backend propio
[ ] Funciones TypeScript deterministas validadas con casos límite
[ ] localStorage seguro ante navegación privada o datos corruptos
[ ] Cifras alineadas con font-variant-numeric: tabular-nums
[ ] Exportación e importación JSON para autonomía del usuario`,
    youtubeSearchQuery: 'aplicacion web estatica client side sin backend arquitectura',
    quiz: {
      question: '¿Cuál es la principal ventaja económica de una micro-app determinista frente a un wrapper de API?',
      options: [
        'El coste variable por usuario es prácticamente cero, protegiendo el margen neto',
        'Requiere servidores GPU dedicados',
        'Obliga al usuario a introducir su tarjeta antes de empezar',
      ],
      correctIndex: 0,
      explanation:
        'Sin coste marginal por consulta, los ingresos por patrocinios o licencias mantienen rentabilidad positiva.',
    },
    keywords: ['app', 'client-side', 'api', 'arquitectura', 'determinista', 'typescript'],
    defaultExecHours: 8,
    defaultReviewHours: 3,
  },
  {
    id: 'apps-3',
    trackId: 'apps',
    order: 3,
    title: 'Prototipado, Casos Límite y Despliegue Estático en Edge CDNs',
    seoQuestion: '¿Cómo publicar una micro-app en Cloudflare Pages con SEO técnico limpio?',
    directAnswer:
      'Mantén package.json limpio, genera dist/ con vite build, incluye robots.txt y sitemap.xml y fija CANONICAL_ORIGIN como constante única.',
    deepExplanation:
      'Los subdominios temporales (*.pages.dev) pueden duplicar la indexación si usas window.location.origin en canonical. Fijar el dominio canónico garantiza que Google consolide toda la autoridad en tu dominio real.',
    steps: [
      'Elimina dependencias no usadas del servidor para que npm install funcione limpio en Node 22/24.',
      'Prueba entradas extremas (ceros, números grandes, modo RTL árabe, móviles de 375px).',
      'Usa una constante central CANONICAL_ORIGIN para canonical, hreflang, og:url y JSON-LD.',
      'Despliega dist/ en Cloudflare Pages y comprueba sitemap.xml y robots.txt en producción.',
    ],
    templateTitle: 'Auditoría Pre-Despliegue Cloudflare Pages',
    templateContent: `[ ] npm install / npm ci sin conflictos ERESOLVE
[ ] npm run build genera dist/ limpio
[ ] public/robots.txt y public/sitemap.xml apuntan solo al dominio canónico
[ ] canonical y hreflang jamás usan window.location.origin ni *.pages.dev
[ ] Revisión móvil 375px y escritorio 1440px sin scroll horizontal`,
    youtubeSearchQuery: 'desplegar vite react cloudflare pages canonical seo static',
    quiz: {
      question: '¿Por qué debe usarse una constante fija de dominio canónico en vez de window.location.origin?',
      options: [
        'Evita que URLs de preview (*.pages.dev o localhost) se indexen como versiones canónicas duplicadas',
        'Porque los navegadores prohíben las constantes',
        'Para impedir el rastreo de buscadores',
      ],
      correctIndex: 0,
      explanation:
        'Consolida la autoridad SEO exclusivamente en tu dominio principal.',
    },
    keywords: ['app', 'cloudflare', 'vite', 'build', 'canonical', 'seo', 'despliegue'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'apps-4',
    trackId: 'apps',
    order: 4,
    title: 'Compartición por Hash (#e=...), Impresión y Retención Orgánica',
    seoQuestion: '¿Cómo lograr que una herramienta estática se comparta sin cuentas de usuario ni backend?',
    directAnswer:
      'Codifica el estado activo en el hash de la URL (#e=...), ofrece botones directos de WhatsApp y copiar enlace, e incluye una vista limpia @media print.',
    deepExplanation:
      'Cada enlace #e= compartido por WhatsApp abre la aplicación en el punto exacto y con el progreso del remitente, convirtiendo cada uso colaborativo en difusión orgánica gratuita.',
    steps: [
      'Serializa vía, lección, progreso e idioma en base64 seguro bajo #e=.',
      'Añade botones de Copiar Enlace y Compartir en WhatsApp (wa.me/?text=...).',
      'Oculta menús, buscador y botones en @media print dejando visible el plan, pasos, SVG y notas.',
      'Ofrece Exportar/Importar JSON para guardar copias locales de proyectos.',
    ],
    templateTitle: 'Especificación de Compartición e Impresión',
    templateContent: `Hash URL (#e=): Vía activa + Lección + Completadas + Idioma
Botones:
- Copiar enlace exacto (confirmación visual sin alert())
- Compartir por WhatsApp (wa.me)
Impresión (@media print):
- Ocultar cabecera, buscador y botones de acción
- Imprimir título, esquema SVG, pasos, simulador y notas`,
    youtubeSearchQuery: 'compartir estado url hash whatsapp media print css spa',
    quiz: {
      question: '¿Cómo impulsa el crecimiento orgánico el uso de hashes #e= sin servidor?',
      options: [
        'Quien recibe el enlace abre la herramienta preconfigurada en un clic sin crear cuenta',
        'Obliga a pagar suscripción antes de abrir el enlace',
        'Bloquea el almacenamiento local del navegador',
      ],
      correctIndex: 0,
      explanation:
        'Cero fricción para compartir planes y cálculos reales con clientes, alumnos o colegas.',
    },
    keywords: ['app', 'compartir', 'whatsapp', 'impresión', 'json', 'retención'],
    defaultExecHours: 3,
    defaultReviewHours: 2,
  },

  // VÍA 4: PRODUCTOS, AUDITORÍAS Y FLUJOS PARA EMPRESAS
  {
    id: 'business-1',
    trackId: 'business',
    order: 1,
    title: 'Diagnosticar Cuellos de Botella Medibles en Pymes',
    seoQuestion: '¿Cómo vender productos y flujos de IA a empresas y pymes que sí estén dispuestas a pagar?',
    directAnswer:
      'Detecta tareas administrativas repetitivas de 3 o más horas semanales —presupuestos, triaje de soporte o actualización de manuales— y cuantifica su coste actual en minutos y errores.',
    deepExplanation:
      'Las pymes no compran experimentos tecnológicos; compran recuperar horas de equipo y evitar fallos con clientes. Medir la línea base hace evidente el retorno.',
    steps: [
      'Elige un sector cercano (inmobiliarias, clínicas, despachos, ecommerce o talleres).',
      'Pregunta a 5 responsables qué tarea documental o de bandeja de entrada consume más horas cada semana.',
      'Calcula el coste mensual actual (minutos × frecuencia semanal × coste/hora del equipo).',
      'Prioriza procesos donde una plantilla estructurada + revisión humana reduzca el tiempo un 40% o más.',
    ],
    templateTitle: 'Guion de Auditoría B2B en 15 Minutos',
    templateContent: `1. ¿Cómo gestionáis hoy [presupuestos / altas / consultas frecuentes]?
2. ¿Dónde copiáis y pegáis la misma información o corregís formatos a mano?
3. ¿Cuántas veces por semana ocurre y cuántos minutos toma cada vez?
4. ¿Qué coste tiene si sale un dato erróneo al cliente?
Fórmula Base:
(Minutos ÷ 60) × Veces/semana × 4,33 × Coste hora = Coste mensual del cuello de botella`,
    youtubeSearchQuery: 'auditoria procesos ia pymes b2b diagnostico ahorro horas',
    quiz: {
      question: '¿Qué dato debes medir antes de presentar una propuesta de IA a una pyme?',
      options: [
        'Cuántos tecnicismos de modelos puedes meter en la presentación',
        'Minutos semanales actuales, frecuencia de errores y coste laboral del proceso elegido',
        'Si quieren despedir a toda la plantilla',
      ],
      correctIndex: 1,
      explanation:
        'Sin línea base medible es imposible justificar una inversión B2B seria.',
    },
    keywords: ['empresa', 'pyme', 'b2b', 'auditoría', 'diagnóstico', 'roi', 'horas'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'business-2',
    trackId: 'business',
    order: 2,
    title: 'Empaquetar Kits Operativos (SOPs, Triaje y Hojas de Cálculo)',
    seoQuestion: '¿Qué entregable concreto puedes vender como producto de IA a una empresa sin programar software a medida?',
    directAnswer:
      'Un kit operativo estandarizado que incluye prompts validados, reglas de entrada/salida, plantillas de hojas de cálculo y un manual SOP de 1 página para el equipo.',
    deepExplanation:
      'Empaquetar el entregable evita desarrollos frágiles y te permite implantar la solución en días con calidad reproducible.',
    steps: [
      'Define disparador, campos obligatorios de entrada y formato exacto de salida.',
      'Adjunta 3 casos reales ("entrada válida -> salida esperada") para homogeneizar resultados.',
      'Incorpora plantillas de Excel/Sheets o macros de respuesta si hay datos tabulares.',
      'Entrega el paquete con una sesión práctica de 30 minutos para el personal.',
    ],
    templateTitle: 'Estructura de Kit Operativo B2B',
    templateContent: `Kit Operativo: [NOMBRE DEL PROCESO]
1. Cuándo usar (y cuándo NO usar) este flujo
2. Checklist de datos previos necesarios
3. Biblioteca de Prompts / Plantillas probadas en 5 casos reales
4. Plantilla de hoja de cálculo o documento final
5. Lista de verificación humana de 60 segundos antes del envío`,
    youtubeSearchQuery: 'manuales sop plantillas operativas flujos ia para empresas',
    quiz: {
      question: '¿Por qué es clave incluir reglas de "cuándo NO usar" y ejemplos reales en un kit para pymes?',
      options: [
        'Para abultar el documento',
        'Para evitar usos indebidos y asegurar calidad uniforme entre empleados',
        'Para eliminar cualquier formación inicial',
      ],
      correctIndex: 1,
      explanation:
        'Las reglas claras evitan errores operativos cuando distintas personas usan el flujo.',
    },
    keywords: ['empresa', 'kit', 'sop', 'plantillas', 'hojas', 'b2b', 'flujos'],
    defaultExecHours: 7,
    defaultReviewHours: 3,
  },
  {
    id: 'business-3',
    trackId: 'business',
    order: 3,
    title: 'Privacidad de Datos, Confidencialidad y Control Humano (QA)',
    seoQuestion: '¿Cómo garantizar privacidad y evitar errores de alucinación al implantar IA en empresas?',
    directAnswer:
      'Aplica anonimización previa de datos personales, configura entornos sin retención para entrenamiento y exige validación humana obligatoria antes de cualquier envío externo.',
    deepExplanation:
      'La mayor preocupación de una pyme es filtrar datos de clientes o enviar presupuestos equivocados. Un protocolo escrito de higiene de datos genera confianza inmediata.',
    steps: [
      'Entrega una guía de anonimización: sustituir nombres, NIF/DNI, teléfonos y cuentas bancarias antes de procesar texto.',
      'Verifica qué planes profesionales desactivan el uso de datos para entrenamiento.',
      'Establece una puerta de revisión humana obligatoria antes de enviar correos, facturas o contratos.',
      'Realiza pruebas con 10 entradas desordenadas para comprobar cómo responde el flujo.',
    ],
    templateTitle: 'Protocolo de Higiene de Datos y Revisión Humana',
    templateContent: `ANONIMIZACIÓN PREVIA OBLIGATORIA:
[ ] Sustituir nombres de clientes -> [CLIENTE_A]
[ ] Eliminar DNI/NIF, teléfonos, correos y datos bancarios
[ ] Mantener tarifas confidenciales en hojas locales

CONTROL HUMANO ANTES DE ENVIAR:
[ ] Cifras contrastadas con CRM o presupuesto original
[ ] Tono acorde a la política de la empresa
[ ] Cero fechas o compromisos inventados`,
    youtubeSearchQuery: 'privacidad datos rgpd empresas ia control humano qa',
    quiz: {
      question: '¿Qué debe ocurrir siempre antes de enviar al cliente final un correo o presupuesto redactado con IA?',
      options: [
        'Envío automático sin lectura previa',
        'Revisión humana de cifras, compromisos y datos contra el registro oficial',
        'Pegar datos fiscales reales en chats públicos gratuitos',
      ],
      correctIndex: 1,
      explanation:
        'La supervisión humana protege a la empresa frente a errores de precio y fugas de datos.',
    },
    keywords: ['empresa', 'privacidad', 'rgpd', 'confidencialidad', 'qa', 'b2b'],
    defaultExecHours: 3,
    defaultReviewHours: 3,
  },
  {
    id: 'business-4',
    trackId: 'business',
    order: 4,
    title: 'Propuestas B2B Ancladas en ROI y Ahorro Medible de Horas',
    seoQuestion: '¿Cómo fijar precios a auditorías y productos de IA para pymes sin malvender tu trabajo?',
    directAnswer:
      'Ancla el precio cerrado del proyecto al 10%–25% del ahorro anual medido en horas y reducción de errores, detallando entregables y límites claros de alcance.',
    deepExplanation:
      'Cobrar por horas penaliza tu eficiencia. Si un kit ahorra 6 horas semanales a un equipo (~300 horas al año), un precio fijo por entregable hace obvio el retorno y protege tu margen.',
    steps: [
      'Abre la propuesta resumiendo el coste actual del cuello de botella medido en la Lección 4.1.',
      'Ofrece dos opciones limpias: Auditoría + Hoja de Ruta vs. Implantación Completa + Formación.',
      'Detalla entregables, plazo (ej. 14 días) y qué desarrollos quedan excluidos.',
      'Programa una revisión a los 14 días para medir minutos reales ahorrados y documentar el caso.',
    ],
    templateTitle: 'Propuesta B2B de 1 Página Basada en ROI',
    templateContent: `1. Situación Actual Medida: ~[X] h/semana ([Y] h/año) en [PROCESO].
2. Solución Propuesta: Kit Operativo [NOMBRE] + Protocolo de Privacidad + Formación.
3. Entregables y Plazo (14 días):
   - Informe de auditoría y métricas base
   - Plantillas probadas y manual SOP
   - Sesión de formación (45 min) + revisión a 14 días
4. Inversión Cerrada: [PRECIO] €/$ (Amortización estimada en [Z] semanas).
5. Límites de Alcance: No incluye integraciones de software a medida salvo presupuesto aparte.`,
    youtubeSearchQuery: 'como hacer propuesta comercial b2b precio basado en valor roi',
    quiz: {
      question: '¿Por qué suele ser mejor cobrar por entregable cerrado que por horas en kits operativos?',
      options: [
        'El cliente conoce el precio y retorno de antemano, y tú mejoras tu tarifa efectiva al reutilizar plantillas probadas',
        'Oculta qué se va a entregar hasta el final',
        'Impide definir plazos de entrega',
      ],
      correctIndex: 0,
      explanation:
        'Alinea presupuesto predecible para la empresa con rentabilidad sana para ti.',
    },
    keywords: ['empresa', 'precio', 'propuesta', 'roi', 'b2b', 'cliente', 'ventas'],
    defaultExecHours: 3,
    defaultReviewHours: 2,
  },

  // VÍA 5: SERVICIOS FREELANCE, CONSULTORÍA Y MICRO-FORMACIÓN
  {
    id: 'services-1',
    trackId: 'services',
    order: 1,
    title: 'Paquetizar un Servicio Freelance Acotado por Entregable',
    seoQuestion: '¿Cómo empezar a ofrecer servicios freelance con IA sin quedar atrapado en encargos ambiguos?',
    directAnswer:
      'Convierte una habilidad repetible —briefings SEO, limpieza de SOPs o reestructuración de catálogos— en un paquete de precio fijo con requisitos de entrada y plazo cerrado.',
    deepExplanation:
      'Decir "hago consultoría de IA" genera desconfianza y revisiones infinitas. Un paquete concreto ("Reescritura editorial de 10 artículos de ayuda con verificación humana en 48h") facilita la compra.',
    steps: [
      'Elige un resultado que ya sepas entregar con control de calidad humano.',
      'Fija número exacto de piezas, formato de entrega, plazo y rondas de cambios (ej. 1 ronda).',
      'Prepara una muestra anónima de "Antes y Después" en PDF para enseñar el salto de calidad.',
      'Resume la oferta en una ficha clara lista para enviar por correo o LinkedIn.',
    ],
    templateTitle: 'Ficha de Servicio Freelance Paquetizado',
    templateContent: `Servicio: [Entregable Concreto + Plazo]
Para quién: [Perfil / Sector]
Qué me envías: [2-3 insumos básicos]
Qué recibes en [X] días hábiles:
- [Entregable 1]
- [Entregable 2]
- Revisión humana de exactitud y estilo (1 ronda incluida)
Precio Cerrado: [PRECIO] €/$ | Límite de alcance: [Frontera clara]`,
    youtubeSearchQuery: 'servicios productizados freelance precios cerrados entregables',
    quiz: {
      question: '¿Qué ventaja tiene un servicio paquetizado frente a la "consultoría genérica"?',
      options: [
        'El cliente entiende al instante qué compra, cuánto cuesta y cuándo lo recibe',
        'Obliga a ofrecer cambios ilimitados gratis',
        'Oculta el precio hasta terminar',
      ],
      correctIndex: 0,
      explanation:
        'La claridad reduce la fricción de compra y frena el desbordamiento de alcance.',
    },
    keywords: ['servicios', 'freelance', 'paquete', 'cliente', 'oferta', 'entregable'],
    defaultExecHours: 5,
    defaultReviewHours: 2,
  },
  {
    id: 'services-2',
    trackId: 'services',
    order: 2,
    title: 'Validar Demanda con Clientes Piloto Antes de Grabar un Curso',
    seoQuestion: '¿Cómo crear y vender micro-formación con IA sin perder meses grabando vídeos que nadie compra?',
    directAnswer:
      'Vende primero un taller en directo de 90 minutos a 5–10 asistentes usando un temario claro, y graba la versión final solo a partir de las dudas reales que surjan.',
    deepExplanation:
      'Grabar 10 horas antes de vender es el error más caro en formación. Validar en directo confirma disposición a pagar y ajusta los ejemplos a problemas reales.',
    steps: [
      'Redacta un temario de 4 bloques centrado en una habilidad laboral concreta.',
      'Ofrece un grupo piloto reducido (máx. 10 plazas) a contactos o clientes previos.',
      'Imparte la sesión apoyado en plantillas y anota cada pregunta que hagan los alumnos.',
      'Empaqueta las plantillas mejoradas y lecciones breves en una micro-formación asíncrona.',
    ],
    templateTitle: 'Mensaje de Pre-Validación de Taller Piloto',
    templateContent: `Voy a impartir una sesión práctica en directo (90 min) el [FECHA] para [PERFIL] sobre [TAREA CONCRETA].
Incluye:
1. [Plantilla / Checklist 1]
2. Caso práctico paso a paso
3. Resolución de dudas sobre tu flujo real
Solo 10 plazas piloto a [PRECIO] €/$ (garantía de reembolso si no te ahorra tiempo).
Responde "PILOTO" y te envío el temario de 4 puntos.`,
    youtubeSearchQuery: 'validar micro curso taller en vivo antes de grabar',
    quiz: {
      question: '¿Por qué conviene impartir un taller piloto en directo antes de producir un curso completo?',
      options: [
        'Valida que hay compradores reales y revela qué pasos generan dudas de verdad',
        'Evita tener que preparar materiales prácticos',
        'Exige alquilar un estudio de grabación desde el día uno',
      ],
      correctIndex: 0,
      explanation:
        'Cobrar la edición piloto protege tu tiempo y mejora el contenido con preguntas auténticas.',
    },
    keywords: ['servicios', 'formación', 'curso', 'taller', 'validación', 'cliente'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'services-3',
    trackId: 'services',
    order: 3,
    title: 'Cálculo de Márgenes, Tarifa Efectiva y Límites de Alcance',
    seoQuestion: '¿Cómo calcular tu tarifa y margen real si la IA acelera el borrador pero la revisión lleva tiempo?',
    directAnswer:
      'Suma siempre horas de borrador, edición humana, reuniones y coste de herramientas; divide la ganancia neta entre el total de horas para conocer tu tarifa efectiva real.',
    deepExplanation:
      'Muchos freelance pierden dinero porque cuentan solo 20 minutos de prompt y olvidan 3 horas de reuniones, contraste de datos, cambios de formato y gestión.',
    steps: [
      'Cronometra tus primeras 3 entregas completas (reunión, borrador, QA humano, cambios y facturación).',
      'Introduce las cifras reales en el Simulador de Viabilidad de EarnAICue.',
      'Fija una tarifa mínima por hora efectiva; si un paquete cae por debajo, sube precio o limita revisiones.',
      'Incluye por escrito la tarifa de extras antes de empezar.',
    ],
    templateTitle: 'Cláusula de Alcance y Revisiones',
    templateContent: `Política de Alcance y Revisiones:
- Incluye: [N] entregables según briefing y 1 ronda consolidada de ajustes en los 5 días hábiles posteriores.
- Garantía de QA Humano: Revisión manual de datos y estilo antes de cada entrega.
- Extras fuera de alcance: Nuevos temas, ampliaciones o cambios de formato se presupuestan aparte a [TARIFA] €/h.`,
    youtubeSearchQuery: 'calcular tarifa efectiva freelance margen real evitar scope creep',
    quiz: {
      question: '¿Por qué un paquete freelance asistido por IA puede acabar siendo poco rentable?',
      options: [
        'Las reuniones, revisiones no acotadas y el control de calidad humano consumen mucho más tiempo que el borrador',
        'Las herramientas de IA cobran por palabra leída por el cliente',
        'Subir los precios reduce el margen neto',
      ],
      correctIndex: 0,
      explanation:
        'Medir las horas totales reales evita fijar precios por debajo de tu umbral rentable.',
    },
    keywords: ['servicios', 'precio', 'tarifa', 'margen', 'horas', 'freelance'],
    defaultExecHours: 3,
    defaultReviewHours: 3,
  },
  {
    id: 'services-4',
    trackId: 'services',
    order: 4,
    title: 'Fidelización de Clientes, Checklists QA e Igualas Mensuales',
    seoQuestion: '¿Cómo convertir proyectos puntuales con IA en ingresos mensuales recurrentes con clientes?',
    directAnswer:
      'Propón un servicio ligero mensual de "Auditoría y Actualización" para mantener vigentes guías, SOPs o briefs del cliente con un informe mensual de calidad.',
    deepExplanation:
      'Captar clientes nuevos cada semana agota el margen. Cuando el cliente ya confía en tu criterio, mantener actualizados sus procesos y textos cada mes resulta una renovación natural.',
    steps: [
      'Entrega el primer proyecto en plazo acompañado de un resumen de mejoras detectadas.',
      'Ofrece un plan mensual acotado (ej. actualizar 4 documentos/SOPs + revisión de exactitud).',
      'Envía un breve informe mensual indicando qué errores se corrigieron y prioridades del mes siguiente.',
      'Pide una recomendación o testimonio concreto cuando el cliente confirme ahorro de tiempo.',
    ],
    templateTitle: 'Informe Mensual de Mantenimiento y QA',
    templateContent: `Resumen Mensual de Calidad — [CLIENTE] ([MES])
1. Activos Revisados y Actualizados: [Lista de X guías / SOPs]
2. Datos o Enlaces Desactualizados Corregidos: [Detalle]
3. Nuevas Plantillas / Briefs Entregados: [Enlaces]
4. Prioridades del Próximo Mes: [2-3 acciones concretas]`,
    youtubeSearchQuery: 'convertir clientes puntuales en igualas mensuales freelance',
    quiz: {
      question: '¿Qué justifica una iguala mensual recurrente tras entregar el proyecto inicial?',
      options: [
        'Auditorías periódicas de exactitud, actualización continua ante cambios y reportes claros de valor',
        'Enviar exactamente el mismo archivo sin tocar cada mes',
        'Retener los archivos editables del cliente',
      ],
      correctIndex: 0,
      explanation:
        'Mantener vigentes los activos y detectar fallos a tiempo ahorra trabajo continuo al cliente.',
    },
    keywords: ['servicios', 'fidelización', 'iguala', 'retainer', 'cliente', 'qa'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
];
