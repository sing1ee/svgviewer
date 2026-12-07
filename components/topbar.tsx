'use client';

import { ArrowRight, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';

const PROMO_URL = 'https://aisvgconverter.com/';

export default function Topbar() {
  const t = useTranslations('promo.topbar');

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 text-white border-b border-white/15">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_65%)]"
      />
      <div className="container relative mx-auto px-4 py-2.5">
        <a
          href={PROMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center gap-2.5 sm:gap-3 flex-wrap text-center"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-amber-300" />
            {t('badge')}
          </span>
          <span className="text-xs sm:text-sm font-medium text-white/95 leading-snug">
            {t('text')}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm transition-all duration-200 group-hover:bg-indigo-50 group-hover:shadow">
            {t('cta')}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </a>
      </div>
    </div>
  );
}
