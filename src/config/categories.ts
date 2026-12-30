/** Knowledge base sections. `slug` is both the URL and the folder in `src/content/docs/`. */
export const categories = [
  {
    slug: 'getting-started',
    title: 'Getting Started',
    description: 'What LIVE is, what you need, and how to plan your first stream.',
  },
  {
    slug: 'battles',
    title: 'LIVE Battles',
    description: 'How battles run, what the terms mean, and how to be a good opponent.',
  },
  {
    slug: 'gifts',
    title: 'Gifts & Rewards',
    description: 'Coins, virtual gifts and creator rewards, explained without the hype.',
  },
  {
    slug: 'audience',
    title: 'Growing Your Audience',
    description: 'Keep viewers involved, stick to a schedule and work with moderators.',
  },
  {
    slug: 'safety',
    title: 'Creator Safety',
    description: 'Protect your privacy and deal with unwanted behaviour.',
  },
  {
    slug: 'tools',
    title: 'Creator Tools',
    description: 'Simple calculators for battle multipliers and coin costs.',
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];
