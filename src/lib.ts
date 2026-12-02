import { getCollection, type CollectionEntry } from 'astro:content';

export type Software = CollectionEntry<'software'>;
export type Experience = CollectionEntry<'experiences'>;
export type Project = Software | Experience;

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newestFirst = (a: Project, b: Project) =>
  b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title);

/** Published Software (drafts are visible only in `astro dev`), newest first. */
export async function getSoftware(): Promise<Software[]> {
  return (await getCollection('software', visible)).sort(newestFirst);
}

/** Published Experiences (drafts are visible only in `astro dev`), newest first. */
export async function getExperiences(): Promise<Experience[]> {
  return (await getCollection('experiences', visible)).sort(newestFirst);
}

export const isSoftware = (p: Project): p is Software => p.collection === 'software';

/** A Project has a Page only if it has something to show beyond its card. */
export const hasPage = (p: Project) =>
  Boolean(p.body?.trim() || (isSoftware(p) && p.data.role === 'contributed' && p.data.roleDetail));

export const pageUrl = (p: Project) => `/${p.collection}/${p.id}/`;

export const formatDate = (p: Project) => {
  const year = p.data.date.getUTCFullYear();
  return { at: `${year}`, from: `From ${year}`, until: `Until ${year}` }[p.data.timing];
};

export const SCALES = {
  small: { dots: 1, label: 'Small — a single event or a few days' },
  medium: { dots: 2, label: 'Medium — weeks to months' },
  large: { dots: 3, label: 'Large — a year or more' },
} as const;

/** A stable accent for a Project's title tile, picked from the blog's palette. */
export const tileColor = (title: string) => {
  const colors = ['--life', '--design', '--games', '--code'];
  let h = 0;
  for (const c of title) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return `var(${colors[h % colors.length]})`;
};
