export type Slug = 'home' | 'resume' | 'talks';

export interface Section {
  to: string;
  slug: Slug;
}

export const sections = [
  {
    to: '/',
    slug: 'home',
  },
  {
    to: '/resume',
    slug: 'resume',
  },
  {
    to: '/talks',
    slug: 'talks',
  },
] satisfies Section[];

export const url2slugs = new Map<string, Slug>(
  sections.map((section) => [section.to, section.slug]),
);
