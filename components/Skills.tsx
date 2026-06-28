'use client';

import { motion } from 'framer-motion';
import {
  SiJavascript, SiTypescript,
  SiNodedotjs, SiNestjs, SiExpress,
  SiPostgresql, SiMongodb, SiPrisma,
  SiDocker, SiGit, SiGithub, SiSwagger,
} from 'react-icons/si';
import { Key } from 'lucide-react';
import { useLang } from '@/lib/context/LanguageContext';
import { t } from '@/lib/translations';

type SkillDef = { name: string; icon: React.ReactNode; color: string; glow: string };

const CATEGORIES: { key: keyof typeof t.skills.categories; skills: SkillDef[] }[] = [
  {
    key: 'languages',
    skills: [
      { name: 'JavaScript', icon: <SiJavascript />, color: 'text-yellow-400', glow: 'hover:shadow-[0_0_24px_-4px_rgba(250,204,21,0.5)]' },
      { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-400',   glow: 'hover:shadow-[0_0_24px_-4px_rgba(96,165,250,0.5)]' },
    ],
  },
  {
    key: 'backend',
    skills: [
      { name: 'Node.js',    icon: <SiNodedotjs />, color: 'text-green-400',   glow: 'hover:shadow-[0_0_24px_-4px_rgba(74,222,128,0.5)]' },
      { name: 'NestJS',     icon: <SiNestjs />,    color: 'text-red-400',     glow: 'hover:shadow-[0_0_24px_-4px_rgba(248,113,113,0.5)]' },
      { name: 'Express.js', icon: <SiExpress />,   color: 'text-zinc-300',    glow: 'hover:shadow-[0_0_24px_-4px_rgba(212,212,216,0.4)]' },
    ],
  },
  {
    key: 'databases',
    skills: [
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: 'text-sky-400',   glow: 'hover:shadow-[0_0_24px_-4px_rgba(56,189,248,0.5)]' },
      { name: 'MongoDB',    icon: <SiMongodb />,    color: 'text-green-500', glow: 'hover:shadow-[0_0_24px_-4px_rgba(34,197,94,0.5)]' },
      { name: 'Prisma',     icon: <SiPrisma />,     color: 'text-teal-300',  glow: 'hover:shadow-[0_0_24px_-4px_rgba(94,234,212,0.5)]' },
    ],
  },
  {
    key: 'tools',
    skills: [
      { name: 'Docker',  icon: <SiDocker />,  color: 'text-cyan-400',   glow: 'hover:shadow-[0_0_24px_-4px_rgba(34,211,238,0.5)]' },
      { name: 'Git',     icon: <SiGit />,     color: 'text-orange-400', glow: 'hover:shadow-[0_0_24px_-4px_rgba(251,146,60,0.5)]' },
      { name: 'GitHub',  icon: <SiGithub />,  color: 'text-zinc-200',   glow: 'hover:shadow-[0_0_24px_-4px_rgba(212,212,216,0.4)]' },
      { name: 'Swagger', icon: <SiSwagger />, color: 'text-green-400',  glow: 'hover:shadow-[0_0_24px_-4px_rgba(74,222,128,0.5)]' },
    ],
  },
  {
    key: 'auth',
    skills: [
      { name: 'JWT',         icon: <Key size={24} />, color: 'text-emerald-300', glow: 'hover:shadow-[0_0_24px_-4px_rgba(52,211,153,0.5)]' },
      { name: 'Passport.js', icon: <Key size={24} />, color: 'text-green-300',   glow: 'hover:shadow-[0_0_24px_-4px_rgba(74,222,128,0.5)]' },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden:  { opacity: 0, scale: 0.85, y: 15 },
  visible: { opacity: 1, scale: 1,    y: 0, transition: { duration: 0.4 } },
};

export default function Skills() {
  const { lang } = useLang();

  return (
    <section id="skills" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold inline-block">
            <span className="gradient-text-blue">{t.skills.heading[lang]}</span>
          </h2>
        </motion.div>

        <div className="space-y-10">
          {CATEGORIES.map(({ key, skills }) => (
            <div key={key}>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4 }}
                className="text-xs font-semibold uppercase tracking-widest text-green-800 mb-4 pl-1"
              >
                {t.skills.categories[key][lang]}
              </motion.p>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
              >
                {skills.map(({ name, icon, color, glow }) => (
                  <motion.div
                    key={name}
                    variants={itemVariants}
                    className={`group flex flex-col items-center gap-3 p-4 rounded-xl bg-green-950/20 border border-green-900/30 cursor-default transition-all duration-300 hover:bg-green-900/20 hover:border-green-700/40 ${glow}`}
                  >
                    <span className={`text-3xl ${color} transition-transform duration-300 group-hover:scale-110`}>
                      {icon}
                    </span>
                    <span className="text-xs font-medium text-zinc-400 group-hover:text-green-200 transition-colors text-center leading-tight">
                      {name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
