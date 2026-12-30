import { categories } from '@/config/categories';
import { withBase } from './url';

/** Trail for a docs page, ending with the page itself. */
export function getBreadcrumbs(id: string, title: string) {
  const category = categories.find(({ slug }) => id.startsWith(`${slug}/`));
  return [
    { label: 'Home', href: withBase('/') },
    ...(category ? [{ label: category.title, href: withBase(`/${category.slug}/`) }] : []),
    { label: title, href: withBase(`/${id}/`) },
  ];
}
