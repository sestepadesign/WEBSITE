/**
 * Generates a Pinterest bulk-upload CSV (docs/pinterest-bulk-pins-mallorca.csv)
 * prioritizing vertical (portrait) images from visible portfolio projects,
 * optimized for the "garden design mallorca" keyword cluster.
 *
 * Run: node scripts/generate-pinterest-csv.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUTPUT_CSV = path.resolve(ROOT, '..', 'docs', 'pinterest-bulk-pins-mallorca.csv');
const SITE_URL = 'https://design.sestepa.com';

const dimsMap = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/image-dimensions.json'), 'utf8'),
);
const projectsSrc = fs.readFileSync(path.join(ROOT, 'src/data/projects.ts'), 'utf8');
const siteUrlsSrc = fs.readFileSync(path.join(ROOT, 'src/data/site-urls.ts'), 'utf8');

function parseProjectPublicPaths(source) {
  const block = source.match(
    /export const PROJECT_PUBLIC_PATHS[\s\S]*?=\s*\{([\s\S]*?)\n\};/,
  )?.[1];
  if (!block) throw new Error('PROJECT_PUBLIC_PATHS not found');
  const paths = {};
  for (const [, slug, en] of block.matchAll(
    /['"]?([\w-]+)['"]?:\s*\{\s*en:\s*'([^']+)'/g,
  )) {
    paths[slug] = en;
  }
  return paths;
}

function toAbsoluteUrl(pathname) {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const encoded = encodeURI(normalized)
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')
    .replace(/'/g, '%27');
  return `${SITE_URL}${encoded}`;
}

function csvCell(val) {
  const str = String(val ?? '').replace(/\r?\n/g, ' ').trim();
  return `"${str.replace(/"/g, '""')}"`;
}

function stripHtml(text) {
  return text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

const publicPaths = parseProjectPublicPaths(siteUrlsSrc);
const slugStarts = [...projectsSrc.matchAll(/^\s*slug: "([\w-]+)"/gm)].map((m) => ({
  slug: m[1],
  index: m.index,
}));

const rows = [];
const header = [
  'Title',
  'Media URL',
  'Pinterest board',
  'Thumbnail',
  'Description',
  'Link',
  'Publish date',
  'Keywords',
];
rows.push(header.map(csvCell).join(','));

let totalPins = 0;

for (let i = 0; i < slugStarts.length; i++) {
  const { slug, index } = slugStarts[i];
  const segment = projectsSrc.slice(index, slugStarts[i + 1]?.index ?? projectsSrc.length);
  if (/^\s*hidden:\s*true/m.test(segment)) continue;

  const enPath = publicPaths[slug];
  if (!enPath) continue;

  const enBlock = segment.match(/\ben:\s*\{([\s\S]*?)\n\s*\},\n\s*es:/m)?.[1] ?? '';
  const titleMatch = enBlock.match(/title:\s*"([^"]+)"/)?.[1] ?? slug;
  const subtitleMatch = enBlock.match(/subtitle:\s*"([^"]+)"/)?.[1] ?? '';
  const botanicalMatch = enBlock.match(/botanical:\s*"([^"]+)"/)?.[1] ?? '';
  const locationMatch = segment.match(/^\s*location:\s*"([^"]+)"/m)?.[1] ?? 'Mallorca';

  const imageBlock = segment.match(/^\s*images: \[([\s\S]*?)\n\s*\],?/m)?.[1] ?? '';
  const mainImages = [...imageBlock.matchAll(/"([^"]+)"/g)].map(
    (m) => `/portfolio/${slug}/images/${m[1]}`,
  );

  const chapterImages = [
    ...segment.matchAll(/dir:\s*"([^"]+)",\s*\n\s*photos:\s*\[([\s\S]*?)\n\s*\]/g),
  ].flatMap(([, dir, block]) =>
    [...block.matchAll(/"([^"]+)"/g)].map((m) => `/portfolio/${slug}/images/${dir}/${m[1]}`),
  );

  const allCandidates = [...mainImages, ...chapterImages].filter((p) => {
    const clean = p.replace(/^\/+/, '');
    return fs.existsSync(path.join(PUBLIC_DIR, clean));
  });

  // Sort vertical (portrait) images first, then by resolution
  const sorted = allCandidates.sort((a, b) => {
    const da = dimsMap[a];
    const db = dimsMap[b];
    const pa = da && da.h > da.w ? 1 : 0;
    const pb = db && db.h > db.w ? 1 : 0;
    if (pa !== pb) return pb - pa;
    return ((db?.w ?? 0) * (db?.h ?? 0)) - ((da?.w ?? 0) * (da?.h ?? 0));
  });

  const selected = sorted.slice(0, 4);
  selected.forEach((imgPath, idx) => {
    const pinTitle =
      idx === 0
        ? `${titleMatch} — Garden Design Mallorca`
        : `${titleMatch} (${locationMatch}) — Garden Design Mallorca #${idx + 1}`;
    const desc = stripHtml(
      `Garden design in Mallorca by S'Estepa Design: ${titleMatch} in ${locationMatch}. ${subtitleMatch}${
        botanicalMatch ? ` Key species: ${botanicalMatch}.` : ''
      }`,
    ).slice(0, 490);
    const destUrl = `${SITE_URL}${enPath}?utm_source=Pinterest&utm_medium=organic&utm_campaign=garden-design-mallorca`;

    rows.push(
      [
        pinTitle.slice(0, 100),
        toAbsoluteUrl(imgPath),
        'Garden Design Mallorca',
        '',
        desc,
        destUrl,
        '',
        'garden design mallorca, mediterranean garden, landscape architecture mallorca, finca garden mallorca',
      ]
        .map(csvCell)
        .join(','),
    );
    totalPins++;
  });
}

fs.mkdirSync(path.dirname(OUTPUT_CSV), { recursive: true });
fs.writeFileSync(OUTPUT_CSV, rows.join('\n') + '\n', 'utf8');
console.log(`Generated ${OUTPUT_CSV} with ${totalPins} Pins.`);
