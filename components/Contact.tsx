'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Copy, ExternalLink, Check } from 'lucide-react';
import { SiGithub, SiInstagram } from 'react-icons/si';
import { FaTelegram } from 'react-icons/fa6';
import { track } from '@vercel/analytics';
import { useLang } from '@/lib/context/LanguageContext';
import { t } from '@/lib/translations';

type ContactItem = {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  action: 'copy' | 'open';
  color: string;
  glow: string;
};

const CONTACTS: ContactItem[] = [
  {
    icon: <Mail size={22} />,
    label: 'Email',
    value: 'qodirberganovbotir@gmail.com',
    href: 'mailto:qodirberganovbotir@gmail.com',
    action: 'copy',
    color: 'text-green-400',
    glow: 'hover:shadow-[0_0_40px_-8px_rgba(34,197,94,0.4)]',
  },
  {
    icon: <Send size={22} />,
    label: 'Telegram',
    value: '@botir_9w',
    href: 'https://t.me/botir_9w',
    action: 'open',
    color: 'text-cyan-400',
    glow: 'hover:shadow-[0_0_40px_-8px_rgba(34,211,238,0.4)]',
  },
  {
    icon: <Phone size={22} />,
    label: 'Phone',
    value: '+998 88 888 28 47',
    href: 'tel:+998888882847',
    action: 'copy',
    color: 'text-emerald-400',
    glow: 'hover:shadow-[0_0_40px_-8px_rgba(52,211,153,0.4)]',
  },
  {
    icon: <SiGithub size={22} />,
    label: 'GitHub',
    value: 'github.com/botir90',
    href: 'https://github.com/botir90',
    action: 'open',
    color: 'text-zinc-300',
    glow: 'hover:shadow-[0_0_40px_-8px_rgba(212,212,216,0.3)]',
  },
  {
    icon: <SiInstagram size={22} />,
    label: 'Instagram',
    value: '@botir_bf',
    href: 'https://instagram.com/botir_bf',
    action: 'open',
    color: 'text-pink-400',
    glow: 'hover:shadow-[0_0_40px_-8px_rgba(244,114,182,0.4)]',
  },
];

function ContactCard({ item, lang }: { item: ContactItem; lang: 'uz' | 'en' }) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    if (item.action === 'copy') {
      await navigator.clipboard.writeText(item.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`group relative w-full text-left p-5 rounded-xl bg-green-950/20 border border-green-900/25 hover:border-green-700/40 hover:bg-green-900/20 transition-all duration-300 ${item.glow}`}
    >
      <div className="flex items-start gap-4">
        <div className={`${item.color} mt-0.5 flex-shrink-0`}>{item.icon}</div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-1">{item.label}</p>
          <p className="text-sm text-zinc-200 font-medium truncate">{item.value}</p>
        </div>
        <div className="flex-shrink-0 mt-0.5">
          {copied ? (
            <Check size={16} className="text-green-400" />
          ) : item.action === 'copy' ? (
            <Copy size={16} className="text-zinc-600 group-hover:text-green-400 transition-colors" />
          ) : (
            <ExternalLink size={16} className="text-zinc-600 group-hover:text-green-400 transition-colors" />
          )}
        </div>
      </div>

      {copied && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg bg-green-500/20 border border-green-500/30 text-green-300 text-xs whitespace-nowrap">
          {t.contact.copied[lang]}
        </div>
      )}
    </button>
  );
}

export default function Contact() {
  const { lang } = useLang();

  return (
    <section id="contact" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {t.contact.heading[lang]}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-zinc-400 text-center mb-10 max-w-lg mx-auto"
        >
          {t.contact.subtitle[lang]}
        </motion.p>

        {/* ── Telegram primary CTA ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="flex flex-col items-center mb-10"
        >
          <a
            href="https://t.me/botir_9w"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('telegram_click')}
            className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full text-white font-semibold text-base bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400 hover:scale-105 active:scale-[1.02] transition-all duration-300 ease-out"
            style={{ animation: 'tg-pulse 3s ease-in-out infinite' }}
          >
            <span
              className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)',
                backgroundSize: '200% 100%',
              }}
            />
            <FaTelegram size={22} className="flex-shrink-0 relative z-10" />
            <span className="relative z-10">{t.contact.telegramCta[lang]}</span>
          </a>
          <p className="mt-3 text-xs text-zinc-500 flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            {t.contact.telegramHint[lang]}
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-4 max-w-2xl mx-auto mb-8"
        >
          <div className="flex-1 h-px bg-green-900/30" />
          <span className="text-xs text-zinc-600 uppercase tracking-widest flex-shrink-0">or</span>
          <div className="flex-1 h-px bg-green-900/30" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {CONTACTS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <ContactCard item={item} lang={lang} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes tg-pulse {
          0%,100% { box-shadow: 0 0 50px -12px rgba(34,211,238,0.5); }
          50%      { box-shadow: 0 0 70px -8px  rgba(34,211,238,0.8); }
        }
      `}</style>
    </section>
  );
}
