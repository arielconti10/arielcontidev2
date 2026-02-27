import { lazy, type ComponentType } from 'react';

export interface PostMeta {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
}

export const posts: PostMeta[] = [
  {
    slug: 'transition-weight',
    title: 'The weight of a transition',
    subtitle: 'How 50ms changes how a button feels.',
    date: 'Feb 2026',
  },
  {
    slug: 'concentric-radii',
    title: 'Concentric radii',
    subtitle: 'Why nested border-radius values should never match.',
    date: 'Jan 2026',
  },
  {
    slug: 'spacing-tokens',
    title: 'Spacing tokens',
    subtitle: 'The case for systematic spacing over arbitrary values.',
    date: 'Dec 2025',
  },
];

const contentLoaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  'transition-weight': () => import('../content/TransitionWeightContent'),
  'concentric-radii': () => import('../content/ConcentricRadiiContent'),
  'spacing-tokens': () => import('../content/SpacingTokensContent'),
};

export function getPostBySlug(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAdjacentPosts(slug: string) {
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };

  return {
    prev: index > 0 ? posts[index - 1] : undefined,
    next: index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}

export function getLazyContent(slug: string) {
  const loader = contentLoaders[slug];
  if (!loader) return undefined;
  return lazy(loader);
}
