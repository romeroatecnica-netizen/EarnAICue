import type {LessonContent} from '@/src/types/course';

export const LESSONS_EN: LessonContent[] = [
  // TRACK 1: BOOKS & PRACTICAL GUIDES
  {
    id: 'books-1',
    trackId: 'books',
    order: 1,
    title: 'Validate a Real Reader Problem & Niche Book Angle',
    seoQuestion: 'How do you find profitable AI book topics that actually sell without saturated generic ideas?',
    directAnswer:
      'Pick a narrow, urgent problem with measurable reader friction—verified via 2-star competitor reviews and forum questions—rather than broad "complete guide" titles.',
    deepExplanation:
      'Most AI-assisted ebooks fail because authors ask an LLM for a broad topic and publish generic overviews. Buyers pay for specificity: a book for restaurant managers cutting food waste or electricians preparing for local code renewals outperforms a generic "productivity" title because the buyer immediately recognizes their exact situation.',
    steps: [
      'List 3 industries or practical hobbies where people routinely buy checklists, manuals, or exam/work prep guides.',
      'Read 15 two-star and three-star reviews on top-selling books in that category and note every complaint ("too theoretical", "missing templates", "outdated rules").',
      'Formulate a one-sentence book promise: Who it helps + exact task completed + timeframe or constraint.',
      'Check search demand and marketplace competition: aim for niches where existing top-10 books have fewer than 300 reviews or outdated editions.',
    ],
    templateTitle: 'Reader Problem Validation Prompt & Scorecard',
    templateContent: `Act as an acquisitions editor for practical non-fiction.
Niche candidate: [INSERT NICHE]
Reader complaints collected from existing books:
- [PASTE 3-5 REAL REVIEW COMPLAINTS]

1. Propose 3 narrow book angles that directly solve those complaints.
2. For each angle, specify: target reader, exact measurable outcome, and 5 mandatory real-world examples or checklists the author must verify manually.
3. Flag any factual, legal, or medical claims that require primary-source verification.`,
    youtubeSearchQuery: 'how to validate kindle non fiction book niche using 2 star reviews',
    quiz: {
      question: 'What is the strongest signal that a practical non-fiction book angle has real demand?',
      options: [
        'An AI chatbot says the topic is trending this year',
        'Competitor 2-star reviews repeatedly complain about missing step-by-step examples and templates',
        'A broad title covers ten unrelated beginner topics at once',
      ],
      correctIndex: 1,
      explanation:
        'Specific buyer complaints on existing paid books prove people already spend money in the niche and show exactly what gap your edition can fill.',
    },
    keywords: ['book', 'ebook', 'kdp', 'niche', 'validation', 'reviews', 'editorial', 'libro'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'books-2',
    trackId: 'books',
    order: 2,
    title: 'Build an Outcome-Driven Outline & Fact-Checked Research Dossier',
    seoQuestion: 'How do you structure an AI-assisted book so chapters feel cohesive and actionable?',
    directAnswer:
      'Design every chapter around a single reader decision or deliverable, then attach primary-source facts, tables, and worked examples before drafting any prose.',
    deepExplanation:
      'AI models default to repetitive essay structures ("In today’s fast-paced world..."). By locking an action-oriented chapter blueprint first—Objective, Common Mistake, Step-by-Step Method, Worked Example, and Chapter Checklist—you force every page to earn its place.',
    steps: [
      'Map 6 to 9 chapters ordered chronologically by the reader’s workflow from day one to completion.',
      'Assign one concrete deliverable per chapter (a worksheet, script, calculation table, or audit checklist).',
      'Gather primary sources (official docs, public statistics, real case logs) into a clean bulleted dossier per chapter.',
      'Run a redundancy pass on your outline to merge overlapping chapters before writing full drafts.',
    ],
    templateTitle: 'Action-Driven Chapter Blueprint Template',
    templateContent: `Chapter [N]: [Exact Task or Decision]
- Reader State Before: [Confusion / bottleneck]
- Reader Deliverable After: [Completed artifact]
- Verified Primary Facts / Rules to Cite: [List URLs or official manual sections]
- Worked Example (Real Numbers): [Insert realistic scenario]
- End-of-Chapter 5-Point Verification Checklist`,
    youtubeSearchQuery: 'non fiction book outline structure actionable chapters checklist',
    quiz: {
      question: 'Why should you assemble primary facts and worked examples before drafting prose with AI?',
      options: [
        'It prevents hallucinations and stops the model from padding chapters with vague generalities',
        'It makes the final PDF file smaller in megabytes',
        'It removes the need to proofread the manuscript',
      ],
      correctIndex: 0,
      explanation:
        'Grounding each chapter in verified facts and concrete examples eliminates generic filler and prevents fabricated claims.',
    },
    keywords: ['book', 'outline', 'chapters', 'research', 'facts', 'editorial', 'libro'],
    defaultExecHours: 5,
    defaultReviewHours: 3,
  },
  {
    id: 'books-3',
    trackId: 'books',
    order: 3,
    title: 'Draft with Structured Prompts, Human Voice Editing & Verification',
    seoQuestion: 'How do you write books with AI without sounding robotic or risking factual errors?',
    directAnswer:
      'Draft section-by-section from your verified notes, strip AI transition clichés during a dedicated line edit, and manually check every number, quote, and instruction.',
    deepExplanation:
      'Publishing raw LLM output leads to high refund rates and marketplace penalties. Treat AI as a fast first-draft typist working strictly from your dossier, then spend at least 40% of your total book hours rewriting openings, adding personal judgement, and verifying accuracy.',
    steps: [
      'Generate one sub-section (400–600 words) at a time while feeding your chapter dossier and tone constraints.',
      'Run a "cliché purge" pass: remove phrases like "delve into", "game-changer", "testament to", and repetitive summaries.',
      'Insert real-world friction: explain what goes wrong in practice and how to recover when steps fail.',
      'Verify every statistic, tool setting, legal disclaimer, and calculation independently, then read the chapter aloud.',
    ],
    templateTitle: 'Section Drafting & Anti-Fluff Editing Prompt',
    templateContent: `Draft ONLY Section [X.Y] using strictly the verified facts below.
Constraints:
- Concrete, direct instructional tone; zero hype or buzzwords.
- No generic intro ("In today's world") and no repetitive summary paragraph.
- Include the worked numerical example verbatim.
- Mark any point needing author verification with [VERIFY].

Verified Notes:
[PASTE NOTES HERE]`,
    youtubeSearchQuery: 'how to humanize and edit ai assisted non fiction book manuscript',
    quiz: {
      question: 'Roughly what share of book creation time should go to human editing, fact-checking, and structure refinement?',
      options: [
        '0% — publish immediately after generation',
        'Around 35%–50% of total project hours',
        'Only checking the title page spelling',
      ],
      correctIndex: 1,
      explanation:
        'Human QA, real examples, and accuracy checks are what turn an AI draft into a trustworthy book readers recommend rather than refund.',
    },
    keywords: ['book', 'editing', 'writing', 'prompts', 'fact check', 'quality', 'libro'],
    defaultExecHours: 8,
    defaultReviewHours: 7,
  },
  {
    id: 'books-4',
    trackId: 'books',
    order: 4,
    title: 'Formatting, Cover Typography, Rights Hygiene & Launch',
    seoQuestion: 'How do you format and publish an AI-assisted book safely on KDP or direct download?',
    directAnswer:
      'Use clean typography with zero orphaned headings, verify font/image commercial licenses, answer platform AI-disclosure questions truthfully, and build a direct reader sample.',
    deepExplanation:
      'Good formatting signals credibility before a reader finishes page two. Avoid cluttered AI-generated covers with warped text; pair crisp sans-serif typography with clean geometric layouts or licensed stock. Always respect platform disclosure rules (such as Amazon KDP’s AI-generated vs. AI-assisted distinction).',
    steps: [
      'Set consistent styles in Google Docs, Word, Atticus, or Vellum: clean margins, H1/H2 hierarchy, and tabular numerals in tables.',
      'Create a high-contrast thumbnail-readable cover using licensed assets and legible typography at 150px width.',
      'Export both reflowable EPUB (for e-readers) and print-ready PDF, then test on a real phone and desktop previewer.',
      'Complete platform AI disclosures accurately, write a clear benefit-led book description, and offer a 1-chapter sample PDF to capture direct feedback.',
    ],
    templateTitle: 'Pre-Publish Quality & Compliance Checklist',
    templateContent: `[ ] All tables, step lists, and page breaks checked in EPUB + PDF previewer
[ ] Cover title readable at small mobile thumbnail size
[ ] Every image, icon, and font verified for commercial publishing rights
[ ] Platform AI-assistance / AI-generated disclosure answered accurately
[ ] Copyright page & educational/professional disclaimer included
[ ] Book description states exact audience, scope, and included checklists`,
    youtubeSearchQuery: 'amazon kdp formatting epub pdf cover typography ai disclosure',
    quiz: {
      question: 'Which practice protects your publishing account and reader trust at launch?',
      options: [
        'Hiding AI usage on platforms that explicitly ask for disclosure',
        'Testing EPUB/PDF rendering, verifying commercial asset licenses, and answering platform disclosures honestly',
        'Stuffing unrelated trending keywords into the subtitle',
      ],
      correctIndex: 1,
      explanation:
        'Clean formatting, valid commercial rights, and truthful compliance prevent account suspensions and bad first impressions.',
    },
    keywords: ['book', 'kdp', 'epub', 'pdf', 'cover', 'copyright', 'launch', 'libro'],
    defaultExecHours: 5,
    defaultReviewHours: 3,
  },

  // TRACK 2: NICHE WEBSITES, SEO, AFFILIATE & DISPLAY
  {
    id: 'sites-1',
    trackId: 'sites',
    order: 1,
    title: 'Map Search Intent & Zero-Fluff Topical Architecture',
    seoQuestion: 'How do you choose niche website topics that still rank and earn with SEO and AI?',
    directAnswer:
      'Target underserved "how-to + calculation + comparison" search clusters where readers need structured answers and quick tools rather than generic encyclopedia summaries.',
    deepExplanation:
      'Broad informational queries are saturated by AI overviews. Durable niche sites win on practical decision queries: specifications, compatibility matrices, localized rules, cost breakdowns, and interactive checklists grouped into tight topical clusters.',
    steps: [
      'Pick a single narrow domain (e.g., home solar sizing, small-shop packaging math, regional tax/compliance workflows).',
      'Group 15 to 25 related queries by search intent: informational guide, comparison table, and interactive utility.',
      'Audit top-5 current SERP results manually: identify thin forums, outdated PDFs, or missing simulators you can beat.',
      'Sketch internal links so every supporting guide points cleanly to your core pillar page and interactive tool.',
    ],
    templateTitle: 'Topical Cluster & Intent Map Template',
    templateContent: `Core Niche Domain: [TOPIC]
Pillar Hub URL (/guide): [Main High-Intent Query]
Supporting Articles (Answer + Table):
1. [How to estimate / choose X] -> links to Hub + Tool
2. [X vs Y comparison with real specs] -> links to Hub
3. [Common errors & troubleshooting checklist] -> links to Hub
Interactive Utility (/simulator): [Solves exact scenario math for user]`,
    youtubeSearchQuery: 'topical authority seo site architecture niche website search intent',
    quiz: {
      question: 'Which type of query is most resilient for a niche website today?',
      options: [
        'One-sentence dictionary definitions',
        'Decision, comparison, and estimation workflows backed by structured tables and utilities',
        'Random daily celebrity news',
      ],
      correctIndex: 1,
      explanation:
        'Actionable specifications, comparisons, and interactive tools give users a reason to click, stay, and bookmark your page.',
    },
    keywords: ['web', 'seo', 'niche', 'site', 'architecture', 'intent', 'keywords'],
    defaultExecHours: 6,
    defaultReviewHours: 2,
  },
  {
    id: 'sites-2',
    trackId: 'sites',
    order: 2,
    title: 'Produce Verifiable Guides Paired with Interactive Utilities',
    seoQuestion: 'How do you use AI to build SEO content that passes helpful-content quality bars?',
    directAnswer:
      'Lead with a direct 40-word answer, back every claim with verifiable specs or worked numbers, and embed a working checklist or mini-simulator on the page.',
    deepExplanation:
      'Google evaluates helpfulness, originality, and first-hand clarity. Using AI to structure outlines and draft explanatory paragraphs works well when you supply verified measurements, custom comparison tables, and deterministic interactive widgets.',
    steps: [
      'Write a direct, scannable answer in the first two sentences below the H1 so readers get immediate clarity.',
      'Use AI to format messy official specifications into clean HTML comparison tables, then verify every cell.',
      'Add one practical client-side helper (unit converter, checklist with local save, or cost breakdown) to boost utility.',
      'Strip redundant fluff so total reading flow stays crisp, scannable, and mobile-friendly.',
    ],
    templateTitle: 'Helpful-Content SEO Article Brief',
    templateContent: `Target Query: [EXACT SEARCH QUERY]
H1: [Clear Outcome Title]
Above-the-Fold Answer (max 45 words): [Direct answer]
Comparison Table Columns: [Option | Cost | Time | Best Fit | Caveat]
Interactive Element: [Checklist / Simulator]
Human Verification Note: [Primary source checked on YYYY-MM-DD]`,
    youtubeSearchQuery: 'helpful content seo guide format structured tables interactive tools',
    quiz: {
      question: 'What differentiates an authoritative AI-assisted SEO page from thin AI spam?',
      options: [
        'Publishing 500 unedited 3,000-word articles in one weekend',
        'Direct upfront answers, verified comparison data, and a genuinely useful tool or checklist',
        'Repeating the keyword 40 times in hidden text',
      ],
      correctIndex: 1,
      explanation:
        'Concise upfront answers, verified tables, and interactive utilities drive real user satisfaction and organic links.',
    },
    keywords: ['web', 'seo', 'content', 'helpful', 'tables', 'tools', 'traffic'],
    defaultExecHours: 8,
    defaultReviewHours: 4,
  },
  {
    id: 'sites-3',
    trackId: 'sites',
    order: 3,
    title: 'Zero-CLS Layout & Clean Direct Sponsorship Placement',
    seoQuestion: 'How do you monetize a niche website with sponsorships without hurting Core Web Vitals?',
    directAnswer:
      'Use lightweight static partner cards with fixed dimensions between major sections, avoid heavy third-party tracking scripts, and keep navigation and interactive tools completely unobstructed.',
    deepExplanation:
      'Cumulative Layout Shift (CLS) spikes when late-loading third-party banners push content downward under a user’s finger. Static partner cards or clean native sponsorship callouts preserve near-zero CLS, instant load speed, and high reader trust.',
    steps: [
      'Eliminate bloated third-party ad networks that inject heavy JavaScript or cause layout jumps.',
      'Reserve explicit dimensions and clean spacing for any direct sponsor note strictly between major content sections.',
      'Keep primary H1s, navbars, and interactive inputs 100% free of promotional clutter.',
      'Add @media print { display: none } on promotional wrappers and verify CLS < 0.1 in browser DevTools.',
    ],
    templateTitle: 'Zero-CLS Static Sponsor Card Pattern',
    templateContent: `<!-- Lightweight Static Partner Notice (Zero CLS, Hidden on Print) -->
<aside
  aria-label="Direct Partner Note"
  class="my-8 min-h-[112px] rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-center print:hidden"
>
  <span class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
    Partner Resource
  </span>
  <p class="mt-1 text-sm text-slate-700">
    [Concise, relevant product or B2B tool verified by the editorial team]
  </p>
</aside>`,
    youtubeSearchQuery: 'core web vitals prevent cumulative layout shift cls fast static websites',
    quiz: {
      question: 'Why do lightweight static partner placements outperform heavy third-party banners for Core Web Vitals?',
      options: [
        'They inject more tracking scripts onto the page',
        'They preserve instant load speed, zero layout shift (CLS), and reader trust',
        'They disable responsive mobile sizing',
      ],
      correctIndex: 1,
      explanation:
        'Avoiding late-loading external scripts keeps text and buttons stationary, protecting Core Web Vitals and user retention.',
    },
    keywords: ['web', 'sponsorship', 'cls', 'ux', 'core web vitals', 'monetize'],
    defaultExecHours: 3,
    defaultReviewHours: 2,
  },
  {
    id: 'sites-4',
    trackId: 'sites',
    order: 4,
    title: 'Own Digital Products, Editorial Transparency & Compounding Traffic',
    seoQuestion: 'How do you monetize niche websites directly with your own guides and templates without eroding trust?',
    directAnswer:
      'Offer downloadable checklists, workbooks, or specialized spreadsheets directly tied to the guide topic, label every commercial offer transparently, and keep the core web tool free and fast.',
    deepExplanation:
      'Depending solely on third-party commission programs leaves your margins exposed to sudden rate cuts. Pairing free, high-utility web guides with your own paid templates, reference workbooks, or newsletter sponsorships keeps 100% of customer relationships and higher unit margins.',
    steps: [
      'Audit your highest-traffic tutorial pages and identify the exact spreadsheet, SOP pack, or PDF workbook readers want next.',
      'Place a single discreet product or resource block cleanly below the main guide—never blocking step-by-step instructions.',
      'Use explicit rel="sponsored noopener" on any paid partner links and state commercial terms in plain language.',
      'Review conversion and refund rates quarterly so every paid resource stays updated and accurate.',
    ],
    templateTitle: 'Direct Editorial Monetization Checklist',
    templateContent: `[ ] Digital resource or partner matches the exact workflow on the page
[ ] Clear commercial disclosure placed cleanly next to any paid offer
[ ] Core free guide and interactive simulator remain fast and unobstructed
[ ] Paid partner links carry target="_blank" rel="sponsored noopener"
[ ] Zero fake urgency timers or misleading claims`,
    youtubeSearchQuery: 'monetize niche website digital products direct sponsorships seo strategy',
    quiz: {
      question: 'Why is pairing a free web guide with your own digital template or direct sponsorship often more resilient than third-party ad networks?',
      options: [
        'It gives you direct control over pricing, higher margins, and zero layout-shifting third-party scripts',
        'It forces every reader to install browser extensions',
        'It removes the need for factual verification',
      ],
      correctIndex: 0,
      explanation:
        'Owning the digital product or direct sponsor relationship yields higher margins per visitor while keeping the site fast and trustworthy.',
    },
    keywords: ['web', 'monetization', 'digital products', 'sponsorship', 'disclosure', 'seo'],
    defaultExecHours: 3,
    defaultReviewHours: 2,
  },

  // TRACK 3: MICRO-APPS & INTERACTIVE WEB TOOLS
  {
    id: 'apps-1',
    trackId: 'apps',
    order: 1,
    title: 'Scope a Single-Purpose Micro-Tool Around One Repetitive Problem',
    seoQuestion: 'What kind of micro-apps built with AI actually attract steady users and revenue?',
    directAnswer:
      'Build focused single-screen utilities—simulators, formatters, planners, or interactive checkers—that save 10 minutes on a recurring task without requiring logins.',
    deepExplanation:
      'Beginners fail by trying to build full SaaS platforms with user auth, billing dashboards, and 20 screens. A sharp micro-app does one job instantly on page load: margin math, print-ready checklists, syntax checkers, or visual planners.',
    steps: [
      'Identify a spreadsheet or manual formula people search for every week in a specific trade or hobby.',
      'Write a 1-page specification: 3–6 inputs, 3–5 clear outputs, and 1 export/share action.',
      'Eliminate user accounts and onboarding modals—deliver immediate value in under 5 seconds.',
      'Validate search volume for "[task] simulator" or "[task] planner online" before coding.',
    ],
    templateTitle: '1-Page Micro-App Scoping Spec',
    templateContent: `Micro-App Name: [TOOL NAME]
Target User & Recurring Task: [Who + exact weekly scenario/task]
Inputs (max 6): [Input 1, Input 2, Input 3...]
Outputs (tabular-nums): [Primary Metric, Secondary Metric, Status]
Zero-Backend Persistence: [localStorage + #state= URL hash + Print]
Monetization Fit: [Direct Sponsorship / B2B Licensing / Pro Export]`,
    youtubeSearchQuery: 'how to build profitable micro web tools simulators seo traffic',
    quiz: {
      question: 'Why do single-purpose micro-apps without mandatory signup often outperform complex SaaS MVPs for organic traffic?',
      options: [
        'Users can test and finish the scenario in seconds, increasing shares, bookmarks, and return visits',
        'Search engines rank login walls higher than open tools',
        'They require maintaining five separate databases',
      ],
      correctIndex: 0,
      explanation:
        'Instant utility with zero friction encourages bookmarks, word-of-mouth sharing, and natural backlinks.',
    },
    keywords: ['app', 'micro-app', 'simulator', 'utility', 'tool', 'scope', 'web'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'apps-2',
    trackId: 'apps',
    order: 2,
    title: 'Deterministic Client-Side Architecture (Zero Recurring API Costs)',
    seoQuestion: 'How do you build interactive AI-era web apps without paying monthly AI API bills?',
    directAnswer:
      'Use AI during development to design formulas, datasets, and UI code, then execute pure deterministic TypeScript logic locally in the user’s browser.',
    deepExplanation:
      'Calling a paid LLM API on every user click destroys unit economics on free tools and exposes API keys if misconfigured. Static SPAs running deterministic math, curated knowledge bases, and local storage scale to 100,000 visitors for nearly $0.',
    steps: [
      'Move all simulations, filtering, validation, and scoring into pure TypeScript functions.',
      'Bundle curated reference datasets statically instead of querying external AI APIs at runtime.',
      'Store user progress, presets, and notes in localStorage with safe JSON parsing fallbacks.',
      'Format all numeric outputs with font-variant-numeric: tabular-nums so columns never jitter on input change.',
    ],
    templateTitle: 'Zero-API Client-Side Architecture Checklist',
    templateContent: `[ ] Zero runtime calls to paid LLM APIs or private backend servers
[ ] Pure deterministic TypeScript functions with unit/edge-case validation
[ ] localStorage wrapper handles private browsing & malformed JSON safely
[ ] All numeric readouts styled with tabular-nums for steady alignment
[ ] Export / Import JSON included so users own their data`,
    youtubeSearchQuery: 'client side static web app architecture zero backend cloudflare pages',
    quiz: {
      question: 'What is the biggest financial advantage of deterministic client-side micro-apps over API-wrapped tools?',
      options: [
        'Variable API costs drop to zero per user, so sponsorships or digital sales stay net positive even on free traffic',
        'They require expensive GPU servers to run',
        'Users must enter their own credit card before loading the page',
      ],
      correctIndex: 0,
      explanation:
        'Zero marginal compute cost per visitor makes free-to-use simulators and educational tools cleanly sustainable.',
    },
    keywords: ['app', 'client-side', 'api', 'architecture', 'deterministic', 'typescript'],
    defaultExecHours: 8,
    defaultReviewHours: 3,
  },
  {
    id: 'apps-3',
    trackId: 'apps',
    order: 3,
    title: 'Prototype, Test Edge Cases & Ship Static Builds to Edge CDNs',
    seoQuestion: 'How do you deploy a fast static micro-app on Cloudflare Pages cleanly?',
    directAnswer:
      'Keep dependencies minimal, verify clean npm run build output in dist/, include robots.txt and sitemap.xml, and anchor canonical tags to your custom domain.',
    deepExplanation:
      'Edge CDNs like Cloudflare Pages host static Vite builds globally with generous free tiers. However, preview subdomains (*.pages.dev) can cause duplicate-content SEO issues unless your canonical and hreflang tags explicitly hardcode your production domain.',
    steps: [
      'Audit package.json and remove unused server or SDK packages so npm install runs cleanly on Node 22/24.',
      'Test extreme user inputs (zeros, negatives, huge numbers, RTL languages, mobile viewports).',
      'Centralize CANONICAL_ORIGIN as a constant rather than reading window.location.origin.',
      'Deploy dist/ to Cloudflare Pages, map your custom domain, and verify canonical + sitemap URLs.',
    ],
    templateTitle: 'Cloudflare Pages Pre-Deploy Audit',
    templateContent: `[ ] npm ci / npm install finishes with zero ERESOLVE peer conflicts
[ ] npm run build outputs clean static bundle in dist/
[ ] public/robots.txt and public/sitemap.xml point exclusively to production domain
[ ] <link rel="canonical"> & hreflang never use window.location.origin or *.pages.dev
[ ] Mobile 375px and desktop 1440px tested with zero horizontal overflow`,
    youtubeSearchQuery: 'deploy vite react static app cloudflare pages canonical seo',
    quiz: {
      question: 'Why must canonical and hreflang URLs use a fixed production constant instead of window.location.origin?',
      options: [
        'So preview URLs like *.pages.dev or localhost never get indexed as canonical duplicates',
        'Because browsers block static constants',
        'To disable search engine crawling',
      ],
      correctIndex: 0,
      explanation:
        'Hardcoding the production canonical origin prevents staging or preview domains from competing with your real domain in search results.',
    },
    keywords: ['app', 'cloudflare', 'vite', 'build', 'deploy', 'canonical', 'seo'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'apps-4',
    trackId: 'apps',
    order: 4,
    title: 'URL-Hash Sharing, Print Views & Organic Retention Loops',
    seoQuestion: 'How can a static micro-app grow organically without user accounts or email spam?',
    directAnswer:
      'Encode the user’s active state in a shareable URL hash (#e=...), add one-click WhatsApp and copy-link buttons, and provide a clean @media print report.',
    deepExplanation:
      'When a freelancer or student configures a plan or simulation and shares the exact #e= link via WhatsApp or email, the recipient opens the live app pre-loaded with that state—turning every shared scenario into a zero-cost acquisition loop.',
    steps: [
      'Serialize compact state (active view, selections, progress) into URL-safe base64 under #e=.',
      'Provide one-click "Copy Share Link" and "Share on WhatsApp" (wa.me/?text=...) buttons.',
      'Design a clean @media print stylesheet that hides navbars and buttons, printing only the actionable plan and numbers.',
      'Add JSON Export/Import so power users save templates for repeat workflows.',
    ],
    templateTitle: 'Share Loop & Print UX Specification',
    templateContent: `URL Hash Payload (#e=):
- Active Track / Tool Mode
- Completed Items Array
- Language Code
Share Channels:
- Copy Full Link (clipboard feedback without alert())
- WhatsApp Direct Share (https://wa.me/?text=...)
Print Mode (@media print):
- Hide header nav, search bar, and share buttons
- Show title, diagram, active steps, simulator summary, and user notes`,
    youtubeSearchQuery: 'url hash state sharing whatsapp link print css static web app',
    quiz: {
      question: 'How does encoding state in a URL hash (#e=...) help a client-side app grow?',
      options: [
        'Recipients open the exact pre-configured plan in one click, driving organic referrals with zero server storage',
        'It requires every recipient to create a paid account first',
        'It slows down initial page rendering',
      ],
      correctIndex: 0,
      explanation:
        'Stateless URL-hash sharing makes collaboration effortless and turns every shared link into an interactive demo.',
    },
    keywords: ['app', 'share', 'whatsapp', 'print', 'json', 'retention', 'hash'],
    defaultExecHours: 3,
    defaultReviewHours: 2,
  },

  // TRACK 4: BUSINESS PRODUCTS, AUDITS & B2B WORKFLOWS
  {
    id: 'business-1',
    trackId: 'business',
    order: 1,
    title: 'Diagnose Measurable Time & Error Bottlenecks in SMEs',
    seoQuestion: 'How do you find AI products or workflows that small businesses will actually pay for?',
    directAnswer:
      'Interview operations managers about repetitive weekly admin tasks taking 3+ hours—like quote drafting, support triage, or SOP updates—and measure baseline time.',
    deepExplanation:
      'SMEs do not have budgets for experimental AI toys. They pay immediately when you remove a painful bottleneck: slow client onboarding, inconsistent customer replies, messy CSV exports, or undocumented staff procedures.',
    steps: [
      'Choose one local or B2B vertical you understand (property management, dental clinics, agencies, e-commerce logistics).',
      'Ask 5 contacts one question: "Which recurring weekly document or inbox task eats the most team hours or causes mistakes?"',
      'Time the current manual workflow (minutes per task × weekly volume × staff hourly cost).',
      'Select only bottlenecks where a structured template + AI workflow cuts effort by 40%+ with human review.',
    ],
    templateTitle: '15-Minute SME Bottleneck Audit Script',
    templateContent: `1. Walk me through the last time your team handled [quotes / onboarding / support tickets].
2. Where do people copy-paste the same text or fix formatting errors?
3. How many times per week does this happen, and how many minutes each time?
4. What happens if an error slips through to a customer?
Baseline Cost Formula:
(Minutes/task ÷ 60) × Weekly Frequency × 4.33 × Loaded Hourly Cost = Monthly Bottleneck Cost`,
    youtubeSearchQuery: 'b2b workflow audit discovery questions small business automation',
    quiz: {
      question: 'What should you measure before proposing any AI workflow product to an SME?',
      options: [
        'How many AI buzzwords you can include in the slide deck',
        'Current weekly minutes spent, error rate, and staff cost of one concrete bottleneck',
        'Whether the company wants to fire its entire staff',
      ],
      correctIndex: 1,
      explanation:
        'A measured baseline in hours and error reduction turns your proposal into a clear business investment.',
    },
    keywords: ['business', 'empresa', 'pyme', 'b2b', 'audit', 'bottleneck', 'roi'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'business-2',
    trackId: 'business',
    order: 2,
    title: 'Package Standardized AI Workflow Kits (SOPs, Triage & Sheets)',
    seoQuestion: 'What does a sellable B2B AI workflow product look like without custom software engineering?',
    directAnswer:
      'A repeatable workflow kit combines tested prompt templates, input/output rules, spreadsheet formulas, and a 1-page staff SOP with edge-case instructions.',
    deepExplanation:
      'Productizing your solution into a structured kit lets you deliver reliably in days rather than building brittle custom code from scratch for every client.',
    steps: [
      'Document the exact trigger, required inputs, AI processing template, and output format.',
      'Include 3 realistic company examples ("good input -> expected output") so staff get consistent results.',
      'Add spreadsheet cleanup templates or response macro libraries where structured data is involved.',
      'Deliver everything in a clean client handbook with a 30-minute recorded or live team walkthrough.',
    ],
    templateTitle: 'B2B AI Workflow Kit Deliverable Outline',
    templateContent: `Workflow Kit: [PROCESS NAME]
1. Trigger & Scope: When to use (and when NOT to use) this workflow
2. Input Checklist: Required client fields before running prompt/template
3. Standardized Prompt / Macro Library (Tested on 5 real cases)
4. Spreadsheet / Doc Output Template
5. 60-Second Human Sign-Off Checklist before sending externally`,
    youtubeSearchQuery: 'standard operating procedure sop template ai workflow package b2b',
    quiz: {
      question: 'Why are tested examples and "when NOT to use" rules critical in a B2B workflow kit?',
      options: [
        'They make the PDF look longer',
        'They prevent staff misuse and ensure consistent output quality across different team members',
        'They eliminate the need for any client training',
      ],
      correctIndex: 1,
      explanation:
        'Clear boundaries and worked examples allow any trained employee to run the workflow safely without improvising.',
    },
    keywords: ['business', 'empresa', 'sop', 'workflow', 'kit', 'templates', 'b2b'],
    defaultExecHours: 7,
    defaultReviewHours: 3,
  },
  {
    id: 'business-3',
    trackId: 'business',
    order: 3,
    title: 'Data Privacy, Confidentiality Guardrails & Human QA',
    seoQuestion: 'How do you handle client confidentiality and AI accuracy risks in B2B projects?',
    directAnswer:
      'Establish strict redaction rules before pasting client data, disable model-training retention where supported, and mandate human sign-off on every external output.',
    deepExplanation:
      'Trust is the top barrier for SMEs adopting AI tools. Proactively addressing GDPR/privacy hygiene, PII anonymization, and hallucination checks separates serious consultants from careless operators.',
    steps: [
      'Create a redaction checklist: strip names, tax IDs, bank details, and proprietary pricing before external prompts.',
      'Document which approved workspace tiers do not train on business inputs.',
      'Insert a mandatory "Human-in-the-Loop" gate before any AI-drafted email, invoice, or contract leaves the company.',
      'Run a 10-case stress test intentionally feeding messy inputs to confirm failure handling.',
    ],
    templateTitle: 'SME Data Hygiene & Human-in-the-Loop Protocol',
    templateContent: `MANDATORY REDACTION BEFORE AI INPUT:
[ ] Replace customer full names -> [CLIENT_A]
[ ] Remove emails, phone numbers, tax IDs, IBAN/card numbers
[ ] Keep confidential margin/contract terms offline or in local spreadsheets

HUMAN SIGN-OFF BEFORE SENDING:
[ ] Numbers match source CRM/invoice
[ ] Tone matches company policy
[ ] Zero invented dates, commitments, or legal guarantees`,
    youtubeSearchQuery: 'ai data privacy compliance small business human in the loop qa',
    quiz: {
      question: 'What should always happen before an AI-drafted client email or quote is sent in an SME?',
      options: [
        'Auto-send immediately without inspection',
        'A designated employee verifies facts, numbers, and commitments against source records',
        'Paste raw customer tax IDs into public free chatbots',
      ],
      correctIndex: 1,
      explanation:
        'Human sign-off protects the business from pricing errors, hallucinated promises, and reputational damage.',
    },
    keywords: ['business', 'privacy', 'security', 'qa', 'b2b', 'empresa', 'compliance'],
    defaultExecHours: 3,
    defaultReviewHours: 3,
  },
  {
    id: 'business-4',
    trackId: 'business',
    order: 4,
    title: 'ROI-Anchored B2B Proposals Priced on Hours Saved',
    seoQuestion: 'How do you price AI workflow audits and products for businesses without undercharging?',
    directAnswer:
      'Anchor your fixed project fee to 10%–25% of the measurable first-year time and error savings, backed by a bounded scope and clear milestone delivery.',
    deepExplanation:
      'Hourly billing punishes efficiency. If a workflow kit saves a 4-person team 6 hours a week (~300 hours/year), pricing the diagnostic and setup as a fixed-fee deliverable makes the ROI obvious while protecting your margin.',
    steps: [
      'Summarize the measured baseline cost from Lesson 4.1 on page one of your proposal.',
      'Present 2 clean options: Audit + Blueprint (lower entry) vs. Full Implementation + Team Training.',
      'Define exact deliverables, timeline (e.g., 14 days), and excluded out-of-scope custom coding.',
      'Include a 14-day post-handoff check-in to measure real minutes saved and gather a verifiable case study.',
    ],
    templateTitle: '1-Page ROI-Anchored B2B Proposal Structure',
    templateContent: `1. Measured Bottleneck: Currently consumes ~[X] hrs/week ([Y] hrs/year).
2. Proposed Solution: Standardized [Process] Workflow Kit + Redaction Rules + Team Training.
3. Deliverables & Timeline (14 Days):
   - Audit summary & baseline metrics
   - Tested template & SOP handbook
   - 45-min staff training + 14-day QA follow-up
4. Fixed Investment: $[PRICE] (Targets payback within [Z] weeks based on current labor cost).
5. Scope Boundary: Excludes custom software APIs unless quoted separately.`,
    youtubeSearchQuery: 'value based pricing b2b consulting proposal roi hours saved',
    quiz: {
      question: 'Why is fixed-scope deliverable pricing usually better than hourly billing for workflow kits?',
      options: [
        'Clients prefer clear upfront cost tied to measurable time savings, and reusable templates improve your effective hourly rate',
        'It hides what you are delivering until after payment',
        'Hourly billing is illegal in B2B consulting',
      ],
      correctIndex: 0,
      explanation:
        'Deliverable pricing aligns buyer incentives (predictable budget + ROI) with your ability to reuse proven assets.',
    },
    keywords: ['business', 'pricing', 'precio', 'proposal', 'roi', 'b2b', 'cliente'],
    defaultExecHours: 3,
    defaultReviewHours: 2,
  },

  // TRACK 5: FREELANCE SERVICES, CONSULTING & MICRO-COURSES
  {
    id: 'services-1',
    trackId: 'services',
    order: 1,
    title: 'Productize a Fixed-Scope, Deliverable-Based Service',
    seoQuestion: 'How do you start selling AI freelance services without getting stuck in vague custom work?',
    directAnswer:
      'Turn one repeatable skill—such as SEO content briefs, SOP cleanup, or spreadsheet restructuring—into a fixed-price package with an explicit input checklist and turnaround time.',
    deepExplanation:
      'Open-ended "I do AI consulting" offers confuse buyers and invite endless revisions. A productized offer ("48-Hour Help Center Rewrite: 10 Articles Human-Edited for Clarity") tells clients exactly what they get and what it costs.',
    steps: [
      'Select one outcome you can already execute reliably with human QA (editorial cleanup, lead-magnet drafts, SOP manuals, data formatting).',
      'Define exact deliverables, format, revision limit (e.g., 1 round), and turnaround window.',
      'Build one anonymized "Before & After" sample PDF showing raw messy input transformed into your polished deliverable.',
      'Publish a clean 1-page offer summary you can send directly in outreach or LinkedIn conversations.',
    ],
    templateTitle: 'Productized Freelance Offer Card',
    templateContent: `Offer Name: [Specific Deliverable + Turnaround]
Ideal Client: [Exact Role / Industry]
What You Send Me: [2–3 raw inputs]
What I Deliver in [X] Business Days:
- [Deliverable 1]
- [Deliverable 2]
- Human fact-check & tone alignment pass (1 revision included)
Fixed Price: $[PRICE] | Scope Limit: [Clear boundary]`,
    youtubeSearchQuery: 'productized service offer freelance fixed scope deliverables',
    quiz: {
      question: 'What makes a productized freelance offer easier to sell than general "AI consulting"?',
      options: [
        'Buyers immediately understand the deliverable, turnaround time, and price with low perceived risk',
        'It promises unlimited lifetime revisions for $50',
        'It avoids telling the client what they will receive',
      ],
      correctIndex: 0,
      explanation:
        'Concrete scope and fixed turnaround remove buyer hesitation and protect you from open-ended scope creep.',
    },
    keywords: ['services', 'freelance', 'productized', 'cliente', 'offer', 'package'],
    defaultExecHours: 5,
    defaultReviewHours: 2,
  },
  {
    id: 'services-2',
    trackId: 'services',
    order: 2,
    title: 'Pre-Validate Demand with Pilot Clients Before Building a Course',
    seoQuestion: 'How do you sell micro-courses or training with AI without wasting months recording videos nobody buys?',
    directAnswer:
      'Sell a live 90-minute workshop or 1-on-1 pilot cohort to 5–10 paying learners first using a clear syllabus, then record clean lessons only from questions students actually ask.',
    deepExplanation:
      'Building a 10-hour video course before validating demand is the #1 time sink for creators. Teaching live with slides and templates lets you verify willingness to pay in days and ensures your recorded micro-course covers real sticking points.',
    steps: [
      'Write a 4-module syllabus focused on one practical job skill (not broad AI theory).',
      'Offer a discounted founding-cohort live session (max 10 seats) to your network or past clients.',
      'Deliver the live session using crisp checklists and templates; log every question attendees ask.',
      'Package the refined templates + concise recordings into a self-paced micro-course.',
    ],
    templateTitle: 'Pilot Workshop Pre-Validation Pitch',
    templateContent: `I am running a small live 90-minute working session on [DATE] for [ROLE] to solve [SPECIFIC TASK].
You leave with:
1. [Template / Checklist 1]
2. Live walkthrough of [Real Example]
3. Q&A on your own workflow
Limited to 10 founding seats at $[FOUNDING_PRICE] (full refund if it doesn't save you time).
Reply "PILOT" and I'll send the 4-bullet syllabus.`,
    youtubeSearchQuery: 'pre sell live workshop before creating online course validation',
    quiz: {
      question: 'Why should you run a live pilot workshop before recording a full micro-course?',
      options: [
        'It confirms real buyers will pay and reveals which steps actually confuse learners',
        'It guarantees you never have to prepare slides',
        'It requires expensive studio lighting on day one',
      ],
      correctIndex: 0,
      explanation:
        'Pre-selling a live pilot prevents wasted production time and directly shapes the course around real learner questions.',
    },
    keywords: ['services', 'course', 'training', 'workshop', 'validation', 'client'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
  {
    id: 'services-3',
    trackId: 'services',
    order: 3,
    title: 'Pricing, Margin Math & Scope Boundaries to Protect Hourly Rate',
    seoQuestion: 'How do you calculate true freelance margins when AI speeds up drafting but QA still takes time?',
    directAnswer:
      'Always sum drafting hours, human editing/QA hours, client calls, and tool costs—then divide net profit by total hours so "fast AI drafts" do not mask low effective rates.',
    deepExplanation:
      'Many freelancers underprice because they count only the 20 minutes spent prompting and forget the 3 hours spent interviewing the client, verifying facts, revising formatting, and managing admin.',
    steps: [
      'Track every minute on your first 3 deliveries: discovery call, drafting, human QA, revisions, and invoicing.',
      'Plug real totals into the EarnAICue Margin Simulator below to verify your true effective hourly rate.',
      'Set a strict floor hourly rate; if a package drops below it, raise the price or tighten revision limits.',
      'Put change-order pricing in writing before kickoff so extra requests stay profitable.',
    ],
    templateTitle: 'Scope Boundary & Revision Clause Template',
    templateContent: `Scope & Revision Policy:
- Included: [Number] deliverables as specified, plus 1 consolidated round of feedback within 5 business days of draft delivery.
- Human QA Guarantee: Every deliverable undergoes manual accuracy and formatting review prior to handoff.
- Out-of-Scope Requests: New topics, extra pages, or format changes outside the brief are quoted upfront at $[RATE]/hr or via add-on pack.`,
    youtubeSearchQuery: 'freelance effective hourly rate margin calculation scope creep prevention',
    quiz: {
      question: 'Why can an AI-assisted freelance package still have a poor effective hourly rate?',
      options: [
        'Unplanned client revisions, discovery calls, and manual QA hours quickly exceed the drafting time saved',
        'AI tools automatically charge per word read by the client',
        'High prices reduce profit margins',
      ],
      correctIndex: 0,
      explanation:
        'Tracking all human QA and communication hours prevents underpricing and reveals where scope limits are needed.',
    },
    keywords: ['services', 'pricing', 'precio', 'margin', 'hourly', 'freelance', 'scope'],
    defaultExecHours: 3,
    defaultReviewHours: 3,
  },
  {
    id: 'services-4',
    trackId: 'services',
    order: 4,
    title: 'Client Retention, Quality Checklists & Recurring Review Retainers',
    seoQuestion: 'How do freelancers turn one-off AI projects into steady recurring monthly retainers?',
    directAnswer:
      'Offer a lightweight monthly "Audit & Refresh" retainer that updates client content, templates, or SOPs as products and policies change—backed by a measurable QA report.',
    deepExplanation:
      'Chasing new one-off clients every week is exhausting. Once a client trusts your judgment and formatting standards, keeping their knowledge base, SEO briefs, or operational templates accurate each month is an easy recurring yes.',
    steps: [
      'Deliver the initial project early or on time with a clean 1-page summary of results and next recommendations.',
      'Propose a light monthly maintenance tier (e.g., 4 updated guides/SOPs + monthly accuracy audit).',
      'Send a concise monthly changelog showing items updated, errors caught, and next month’s priorities.',
      'Ask satisfied clients for one concrete referral or short attributable testimonial.',
    ],
    templateTitle: 'Monthly Client QA & Refresh Retainer Summary',
    templateContent: `Monthly Maintenance Summary — [CLIENT NAME] ([MONTH])
1. Assets Reviewed & Updated: [List X pages / SOPs]
2. Outdated Facts / Links Corrected: [Specific items caught]
3. New Templates / Briefs Delivered: [Links]
4. Next Month Priorities: [2–3 concrete action items]`,
    youtubeSearchQuery: 'how to transition one off freelance clients into monthly retainers',
    quiz: {
      question: 'What justifies an ongoing monthly retainer after an initial project ends?',
      options: [
        'Proactive accuracy audits, regular content/SOP updates as rules change, and clear monthly reporting',
        'Sending the exact same untouched file every month',
        'Refusing to hand over editable files unless paid forever',
      ],
      correctIndex: 0,
      explanation:
        'Ongoing accuracy, updates, and reliable execution save busy teams continuous time and build long-term trust.',
    },
    keywords: ['services', 'retainer', 'retention', 'cliente', 'freelance', 'qa'],
    defaultExecHours: 4,
    defaultReviewHours: 2,
  },
];
