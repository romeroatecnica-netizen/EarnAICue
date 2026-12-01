import {
  CANONICAL_ORIGIN,
  getCanonicalUrl,
  getLangDirection,
  SUPPORTED_LANGUAGES,
  type LangCode,
} from '@/src/constants/seo';
import type {FaqEntry, LessonContent, TrackMeta} from '@/src/types/course';

interface SeoHeadPayload {
  lang: LangCode;
  title: string;
  description: string;
  tracks: TrackMeta[];
  activeLesson: LessonContent;
  faqs: FaqEntry[];
}

export function syncSeoDocumentHead({
  lang,
  title,
  description,
  tracks,
  activeLesson,
  faqs,
}: SeoHeadPayload): void {
  if (typeof document === 'undefined') return;

  const canonicalUrl = getCanonicalUrl(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = getLangDirection(lang);
  document.title = title;

  setMetaContent('name', 'description', description);
  setMetaContent('property', 'og:title', title);
  setMetaContent('property', 'og:description', description);
  setMetaContent('property', 'og:url', canonicalUrl);
  setMetaContent('name', 'twitter:title', title);
  setMetaContent('name', 'twitter:description', description);

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;

  for (const item of SUPPORTED_LANGUAGES) {
    const href = getCanonicalUrl(item.code);
    let alt = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${item.code}"]`
    );
    if (!alt) {
      alt = document.createElement('link');
      alt.rel = 'alternate';
      alt.hreflang = item.code;
      document.head.appendChild(alt);
    }
    alt.href = href;
  }

  let xDefault = document.querySelector<HTMLLinkElement>(
    'link[rel="alternate"][hreflang="x-default"]'
  );
  if (!xDefault) {
    xDefault = document.createElement('link');
    xDefault.rel = 'alternate';
    xDefault.hreflang = 'x-default';
    document.head.appendChild(xDefault);
  }
  xDefault.href = `${CANONICAL_ORIGIN}/`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'EarnAICue',
        url: canonicalUrl,
        inLanguage: lang,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Course',
        name: title,
        description,
        inLanguage: lang,
        url: canonicalUrl,
        provider: {
          '@type': 'Organization',
          name: 'EarnAICue',
          url: `${CANONICAL_ORIGIN}/`,
        },
        hasCourseInstance: tracks.map((track) => ({
          '@type': 'CourseInstance',
          name: track.title,
          description: track.summary,
          courseMode: 'online',
          inLanguage: lang,
        })),
      },
      {
        '@type': 'HowTo',
        name: activeLesson.title,
        description: activeLesson.directAnswer,
        inLanguage: lang,
        step: activeLesson.steps.map((stepText, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          text: stepText,
        })),
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  let ldScript = document.getElementById('earnaicue-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'earnaicue-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLd);
}

function setMetaContent(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let meta = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.content = content;
}
