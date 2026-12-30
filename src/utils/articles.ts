import { getCollection } from 'astro:content';
import { categories, type CategorySlug } from '@/config/categories';
import { withBase } from './url';

const published = await getCollection('docs', ({ data }) => !data.draft);

/** Articles in a category in sidebar order, without the category's own landing page. */
export const getArticles = (category: CategorySlug) =>
  published
    .filter(({ id }) => id.startsWith(`${category}/`))
    .sort(
      (a, b) =>
        (a.data.sidebar.order ?? Infinity) - (b.data.sidebar.order ?? Infinity) ||
        a.id.localeCompare(b.id),
    )
    .map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      featured: data.featured,
      href: withBase(`/${id}/`),
    }));

/** Articles with `featured: true` in their frontmatter, in category order. */
export const getFeaturedGuides = () =>
  categories
    .filter(({ slug }) => slug !== 'tools')
    .flatMap(({ slug, title }) =>
      getArticles(slug)
        .filter(({ featured }) => featured)
        .map((article) => ({ ...article, category: title })),
    );
