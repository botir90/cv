'use client';

import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { ExternalLink, Loader } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useLang } from '@/lib/context/LanguageContext';
import { t } from '@/lib/translations';

const STACK_COLORS: Record<string, string> = {
  NestJS:     'bg-red-500/10 text-red-300 border-red-500/20',
  PostgreSQL: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  Prisma:     'bg-teal-500/10 text-teal-300 border-teal-500/20',
  JWT:        'bg-green-500/10 text-green-300 border-green-500/20',
  Docker:     'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  'Next.js':  'bg-zinc-500/10 text-zinc-300 border-zinc-500/20',
  TypeScript: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
};

export default function Projects() {
  const { lang } = useLang();

  return (
    <section id="projects" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white section-bar">
            {t.projects.heading[lang]}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-1 gap-6 max-w-3xl">
          {t.projects.items.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Tilt
                tiltMaxAngleX={6}
                tiltMaxAngleY={6}
                glareEnable={true}
                glareMaxOpacity={0.04}
                glareColor="#22c55e"
                glarePosition="all"
                transitionSpeed={1500}
                className="rounded-2xl"
              >
                <div className="relative overflow-hidden rounded-2xl bg-green-950/20 border border-green-900/30 p-6 sm:p-8 group hover:border-green-500/40 hover:shadow-[0_0_60px_-12px_rgba(34,197,94,0.25)] transition-all duration-500">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{project.name}</h3>
                      <p className="text-zinc-500 text-sm">{project.sub[lang]}</p>
                    </div>
                    <div className="flex gap-3 flex-shrink-0">
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:shadow-[0_0_20px_-4px_rgba(34,197,94,0.6)] transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <ExternalLink size={13} />
                        {t.projects.liveDemo[lang]}
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-green-300 bg-green-950/40 border border-green-800/40 hover:border-green-500/50 hover:text-white transition-all duration-300"
                      >
                        <SiGithub size={13} />
                        {t.projects.viewCode[lang]}
                      </a>
                    </div>
                  </div>

                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {project.description[lang]}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map(tech => (
                      <span
                        key={tech}
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${STACK_COLORS[tech] ?? 'bg-green-500/10 text-green-300 border-green-500/20'}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex items-center gap-2 text-zinc-600 text-sm"
        >
          <Loader size={14} className="animate-spin opacity-60" />
          {t.projects.comingSoon[lang]}
        </motion.p>
      </div>
    </section>
  );
}
