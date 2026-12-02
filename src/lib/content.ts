import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale, ProjectCategory } from '../i18n/ui';

export type ProjectEntry = CollectionEntry<'projects'>;
export type ArticleEntry = CollectionEntry<'articles'>;

/**
 * Returns only projects explicitly marked `public: true`.
 * Private projects are never exposed on the generated site.
 */
export async function getPublicProjects(): Promise<ProjectEntry[]> {
  const all = await getCollection('projects', ({ data }) => data.public === true);
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name, 'en', { sensitivity: 'base' }));
}

export async function getPublicProjectsByCategory(category: ProjectCategory): Promise<ProjectEntry[]> {
  const all = await getPublicProjects();
  return all.filter((entry) => entry.data.category === category);
}

/**
 * Returns articles for a given locale.
 * In production builds (`import.meta.env.PROD`), drafts (`draft: true`) are strictly excluded.
 */
export async function getPublishedArticles(locale?: Locale): Promise<ArticleEntry[]> {
  const all = await getCollection('articles', ({ data }) => {
    if (import.meta.env.PROD && data.draft) {
      return false;
    }
    if (locale && data.lang !== locale) {
      return false;
    }
    return true;
  });

  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * Extracts the clean URL slug from a collection entry id (e.g. "fr/demo-welcome" -> "demo-welcome").
 */
export function getArticleSlug(entry: ArticleEntry): string {
  const parts = entry.id.split('/');
  return parts[parts.length - 1].replace(/\.md$/i, '');
}

/**
 * Finds the matching translated article (if published) using `translationId`.
 */
export async function findArticleTranslation(
  entry: ArticleEntry,
  targetLocale: Locale,
): Promise<ArticleEntry | undefined> {
  const candidates = await getPublishedArticles(targetLocale);
  return candidates.find((item) => item.data.translationId === entry.data.translationId);
}
