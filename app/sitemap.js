export default function sitemap() {
  const baseUrl = 'https://www.freeshaadibiodata.in';
  const lastModified = '2026-12-28';

  const guidePages = [
    { slug: 'how-to-create-marriage-biodata', priority: 0.9 },
    { slug: 'biodata-kaise-banaye', priority: 0.9 },
    { slug: 'marriage-biodata-samples', priority: 0.85 },
  ];

  const seoPages = [
    'marriage-biodata-format',
    'hindu-biodata-format',
    'biodata-for-boy',
    'biodata-for-girl',
    'simple-biodata-format',
    'modern-biodata-design',
    'marathi-biodata-format',
  ];

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...guidePages.map(({ slug, priority }) => ({
      url: `${baseUrl}/${slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority,
    })),
    ...seoPages.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
