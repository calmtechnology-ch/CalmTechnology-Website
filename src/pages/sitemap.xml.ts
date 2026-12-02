import type { APIRoute } from 'astro';
import { getOtherLocale, LOCALES, localizedPath } from '../i18n/ui';
import { findArticleTranslation, getArticleSlug, getPublishedArticles } from '../lib/content';

const STATIC_SUBPATHS = [
  '',
  'projects',
  'libraries',
  'tools',
  'applications',
  'experiments',
  'articles',
  'about',
];

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ?? new URL('https://calmtechnology-ch.github.io/');
  const entries: string[] = [];

  for (const subpath of STATIC_SUBPATHS) {
    const frUrl = new URL(localizedPath('fr', subpath), baseUrl).toString();
    const enUrl = new URL(localizedPath('en', subpath), baseUrl).toString();

    for (const locale of LOCALES) {
      const loc = locale === 'fr' ? frUrl : enUrl;
      entries.push(
        [
          '  <url>',
          `    <loc>${escapeXml(loc)}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="fr" href="${escapeXml(frUrl)}" />`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enUrl)}" />`,
          '  </url>',
        ].join('\n'),
      );
    }
  }

  // Strictly published articles only (drafts are excluded in production builds)
  const publishedArticles = await getPublishedArticles();
  for (const article of publishedArticles) {
    if (article.data.draft) {
      continue;
    }
    const locale = article.data.lang;
    const otherLocale = getOtherLocale(locale);
    const slug = getArticleSlug(article);
    const loc = new URL(localizedPath(locale, `articles/${slug}`), baseUrl).toString();
    const lastmod = article.data.date.toISOString().split('T')[0];

    const translated = await findArticleTranslation(article, otherLocale);
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
    ];

    if (translated && !translated.data.draft) {
      const altUrl = new URL(
        localizedPath(otherLocale, `articles/${getArticleSlug(translated)}`),
        baseUrl,
      ).toString();
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(loc)}" />`,
        `    <xhtml:link rel="alternate" hreflang="${otherLocale}" href="${escapeXml(altUrl)}" />`,
      );
    }

    lines.push('  </url>');
    entries.push(lines.join('\n'));
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
