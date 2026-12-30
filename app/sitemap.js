import { STATE_WEDDING_RITUALS } from '@/lib/wedding-rituals-data';
import { COMMUNITY_SEO_LIST } from '@/lib/seo-pages-communities';
import { REGIONAL_INVITE_LIST } from '@/lib/invite-regional-pages';

export default function sitemap() {
  const baseUrl = 'https://www.freeshaadibiodata.in';
  const lastModified = '2026-12-30';

  const corePages = [
    { slug: 'templates', priority: 0.95, changeFrequency: 'weekly' },
    { slug: 'wedding-invitation-maker', priority: 0.95, changeFrequency: 'weekly' },
    { slug: 'vivah-muhurat-2027', priority: 0.95, changeFrequency: 'weekly' },
    { slug: 'indian-wedding-rituals', priority: 0.9, changeFrequency: 'weekly' },
    { slug: 'wedding-invitation-wording', priority: 0.9, changeFrequency: 'monthly' },
    { slug: 'marriage-biodata-about-me-examples', priority: 0.9, changeFrequency: 'monthly' },
    { slug: 'how-to-create-marriage-biodata', priority: 0.9, changeFrequency: 'monthly' },
    { slug: 'biodata-kaise-banaye', priority: 0.9, changeFrequency: 'monthly' },
    { slug: 'marriage-biodata-samples', priority: 0.85, changeFrequency: 'monthly' },
  ];

  const inviteCeremonyPages = [
    'wedding-invitation-maker/animated-whatsapp-invite',
    'wedding-invitation-maker/hindu-wedding-card',
    'wedding-invitation-maker/muslim-nikah-invitation',
    'wedding-invitation-maker/save-the-date',
    'wedding-invitation-maker/engagement-invitation',
    'wedding-invitation-maker/roka-ceremony',
    'wedding-invitation-maker/haldi-ceremony',
    'wedding-invitation-maker/mehendi-ceremony',
    'wedding-invitation-maker/sangeet-cocktail-invite',
    ...REGIONAL_INVITE_LIST.map((r) => `wedding-invitation-maker/${r.slug}`),
  ];

  const stateRitualPages = STATE_WEDDING_RITUALS.map((st) => `indian-wedding-rituals/${st.slug}`);

  const communityPages = COMMUNITY_SEO_LIST.map((c) => c.slug);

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
    'bengali-biodata-format',
    'tamil-biodata-format',
    'telugu-biodata-format',
    'kannada-biodata-format',
    'punjabi-biodata-format',
    'malayalam-biodata-format',
    'biodata-for-boy',
    'biodata-for-girl',
    'simple-biodata-format',
    'modern-biodata-design',
    'doctor-biodata-format',
    'software-engineer-biodata-format',
    'ca-mba-business-biodata-format',
    'govt-job-biodata-format',
    'nri-marriage-biodata-format',
    'second-marriage-biodata-format',
    ...communityPages,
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
    ...inviteCeremonyPages.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    })),
    ...stateRitualPages.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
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
