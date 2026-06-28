export type Lang = "uz" | "en";

export const t = {
  nav: {
    about:    { uz: "Men haqimda", en: "About" },
    skills:   { uz: "Texnologiyalar", en: "Skills" },
    projects: { uz: "Loyihalar", en: "Projects" },
    contact:  { uz: "Aloqa", en: "Contact" },
  },

  hero: {
    greeting:  { uz: "Salom, men", en: "Hi, I'm" },
    name:      { uz: "Botirbek Qodirberganov", en: "Botirbek Qodirberganov" },
    tagline:   { uz: "Production-darajadagi REST API'lar yarataman", en: "I build production-grade REST APIs" },
    viewWork:  { uz: "Loyihalarni ko'rish", en: "View Projects" },
    downloadCv:{ uz: "CV yuklash", en: "Download CV" },
    typingWords: {
      uz: ["Node.js Developer", "NestJS Specialist", "Backend Engineer"],
      en: ["Node.js Developer", "NestJS Specialist", "Backend Engineer"],
    },
  },

  about: {
    heading: { uz: "Men haqimda", en: "About Me" },
    p1: {
      uz: "Men 19 yoshli backend dasturchiman, Xorazm viloyati, Urganch shahridanman. Najot Ta'limda Node.js backend yo'nalishini tugatdim va dasturlashning chuqurliklariga sho'ng'ishni xush ko'raman.",
      en: "I'm a 19-year-old backend developer based in Urgench, Khorezm region of Uzbekistan. I recently graduated from Najot Ta'lim's Node.js backend program, and I'm passionate about diving deep into the craft of software engineering.",
    },
    p2: {
      uz: "Toza arxitektura, samarali kod va ishonchli tizimlar — mening ishimning asosi. Hozir junior pozitsiyalarni qidiryapman — mahalliy kompaniyada bo'lsin, remote ish bo'lsin, faqat o'sib boruvchi jamoa bo'lsa bas.",
      en: "Clean architecture, efficient code, and reliable systems are the foundation of my work. I'm currently looking for junior positions — local, remote, or international, as long as the team is growing and learning.",
    },
    p3: {
      uz: "Tez o'rganaman, javobgarman, va har bir loyihada o'zimni rivojlantirib boraman.",
      en: "I'm a fast learner, take ownership of my work, and grow with every project I touch.",
    },
    stats: {
      projects: { value: "1+", label: { uz: "Loyihalar", en: "Projects" } },
      stack:    { value: "5+", label: { uz: "Texnologiyalar", en: "Tech Stack" } },
      modules:  { value: "11", label: { uz: "Backend modullar", en: "Backend Modules" } },
    },
  },

  skills: {
    heading: { uz: "Texnologiyalar", en: "Tech Stack" },
    categories: {
      languages: { uz: "Dasturlash Tillari", en: "Languages" },
      backend:   { uz: "Backend", en: "Backend" },
      databases: { uz: "Ma'lumotlar Bazasi", en: "Databases" },
      tools:     { uz: "Vositalar", en: "Tools" },
      auth:      { uz: "Autentifikatsiya", en: "Auth & Security" },
    },
  },

  projects: {
    heading: { uz: "Asosiy Loyihalar", en: "Featured Projects" },
    comingSoon: { uz: "Ko'proq loyihalar tez orada...", en: "More projects coming soon..." },
    liveDemo:  { uz: "Live Demo", en: "Live Demo" },
    viewCode:  { uz: "Kod", en: "View Code" },
    items: [
      {
        name: "EduCRM Pro",
        sub: {
          uz: "Ta'lim CRM Tizimi",
          en: "Education CRM System",
        },
        demo: "https://frontend-teal-three-90.vercel.app",
        github: "https://github.com/botir90/proo",
        stack: ["NestJS", "PostgreSQL", "Prisma", "JWT", "Docker", "Next.js", "TypeScript"],
        description: {
          uz: "O'quv markazlar uchun production-darajadagi CRM tizimi. 11 ta backend modul, 5 ta foydalanuvchi roli (RBAC), JWT autentifikatsiya, oylik hisob-faktura tizimi va to'liq Docker deployment.",
          en: "Production-grade CRM system for educational centers. 11 backend modules, 5 user roles (RBAC), JWT authentication, automated monthly invoicing, and full Docker deployment.",
        },
      },
    ],
  },

  education: {
    heading: { uz: "Ta'lim", en: "Education" },
    items: [
      {
        school: "Najot Ta'lim",
        field:  { uz: "Backend Development (Node.js)", en: "Backend Development (Node.js)" },
        date:   { uz: "Noyabr 2025 — Iyun 2026", en: "November 2025 — June 2026" },
        desc:   {
          uz: "NestJS, PostgreSQL, MongoDB, Docker va production deployment bo'yicha keng qamrovli Node.js backend dasturi.",
          en: "Comprehensive Node.js backend program covering NestJS, PostgreSQL, MongoDB, Docker, and production deployment.",
        },
      },
      {
        school: { uz: "52-son Maktab", en: "School #52" },
        field:  { uz: "O'rta ta'lim", en: "Secondary Education" },
        date:   { uz: "Urganch, Xorazm", en: "Urgench, Khorezm" },
        desc:   { uz: "", en: "" },
      },
    ],
  },

  contact: {
    heading:  { uz: "Keling birga ishlaymiz", en: "Let's Work Together" },
    subtitle: {
      uz: "Junior pozitsiyalar, stajyorlik va freelance loyihalarga ochiqman",
      en: "Open to junior positions, internships, and freelance projects",
    },
    telegramCta:     { uz: "Telegram'da yozish", en: "Message on Telegram" },
    telegramHint:    { uz: "Eng tezkor javob — Telegram orqali", en: "Fastest response — via Telegram" },
    open:   { uz: "Ochish", en: "Open" },
    copy:   { uz: "Nusxalash", en: "Copy" },
    copied: { uz: "Nusxalandi!", en: "Copied!" },
  },

  footer: {
    built: { uz: "Next.js va ❤️ bilan qurilgan", en: "Built with Next.js & ❤️" },
    by:    { uz: "O'zim tomonidan dizayn va ishlab chiqilgan", en: "Designed and developed by myself" },
  },
} as const;

export function getText<T extends string | object>(
  obj: { uz: T; en: T },
  lang: Lang
): T {
  return obj[lang];
}
