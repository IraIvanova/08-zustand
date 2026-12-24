import type { Metadata } from 'next';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, process.env.SITE_URL);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images: ['https://ac.goit.global/fullstack/react/notehub-og-meta.jpg'],
    },
  };
}
