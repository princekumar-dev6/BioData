export default function sitemap() {
  const baseUrl = 'https://www.freeshaadibiodata.in';
  const lastModified = '2026-12-28';

  const corePages = [
    { slug: 'templates', priority: 0.95, changeFrequency: 'weekly' },
    { slug: 'how-to-create-marriage-biodata', priority: 0.9, changeFrequency: 'monthly' },
    { slug: 'biodata-kaise-banaye', priority: 0.9, changeFrequency: 'monthly' },
    { slug: 'marriage-biodata-samples', priority: 0.85, changeFrequency: 'monthly' },
  ];

  const seoPages = [
    'marriage-biodata-format',
    'hindu-biodata-format',
    'muslim-biodata-format',
    'sikh-biodata-format',
    'christian-biodata-format',
    'jain-biodata-format',
    'hindi-biodata-format',
    'marathi-biodata-format',
    'gujarati-biodata-format',
    'biodata-for-boy',
    'biodata-for-girl',
    'simple-biodata-format',
    'modern-biodata-design',
  ];

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...corePages.map(({ slug, priority, changeFrequency }) => ({
      url: `${baseUrl}/${slug}`,
      lastModified,
      changeFrequency,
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
