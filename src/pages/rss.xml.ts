import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import fs from 'node:fs';
import path from 'node:path';
import { projects } from '../data/projects';
import { PROJECT_PUBLIC_PATHS } from '../data/site-urls';
import imageDimensions from '../data/image-dimensions.json';

const SITE_URL = 'https://design.sestepa.com';
const PUBLIC_DIR = path.resolve('./public');

interface RssItem {
  title: string;
  link: string;
  guid: string;
  description: string;
  pubDate: Date;
  imageUrl: string;
  imageType: string;
  imageLength: number;
  imageWidth?: number;
  imageHeight?: number;
  category?: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function truncate(value: string, max = 480): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…';
}

function toAbsoluteUrl(pathname: string): string {
  if (/^https?:\/\//i.test(pathname)) return pathname;
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const encoded = encodeURI(normalized)
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')
    .replace(/'/g, '%27');
  return `${SITE_URL}${encoded}`;
}

function getMimeType(imgPath: string): string {
  const lower = imgPath.toLowerCase();
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.avif')) return 'image/avif';
  return 'image/jpeg';
}

function getPublicFileSize(relPath: string): number {
  try {
    const clean = relPath.replace(/^\/+/, '');
    const fullPath = path.join(PUBLIC_DIR, clean);
    return fs.statSync(fullPath).size;
  } catch {
    return 0;
  }
}

export const GET: APIRoute = async () => {
  const dimsMap = imageDimensions as Record<string, { w?: number; h?: number }>;
  const items: RssItem[] = [];

  // 1. Visible portfolio projects (English canonical URLs + best vertical image when available)
  for (const project of projects) {
    if (project.hidden) continue;
    const publicPath = PROJECT_PUBLIC_PATHS[project.slug]?.en;
    if (!publicPath) continue;

    // Prefer a vertical (portrait, h > w) image from the project gallery for higher Pinterest CTR
    const candidateImages = [
      ...project.images.map((img) => `/portfolio/${project.slug}/images/${img}`),
      ...(project.galleryChapters ?? []).flatMap((ch) =>
        ch.photos.map((img) => `/portfolio/${project.slug}/images/${ch.dir}/${img}`),
      ),
    ];

    let imgPath = project.cover || project.ogImage;
    let bestPortraitArea = 0;
    for (const candidate of candidateImages) {
      const d = dimsMap[candidate];
      if (d?.w && d?.h && d.h > d.w && getPublicFileSize(candidate) > 0) {
        const area = d.w * d.h;
        if (area > bestPortraitArea) {
          bestPortraitArea = area;
          imgPath = candidate;
        }
      }
    }
    if (!imgPath) continue;

    const link = `${SITE_URL}${publicPath}`;
    const yearNum = Number.parseInt(project.year, 10) || 2025;
    const pubDate = new Date(Date.UTC(yearNum, 5, 1, 10, 0, 0));

    const summaryParts = [
      `Garden design in Mallorca — ${project.en.subtitle}`,
      project.en.description[0] ?? '',
      project.en.botanical ? `Key species: ${project.en.botanical}` : '',
    ].filter(Boolean);

    const dims = dimsMap[imgPath];
    const imageLength = getPublicFileSize(imgPath);
    if (imageLength === 0) continue;

    items.push({
      title: `${project.en.title} — Garden Design Mallorca | ${project.location}`,
      link,
      guid: `${link}#${project.slug}`,
      description: truncate(stripHtml(summaryParts.join(' · '))),
      pubDate,
      imageUrl: toAbsoluteUrl(imgPath),
      imageType: getMimeType(imgPath),
      imageLength,
      imageWidth: dims?.w,
      imageHeight: dims?.h,
      category: project.en.category,
    });
  }

  // 2. Published, indexable English blog posts that carry a featured image
  const blogPosts = await getCollection('blog');
  for (const post of blogPosts) {
    if (post.data.lang !== 'en' || post.data.draft || post.data.noindex) continue;
    const imgPath = post.data.image;
    if (!imgPath) continue;

    const slug = post.id.replace(/\.md$/, '').split('/').pop();
    if (!slug) continue;

    const link = `${SITE_URL}/${slug}/`;
    const pubDate = post.data.updatedDate ?? post.data.pubDate;
    const dims = dimsMap[imgPath];
    const imageLength = getPublicFileSize(imgPath);
    if (imageLength === 0) continue;

    items.push({
      title: post.data.title,
      link,
      guid: link,
      description: truncate(stripHtml(post.data.description)),
      pubDate,
      imageUrl: toAbsoluteUrl(imgPath),
      imageType: getMimeType(imgPath),
      imageLength,
      imageWidth: dims?.w,
      imageHeight: dims?.h,
      category: 'Landscape Architecture Journal',
    });
  }

  items.sort((a, b) => {
    const diff = b.pubDate.getTime() - a.pubDate.getTime();
    return diff !== 0 ? diff : a.title.localeCompare(b.title);
  });

  const lastBuildDate = new Date().toUTCString();

  const itemsXml = items
    .map((item) => {
      const mediaDims =
        item.imageWidth && item.imageHeight
          ? ` width="${item.imageWidth}" height="${item.imageHeight}"`
          : '';
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="false">${escapeXml(item.guid)}</guid>
      <pubDate>${item.pubDate.toUTCString()}</pubDate>
      <description>${escapeXml(item.description)}</description>${
        item.category ? `\n      <category>${escapeXml(item.category)}</category>` : ''
      }
      <enclosure url="${escapeXml(item.imageUrl)}" length="${item.imageLength}" type="${item.imageType}" />
      <media:content url="${escapeXml(item.imageUrl)}" medium="image" type="${item.imageType}"${mediaDims} />
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>S&apos;Estepa Design — Landscape Architecture Mallorca</title>
    <link>${SITE_URL}/</link>
    <description>Mediterranean landscape architecture, finca gardens, and architectural outdoor spaces in Mallorca by S&apos;Estepa Design.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
