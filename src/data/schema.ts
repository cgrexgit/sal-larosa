import { site } from './site';

/*
 * Structured data (schema.org) for search engines. BaseLayout adds the artist and website
 * to every page, and pages can pass more through its `schema` prop.
 */
const absoluteUrl = (path: string) => new URL(path, import.meta.env.SITE).href;

const artistId = absoluteUrl('/#artist');

export const artistSchema = (portrait: string) => ({
  '@type': 'Person',
  '@id': artistId,
  name: site.name,
  alternateName: 'Salvatore V. LaRosa',
  jobTitle: 'Artist',
  url: absoluteUrl('/'),
  image: absoluteUrl(portrait),
  award: 'Faith & Form Award',
  sameAs: site.profiles,
});

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  name: site.name,
  url: absoluteUrl('/'),
  about: { '@id': artistId },
};

export const artworkSchema = (title: string, description: string, image: string) => ({
  '@type': 'VisualArtwork',
  name: title,
  description,
  image: absoluteUrl(image),
  creator: { '@id': artistId },
});

export const videoSchema = (video: {
  name: string;
  description: string;
  thumbnailUrl: string;
  embedUrl: string;
  uploadDate: string;
  duration: string;
}) => ({
  '@type': 'VideoObject',
  ...video,
  thumbnailUrl: absoluteUrl(video.thumbnailUrl),
  about: { '@id': artistId },
});
