'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Layers, Sparkles, Zap } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const PROMO_URL = 'https://aisvgconverter.com/';
const STORAGE_KEY = 'aisvgconverter_promo_dismissed_v1';

interface PromoFeature {
  title: string;
  description: string;
}

const FEATURE_ICONS = [Sparkles, Zap, Layers] as const;

export default function AiSvgPromoModal() {
  const t = useTranslations('promo.modal');
  const [open, setOpen] = useState(false);

  const features = (t.raw('features') as PromoFeature[]) || [];

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) {
        return;
      }
    } catch {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 600);

    return () => window.clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in private/restricted browsers
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      handleDismiss();
    } else {
      setOpen(true);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="p-0 overflow-hidden sm:max-w-[460px] sm:rounded-2xl border-border/60 shadow-2xl gap-0 [&>button]:text-white/80 [&>button]:hover:text-white [&>button]:hover:bg-white/15 [&>button]:rounded-full [&>button]:p-1 [&>button]:right-3.5 [&>button]:top-3.5">
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 px-6 pt-6 pb-5 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-cyan-300/20 blur-2xl"
          />
          <DialogHeader className="relative space-y-2.5 text-left">
            <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>{t('badge')}</span>
            </div>
            <DialogTitle className="font-poppins text-xl sm:text-[22px] font-bold leading-snug text-white pr-6">
              {t('title')}
            </DialogTitle>
            <DialogDescription className="text-sm text-white/85 leading-relaxed">
              {t('subtitle')}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-6 space-y-5 bg-background">
          <ul className="space-y-3.5">
            {features.map((feature, index) => {
              const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
              return (
                <li key={feature.title} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground leading-snug">
                      {feature.title}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="space-y-2 pt-1">
            <a
              href={PROMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDismiss}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:opacity-95 hover:shadow-lg active:scale-[0.99]"
            >
              <span>{t('cta')}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              onClick={handleDismiss}
              className="w-full py-1.5 text-center text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t('dismiss')}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
