'use client';

import { useLang } from '@/lib/context/LanguageContext';
import { t } from '@/lib/translations';

export default function Footer() {
  const { lang } = useLang();

  return (
    <footer className="relative z-10 py-10 px-6 border-t border-green-900/20">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-zinc-500 text-sm mb-1">
          © 2026 Botirbek Qodirberganov.{' '}
          <span className="gradient-text">{t.footer.built[lang]}</span>
        </p>
        <p className="text-zinc-600 text-xs">{t.footer.by[lang]}</p>
      </div>
    </footer>
  );
}
