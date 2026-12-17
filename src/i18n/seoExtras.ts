import type {LangCode} from '@/src/constants/seo';
import type {FaqEntry, SeoArticleSection} from '@/src/types/course';

export interface LocalizedSeoExtras {
  seoSections: SeoArticleSection[];
  faqs: FaqEntry[];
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
          'Si vous maîtrisez un domaine et aimez structurer des guides, le Parcours 1 (Livres & Guides Pratiques) transforme un problème concret en produit éditorial sans réunions clients. Si vous avez 4 à 9 mois devant vous, le Parcours 2 (Sites de Niche SEO) combine contenu vérifié et simulateurs utiles.',
          'Pour éviter les factures d’API récurrentes, le Parcours 3 (Micro-Apps Client-Side) exécute une logique déterministe dans le navigateur. Pour des revenus rapides, les Parcours 4 (Workflows B2B) et 5 (Services Freelance) vendent un gain de temps mesurable.',
        ],
      },
      {
        id: 'books-value',
        question: 'Comment créer des livres et guides avec l’IA qui apportent une vraie valeur sans remplissage ?',
        lead: 'Les lecteurs repèrent immédiatement les textes bruts. Un guide rentable résout un problème précis avec des faits vérifiés et des modèles pratiques.',
        paragraphs: [
          'Analysez les avis 2 étoiles des livres existants et les questions techniques récurrentes avant de rédiger le plan. Passez chaque chapitre au crible : vérification des sources, suppression des phrases creuses et ajout d’exemples ou listes de contrôle actionnables.',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'Comment concevoir des sites et micro-apps durables sans nuire à l’UX ni au SEO ?',
        lead: 'Les moteurs de recherche privilégient les pages statiques rapides répondant directement à l’intention utilisateur avec des simulateurs interactifs utiles.',
        paragraphs: [
          'Associez chaque article de fond à un outil interactif déterministe exécuté côté client, une mise en page stable et une impression propre (@media print).',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'Comment packager des solutions et workflows IA pour les PME et clients B2B ?',
        lead: 'Les entreprises achètent la réduction d’erreurs et d’heures manuelles, pas des prompts isolés.',
        paragraphs: [
          'Auditez un seul goulot d’étranglement (triage support, devis, tableurs, procédures internes), chiffrez les heures hebdomadaires actuelles et livrez un kit documenté avec règles de confidentialité et relecture humaine.',
        ],
      },
      {
        id: 'avoid-scams',
        question: 'Comment éviter les hallucinations et promesses de gains rapides irréalistes ?',
        lead: 'Méfiez-vous de toute promesse de revenu passif automatique sans validation commerciale ni relecture humaine.',
        paragraphs: [
          'Traitez chaque sortie comme un brouillon à vérifier et simulez vos marges nettes réelles incluant le temps de contrôle qualité.',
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
        id: 'faq-youtube',
        question: 'Pourquoi proposer des recherches YouTube et un lecteur local optionnel ?',
        answer: 'Pour éviter les vidéos supprimées tout en vous permettant de tester tout ID YouTube valide localement.',
      },
      {
        id: 'faq-privacy',
        question: 'Où sont stockées mes notes, leçons cochées et simulations ?',
        answer: 'Uniquement dans le localStorage de votre navigateur, avec export/import JSON et partage par hash #e=.',
      },
    ],
    transparentNoticeText:
      'Parcours 100 % côté client sur 5 voies spécialisées, tutoriels étape par étape et simulateur de marge. Usage strictement éducatif — les exemples chiffrés sont illustratifs sans garantie de revenus.',
  },
  pt: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'Qual trilha combina melhor com seu perfil, tempo disponível e conhecimentos?',
        lead: 'Escolha entre construir ativos digitais próprios (livros, sites SEO, micro-apps) ou gerar caixa mais rápido resolvendo gargalos de empresas e clientes.',
        paragraphs: [
          'A Trilha 1 (Livros e Guias) é ideal para quem gosta de estruturar soluções sem reuniões comerciais. A Trilha 2 (Sites de Nicho) recompensa consistência em 4 a 9 meses quando unida a simuladores úteis.',
          'A Trilha 3 (Micro-Apps Client-Side) elimina custos recorrentes de API. Já as Trilhas 4 e 5 entregam retorno direto via economia de horas em PMEs.',
        ],
      },
      {
        id: 'books-value',
        question: 'Como criar livros e guias com valor real sem enchimento?',
        lead: 'Leitores percebem rapidamente textos genéricos sem revisão. Foque em um problema urgente, dados checados e checklists executáveis.',
        paragraphs: [
          'Pesquise dúvidas reais antes de montar o sumário e aplique revisão humana rigorosa em fatos, exemplos e formatação.',
        ],
      },
      {
        id: 'web-seo-ux',
        question: 'Como estruturar sites e micro-apps rápidos sem prejudicar UX nem SEO?',
        lead: 'Páginas estáticas rápidas, respostas diretas e utilidades reais no navegador garantem retenção e Core Web Vitals saudáveis.',
        paragraphs: [
          'Combine guias verificados com simuladores interativos leves, modo de impressão limpo e backups locais em JSON.',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'Como empacotar soluções e fluxos para empresas e clientes?',
        lead: 'Empresas compram redução de erros e horas economizadas com privacidade, nunca prompts soltos.',
        paragraphs: [
          'Diagnostique um processo repetitivo, meça o tempo atual e apresente uma proposta de escopo fechado com revisão humana.',
        ],
      },
      {
        id: 'avoid-scams',
        question: 'Como evitar alucinações e promessas irreais de ganho rápido?',
        lead: 'Desconfie de renda passiva automática sem validação de mercado, revisão técnica ou simulação de margem.',
        paragraphs: [
          'Audite todas as informações e use o simulador de viabilidade antes de investir tempo em escala.',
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
        id: 'faq-youtube',
        question: 'Por que usar buscas curadas no YouTube e um campo local de vídeo?',
        answer: 'Evita links quebrados e permite validar qualquer ID oficial do YouTube localmente.',
      },
      {
        id: 'faq-privacy',
        question: 'Onde ficam salvos meu progresso, notas e simulações?',
        answer: 'No localStorage do seu navegador, com backup em JSON e compartilhamento via #e=.',
      },
    ],
    transparentNoticeText:
      'Percurso 100% client-side com 5 trilhas especializadas, tutoriais passo a passo e simulador de margem. Fins educativos — exemplos ilustrativos sem garantia de ganhos.',
  },
  ar: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'أي مسار يناسب خبرتك ووقتك ومهاراتك الحالية بشكل أفضل؟',
        lead: 'يعتمد الاختيار على تفضيلك لبناء أصول طويلة المدى (كتب، مواقع، تطبيقات مصغرة) أو تحقيق تدفق نقدي أسرع عبر حل مشكلات الشركات والعمل الحر.',
        paragraphs: [
          'المسار 1 (الكتب والأدلة العملية) يناسب أصحاب المعرفة المنظمة. المسار 2 (مواقع SEO) ينمو خلال 4 إلى 9 أشهر عند دمجه بأدوات حقيقية.',
          'المسار 3 (التطبيقات المصغرة في المتصفح) يتجنب تكاليف API المتكررة، بينما يوفر المساران 4 و5 دخلاً أسرع عبر توفير ساعات عمل قابلة للقياس للشركات.',
        ],
      },
      {
        id: 'books-value',
        question: 'كيف تصنع كتبًا وأدلة تقدم قيمة حقيقية دون حشو؟',
        lead: 'الكتاب الناجح يعالج مشكلة محددة ببيانات موثقة وقوائم تطبيق عملية ومراجعة بشرية دقيقة.',
        paragraphs: [
          'ابدأ بفحص تقييمات القراء السلبية للكتب المشابهة ثم راجع كل رقم ومصدر بشريًا قبل التنسيق والنشر.',
        ],
      },
      {
        id: 'b2b-packaging',
        question: 'كيف تصمم حزم ومنتجات تشغيلية للشركات الصغيرة والمتوسطة؟',
        lead: 'الشركات تدفع مقابل تقليل الأخطاء وتوفير الوقت وحماية البيانات، لا مقابل أوامر نصية عشوائية.',
        paragraphs: [
          'شخّص نقطة اختناق واحدة، قِس الدقائق المهدرة أسبوعيًا، وقدّم حزمة موثقة بنطاق واضح ومراجعة بشرية.',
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
        id: 'faq-privacy',
        question: 'أين تُحفظ بيانات تقدمي وملاحظاتي؟',
        answer: 'تُحفظ محليًا في متصفحك فقط عبر localStorage مع تصدير واستيراد JSON ومشاركة #e=.',
      },
    ],
    transparentNoticeText:
      'منصة تعليمية تعمل 100% في المتصفح عبر 5 مسارات متخصصة، دروس عملية، ومحاكي هامش. للأغراض التعليمية فقط — أمثلة الدخل توضيحية وليست ضمانًا للأرباح.',
  },
  hi: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'आपकी प्रोफ़ाइल, समय और कौशल के अनुसार कौन सा ट्रैक सबसे उपयुक्त है?',
        lead: 'लंबे समय की डिजिटल संपत्ति (किताबें, SEO साइट्स, माइक्रो-ऐप्स) या त्वरित आय (B2B वर्कफ़्लो और फ़्रीलांस पैकेज) के बीच अपनी प्राथमिकता चुनें।',
        paragraphs: [
          'ट्रैक 1 (किताबें और गाइड) लेखन और विषय विशेषज्ञता वालों के लिए उपयुक्त है। ट्रैक 2 (SEO साइट्स) उपयोगी सिम्युलेटर के साथ 4 से 9 महीनों में स्थिर ट्रैफ़िक बनाता है।',
          'ट्रैक 3 (क्लाइंट-साइड ऐप्स) आवर्ती API खर्च से बचाता है, जबकि ट्रैक 4 और 5 छोटे व्यवसायों के समय की बचत कर सीधे आय देते हैं।',
        ],
      },
      {
        id: 'books-value',
        question: 'वास्तविक मूल्य देने वाली किताबें और गाइड कैसे बनाएं?',
        lead: 'एक सटीक समस्या, सत्यापित तथ्य और व्यावहारिक चेकलिस्ट ही टिकाऊ बिक्री लाते हैं।',
        paragraphs: [
          'अध्याय लिखने से पहले 2-स्टार समीक्षाओं से कमियां खोजें और हर आंकड़े को मूल स्रोत से सत्यापित करें।',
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
        id: 'faq-privacy',
        question: 'मेरी प्रगति और नोट्स कहाँ सहेजे जाते हैं?',
        answer: 'केवल आपके ब्राउज़र के localStorage में, JSON बैकअप और #e= शेयर लिंक के साथ।',
      },
    ],
    transparentNoticeText:
      '5 विशेष ट्रैक, चरण-दर-चरण ट्यूटोरियल और मार्जिन सिम्युलेटर के साथ 100% क्लाइंट-साइड शैक्षिक मार्ग। केवल शिक्षा के लिए — आय के उदाहरण कमाई की गारंटी नहीं हैं।',
  },
  ru: {
    seoSections: [
      {
        id: 'fit-profile',
        question: 'Какое направление лучше подходит под ваш профиль, время и навыки?',
        lead: 'Выбирайте между созданием долгосрочных активов (книги, SEO-сайты, микро-приложения) и более быстрой монетизацией через B2B-процессы или фриланс.',
        paragraphs: [
          'Трек 1 (Книги и практические гиды) подходит экспертам, предпочитающим работу без созвонов. Трек 2 (SEO-сайты) раскрывается за 4–9 месяцев в связке с интерактивными инструментами.',
          'Трек 3 (Client-Side микро-приложения) избавляет от расходов на API. Треки 4 и 5 приносят доход быстрее за счёт измеримой экономии часов бизнеса.',
        ],
      },
      {
        id: 'books-value',
        question: 'Как создавать книги и руководства с реальной пользой вместо воды?',
        lead: 'Ценность дают проверка фактов, узкая проблема и рабочие чек-листы.',
        paragraphs: [
          'Изучите негативные отзывы на книги конкурентов, соберите структуру и вручную проверьте каждый факт и пример до вёрстки.',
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
        id: 'faq-privacy',
        question: 'Где хранятся прогресс, заметки и симуляции?',
        answer: 'Только локально в localStorage вашего браузера, с экспортом/импортом JSON и ссылкой #e=.',
      },
    ],
    transparentNoticeText:
      '100% client-side учебный маршрут по 5 направлениям, пошаговым урокам и симулятору маржи. Только в образовательных целях — примеры дохода иллюстративны и не являются гарантией заработка.',
  },
  zh: {
    seoSections: [
      {
        id: 'fit-profile',
        question: '哪条赛道最适合你的背景、可用时间与技能结构？',
        lead: '核心在于权衡“先构建长期数字资产”（书籍、SEO网站、微应用）还是“直接解决企业痛点获得更快现金流”（B2B工作流与自由职业服务）。',
        paragraphs: [
          '擅长专业整理与写作适合第1赛道（书籍与实用指南）；熟悉搜索意图且能持续积累适合第2赛道（SEO网站+交互工具）。',
          '第3赛道（纯前端微应用）无需承担持续API成本；第4和第5赛道通过为中小企业节省可量化工时，往往能最快实现回款。',
        ],
      },
      {
        id: 'books-value',
        question: '如何写出有真实价值而非空洞注水的书籍与指南？',
        lead: '高留存书籍聚焦具体痛点、核验数据与可执行清单。',
        paragraphs: [
          '先分析同类书籍的差评和高频提问，并逐章完成事实核验、去水改写与模板补充。',
        ],
      },
    ],
    faqs: [
      {
        id: 'faq-no-code',
        question: '不会编程、不买昂贵API也能开始吗？',
        answer: '可以。第1、4、5赛道无需编程；第3赛道通过纯前端确定性逻辑同样无需运行时API计费。',
      },
      {
        id: 'faq-privacy',
        question: '我的学习进度、笔记和模拟数据保存在哪里？',
        answer: '全部保存在您的浏览器 localStorage 中，支持随时导出/导入 JSON 或通过 #e= 链接分享。',
      },
    ],
    transparentNoticeText:
      '100%纯前端教学路径，涵盖5大专业赛道、分步教程与项目利润模拟器。仅供教育参考——收入示例仅作说明，不构成收益保证。',
  },
  ja: {
    seoSections: [
      {
        id: 'fit-profile',
        question: '自分のスキルや空き時間に最も合う収益化トラックはどれですか？',
        lead: '中長期的なデジタル資産構築（書籍、SEOサイト、マイクロアプリ）か、法人課題の解決による早期収益化（B2B業務改善、フリーランス）かで選びます。',
        paragraphs: [
          '執筆と体系化が得意ならトラック1（書籍・実用ガイド）、検索意図の分析と継続ができるならトラック2（SEOサイト＋実用ツール）が向いています。',
          'トラック3（クライアントサイド・マイクロアプリ）はAPI課金をゼロに抑えられ、トラック4・5は顧客の削減工数を根拠に早期の契約化が可能です。',
        ],
      },
      {
        id: 'books-value',
        question: '中身のない量産品ではなく、本当に価値ある書籍・ガイドを作るには？',
        lead: '具体的な課題設定、一次情報での事実確認、実用チェックリストが差別化の鍵です。',
        paragraphs: [
          '既存書籍の低評価レビューから読者の不満を抽出し、人間が事例・図表・検証を加えます。',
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
        id: 'faq-privacy',
        question: '完了記録やメモ・試算データはどこに保存されますか？',
        answer: 'すべてブラウザのlocalStorageに保存され、JSON書き出し／読み込みや#e=リンク共有が可能です。',
      },
    ],
    transparentNoticeText:
      '5つの専門トラック、実践手順、採算シミュレーターを備えた100%クライアントサイドの学習パスです。教育目的専用であり、収益例は保証ではありません。',
  },
};
