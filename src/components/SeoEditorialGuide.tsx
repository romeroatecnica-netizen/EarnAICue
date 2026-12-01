import {AFFILIATE_TAG} from '@/src/constants/seo';
import type {UiDictionary} from '@/src/i18n/types';
import type {TrackMeta} from '@/src/types/course';
import {ChevronDown, ExternalLink, Info, ShoppingBag} from 'lucide-react';
import {useState} from 'react';

interface SeoEditorialGuideProps {
  dict: UiDictionary;
  tracks: TrackMeta[];
}

export function SeoEditorialGuide({dict, tracks}: SeoEditorialGuideProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(dict.faqs[0]?.id ?? null);

  return (
    <div className="space-y-10">
      {/* Extensive Scannable SEO Editorial Guide */}
      <section id="seo-guide" className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-900">{dict.guideTitle}</h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">{dict.guideIntro}</p>
        </div>

        {/* Side-by-Side Comparison Table of the 5 Tracks */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-slate-900">{dict.comparisonTitle}</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-4 py-3 text-start">{dict.colTrack}</th>
                  <th className="px-4 py-3 text-start">{dict.colTimeframe}</th>
                  <th className="px-4 py-3 text-start">{dict.colStartupCost}</th>
                  <th className="px-4 py-3 text-start">{dict.colSkillFocus}</th>
                  <th className="px-4 py-3 text-start">{dict.colMonetization}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {tracks.map((track) => (
                  <tr key={track.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      <span className="font-mono-tabular text-[#1E40AF] me-1.5">
                        {track.code}
                      </span>
                      {track.shortTitle}
                    </td>
                    <td className="px-4 py-3 font-mono-tabular text-slate-700">
                      {track.comparisonTimeframe}
                    </td>
                    <td className="px-4 py-3 font-mono-tabular text-slate-700">
                      {track.comparisonStartupCost}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{track.comparisonSkillFocus}</td>
                    <td className="px-4 py-3 text-slate-700">{track.comparisonMonetization}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5 Deep Editorial Q&A Sections */}
        <div className="grid grid-cols-1 gap-6">
          {dict.seoSections.map((section, idx) => (
            <article
              key={section.id}
              className="border-t border-slate-200 pt-6 first:border-t-0 first:pt-0 space-y-3"
            >
              <h3 className="text-lg font-bold text-slate-900">
                <span className="font-mono-tabular text-[#1E40AF] me-2">0{idx + 1}.</span>
                {section.question}
              </h3>
              <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-800 max-w-3xl">
                {section.lead}
              </p>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm leading-relaxed text-slate-600 max-w-3xl">
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc ps-5 space-y-1.5 text-sm text-slate-700 max-w-3xl">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section id="faq" className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5">
        <h2 className="text-2xl font-bold text-slate-900">{dict.faqTitle}</h2>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {dict.faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-start text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1E40AF] cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm leading-relaxed text-slate-600 max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contextual Affiliate Recommendations */}
      <section className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-slate-900">
            <ShoppingBag aria-hidden="true" className="h-4 w-4 text-[#D97706] shrink-0" />
            <h2 className="text-lg font-bold">{dict.affiliateTitle}</h2>
          </div>
          <p className="text-sm text-slate-600">{dict.affiliateSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.affiliateItems.map((item, idx) => {
            const url = `https://www.amazon.es/s?k=${encodeURIComponent(
              item.query
            )}&tag=${AFFILIATE_TAG}`;
            return (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <a
                  href={url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline"
                >
                  <span>{dict.affiliateCta}</span>
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-500">{dict.affiliateDisclosure}</p>
      </section>

      {/* Transparent Educational Notice */}
      <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <Info aria-hidden="true" className="h-5 w-5 text-[#D97706] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-slate-900">{dict.transparentNoticeTitle}</h2>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700">
              {dict.transparentNoticeText}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
