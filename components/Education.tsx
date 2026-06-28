'use client';

import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { useLang } from '@/lib/context/LanguageContext';
import { t } from '@/lib/translations';

const ICONS = [<GraduationCap size={18} />, <BookOpen size={18} />];

export default function Education() {
  const { lang } = useLang();

  return (
    <section id="education" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white section-bar">
            {t.education.heading[lang]}
          </h2>
        </motion.div>

        <div className="relative max-w-2xl">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-green-500/50 via-green-500/20 to-transparent" />

          {t.education.items.map((item, i) => {
            const school = typeof item.school === 'string' ? item.school : item.school[lang];
            const field  = typeof item.field  === 'string' ? item.field  : item.field[lang];
            const date   = typeof item.date   === 'string' ? item.date   : item.date[lang];
            const desc   = typeof item.desc   === 'string' ? item.desc   : item.desc[lang];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative pl-14 pb-12 last:pb-0"
              >
                <div className="absolute left-[14px] top-1 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 timeline-dot" />

                <div className="group p-5 rounded-xl bg-green-950/20 border border-green-900/25 hover:border-green-700/40 hover:bg-green-900/20 transition-all duration-300">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="mt-0.5 text-green-400 flex-shrink-0">{ICONS[i]}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                        <h3 className="text-base font-bold text-white">{school}</h3>
                        {date && <span className="text-xs text-zinc-500 flex-shrink-0 font-mono">{date}</span>}
                      </div>
                      <p className="text-sm text-green-300 font-medium mb-2">{field}</p>
                      {desc && <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
