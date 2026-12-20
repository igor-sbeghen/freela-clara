import { extraArticles, type ArticleFaq, type ArticleSection, type ExtraArticle } from './articles-extra';
import { extraArticles2 } from './articles-extra2';
import { coreArticles } from './articles-core';

export type { ArticleFaq, ArticleSection, ExtraArticle };
export type Article = ExtraArticle;

/** Todos os guias publicados, na ordem em que aparecem no índice. */
export const articles: Article[] = [...coreArticles, ...extraArticles, ...extraArticles2];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const bySlug = new Map(articles.map((item) => [item.slug, item]));
  const related = (article.relatedSlugs ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((item): item is Article => Boolean(item) && item!.slug !== article.slug);
  if (related.length >= limit) return related.slice(0, limit);
  const fill = articles.filter((item) => item.slug !== article.slug && !related.some((r) => r.slug === item.slug));
  return [...related, ...fill].slice(0, limit);
}
