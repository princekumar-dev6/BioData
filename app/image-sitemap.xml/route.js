import {
  BASE_URL,
  BIODATA_PREVIEW_IMAGES,
  BIODATA_PREVIEW_BY_ID,
  INVITE_PREVIEW_IMAGES,
} from '@/lib/preview-images';
import { COMMUNITY_SEO_PAGES } from '@/lib/seo-pages-communities';
import { REGIONAL_INVITE_PAGES } from '@/lib/invite-regional-pages';

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export async function GET() {
  const pageMap = new Map();

  const addImage = (pagePath, img) => {
    const loc = `${BASE_URL}${pagePath}`;
    if (!pageMap.has(loc)) pageMap.set(loc, []);
    pageMap.get(loc).push(img);
  };

  // All biodata previews live on /templates AND their individual format landing pages
  for (const img of BIODATA_PREVIEW_IMAGES) {
    addImage('/templates', img);
    if (img.pagePath && img.pagePath !== '/templates') {
      addImage(img.pagePath, img);
    }
  }

  // All 12 community biodata SEO pages with their matched preview images
  for (const [slug, page] of Object.entries(COMMUNITY_SEO_PAGES)) {
    const img = (page.previewId && BIODATA_PREVIEW_BY_ID[page.previewId]) || BIODATA_PREVIEW_IMAGES[0];
    addImage(`/${slug}`, {
      ...img,
      title: page.h1,
      alt: `${page.h1} — free PDF, Word & PNG template`,
    });
  }

  // All wedding invite previews live on /wedding-invitation-maker AND their ceremony SEO pages
  for (const img of INVITE_PREVIEW_IMAGES) {
    addImage('/wedding-invitation-maker', img);
    if (img.pagePath && img.pagePath !== '/wedding-invitation-maker') {
      addImage(img.pagePath, img);
    }
  }

  // All 6 regional Indian wedding card SEO pages with matched invite previews
  const invitePreviewById = Object.fromEntries(INVITE_PREVIEW_IMAGES.map((i) => [i.id, i]));
  for (const [slug, page] of Object.entries(REGIONAL_INVITE_PAGES)) {
    const img = (page.previewId && invitePreviewById[page.previewId]) || INVITE_PREVIEW_IMAGES[0];
    addImage(`/wedding-invitation-maker/${slug}`, {
      ...img,
      title: page.h1,
      alt: `${page.h1} — free WhatsApp video, PNG & PDF template`,
    });
  }

  const urlNodes = Array.from(pageMap.entries())
    .map(([loc, imgs]) => {
      const imageXml = imgs
        .map(
          (img) =>
            `    <image:image>\n` +
            `      <image:loc>${escapeXml(`${BASE_URL}${img.src}`)}</image:loc>\n` +
            `      <image:title>${escapeXml(img.title)}</image:title>\n` +
            `      <image:caption>${escapeXml(img.alt)}</image:caption>\n` +
            `    </image:image>`
        )
        .join('\n');
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${imageXml}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlNodes}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
