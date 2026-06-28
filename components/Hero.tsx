'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, ChevronDown } from 'lucide-react';
import { SiGithub, SiInstagram } from 'react-icons/si';
import { useLang } from '@/lib/context/LanguageContext';
import { t } from '@/lib/translations';

function useTyping(words: readonly string[], speed = 80, pause = 2000) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIdx));
        setCharIdx(c => c + 1);
      }, charIdx === current.length ? pause : speed);
    } else if (deleting && charIdx >= 0) {
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIdx));
        setCharIdx(c => c - 1);
      }, speed / 2);
    }

    if (!deleting && charIdx > current.length) {
      setDeleting(true);
    } else if (deleting && charIdx < 0) {
      setDeleting(false);
      setWordIdx(w => (w + 1) % words.length);
      setCharIdx(0);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

export default function Hero() {
  const { lang } = useLang();
  const words = t.hero.typingWords[lang];
  const typed = useTyping(words);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-16">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-zinc-400 text-lg mb-3 tracking-wide"
        >
          {t.hero.greeting[lang]}
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-4"
        >
          <span className="gradient-text">Botirbek</span>
          <br />
          <span className="text-white">Qodirberganov</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-10 flex items-center justify-center mb-4"
        >
          <span className="text-xl sm:text-2xl font-mono text-green-300">
            {typed}
            <span className="typing-cursor" />
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="text-zinc-400 text-lg max-w-xl mx-auto mb-10"
        >
          {t.hero.tagline[lang]}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-glow inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold text-sm shadow-lg"
          >
            {t.hero.viewWork[lang]}
            <ChevronDown size={16} className="rotate-[-90deg]" />
          </a>
          <a
            href={lang === 'uz' ? '/cv-uz.html' : '/cv-en.html'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm text-green-200 border border-green-800/60 bg-green-950/30 hover:bg-green-900/30 hover:border-green-500/50 transition-all duration-300"
          >
            {t.hero.downloadCv[lang]}
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="flex items-center justify-center gap-5 mb-16"
        >
          {[
            { href: 'https://github.com/botir90',                    icon: <SiGithub size={20} />,    label: 'GitHub' },
            { href: 'https://t.me/botir_9w',                         icon: <Send size={20} />,         label: 'Telegram' },
            { href: 'https://instagram.com/botir_bf',                icon: <SiInstagram size={20} />, label: 'Instagram' },
            { href: 'mailto:qodirberganovbotir@gmail.com',           icon: <Mail size={20} />,         label: 'Email' },
          ].map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-full flex items-center justify-center bg-green-950/30 border border-green-900/40 text-zinc-400 hover:text-green-300 hover:border-green-500/50 hover:bg-green-900/30 hover:shadow-[0_0_20px_-4px_rgba(34,197,94,0.5)] transition-all duration-300"
            >
              {icon}
            </a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="scroll-indicator flex flex-col items-center gap-1 text-green-900">
            <div className="w-px h-8 bg-gradient-to-b from-transparent to-green-800 rounded" />
            <ChevronDown size={16} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
