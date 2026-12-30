import { BIODATA_LABELS, DEFAULT_SECTION_ORDER, buildBiodataRows } from '@/lib/biodata-i18n';

const COMPLETENESS_CHECKS = [
  { id: 'name', label: 'Full Name', points: 15, tab: 'personal', test: (d) => Boolean(d.fullName?.trim()) },
  { id: 'dob', label: 'Date of Birth', points: 10, tab: 'personal', test: (d) => Boolean(d.dateOfBirth?.trim()) },
  { id: 'height', label: 'Height', points: 10, tab: 'personal', test: (d) => Boolean(d.height?.trim()) },
  {
    id: 'community',
    label: 'Religion / Caste',
    points: 10,
    tab: 'personal',
    test: (d) => Boolean(d.religion?.trim() || d.caste?.trim() || d.motherTongue?.trim()),
  },
  { id: 'education', label: 'Education', points: 10, tab: 'career', test: (d) => Boolean(d.education?.trim()) },
  { id: 'occupation', label: 'Occupation', points: 10, tab: 'career', test: (d) => Boolean(d.occupation?.trim()) },
  {
    id: 'parents',
    label: 'Parents Details',
    points: 10,
    tab: 'family',
    test: (d) => Boolean(d.fatherName?.trim() || d.motherName?.trim()),
  },
  {
    id: 'location',
    label: 'City / Native Place',
    points: 10,
    tab: 'family',
    test: (d) => Boolean(d.nativePlace?.trim() || d.workLocation?.trim() || d.address?.trim()),
  },
  {
    id: 'contact',
    label: 'Contact Info',
    points: 10,
    tab: 'family',
    test: (d) => Boolean(d.contactNumber?.trim() || d.email?.trim()),
  },
  {
    id: 'aboutOrPhoto',
    label: 'About Me / Photo',
    points: 5,
    tab: 'about',
    test: (d) =>
      Boolean(d.aboutMe?.trim() || d.partnerExpectations?.trim() || (Array.isArray(d.photos) && d.photos.length > 0)),
  },
];

export function computeBiodataCompleteness(formData = {}) {
  let score = 0;
  const missing = [];

  for (const item of COMPLETENESS_CHECKS) {
    if (item.test(formData)) {
      score += item.points;
    } else {
      missing.push({ id: item.id, label: item.label, tab: item.tab, points: item.points });
    }
  }

  let level = 'Just Started';
  let tone = 'amber';
  if (score >= 85) {
    level = 'Strong & Ready';
    tone = 'emerald';
  } else if (score >= 55) {
    level = 'Good Profile';
    tone = 'purple';
  }

  return { score, level, tone, missing };
}

export function formatBiodataWhatsAppText({
  formData = {},
  language = 'en',
  headerText = '',
  privacyMode = false,
  sectionOrder = DEFAULT_SECTION_ORDER,
}) {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const order = Array.isArray(sectionOrder) && sectionOrder.length === 4 ? sectionOrder : DEFAULT_SECTION_ORDER;

  const sectionMeta = {
    personal: { icon: '👤', title: t.personalDetails },
    career: { icon: '🎓', title: t.educationCareer },
    family: { icon: '🏡', title: t.familyDetails },
    contact: { icon: '📞', title: t.contactInfo },
  };

  const lines = [];
  if (headerText) {
    lines.push(headerText);
  }

  const displayName = formData.fullName?.trim();
  const titleLabel = t.biodataTitle || 'Marriage Biodata';
  lines.push(displayName ? `*${titleLabel} — ${displayName}*` : `*${titleLabel}*`);

  if (formData.aboutMe?.trim()) {
    lines.push('');
    lines.push(`_${formData.aboutMe.trim()}_`);
  }

  for (const key of order) {
    const items = rows[key] || [];
    if (items.length === 0) continue;
    const meta = sectionMeta[key];
    lines.push('');
    lines.push(`*${meta.icon} ${meta.title}*`);
    for (const [label, value] of items) {
      lines.push(`• ${label}: ${value}`);
    }
  }

  if (formData.hobbies?.trim()) {
    lines.push('');
    lines.push(`*✨ ${t.interests}*`);
    lines.push(formData.hobbies.trim());
  }

  if (formData.partnerExpectations?.trim()) {
    lines.push('');
    lines.push(`*💛 ${t.partnerPreferences}*`);
    lines.push(formData.partnerExpectations.trim());
  }

  return lines.join('\n').trim();
}
