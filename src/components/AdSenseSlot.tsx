import {ADSENSE_CLIENT_ID} from '@/src/constants/seo';
import {useEffect, useRef} from 'react';

interface AdSenseSlotProps {
  slotId: string;
  label: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdSenseSlot({slotId, label}: AdSenseSlotProps) {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense blocked or not yet ready; fixed min-height prevents CLS
    }
  }, []);

  return (
    /* Google AdSense Reserved Block (ca-pub-4319665628083464) — Fixed min-height for Zero CLS, hidden in print */
    <aside
      aria-label={label}
      data-adsense-slot={slotId}
      className="no-print my-8 min-h-[128px] rounded-xl border border-slate-200 bg-white p-4 flex flex-col items-center justify-center overflow-hidden"
    >
      <span className="mb-2 text-[11px] font-medium text-slate-400 select-none">
        {label}
      </span>
      <ins
        className="adsbygoogle block w-full min-h-[90px]"
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
