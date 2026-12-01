import type {LangCode} from '@/src/constants/seo';
import type {AffiliateItem, FaqEntry, SeoArticleSection} from '@/src/types/course';

export interface LocalizedSeoExtras {
  seoSections: SeoArticleSection[];
  faqs: FaqEntry[];
  affiliateItems: AffiliateItem[];
  transparentNoticeText: string;
}

export const SEO_EXTRAS_BY_LANG: Partial<Record<LangCode, LocalizedSeoExtras>> = {
  fr: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'Quel parcours IA correspond le mieux à votre profil, temps disponible et compétences ?',
        lead: 'Le choix dépend de votre préférence entre la création d’actifs durables (livres, sites SEO, micro-apps) et la génération rapide de trésorerie via le B2B ou le freelance.',
        paragraphs: [
          'Si vous maîtrisez un domaine et aimez structurer des guides, le Parcours 1 (Livres & Guides Pratiques) transforme un problème concret en produit éditorial sans réunions clients. Si vous avez 4 à 9 mois devant vous, le Parcours 2 (Sites de Niche SEO & AdSense) combine contenu vérifié et calculateurs utiles.',
          'Pour éviter les factures d’API récurrentes, le Parcours 3 (Micro-Apps Client-Side) exécute une logique déterministe dans le navigateur. Pour des revenus rapides, les Parcours 4 (Workflows B2B) et 5 (Services Freelance) vendent un gain de temps mesurable.',
        ],
      },
      {
        id: 'books-value',
        question: 'Comment créer des livres et guides avec l’IA qui apportent une vraie valeur sans remplissage ?',
        lead: 'Les lecteurs repèrent immédiatement les textes IA bruts. Un guide rentable résout un problème précis avec des faits vérifiés et des modèles pratiques.',
        paragraphs: [
          'Analysez les avis 2 étoiles des livres existants et les questions techniques récurrentes avant de rédiger le plan. L’IA assiste la structure et le premier jet, jamais la validation finale.',
          'Passez chaque chapitre au crible : vérification des sources, suppression des phrases creuses et ajout d’exemples ou listes de contrôle actionnables.',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'Comment monétiser des sites et micro-apps avec l’IA sans nuire à l’UX ni au SEO ?',
        lead: 'Les moteurs de recherche privilégient les pages rapides répondant directement à l’intention utilisateur, sans sauts visuels publicitaires.',
        paragraphs: [
          'Associez chaque article de fond à un outil interactif exécuté côté client et déployé en statique rapide.',
          'Réservez une hauteur minimale fixe pour AdSense afin de garder un CLS à zéro, et limitez l’affiliation aux produits réellement utiles avec rel="sponsored nofollow noopener".',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'Comment packager des solutions et workflows IA pour les PME et clients B2B ?',
        lead: 'Les entreprises achètent la réduction d’erreurs et d’heures manuelles, pas des prompts isolés.',
        paragraphs: [
          'Auditez un seul goulot d’étranglement (triage support, devis, tableurs, procédures internes), chiffrez les heures hebdomadaires actuelles et livrez un kit documenté avec règles de confidentialité.',
        ],
      },
      {
        id: 'avoid-scams',
        question: 'Comment éviter les arnaques, hallucinations IA et promesses de gains rapides ?',
        lead: 'Méfiez-vous de toute promesse de revenu passif automatique sans validation commerciale ni relecture humaine.',
        paragraphs: [
          'Traitez chaque sortie IA comme un brouillon à vérifier et calculez vos marges nettes réelles incluant le temps de contrôle qualité.',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: 'Peut-on générer des revenus avec l’IA sans coder ni payer d’API coûteuses ?',
        answer: 'Oui. Les parcours 1, 4 et 5 ne demandent aucun code et le parcours 3 fonctionne sans API payante côté serveur.',
      },
      {
        id: 'faq-adsense-cls',
        question: 'Comment EarnAICue évite-t-il le décalage de mise en page (CLS) avec AdSense ?',
        answer: 'Chaque emplacement publicitaire dispose d’une hauteur minimale réservée et reste séparé des tutoriels, du SVG et des boutons.',
      },
      {
        id: 'faq-youtube',
        question: 'Pourquoi proposer des recherches YouTube et un lecteur local optionnel ?',
        answer: 'Pour éviter les vidéos supprimées ou inventées tout en vous permettant de tester tout ID YouTube valide localement.',
      },
      {
        id: 'faq-privacy',
        question: 'Où sont stockées mes notes, leçons cochées et estimations ?',
        answer: 'Uniquement dans le localStorage de votre navigateur, avec export/import JSON et partage par hash #e=.',
      },
    ],
    affiliateItems: [
      {
        title: 'Livres sur les Modèles Économiques, Ventes B2B & SEO',
        description: 'Ouvrages de référence sur la rentabilité unitaire, le SEO et la vente B2B.',
        query: 'livres modeles economiques seo vente b2b',
      },
      {
        title: 'Carnets de Planification, Agendas & Tableaux Blancs',
        description: 'Outils papier pour structurer vos plans de livres, clusters SEO et sprints.',
        query: 'carnet planification agenda tableau blanc bureau',
      },
      {
        title: 'Micros USB & Webcams pour Appels Clients et Cours',
        description: 'Équipement audio/vidéo fiable pour audits B2B et micro-formations.',
        query: 'microphone usb webcam reunion formation',
      },
      {
        title: 'Claviers Ergonomiques & Supports Ordinateur',
        description: 'Confort postural pour les longues sessions d’édition et d’analyse.',
        query: 'clavier ergonomique support ordinateur portable',
      },
    ],
    transparentNoticeText:
      'Cours 100 % côté client sur 5 parcours spécialisés, tutoriels étape par étape et estimateur de marge. Usage strictement éducatif — les exemples chiffrés sont illustratifs sans garantie de revenus.',
  },
  de: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'Welcher KI-Weg passt am besten zu Ihrem Profil, Ihrer Zeit und Ihren Fähigkeiten?',
        lead: 'Entscheiden Sie zwischen langfristigen digitalen Assets (Bücher, SEO-Seiten, Mikro-Apps) und schnelleren Einnahmen durch B2B-Prozesse oder Freelance-Pakete.',
        paragraphs: [
          'Weg 1 (Bücher & Ratgeber) eignet sich für strukturierte Fachautoren ohne Kundenakquise. Weg 2 (SEO-Nischensites & AdSense) baut über 4 bis 9 Monate organischen Traffic rund um nützliche Tools auf.',
          'Weg 3 (Client-Side-Mikro-Apps) spart laufende API-Kosten. Wege 4 und 5 bieten den schnellsten Cashflow durch messbare Zeitersparnis für KMU.',
        ],
      },
      {
        id: 'books-value',
        question: 'Wie erstellt man mit KI Bücher und Ratgeber mit echtem Mehrwert statt leerer Floskeln?',
        lead: 'Leser erkennen unredigierte KI-Texte sofort. Erfolgreiche Ratgeber lösen ein klares Problem mit geprüften Fakten und konkreten Checklisten.',
        paragraphs: [
          'Analysieren Sie 2-Sterne-Bewertungen bestehender Fachbücher, erstellen Sie eine problemorientierte Gliederung und prüfen Sie jede Zahl manuell vor der Veröffentlichung.',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'Wie monetarisiert man Websites und Apps mit KI ohne UX oder SEO zu schädigen?',
        lead: 'Suchmaschinen belohnen schnelle statische Seiten, klare Antworten, echte Browser-Werkzeuge und werbliche Container ohne Layout-Sprünge (CLS = 0).',
        paragraphs: [
          'Reservieren Sie feste Mindesthöhen für AdSense-Flächen und kennzeichnen Sie kontextuelle Affiliate-Links sauber mit rel="sponsored nofollow noopener".',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'Wie schnürt man KI-Lösungen und Workflows für Unternehmen und KMU?',
        lead: 'Unternehmen kaufen keine losen Prompts, sondern reduzierte Fehlerquoten und dokumentierte Prozesse mit klarem Datenschutz.',
        paragraphs: [
          'Messen Sie zunächst die wöchentliche Zeit eines Engpasses (Support, Angebote, Tabellen) und kalkulieren Sie Festpreise anhand der eingesparten Arbeitsstunden.',
        ],
      },
      {
        id: 'avoid-scams',
        question: 'Wie vermeidet man Betrug, KI-Halluzinationen und unrealistische Schnell-Reich-Versprechen?',
        lead: 'Jedes System, das automatisches Einkommen ohne menschliche Prüfung und Vertrieb verspricht, verkauft Illusionen.',
        paragraphs: [
          'Prüfen Sie alle Fakten gegen Primärquellen und rechnen Sie Ihre echten Korrektur- und Toolkosten im Kalkulator durch.',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: 'Kann man ohne Programmierkenntnisse und hohe API-Kosten starten?',
        answer: 'Ja. Wege 1, 4 und 5 erfordern keinen Code, und Weg 3 läuft deterministisch ohne laufende KI-API-Gebühren.',
      },
      {
        id: 'faq-adsense-cls',
        question: 'Wie verhindert EarnAICue Layout-Verschiebungen (CLS) bei AdSense?',
        answer: 'Feste Mindesthöhen und klare Trennung von Lerninhalten, SVG-Diagramm und Buttons halten das Layout stabil.',
      },
      {
        id: 'faq-youtube',
        question: 'Warum gibt es YouTube-Suchlinks und ein lokales Video-ID-Feld?',
        answer: 'So vermeiden wir defekte Video-Links und Sie können geprüfte YouTube-IDs jederzeit lokal einbinden.',
      },
      {
        id: 'faq-privacy',
        question: 'Wo werden Fortschritt, Notizen und Berechnungen gespeichert?',
        answer: 'Ausschließlich lokal im localStorage Ihres Browsers, inklusive JSON-Export/Import und #e=-Teilen.',
      },
    ],
    affiliateItems: [
      {
        title: 'Fachbücher zu Geschäftsmodellen, B2B-Vertrieb & SEO',
        description: 'Praxisorientierte Lektüre zu Unit Economics, Suchmaschinenoptimierung und B2B-Beratung.',
        query: 'fachbuch geschäftsmodelle seo b2b vertrieb',
      },
      {
        title: 'Planungsnotizbücher, Kalender & Whiteboards',
        description: 'Analoge Strukturhilfen für Buchkapitel, Themencluster und Kundenprojekte.',
        query: 'notizbuch planer whiteboard schreibtisch',
      },
      {
        title: 'USB-Mikrofone & Webcams für Kundengespräche',
        description: 'Klare Audio- und Videoqualität für B2B-Audits und Micro-Kurse.',
        query: 'usb mikrofon webcam konferenz',
      },
      {
        title: 'Ergonomische Tastaturen & Laptop-Ständer',
        description: 'Rückenschonendes Setup für lange Schreib- und Analysesitzungen.',
        query: 'ergonomische tastatur laptop ständer',
      },
    ],
    transparentNoticeText:
      '100 % Client-Side-Lernplattform mit 5 spezialisierten Wegen, Anleitungen und Margenkalkulator. Nur zu Bildungszwecken — Einkommensbeispiele sind unverbindlich.',
  },
  pt: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'Qual trilha combina melhor com seu perfil, tempo disponível e conhecimentos?',
        lead: 'Escolha entre construir ativos digitais próprios (livros, sites SEO, micro-apps) ou gerar caixa mais rápido resolvendo gargalos de empresas e clientes.',
        paragraphs: [
          'A Trilha 1 (Livros e Guias) é ideal para quem gosta de estruturar soluções sem reuniões comerciais. A Trilha 2 (Sites de Nicho e AdSense) recompensa consistência em 4 a 9 meses quando unida a ferramentas úteis.',
          'A Trilha 3 (Micro-Apps Client-Side) elimina custos recorrentes de API. Já as Trilhas 4 e 5 entregam retorno direto via economia de horas em PMEs.',
        ],
      },
      {
        id: 'books-value',
        question: 'Como criar livros e guias com IA que entreguem valor real sem enchimento?',
        lead: 'Leitores percebem rapidamente textos genéricos sem revisão. Foque em um problema urgente, dados checados e checklists executáveis.',
        paragraphs: [
          'Pesquise dúvidas reais antes de montar o sumário e aplique revisão humana rigorosa em fatos, exemplos e formatação.',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'Como monetizar sites e apps com IA sem prejudicar UX nem SEO?',
        lead: 'Páginas estáticas rápidas, utilidades reais no navegador e blocos AdSense com altura fixa garantem Core Web Vitals saudáveis.',
        paragraphs: [
          'Use links afiliados contextuais apenas onde ajudam o leitor, com rel="sponsored nofollow noopener" e aviso claro.',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'Como empacotar soluções e fluxos de IA para empresas e clientes?',
        lead: 'Empresas compram redução de erros e horas economizadas com privacidade, nunca prompts soltos.',
        paragraphs: [
          'Diagnostique um processo repetitivo, meça o tempo atual e apresente uma proposta de escopo fechado com revisão humana.',
        ],
      },
      {
        id: 'avoid-scams',
        question: 'Como evitar golpes, alucinações de IA e promessas irreais de ganho rápido?',
        lead: 'Desconfie de renda passiva automática sem validação de mercado, revisão técnica ou cálculo de margem.',
        paragraphs: [
          'Audite todas as informações e use a calculadora de viabilidade antes de investir tempo em escala.',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: 'Posso começar sem saber programar e sem pagar APIs caras?',
        answer: 'Sim. As trilhas 1, 4 e 5 não exigem código, e a trilha 3 roda 100% determinística no navegador.',
      },
      {
        id: 'faq-adsense-cls',
        question: 'Como o EarnAICue evita saltos de layout (CLS) no AdSense?',
        answer: 'Os blocos reservados têm altura mínima fixa e ficam separados dos tutoriais, SVG e botões.',
      },
      {
        id: 'faq-youtube',
        question: 'Por que usar buscas curadas no YouTube e um campo local de vídeo?',
        answer: 'Evita links quebrados e permite validar qualquer ID oficial do YouTube localmente.',
      },
      {
        id: 'faq-privacy',
        question: 'Onde ficam salvos meu progresso, notas e cálculos?',
        answer: 'No localStorage do seu navegador, com backup em JSON e compartilhamento via #e=.',
      },
    ],
    affiliateItems: [
      {
        title: 'Livros sobre Modelos de Negócio, Vendas B2B e SEO',
        description: 'Leituras práticas para estruturar ofertas, SEO e vendas consultivas.',
        query: 'livros modelos de negocio seo vendas b2b',
      },
      {
        title: 'Cadernos de Planejamento, Agendas e Quadros Brancos',
        description: 'Apoio físico para mapear sumários, clusters de conteúdo e entregas.',
        query: 'caderno planejamento agenda quadro branco',
      },
      {
        title: 'Microfones USB e Webcams para Reuniões e Cursos',
        description: 'Áudio e vídeo nítidos para diagnósticos B2B e micro-treinamentos.',
        query: 'microfone usb webcam reunioes',
      },
      {
        title: 'Teclados Ergonômicos e Suportes de Notebook',
        description: 'Conforto para longas jornadas de redação, edição e planilhas.',
        query: 'teclado ergonomico suporte notebook',
      },
    ],
    transparentNoticeText:
      'Curso 100% client-side com 5 trilhas especializadas, tutoriais passo a passo e estimador de margem. Fins educativos — exemplos ilustrativos sem garantia de ganhos.',
  },
  ar: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'أي مسار يناسب خبرتك ووقتك ومهاراتك الحالية بشكل أفضل؟',
        lead: 'يعتمد الاختيار على تفضيلك لبناء أصول طويلة المدى (كتب، مواقع، تطبيقات مصغرة) أو تحقيق تدفق نقدي أسرع عبر حل مشكلات الشركات والعمل الحر.',
        paragraphs: [
          'المسار 1 (الكتب والأدلة العملية) يناسب أصحاب المعرفة المنظمة دون الحاجة لاجتماعات مبيعات. المسار 2 (مواقع SEO وAdSense) ينمو خلال 4 إلى 9 أشهر عند دمجه بأدوات حقيقية.',
          'المسار 3 (التطبيقات المصغرة في المتصفح) يتجنب تكاليف API المتكررة، بينما يوفر المساران 4 و5 دخلاً أسرع عبر توفير ساعات عمل قابلة للقياس للشركات.',
        ],
      },
      {
        id: 'books-value',
        question: 'كيف تصنع كتبًا وأدلة بالذكاء الاصطناعي تقدم قيمة حقيقية دون حشو؟',
        lead: 'يكتشف القراء النصوص الآلية غير المراجعة فورًا. الكتاب الناجح يعالج مشكلة محددة ببيانات موثقة وقوائم تطبيق عملية.',
        paragraphs: [
          'ابدأ بفحص تقييمات القراء السلبية للكتب المشابهة ثم راجع كل رقم ومصدر بشريًا قبل التنسيق والنشر.',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'كيف تحقق دخلاً من المواقع والتطبيقات دون الإضرار بتجربة المستخدم أو SEO؟',
        lead: 'الصفحات السريعة التي تجيب فورًا مع أداة تفاعلية وإعلانات ثابتة الارتفاع دون إزاحة (CLS = 0) تحظى بأفضل أداء.',
        paragraphs: [
          'احجز ارتفاعًا ثابتًا لإعلانات AdSense واستخدم روابط التسويق بالعمولة السياقية بوضوح مع وسم sponsored.',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'كيف تصمم حزم ومنتجات ذكاء اصطناعي للشركات الصغيرة والمتوسطة؟',
        lead: 'الشركات تدفع مقابل تقليل الأخطاء وتوفير الوقت وحماية البيانات، لا مقابل أوامر نصية عشوائية.',
        paragraphs: [
          'شخّص نقطة اختناق واحدة، قِس الدقائق المهدرة أسبوعيًا، وقدّم حزمة موثقة بنطاق واضح ومراجعة بشرية.',
        ],
      },
      {
        id: 'avoid-scams',
        question: 'كيف تتجنب الاحتيال والهلوسة والوعود غير الواقعية بالثراء السريع؟',
        lead: 'تجنب أي وعود بدخل سلبي فوري دون تحقق من السوق أو مراجعة جودة أو حساب هامش الربح.',
        paragraphs: [
          'عامل كل مخرج من الذكاء الاصطناعي كمسودة تحتاج تدقيقًا واحسب ساعات المراجعة في حاسبة الجدوى.',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: 'هل يمكنني البدء دون برمجة أو اشتراكات API مكلفة؟',
        answer: 'نعم، المسارات 1 و4 و5 لا تتطلب برمجة، والمسار 3 يعمل محليًا بالكامل دون رسوم API مستمرة.',
      },
      {
        id: 'faq-adsense-cls',
        question: 'كيف يمنع EarnAICue إزاحة التصميم (CLS) في إعلانات AdSense؟',
        answer: 'كل حاوية إعلانية محجوزة بارتفاع ثابت ومعزولة تمامًا عن الدروس والأزرار والرسم التوضيحي.',
      },
      {
        id: 'faq-youtube',
        question: 'لماذا تعتمد الدروس على روابط بحث يوتيوب وحقل محلي للفيديو؟',
        answer: 'لتجنب الروابط المعطلة أو المعرفات الوهمية، مع إتاحة تجربة أي معرف فيديو موثوق محليًا.',
      },
      {
        id: 'faq-privacy',
        question: 'أين تُحفظ بيانات تقدمي وملاحظاتي؟',
        answer: 'تُحفظ محليًا في متصفحك فقط عبر localStorage مع تصدير واستيراد JSON ومشاركة #e=.',
      },
    ],
    affiliateItems: [
      {
        title: 'كتب نماذج الأعمال والمبيعات B2B وSEO',
        description: 'مراجع عملية لفهم اقتصاديات المشاريع واستراتيجيات البحث والمبيعات.',
        query: 'business models seo b2b sales books',
      },
      {
        title: 'دفاتر تخطيط وأجندات وألواح مكتبية',
        description: 'أدوات ورقية لتنظيم فصول الكتب وهيكلة موضوعات المواقع.',
        query: 'planning notebook desk whiteboard agenda',
      },
      {
        title: 'ميكروفونات USB وكاميرات لاجتماعات العملاء',
        description: 'صوت وصورة واضحان لجلسات التدقيق والاستشارات والتدريب.',
        query: 'usb microphone webcam streaming meetings',
      },
      {
        title: 'لوحات مفاتيح مريحة وحوامل حاسوب',
        description: 'دعم مريح لجلسات الكتابة والتحليل الطويلة.',
        query: 'ergonomic keyboard laptop stand',
      },
    ],
    transparentNoticeText:
      'منصة تعليمية تعمل 100% في المتصفح عبر 5 مسارات متخصصة، دروس عملية، وحاسبة هامش. للأغراض التعليمية فقط — أمثلة الدخل توضيحية وليست ضمانًا للأرباح.',
  },
  hi: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'आपकी प्रोफ़ाइल, समय और कौशल के अनुसार कौन सा AI ट्रैक सबसे उपयुक्त है?',
        lead: 'लंबे समय की डिजिटल संपत्ति (किताबें, SEO साइट्स, माइक्रो-ऐप्स) या त्वरित नकदी प्रवाह (B2B वर्कफ़्लो और फ़्रीलांस पैकेज) के बीच अपनी प्राथमिकता चुनें।',
        paragraphs: [
          'ट्रैक 1 (किताबें और गाइड) लेखन और विषय विशेषज्ञता वालों के लिए बेहतरीन है। ट्रैक 2 (SEO व AdSense) उपयोगी कैलकुलेटर के साथ 4 से 9 महीनों में स्थिर ट्रैफ़िक बनाता है।',
          'ट्रैक 3 (क्लाइंट-साइड ऐप्स) आवर्ती API खर्च से बचाता है, जबकि ट्रैक 4 और 5 छोटे व्यवसायों के समय की बचत कर सीधे आय देते हैं।',
        ],
      },
      {
        id: 'books-value',
        question: 'AI से ऐसी किताबें और गाइड कैसे बनाएं जो वास्तविक मूल्य दें, न कि सामान्य भराव?',
        lead: 'पाठक बिना संपादित AI सामग्री तुरंत पहचान लेते हैं। एक सटीक समस्या, सत्यापित तथ्य और व्यावहारिक चेकलिस्ट ही टिकाऊ बिक्री लाते हैं।',
        paragraphs: [
          'अध्याय लिखने से पहले 2-स्टार समीक्षाओं से कमियां खोजें और हर आंकड़े को मूल स्रोत से सत्यापित करें।',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'UX और SEO को नुकसान पहुंचाए बिना वेबसाइट और माइक्रो-ऐप्स से कमाई कैसे करें?',
        lead: 'तेज़ स्टैटिक लोडिंग, उपयोगी ब्राउज़र टूल और शून्य CLS वाले निश्चित-ऊंचाई AdSense ब्लॉक बेहतर परिणाम देते हैं।',
        paragraphs: [
          'संदर्भ के अनुरूप उपयोगी एफ़िलिएट लिंक स्पष्ट प्रकटीकरण और rel="sponsored nofollow noopener" के साथ जोड़ें।',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'व्यवसायों और क्लाइंट्स के लिए AI समाधान और वर्कफ़्लो कैसे पैकेज करें?',
        lead: 'कंपनियां प्रॉम्प्ट नहीं खरीदतीं—वे गलतियां कम करने और कर्मचारियों के घंटे बचाने वाले दस्तावेज़ीकृत सिस्टम खरीदती हैं।',
        paragraphs: [
          'एक बाधा को मापें, डेटा गोपनीयता नियम तय करें और स्पष्ट डिलीवरेबल मूल्य प्रस्तुत करें।',
        ],
      },
      {
        id: 'avoid-scams',
        question: 'धोखाधड़ी, AI भ्रम (hallucinations) और जल्दी अमीर बनने के झूठे दावों से कैसे बचें?',
        lead: 'बिना मानवीय समीक्षा और बाज़ार सत्यापन के स्वचालित निष्क्रिय आय का दावा करने वाले किसी भी मॉडल से दूर रहें।',
        paragraphs: [
          'हर आउटपुट की जांच करें और मार्जिन कैलकुलेटर में अपने समीक्षा घंटे अवश्य जोड़ें।',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: 'क्या बिना कोडिंग और महंगे API सब्सक्रिप्शन के शुरुआत की जा सकती है?',
        answer: 'हाँ, ट्रैक 1, 4 और 5 में कोडिंग की आवश्यकता नहीं है और ट्रैक 3 भी बिना बैकएंड API शुल्क के चलता है।',
      },
      {
        id: 'faq-adsense-cls',
        question: 'EarnAICue AdSense के लेआउट शिफ्ट (CLS) को कैसे रोकता है?',
        answer: 'प्रत्येक विज्ञापन कंटेनर के लिए निश्चित न्यूनतम ऊंचाई आरक्षित है और वह पाठ या बटन के ऊपर नहीं आता।',
      },
      {
        id: 'faq-youtube',
        question: 'प्रत्येक पाठ में YouTube खोज लिंक और लोकल वीडियो फ़ील्ड क्यों है?',
        answer: 'ताकि टूटे हुए लिंक न रहें और आप किसी भी सत्यापित YouTube ID को स्थानीय रूप से चलाकर देख सकें।',
      },
      {
        id: 'faq-privacy',
        question: 'मेरी प्रगति और नोट्स कहाँ सहेजे जाते हैं?',
        answer: 'केवल आपके ब्राउज़र के localStorage में, JSON बैकअप और #e= शेयर लिंक के साथ।',
      },
    ],
    affiliateItems: [
      {
        title: 'बिज़नेस मॉडल, B2B सेल्स और SEO की किताबें',
        description: 'इकाई अर्थशास्त्र, ऑर्गेनिक सर्च और B2B परामर्श की व्यावहारिक पुस्तकें।',
        query: 'business models seo b2b sales books',
      },
      {
        title: 'प्लानिंग नोटबुक, एजेंडा और डेस्क व्हाइटबोर्ड',
        description: 'पुस्तक की रूपरेखा और SEO क्लस्टर बनाने के लिए उपयोगी।',
        query: 'planning notebook desk whiteboard agenda',
      },
      {
        title: 'क्लाइंट कॉल और प्रशिक्षण के लिए USB माइक व वेबकैम',
        description: 'B2B ऑडिट और माइक्रो-कोर्स रिकॉर्डिंग के लिए स्पष्ट ऑडियो-वीडियो।',
        query: 'usb microphone webcam meetings',
      },
      {
        title: 'एर्गोनोमिक कीबोर्ड और लैपटॉप स्टैंड',
        description: 'लंबे लेखन और विश्लेषण सत्रों के लिए आरामदायक कार्य सेटअप।',
        query: 'ergonomic keyboard laptop stand',
      },
    ],
    transparentNoticeText:
      '5 विशेष ट्रैक, चरण-दर-चरण ट्यूटोरियल और मार्जिन कैलकुलेटर के साथ 100% क्लाइंट-साइड शैक्षिक कोर्स। केवल शिक्षा के लिए — आय के उदाहरण कमाई की गारंटी नहीं हैं।',
  },
  ru: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'Какое направление лучше подходит под ваш профиль, время и навыки?',
        lead: 'Выбирайте между созданием долгосрочных активов (книги, SEO-сайты, микро-приложения) и более быстрой монетизацией через B2B-процессы или фриланс.',
        paragraphs: [
          'Трек 1 (Книги и практические гиды) подходит экспертам, предпочитающим работу без созвонов. Трек 2 (SEO-сайты и AdSense) раскрывается за 4–9 месяцев в связке с интерактивными инструментами.',
          'Трек 3 (Client-Side микро-приложения) избавляет от расходов на API. Треки 4 и 5 приносят доход быстрее за счёт измеримой экономии часов бизнеса.',
        ],
      },
      {
        id: 'books-value',
        question: 'Как создавать книги и руководства с ИИ с реальной пользой вместо пустой воды?',
        lead: 'Читатели сразу видят неотредактированный текст ИИ. Ценность дают проверка фактов, узкая проблема и рабочие чек-листы.',
        paragraphs: [
          'Изучите негативные отзывы на книги конкурентов, соберите структуру и вручную проверьте каждый факт и пример до вёрстки.',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'Как монетизировать сайты и приложения с ИИ без ущерба для UX и SEO?',
        lead: 'Быстрая статика, полезные браузерные калькуляторы и фиксированные по высоте блоки AdSense сохраняют Core Web Vitals.',
        paragraphs: [
          'Добавляйте партнёрские ссылки только по делу с rel="sponsored nofollow noopener" и явным уведомлением.',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'Как упаковывать ИИ-решения и рабочие процессы для малого и среднего бизнеса?',
        lead: 'Компании покупают сокращение ошибок и экономию рабочих часов с правилами конфиденциальности, а не отдельные промпты.',
        paragraphs: [
          'Измерьте текущие трудозатраты одного узкого места и оформите коммерческое предложение с фиксированным результатом.',
        ],
      },
      {
        id: 'avoid-scams',
        question: 'Как избежать обмана, галлюцинаций ИИ и нереалистичных обещаний быстрого дохода?',
        lead: 'Остерегайтесь обещаний автоматического пассивного дохода без ручной проверки, маркетинга и расчёта маржи.',
        paragraphs: [
          'Относитесь к ответам ИИ как к черновикам и учитывайте время проверки в калькуляторе.',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: 'Можно ли начать без программирования и дорогих API-подписок?',
        answer: 'Да, треки 1, 4 и 5 не требуют кода, а микро-приложения трека 3 работают детерминированно без платных API.',
      },
      {
        id: 'faq-adsense-cls',
        question: 'Как EarnAICue предотвращает сдвиги макета (CLS) от AdSense?',
        answer: 'Рекламные слоты имеют фиксированную минимальную высоту и вынесены между крупными разделами.',
      },
      {
        id: 'faq-youtube',
        question: 'Почему используются ссылки на поиск YouTube и локальное поле ID?',
        answer: 'Это исключает битые сторонние ссылки и позволяет безопасно протестировать любой проверенный ID видео локально.',
      },
      {
        id: 'faq-privacy',
        question: 'Где хранятся прогресс, заметки и расчёты?',
        answer: 'Только локально в localStorage вашего браузера, с экспортом/импортом JSON и ссылкой #e=.',
      },
    ],
    affiliateItems: [
      {
        title: 'Книги по бизнес-моделям, B2B-продажам и SEO',
        description: 'Практическая база по экономике проектов, поисковому трафику и B2B-переговорам.',
        query: 'business models seo b2b sales books',
      },
      {
        title: 'Блокноты планирования, ежедневники и маркерные доски',
        description: 'Удобные инструменты для проектирования структуры книг и SEO-кластеров.',
        query: 'planning notebook desk whiteboard agenda',
      },
      {
        title: 'USB-микрофоны и веб-камеры для созвонов и курсов',
        description: 'Качественный звук и видео для B2B-аудитов и записи микро-курсов.',
        query: 'usb microphone webcam meetings',
      },
      {
        title: 'Эргономичные клавиатуры и подставки для ноутбука',
        description: 'Комфорт при длительной редакторской и аналитической работе.',
        query: 'ergonomic keyboard laptop stand',
      },
    ],
    transparentNoticeText:
      '100% client-side курс по 5 направлениям, пошаговым урокам и оценке маржи. Только в образовательных целях — примеры дохода иллюстративны и не являются гарантией заработка.',
  },
  zh: {
    seoSections: [
      {
        id: 'fit-profile',
        question: '哪条AI变现赛道最适合你的背景、可用时间与技能结构？',
        lead: '核心在于权衡“先构建长期数字资产”（书籍、SEO网站、微应用）还是“直接解决企业痛点获得更快现金流”（B2B工作流与自由职业服务）。',
        paragraphs: [
          '擅长专业整理与写作且不愿频繁沟通客户，适合第1赛道（书籍与实用指南）；熟悉搜索意图且能坚持4至9个月积累，适合第2赛道（SEO网站+工具+AdSense）。',
          '第3赛道（纯前端微应用）无需承担持续API成本；第4和第5赛道通过为中小企业节省可量化工时，往往能最快实现回款。',
        ],
      },
      {
        id: 'books-value',
        question: '如何用AI写出有真实价值而非空洞注水的书籍与指南？',
        lead: '读者能立刻识别未经编辑的AI套话。高留存书籍聚焦具体痛点、核验数据与可执行清单。',
        paragraphs: [
          '先分析同类书籍的差评和高频提问，再以AI辅助大纲与初稿，并逐章完成事实核验、去水改写与模板补充。',
        ],
      },
      {
        id: 'web-seo-ux',
        question: '如何在不破坏用户体验和SEO的前提下通过AI网站与微应用变现？',
        lead: '静态极速加载、浏览器本地实用工具以及固定高度无CLS偏移的AdSense布局最受搜索引擎和用户认可。',
        paragraphs: [
          '在核心内容与工具之间预留固定高度广告位，并为真正匹配的联盟推荐添加 rel="sponsored nofollow noopener" 与透明说明。',
        ],
      },
      {
        id: 'b2b-packaging',
        question: '如何向企业与B2B客户打包销售AI流程与解决方案？',
        lead: '企业购买的是减少错误率、标准化交付和每周节省的工时，而不是零散的提示词。',
        paragraphs: [
          '锁定单个业务瓶颈并量化现状工时，附带数据隐私规范与人工复核清单，按可交付成果清晰报价。',
        ],
      },
      {
        id: 'avoid-scams',
        question: '如何识别骗局、AI幻觉以及不切实际的暴富承诺？',
        lead: '任何宣称无需核验、无需分发即可全自动躺赚的方案都在贩卖焦虑与噱头。',
        paragraphs: [
          '把AI产出视作初稿，使用利润计算器把人工审核与工具费用纳入真实成本核算。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: '不会编程、不买昂贵API也能开始吗？',
        answer: '可以。第1、4、5赛道无需编程；第3赛道通过纯前端确定性逻辑同样无需运行时AI API计费。',
      },
      {
        id: 'faq-adsense-cls',
        question: 'EarnAICue 如何防止 AdSense 造成布局偏移（CLS）？',
        answer: '所有广告位均预设固定最小高度并置于大板块之间，绝不覆盖教程、SVG图表或按钮。',
      },
      {
        id: 'faq-youtube',
        question: '为什么每节课提供 YouTube 搜索链接和本地视频ID输入框？',
        answer: '避免硬编码视频失效或虚构链接，同时支持您在本地测试任何经过核实的官方 YouTube ID。',
      },
      {
        id: 'faq-privacy',
        question: '我的学习进度、笔记和测算数据保存在哪里？',
        answer: '全部保存在您的浏览器 localStorage 中，支持随时导出/导入 JSON 或通过 #e= 链接分享。',
      },
    ],
    affiliateItems: [
      {
        title: '商业模式、B2B销售与SEO实战书籍',
        description: '夯实单位经济模型、自然搜索流量与B2B顾问式成交方法论。',
        query: 'business models seo b2b sales books',
      },
      {
        title: '计划笔记本、日程本与桌面白板',
        description: '用于梳理书籍目录、SEO主题集群与客户交付排期。',
        query: 'planning notebook desk whiteboard agenda',
      },
      {
        title: '客户端会议与微课录制USB麦克风及摄像头',
        description: '提升B2B需求诊断会议与在线培训的音画清晰度。',
        query: 'usb microphone webcam meetings',
      },
      {
        title: '人体工学键盘与笔记本支架',
        description: '改善长时间撰写、校对与数据分析的桌面舒适度。',
        query: 'ergonomic keyboard laptop stand',
      },
    ],
    transparentNoticeText:
      '100%纯前端AI变现教学平台，涵盖5大专业赛道、分步教程与项目利润估算器。仅供教育参考——收入示例仅作说明，不构成收益保证。',
  },
  ja: {
    seoSections: [
      {
        id: 'fit-profile',
        question: '自分のスキルや空き時間に最も合うAI収益化トラックはどれですか？',
        lead: '中長期的なデジタル資産構築（書籍、SEOサイト、マイクロアプリ）か、法人課題の解決による早期収益化（B2B業務改善、フリーランス）かで選びます。',
        paragraphs: [
          '執筆と体系化が得意ならトラック1（書籍・実用ガイド）、検索意図の分析と4〜9か月の継続ができるならトラック2（SEOサイト＋実用ツール＋AdSense）が向いています。',
          'トラック3（クライアントサイド・マイクロアプリ）はAPI課金をゼロに抑えられ、トラック4・5は顧客の削減工数を根拠に早期の契約化が可能です。',
        ],
      },
      {
        id: 'books-value',
        question: '中身のない量産品ではなく、本当に価値ある書籍・ガイドをAIで作るには？',
        lead: '未編集のAI文章はすぐに見抜かれます。具体的な課題設定、一次情報での事実確認、実用チェックリストが差別化の鍵です。',
        paragraphs: [
          '既存書籍の低評価レビューから読者の不満を抽出し、AIを下書き補助に留めて人間が事例・図表・検証を加えます。',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'UXやSEOを損なわずにWebサイトやアプリを収益化する方法は？',
        lead: '高速な静的配信、ブラウザ上で完結する実用計算機、そしてCLSゼロの固定高さAdSense枠が評価につながります。',
        paragraphs: [
          'アフィリエイトは実務に直結する品目のみに絞り、rel="sponsored nofollow noopener"と明記を徹底します。',
        ],
      },
      {
        id: 'b2b-packaging',
        question: '法人・中小企業向けにAI業務改善パッケージを提案するには？',
        lead: '企業が買うのはプロンプト単体ではなく、ミス削減と週単位の作業時間短縮、そして情報漏洩を防ぐ運用ルールです。',
        paragraphs: [
          '1つの業務ボトルネックの現状工数を計測し、人間による最終確認を含めた定額パッケージで提案します。',
        ],
      },
      {
        id: 'avoid-scams',
        question: '誇大広告・AIの誤情報（ハルシネーション）・非現実的な儲け話を避けるには？',
        lead: '検証も集客も不要で自動収入が得られると謳う手法はすべて現実的ではありません。',
        paragraphs: [
          'AI出力は必ず下書きとして扱い、計算機で校正時間とツール費用を差し引いた実質時給を確認してください。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: 'プログラミング未経験・高額APIなしでも始められますか？',
        answer: 'はい。トラック1・4・5はコード不要で、トラック3もブラウザ内の決定論的ロジックによりAPI課金なしで運用できます。',
      },
      {
        id: 'faq-adsense-cls',
        question: 'EarnAICueではAdSenseによるレイアウトズレ（CLS）をどう防いでいますか？',
        answer: '固定の最小高さを確保した専用枠をセクション間に配置し、手順やSVG・ボタンには一切重ねません。',
      },
      {
        id: 'faq-youtube',
        question: '固定動画ではなくYouTube検索リンクとローカル埋め込み欄がある理由は？',
        answer: 'リンク切れや架空IDを防ぎつつ、ユーザー自身が確認したYouTube動画IDをローカルで安全にプレビューできるためです。',
      },
      {
        id: 'faq-privacy',
        question: '完了記録やメモ・試算データはどこに保存されますか？',
        answer: 'すべてブラウザのlocalStorageに保存され、JSON書き出し／読み込みや#e=リンク共有が可能です。',
      },
    ],
    affiliateItems: [
      {
        title: 'ビジネスモデル・B2B営業・SEO関連書籍',
        description: '単価設計、検索集客、法人向け提案の基礎を固める実用書。',
        query: 'business models seo b2b sales books',
      },
      {
        title: '計画ノート・手帳・デスク用ホワイトボード',
        description: '書籍構成やSEOトピッククラスターを整理するためのアナログツール。',
        query: 'planning notebook desk whiteboard agenda',
      },
      {
        title: '商談・講座収録向けUSBマイク＆Webカメラ',
        description: 'B2Bヒアリングやマイクロ講座の音声・映像品質を高める周辺機器。',
        query: 'usb microphone webcam meetings',
      },
      {
        title: 'エルゴノミクスキーボード＆PCスタンド',
        description: '長時間の執筆・校正・スプレッドシート作業の負担を軽減します。',
        query: 'ergonomic keyboard laptop stand',
      },
    ],
    transparentNoticeText:
      '5つの専門トラック、実践手順、利益シミュレーターを備えた100%クライアントサイドの教育コースです。教育目的専用であり、収益例は保証ではありません。',
  },
};
