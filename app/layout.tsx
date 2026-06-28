import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Suspense } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { UTMTracker } from '@/components/UTMTracker';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Botirbek Qodirberganov — Backend Developer',
  description:
    'Junior Backend Developer specializing in Node.js, NestJS, and PostgreSQL. Building production-grade REST APIs.',
  keywords: ['backend developer', 'Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Uzbekistan'],
  authors: [{ name: 'Botirbek Qodirberganov', url: 'https://github.com/botir90' }],
  creator: 'Botirbek Qodirberganov',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Botirbek Qodirberganov — Backend Developer',
    description: 'Junior Backend Developer specializing in Node.js, NestJS, and PostgreSQL.',
    siteName: 'Botirbek Qodirberganov Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Botirbek Qodirberganov — Backend Developer',
    description: 'Junior Backend Developer specializing in Node.js, NestJS, and PostgreSQL.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <Suspense fallback={null}>
          <UTMTracker />
        </Suspense>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
