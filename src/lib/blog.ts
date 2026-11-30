import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(asOf: Date = new Date()): Promise<BlogPost[]> {
  const all = await getCollection('blog', ({ data }) => {
    if (data.draft) return false;
    return data.publishDate.getTime() <= asOf.getTime();
  });
  return all.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

export function postUrl(slug: string): string {
  return `/blog/${slug}/`;
}

const clusterLabels = {
  buying: 'Buying',
  renewal: 'Renewals',
  refinance: 'Refinancing',
  equity: 'Home equity',
  education: 'How it works',
} as const;

export type BlogCluster = keyof typeof clusterLabels;

export function clusterLabel(cluster: BlogCluster): string {
  return clusterLabels[cluster];
}
