'use client';

import { motion } from 'framer-motion';
import { useLang } from '@/lib/context/LanguageContext';
import { t } from '@/lib/translations';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
} as const;

export default function About() {
  const { lang } = useLang();
  const { stats } = t.about;

  return (
    <section id="about" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp} className="mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white section-bar">
            {t.about.heading[lang]}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-14 items-start">
          {/* Avatar */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-500 via-emerald-400 to-teal-400 p-[2px]">
                <div className="w-full h-full rounded-2xl bg-[#0a1a0a] flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center text-3xl font-bold text-white shadow-xl">
                      BQ
                    </div>
                    <span className="text-green-700 text-sm font-mono">@botir_9w</span>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-400/20 blur-2xl -z-10 scale-110" />
            </div>
          </motion.div>

          {/* Text */}
          <div>
            <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}
              className="text-zinc-300 text-base leading-relaxed mb-4">
              {t.about.p1[lang]}
            </motion.p>
            <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.25 }}
              className="text-zinc-300 text-base leading-relaxed mb-4">
              {t.about.p2[lang]}
            </motion.p>
            <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.35 }}
              className="text-zinc-300 text-base leading-relaxed mb-10">
              {t.about.p3[lang]}
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-4"
            >
              {([
                { stat: stats.projects, color: 'from-green-500/20 to-green-500/5',   border: 'border-green-500/20' },
                { stat: stats.stack,    color: 'from-emerald-500/20 to-emerald-500/5', border: 'border-emerald-500/20' },
                { stat: stats.modules,  color: 'from-teal-500/20 to-teal-500/5',     border: 'border-teal-500/20' },
              ] as const).map(({ stat, color, border }, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-4 bg-gradient-to-b ${color} border ${border} text-center backdrop-blur-sm transition-all duration-300 hover:scale-105`}
                >
                  <div className="text-3xl font-bold text-green-300 mb-1">{stat.value}</div>
                  <div className="text-xs text-zinc-400 leading-tight">{stat.label[lang]}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
