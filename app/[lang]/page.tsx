/**
 * LOCALIZED PAGE (Server Component)
 * Route: /[lang] — /en (rewritten from /) and /es
 *
 * Handles per-locale SEO metadata and renders the client-side HomePage.
 */

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { translations } from '@/app/data/text_translations';
import HomePage from '@/components/home/home_page';
import type { Language } from '@/app/data/types';

// URL slug → internal Language key
const localeMap: Record<string, Language> = { en: 'en', es: 'es-MX' };
const supportedLocales = ['en', 'es'] as const;

export function generateStaticParams() {
  return supportedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ lang: string }> }
): Promise<Metadata> {
  const { lang } = await params;
  const language = localeMap[lang];
  if (!language) return {};

  const t = translations[language];
  const baseUrl = 'https://www.theunionmuaythaiboxing.com';
  const isSpanish = lang === 'es';
  const pageUrl = isSpanish ? `${baseUrl}/es` : baseUrl;

  return {
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    alternates: {
      canonical: isSpanish ? '/es' : '/',
      languages: {
        'en': '/',
        'es': '/es',
        'x-default': '/',
      },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.ogDescription,
      url: pageUrl,
      siteName: 'The Union Muay Thai & Boxing Gym',
      images: [
        {
          url: `${baseUrl}/images/the-union-muay-thai-boxing-gym-og-image.jpg`,
          width: 1200,
          height: 630,
          alt: 'The Union Muay Thai Gym Ring and Logo',
        },
      ],
      locale: isSpanish ? 'es_MX' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.ogDescription,
      images: [`${baseUrl}/images/the-union-muay-thai-boxing-gym-og-image.jpg`],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const language = localeMap[lang];
  if (!language) notFound();

  return <HomePage lang={language} locale={lang as 'en' | 'es'} />;
}
