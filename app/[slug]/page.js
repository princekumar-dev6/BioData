import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PHASE2_SEO_PAGES } from '@/lib/seo-pages-phase2';
import { COMMUNITY_SEO_PAGES, COMMUNITY_SEO_LIST } from '@/lib/seo-pages-communities';
import { BIODATA_PREVIEW_IMAGES, BIODATA_PREVIEW_BY_ID } from '@/lib/preview-images';

const SEO_PAGES = {
  'marriage-biodata-format': {
    h1: 'Marriage Biodata Format (Free PDF & Word Maker)',
    title: 'Marriage Biodata Format 2026 (Free PDF & Word)',
    description:
      'Explore the standard Indian marriage biodata format with filled examples, section checklist, and free online PDF, editable Word (.docx) & PNG maker. Download in 2 minutes — no signup or watermark.',
    keywords:
      'marriage biodata format, biodata format for marriage, marriage biodata format pdf, marriage biodata format in word, indian matrimonial biodata format, free shaadi biodata format',
    ctaHref: '/?template=classic&theme=classic',
    ctaLabel: 'Create PDF & Word Biodata →',
    intro:
      'A well-structured Indian marriage biodata format presents your personal, horoscope, education, career, and family details clearly on a single A4 page (with an optional photo gallery page). Below is the complete section-by-section format accepted across families, matchmakers, WhatsApp groups, and portals like Shaadi.com and Jeevansathi.',
    sample: {
      header: '|| श्री गणेशाय नमः ||',
      name: 'Rohan Sharma',
      subtitle: 'Software Engineer · Bengaluru',
      accent: '#6B2D3A',
      bg: '#FDFBF7',
      border: '#C9A96E',
      rows: [
        ['Date & Time of Birth', '14 Aug 1997, 07:45 AM'],
        ['Height / Marital Status', '5\'10" · Never Married'],
        ['Religion / Caste / Gotra', 'Hindu · Brahmin · Bharadwaj'],
        ['Education', 'B.Tech (Computer Science), NIT Jaipur'],
        ['Occupation & Income', 'Senior Software Engineer, Bengaluru · ₹22 LPA'],
        ['Family', 'Father: Retd. Bank Manager · Mother: Homemaker · 1 Younger Sister (Unmarried)'],
        ['Contact', '+91 98XXX XXXXX (Father) · Jaipur / Bengaluru'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Personal & Birth Details',
        detail: 'Include Full Name, Date of Birth, Time & Place of Birth (if horoscope matching applies), Height, Marital Status, Mother Tongue, and Religion/Caste.',
      },
      {
        heading: 'Education & Career Summary',
        detail: 'List your highest degree, college/university, current role, organization or family business, work city, and optionally an honest salary range.',
      },
      {
        heading: 'Family Background',
        detail: 'Families read this carefully: mention parents\' names and occupations, siblings (with married/unmarried status), family type, and native city.',
      },
      {
        heading: 'Contact & Recent Photos',
        detail: 'Share a parent or personal phone number and city/area (avoid full street address or PIN code for privacy). Attach 1–4 recent, well-lit solo photos.',
      },
    ],
    tips: [
      'Keep information concise so everything fits cleanly on Page 1, with photos on Page 2.',
      'Export as PDF instead of Word/DOCX so fonts, borders, and alignment never break on WhatsApp or iPhones.',
      'Proofread spellings of names, degrees, and phone numbers before sharing with relatives.',
      'Avoid vague hobbies like "music, movies" — write specific interests such as "badminton, trekking, classical music".',
    ],
    faqs: [
      {
        q: 'How many pages should a standard marriage biodata format be?',
        a: 'One A4 page for your personal, career, family, and contact details is ideal. If you want to include 2 to 4 full-size photographs, a dedicated second photo gallery page keeps the layout clean and easy to read on phones.',
      },
      {
        q: 'Why is PDF better than a Word file for marriage biodata?',
        a: 'Word (.docx) files often lose custom fonts, borders, and alignment when opened on Android or iPhone via WhatsApp. A PDF preserves the exact design across every phone, laptop, and A4 color printer.',
      },
      {
        q: 'Can I leave out fields like income, complexion, or gotra?',
        a: 'Yes. In FreeShaadiBiodata, every single field is optional — any field you leave blank is automatically hidden from the final PDF.',
      },
    ],
  },

  'hindu-biodata-format': {
    h1: 'Hindu Marriage Biodata Format',
    title: 'Hindu Marriage Biodata Format (Gotra & Rashi PDF)',
    description:
      'Create a traditional Hindu marriage biodata PDF with Shri Ganeshay Namah or Om header, Gotra, Rashi, Nakshatra, Manglik, and family details. 100% free online maker with instant download.',
    keywords:
      'Hindu marriage biodata format, Hindu biodata for marriage, vivah biodata format, Hindu matrimonial biodata pdf, biodata with gotra rashi manglik',
    ctaHref: '/?template=classic&theme=classic&header=ganesh',
    ctaLabel: 'Create Hindu Biodata PDF →',
    intro:
      'A Hindu marriage biodata (Vivah Parichay Patra) typically combines traditional auspicious elements — such as a "|| श्री गणेशाय नमः ||" or "|| ॐ ||" header and Kundli matching fields — with modern education and career details. Our free maker includes dedicated fields for Date/Time/Place of Birth, Gotra, Rashi, Nakshatra, and Manglik status.',
    sample: {
      header: '|| श्री गणेशाय नमः ||',
      name: 'Ananya Verma',
      subtitle: 'Product Designer · Pune',
      accent: '#9A3412',
      bg: '#FFFBF5',
      border: '#D97706',
      rows: [
        ['Date, Time & Place of Birth', '22 Nov 1998 · 04:15 PM · Lucknow, UP'],
        ['Rashi / Nakshatra / Manglik', 'Dhanu (Sagittarius) · Moola · Non-Manglik'],
        ['Caste / Gotra / Mother Tongue', 'Hindu · Kayastha · Kashyap · Hindi'],
        ['Height / Complexion', '5\'4" · Fair'],
        ['Education & Career', 'B.Des (NIFT) · Senior Product Designer, Pune'],
        ['Family Details', 'Father: Chief Engineer (Govt.) · Mother: School Principal · 1 Elder Brother (Married)'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Auspicious Header Invocation',
        detail: 'Start with "|| श्री गणेशाय नमः ||" or "|| ॐ ||" at the top center. You can switch headers with one click in our preview panel.',
      },
      {
        heading: 'Kundli & Horoscope Fields',
        detail: 'For families who match Janam Kundli, exact Time of Birth, Place of Birth, Gotra, Rashi, Nakshatra, and Manglik status (Yes / No / Anshik) are essential.',
      },
      {
        heading: 'Community & Family Lineage',
        detail: 'Include Caste, Sub-Caste, Mother Tongue, native place (via custom fields if desired), and parents\' occupations.',
      },
      {
        heading: 'Education, Career & Lifestyle',
        detail: 'Clearly highlight academic qualifications, current city, profession, dietary preference (using a custom field like "Diet: Vegetarian"), and hobbies.',
      },
    ],
    tips: [
      'Double-check Time of Birth (AM vs PM) and exact city of birth — pandits need both for accurate Kundli milan.',
      'If your family does not follow Manglik or Gotra matching, simply leave those fields empty and they will not appear.',
      'Use Classic Gold or Sunset Warm color themes for a traditional Hindu matrimonial feel.',
      'You can also add custom fields like "Maternal Uncle (Mama)", "Native Place", or "Kuldevi" in the Family tab.',
    ],
    faqs: [
      {
        q: 'Does this Hindu biodata maker include Gotra, Rashi, Nakshatra, and Manglik fields?',
        a: 'Yes. All four horoscope fields plus Date, Time, and Place of Birth are built right into the Personal tab, and you can also add extra custom fields like Nadi, Gan, or Kuldevi.',
      },
      {
        q: 'Can I choose between Shri Ganeshay Namah and Om at the top?',
        a: 'Yes. Use the Header Blessing selector above the live preview to pick Shri Ganeshay Namah, Om, or hide the header completely.',
      },
      {
        q: 'Is my Kundli and birth information stored on your server?',
        a: 'No. Everything stays strictly inside your own browser and is never uploaded to any database.',
      },
    ],
  },

  'biodata-for-boy': {
    h1: 'Marriage Biodata for Boy (Groom Format)',
    title: 'Marriage Biodata for Boy (Free Groom PDF Format)',
    description:
      'Create an impressive marriage biodata for boy/groom highlighting career, education, income, family background, and photos. View a realistic groom sample and download a free PDF instantly.',
    keywords:
      'biodata for boy, marriage biodata for boy, groom biodata format, boy biodata for marriage pdf, ladke ka biodata format',
    ctaHref: '/?template=classic&theme=royal',
    ctaLabel: 'Create Groom Biodata Free →',
    intro:
      'A strong marriage biodata for a boy (groom) builds trust quickly by presenting education, career stability, family values, and personality in a clean, uncluttered format. Prospective bride families usually look closely at occupation, work city, parents\' background, and recent formal photographs.',
    sample: {
      header: '|| श्री गणेशाय नमः ||',
      name: 'Siddharth Mehta',
      subtitle: 'Chartered Accountant · Mumbai',
      accent: '#1E3A5F',
      bg: '#F8FAFC',
      border: '#1E3A5F',
      rows: [
        ['DOB / Age / Height', '05 Mar 1996 · 30 yrs · 5\'11"'],
        ['Religion / Community', 'Jain (Shwetambar) · Gujarati'],
        ['Qualification', 'Chartered Accountant (ICAI), B.Com (NM College)'],
        ['Profession & Income', 'Manager, Big 4 Advisory, Mumbai · ₹24 LPA'],
        ['Family', 'Father: Textile Business · Mother: Homemaker · 1 Elder Sister (Married, settled in Pune)'],
        ['About & Preferences', 'Family-oriented, enjoys marathon running & travel. Seeking a warm, educated partner.'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Career & Financial Clarity',
        detail: 'Clearly mention your degree, college, job title, company (or family business details), work location, and an honest annual income range if comfortable.',
      },
      {
        heading: 'Family & Residence Details',
        detail: 'Include father\'s and mother\'s occupations, married/unmarried status of siblings, joint/nuclear family structure, and optionally home ownership or native city via custom fields.',
      },
      {
        heading: 'Warm About Me & Partner Preferences',
        detail: 'Two or three honest sentences about your lifestyle, values, and what you appreciate in a life partner make your profile far more memorable than a list of numbers.',
      },
      {
        heading: 'Best Photos for a Groom Biodata',
        detail: 'Upload 2–3 recent solo photos: one clean smart-casual or formal portrait, one traditional kurta/ethnic wear photo, and optionally one natural outdoor smile. Avoid sunglasses or group photos.',
      },
    ],
    tips: [
      'Royal Navy and Classic Gold themes look crisp and professional for groom profiles.',
      'Be honest about height, age, and salary range — accuracy prevents awkwardness later.',
      'Include a parent\'s contact number alongside or instead of your personal number if parents handle initial calls.',
      'Use the Custom Fields option in the Family tab to add Native Place or Maternal Family details if expected in your community.',
    ],
    faqs: [
      {
        q: 'Should a boy\'s marriage biodata include annual salary or package?',
        a: 'It is completely optional, though many Indian families find a realistic range (for example, "₹15–18 LPA" or "Well-settled business") helpful during initial shortlisting.',
      },
      {
        q: 'What template works best for a groom biodata?',
        a: 'Our Classic layout with the Royal Navy or Classic Gold theme gives a balanced, dignified two-column look that highlights Career right next to Personal Details.',
      },
      {
        q: 'How many photos should a groom attach?',
        a: 'Two to three clear, recent solo photographs (one formal, one ethnic/casual) work best. Our maker places them cleanly on Page 2 so Page 1 stays neat.',
      },
    ],
  },

  'biodata-for-girl': {
    h1: 'Marriage Biodata for Girl (Bride Format)',
    title: 'Marriage Biodata for Girl (Free Bride PDF Format)',
    description:
      'Create a graceful marriage biodata for girl/bride online for free. Includes bride biodata sample, privacy tips for phone & photos, Rose & Elegant themes, and instant PDF download.',
    keywords:
      'biodata for girl, marriage biodata for girl, bride biodata format, girl biodata for marriage pdf, ladki ka biodata format',
    ctaHref: '/?template=elegant&theme=rose',
    ctaLabel: 'Create Bride Biodata Free →',
    intro:
      'A thoughtful marriage biodata for a girl (bride) highlights her education, career or personal aspirations, warmth, hobbies, and family background with elegance and privacy. Because biodata PDFs are frequently forwarded on WhatsApp, keeping personal details clear yet privacy-conscious is especially important.',
    sample: {
      header: '|| श्री गणेशाय नमः ||',
      name: 'Priya Nair',
      subtitle: 'Pediatric Dentist (MDS) · Kochi / Bengaluru',
      accent: '#831843',
      bg: '#FFF9FB',
      border: '#E8A0BF',
      rows: [
        ['DOB / Age / Height', '19 Jan 1999 · 27 yrs · 5\'5"'],
        ['Religion / Mother Tongue', 'Hindu · Nair · Malayalam'],
        ['Education', 'MDS (Pediatric Dentistry), Manipal University'],
        ['Career', 'Consultant Dentist, Bengaluru'],
        ['Interests', 'Bharatanatyam, Baking, Reading, Nature Travel'],
        ['Family', 'Father: Retd. Naval Officer · Mother: Professor · 1 Younger Brother (B.Tech)'],
        ['Contact', '+91 94XXX XXXXX (Parents) · Kochi, Kerala'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Education, Skills & Career',
        detail: 'Highlight degrees, college/university, and current profession or creative pursuits. Even if taking a career break or preferring homemaking, mention academic qualifications and skills proudly.',
      },
      {
        heading: 'Personality, Hobbies & Values',
        detail: 'A short About Me note and specific hobbies (music, dance, cooking, fitness, reading, travel) help prospective families understand your personality beyond basic stats.',
      },
      {
        heading: 'Privacy-Safe Contact Info',
        detail: 'List a parent\'s mobile number and your city/locality rather than your full house address or personal phone number when first circulating the PDF.',
      },
      {
        heading: 'Graceful Photo Selection',
        detail: 'Choose 1–3 natural, well-lit photos in traditional attire (saree/suit) and smart casuals. Remember: our tool processes photos strictly inside your browser — nothing is uploaded to any server.',
      },
    ],
    tips: [
      'Try the Elegant template with Rose Elegance, Emerald Charm, or Classic Gold for a refined bride biodata.',
      'Fields like Weight or Complexion are completely optional — leave them blank if you prefer not to list them.',
      'Your photos never leave your device, making FreeShaadiBiodata far safer than online apps that store uploaded pictures on cloud servers.',
    ],
    faqs: [
      {
        q: 'Are photos uploaded for a girl\'s biodata stored anywhere online?',
        a: 'No. FreeShaadiBiodata runs 100% client-side in your browser. Your photos and family phone numbers are never transmitted to or stored on any server.',
      },
      {
        q: 'Can I skip complexion or weight fields on a bride biodata?',
        a: 'Yes. Every field is optional — if you leave complexion, weight, or income blank, those rows are automatically omitted from the PDF.',
      },
      {
        q: 'Which template is most popular for a marriage biodata for girl?',
        a: 'The Elegant template paired with the Rose Elegance or Classic Gold color theme is the most popular choice for bride profiles.',
      },
    ],
  },

  'simple-biodata-format': {
    h1: 'Simple Biodata Format for Marriage',
    title: 'Simple Biodata Format for Marriage (Free PDF)',
    description:
      'Prefer a neat, clutter-free marriage biodata? Create a simple biodata format for marriage with clean typography, balanced white space, and instant watermark-free PDF download.',
    keywords:
      'simple biodata format, simple biodata format for marriage, minimal marriage biodata, clean biodata format pdf, easy biodata maker free',
    ctaHref: '/?template=classic&theme=midnight&header=none',
    ctaLabel: 'Create Simple Biodata →',
    intro:
      'Not every family wants heavy floral borders or flashy graphics. A simple biodata format for marriage focuses on crisp typography, generous spacing, and effortless readability on mobile screens — ideal for modern professionals, inter-community matches, and families who prefer understated elegance.',
    sample: {
      header: '',
      name: 'Kabir Malhotra',
      subtitle: 'Product Manager · Gurugram',
      accent: '#312E81',
      bg: '#FAFAFF',
      border: '#6366F1',
      rows: [
        ['Date of Birth / Height', '11 Jun 1997 · 5\'9"'],
        ['Location / Mother Tongue', 'Gurugram, Haryana · Punjabi / Hindi'],
        ['Education', 'MBA (ISB Hyderabad), B.E. (DTU Delhi)'],
        ['Occupation', 'Senior Product Manager, Fintech · Gurugram'],
        ['Family', 'Father: Architect · Mother: Interior Designer · Only Child'],
        ['Contact', '+91 98XXX XXXXX · Gurugram'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Only Fill Essential Fields',
        detail: 'A minimalist biodata works best with 12–16 core fields: Name, DOB, Height, City, Education, Occupation, Parents, Siblings, About Me, and Contact.',
      },
      {
        heading: 'Optional Header & Subtle Dividers',
        detail: 'Set Header Blessing to "None" and Divider Icon to a subtle dot or line for a clean contemporary sheet.',
      },
      {
        heading: 'Single-Page Readability',
        detail: 'Skip unnecessary filler so relatives can read your entire profile in 20 seconds without zooming in on WhatsApp.',
      },
    ],
    tips: [
      'Select "None" in Header Blessing and pick Royal Navy or Midnight Purple for an ultra-clean minimal aesthetic.',
      'Stick to concise 1-line values so columns stay aligned and airy.',
      'Even 1 sharp portrait photo on Page 2 (or no photo for initial sharing) pairs great with a minimal format.',
    ],
    faqs: [
      {
        q: 'Can I remove the religious header for a plain, simple biodata?',
        a: 'Yes. Select "None" under Header Blessing in the preview controls to remove the top invocation completely.',
      },
      {
        q: 'Does a simple biodata work for Muslim, Christian, Sikh, or interfaith marriages?',
        a: 'Yes. You can either choose a community blessing (Bismillah, Ik Onkar, With God\'s Grace) or choose "None" for a universal modern format.',
      },
    ],
  },

  'modern-biodata-design': {
    h1: 'Modern Biodata Design for Marriage',
    title: 'Modern Biodata Design for Marriage (Free PDF)',
    description:
      'Create a stylish modern biodata design for marriage with editorial serif typography, curated color palettes, customizable dividers, and a 2x2 photo gallery page. Download free PDF.',
    keywords:
      'modern biodata design, modern biodata for marriage, stylish biodata format, designer marriage biodata template, creative shaadi biodata pdf',
    ctaHref: '/?template=sidebar&theme=emerald',
    ctaLabel: 'Try Modern Sidebar Design →',
    intro:
      'A modern biodata design blends Indian matrimonial etiquette with contemporary editorial styling — refined Cormorant Garamond headings, clean Plus Jakarta Sans body text, curated color palettes (Emerald Charm, Rose Elegance, Royal Navy, Midnight Purple), and a separate magazine-style photo gallery page.',
    sample: {
      header: '|| ॐ ||',
      name: 'Meera & Dev Sample — Modern Layout',
      subtitle: 'Elegant Centered Header · Curated Color Palette',
      accent: '#065F46',
      bg: '#F7FDFA',
      border: '#059669',
      rows: [
        ['Layout Styles', 'Classic Double-Border Frame & Elegant Centered Band'],
        ['Color Palettes', 'Classic Gold, Royal Navy, Rose Elegance, Midnight Purple, Emerald Charm, Sunset Warm'],
        ['Typography', 'Cormorant Garamond Display Headings + Plus Jakarta Sans Body'],
        ['Customization', '6 Header Blessings · 7 Ornamental Dividers · Unlimited Custom Fields'],
        ['Photo Presentation', 'Dedicated Page 2 A4 Gallery (up to 4 high-resolution photos)'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Editorial Typography & Spacing',
        detail: 'Unlike cramped Word tables, balanced margins and clear label/value contrast make your biodata feel custom-designed.',
      },
      {
        heading: '6 Curated Color Themes',
        detail: 'Switch instantly between Classic Gold, Royal Navy, Rose Elegance, Midnight Purple, Emerald Charm, and Sunset Warm to match your personality.',
      },
      {
        heading: 'Separate High-Res Photo Page',
        detail: 'Instead of squeezing a tiny passport thumbnail into a corner, Page 2 showcases up to 4 full photos cleanly without distorting aspect ratios.',
      },
    ],
    tips: [
      'Generate 2 versions (for example, Classic Gold for traditional relatives and Emerald/Royal Elegant for younger families) — it is free and takes 10 seconds.',
      'Pair the Elegant template with a crisp About Me summary to create an editorial profile look.',
      'Pick a divider icon (✿, ✦, ◆, ❖, ❧) that complements your chosen color palette.',
    ],
    faqs: [
      {
        q: 'Are all modern templates and themes really free without a watermark?',
        a: 'Yes. Every layout, color theme, divider icon, and header style is 100% free with zero watermarks or branding stamped on your PDF.',
      },
      {
        q: 'Will my modern biodata look good both on WhatsApp and when printed?',
        a: 'Yes. Every template is designed at exact A4 proportions (595×842pt) and exported at high DPI so text and borders stay razor-sharp on phones and A4 color prints.',
      },
    ],
  },

  'marathi-biodata-format': {
    h1: 'Marathi Marriage Biodata Format (लग्नाचा बायोडाटा)',
    title: 'Marathi Biodata Format PDF (लग्नाचा बायोडाटा)',
    description:
      'Create a traditional Marathi marriage biodata (लग्नाचा बायोडाटा) PDF for free. Supports typing in Marathi (Devanagari) or English, plus Gotra, Kuldaivat, Mama details, and Ganesh header.',
    keywords:
      'Marathi biodata format, Marathi marriage biodata, लग्नाचा बायोडाटा, Maharashtrian biodata format pdf, free marathi biodata maker',
    ctaHref: '/?lang=mr&template=classic&theme=sunset&header=ganesh',
    ctaLabel: 'Create Marathi Biodata (मराठी) →',
    intro:
      'Maharashtrian matrimonial biodatas (लग्नाचा बायोडाटा) follow a respected tradition: starting with "|| श्री गणेशाय नमः ||", including Janma Tarikh, Janma Vel, Rashi, Nakshatra, Gotra, and family details including Mama (maternal uncle) and Kuldaivat. Our maker now includes built-in Marathi (मराठी) section headings and field labels — plus you can type in Marathi Unicode or English and add Mama or Kuldaivat via Custom Fields.',
    sample: {
      header: '|| श्री गणेशाय नमः ||',
      name: 'Aditya Deshmukh (आदित्य देशमुख)',
      subtitle: 'Mechanical Engineer · Pune, Maharashtra',
      accent: '#9A3412',
      bg: '#FFFBF5',
      border: '#D97706',
      rows: [
        ['जन्म तारीख व वेळ (DOB & Time)', '08 Oct 1996 · 06:20 AM · Satara'],
        ['रास / नक्षत्र / गोत्र', 'Singh (सिंह) · Magha · Kashyap'],
        ['जात / मातृभाषा', 'Hindu Maratha (96 Kuli) · Marathi'],
        ['शिक्षण व नोकरी', 'B.E. Mechanical (COEP Pune) · Senior Engineer, Pune'],
        ['कौटुंबिक माहिती (Family)', 'Father: Retd. Govt. Officer · Mother: Homemaker · 1 Sister (Married)'],
        ['मामा / कुलदैवत (Custom Fields)', 'Mama: Shri Rajesh Kulkarni (Kolhapur) · Kuldaivat: Tuljabhavani'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'वैयक्तिक व पत्रिका माहिती (Personal & Patrika)',
        detail: 'Include Janma Tarikh (DOB), Janma Vel (Time), Janma Thikan (Place), Unchi (Height), Rashi, Nakshatra, Gotra, and Manglik/Nadi/Gan (via custom fields).',
      },
      {
        heading: 'शिक्षण व नोकरी / व्यवसाय (Education & Career)',
        detail: 'List your degree, college (e.g., COEP, VJTI, Mumbai/Pune University), company name, work city, and optional package.',
      },
      {
        heading: 'कौटुंबिक व मामाकडील माहिती (Family & Maternal Details)',
        detail: 'Maharashtrian families commonly look for Mama (मामा) and Kuldaivat (कुलदैवत). Click "Add Custom Field" in the Family tab to include both neatly.',
      },
      {
        heading: 'Built-in मराठी Labels + Unicode Typing',
        detail: 'Switch Biodata Language to मराठी for authentic Marathi headings and labels across your entire PDF or PNG.',
      },
    ],
    tips: [
      'Use the Sunset Warm or Maroon Heritage theme with the "|| श्री गणेशाय नमः ||" header for an authentic Maharashtrian look.',
      'Add custom fields for "कुलदैवत (Kuldaivat)", "मामा (Mama)", and "नाडी / गण" — they render cleanly right inside your PDF.',
      'You can export both an A4 PDF and an HD PNG image for instant WhatsApp sharing.',
    ],
    faqs: [
      {
        q: 'Does FreeShaadiBiodata support Marathi (मराठी) headings and labels?',
        a: 'Yes! Select मराठी in the Biodata Language bar (or click the button above) to automatically translate all biodata section headings and field labels into Marathi.',
      },
      {
        q: 'Can I include Mama (मामा), Kuldaivat (कुलदैवत), and Nadi/Gan in my Marathi biodata?',
        a: 'Yes! Use the "Add Custom Field" button inside the Personal or Family tab to add Kuldaivat, Mama, Native Place, Nadi, Gan, or Devak.',
      },
      {
        q: 'Is it free to download the Marathi marriage biodata PDF & PNG?',
        a: 'Yes, 100% free with no watermark and no account registration needed.',
      },
    ],
  },

  'hindi-biodata-format': {
    h1: 'Hindi Marriage Biodata Format (हिंदी शादी बायोडाटा)',
    title: 'Hindi Marriage Biodata Format PDF (हिंदी बायोडाटा)',
    description:
      'Create a traditional Hindi marriage biodata (हिंदी विवाह परिचय पत्र) PDF & PNG online for free. Built-in Hindi labels (जन्म तिथि, गोत्र, राशि, मांगलिक, पारिवारिक विवरण) with Ganesh header.',
    keywords:
      'hindi marriage biodata format, hindi biodata maker free, हिंदी बायोडाटा, shadi biodata in hindi pdf, vivah parichay patra hindi, free hindi biodata maker online',
    ctaHref: '/?lang=hi&template=heritage&theme=saffron&header=ganesh',
    ctaLabel: 'हिंदी बायोडाटा बनाएं (Free PDF) →',
    intro:
      'Create an authentic Hindi marriage biodata (हिंदी विवाह परिचय पत्र) online in 2 minutes. Our maker comes with complete Hindi headings and labels — व्यक्तिगत विवरण, जन्म तिथि, गोत्र, राशि, मांगलिक, शिक्षा एवं व्यवसाय, पारिवारिक विवरण, and संपर्क सूत्र — paired with traditional Shubh Vivah borders and a || श्री गणेशाय नमः || header.',
    sample: {
      header: '|| श्री गणेशाय नमः ||',
      name: 'अमित तिवारी (Amit Tiwari)',
      subtitle: 'सॉफ्टवेयर इंजीनियर · नोएडा / लखनऊ',
      accent: '#9A3412',
      bg: '#FFFDF5',
      border: '#EA580C',
      rows: [
        ['जन्म तिथि एवं समय', '19 जुलाई 1997 · प्रातः 08:30 बजे · लखनऊ'],
        ['ऊंचाई / वैवाहिक स्थिति', '5\'10" · अविवाहित'],
        ['धर्म / जाति / गोत्र', 'हिंदू · ब्राह्मण · भारद्वाज'],
        ['राशि / मांगलिक', 'मकर · अमांगलिक (Non-Manglik)'],
        ['शिक्षा एवं व्यवसाय', 'बी.टेक (CSE), एम.एन.एन.आई.टी. · सीनियर इंजीनियर, नोएडा'],
        ['पारिवारिक विवरण', 'पिता: सरकारी अधिकारी · माता: गृहिणी · 1 छोटी बहन (अविवाहित)'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'व्यक्तिगत एवं कुंडली विवरण',
        detail: 'पूरा नाम, जन्म तिथि, जन्म समय, जन्म स्थान, ऊंचाई, गोत्र, राशि, नक्षत्र और मांगलिक स्थिति साफ-सुथरे फॉर्मेट में लिखें।',
      },
      {
        heading: 'शिक्षा एवं व्यवसाय',
        detail: 'उच्चतम शिक्षा (डिग्री और कॉलेज), वर्तमान पद, कंपनी या पारिवारिक व्यापार, कार्य स्थल और वैकल्पिक वार्षिक आय।',
      },
      {
        heading: 'पारिवारिक विवरण एवं मूल निवास',
        detail: 'पिता-माता का नाम व व्यवसाय, भाई-बहनों का विवरण (विवाहित/अविवाहित), संयुक्त/एकल परिवार और मूल निवास।',
      },
      {
        heading: 'फोटो और संपर्क सूत्र',
        detail: 'पेज 1 पर मुख्य प्रोफ़ाइल फोटो और पेज 2 पर अधिकतम 4 फोटो लगाएं। संपर्क में माता-पिता का नंबर व शहर लिखें।',
      },
    ],
    tips: [
      'बिल्डर में भाषा "हिंदी" पहले से चुनी रहेगी — आप चाहें तो हिंदी (Gboard) या English में टाइप कर सकते हैं।',
      'Shubh Vivah टेम्पलेट के साथ Saffron Festive या Maroon Heritage थीम हिंदी परिचय पत्र के लिए सबसे सुंदर लगती है।',
      'ननिहाल (मामा जी) या कुलदेवी जोड़ने के लिए Family टैब में Custom Field का उपयोग करें।',
    ],
    faqs: [
      {
        q: 'Kya is website par pura biodata Hindi labels mein ban jata hai?',
        a: 'Haan! Language selector mein "हिंदी" chunte hi sabhi section headings aur field labels apne aap Hindi mein badal jate hain aur PDF/PNG mein saaf print hote hain.',
      },
      {
        q: 'Kya Hindi biodata PDF download karne ka koi charge hai?',
        a: 'Nahi, bilkul 100% free hai — bina kisi watermark aur bina login ke aap PDF aur PNG dono download kar sakte hain.',
      },
    ],
  },

  'gujarati-biodata-format': {
    h1: 'Gujarati Marriage Biodata Format (ગુજરાતી લગ્ન બાયોડેટા)',
    title: 'Gujarati Biodata Format PDF (ગુજરાતી લગ્ન બાયોડેટા)',
    description:
      'Create a traditional Gujarati marriage biodata (ગુજરાતી લગ્ન બાયોડેટા) PDF & PNG free online. Includes Gujarati headings, Mosal (maternal family) custom field support, and Ganesh header.',
    keywords:
      'gujarati marriage biodata format, gujarati biodata maker free, ગુજરાતી લગ્ન બાયોડેટા, gujarati wedding biodata pdf, mosal biodata format',
    ctaHref: '/?lang=gu&template=heritage&theme=maroon&header=ganesh',
    ctaLabel: 'Create Gujarati Biodata (ગુજરાતી) →',
    intro:
      'Gujarati marriage biodatas (ગુજરાતી લગ્ન બાયોડેટા) place special importance on family background, native village (મૂળ વતન), Mosal / Maternal details (મોસાળ), diet (Vegetarian / Jain), and clean auspicious presentation. Switch to ગુજરાતી in our free builder to get built-in Gujarati headings and labels with instant PDF & PNG download.',
    sample: {
      header: '|| श्री गणेशाय नमः ||',
      name: 'Dhruv Patel (ધ્રુવ પટેલ)',
      subtitle: 'Chartered Accountant · Ahmedabad, Gujarat',
      accent: '#7F1D1D',
      bg: '#FFFDF8',
      border: '#991B1B',
      rows: [
        ['જન્મ તારીખ અને સમય', '11 Feb 1997 · 11:05 AM · Surat'],
        ['ઊંચાઈ / આહાર', '5\'10" · Pure Vegetarian'],
        ['જ્ઞાતિ / મૂળ વતન', 'Hindu Leuva Patel · Anand, Gujarat'],
        ['શિક્ષણ અને વ્યવસાય', 'CA (ICAI), B.Com · Finance Manager, Ahmedabad'],
        ['કૌટુંબિક વિગતો', 'Father: Diamond & Textile Business · Mother: Homemaker · 1 Elder Sister (Married)'],
        ['મોસાળ (Mosal — Custom Field)', 'Shri Rameshbhai Desai (Navsari, Gujarat)'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'અંગત વિગતો (Personal & Birth Info)',
        detail: 'Include Name, DOB, Time & Place of Birth, Height, Diet (Vegetarian / Swaminarayan / Jain), Mother Tongue, and Rashi/Gotra.',
      },
      {
        heading: 'શિક્ષણ અને વ્યવસાય (Education & Business/Job)',
        detail: 'Mention qualifications, job role or family business details, work city (India or NRI/USA/Canada/UK), and experience.',
      },
      {
        heading: 'કૌટુંબિક અને મોસાળ વિગતો (Family & Mosal)',
        detail: 'Include Father, Mother, Siblings, Native Village (મૂળ વતન), and add Mosal (મોસાળ / Mama details) easily using Custom Fields in the Family tab.',
      },
    ],
    tips: [
      'Use the built-in Diet field for "Vegetarian" or "Jain (No Onion/Garlic)" — Gujarati families appreciate clear dietary info.',
      'Add "Mosal (મોસાળ)" as a Custom Field in the Family tab to match traditional Gujarati biodata expectations.',
      'Download both PDF (for email/printing) and PNG image (for WhatsApp family groups).',
    ],
    faqs: [
      {
        q: 'Does FreeShaadiBiodata support Gujarati (ગુજરાતી) labels?',
        a: 'Yes! Select ગુજરાતી in the Biodata Language selector (or click the button above) to render all headings and labels in Gujarati.',
      },
      {
        q: 'How do I add Mosal (મોસાળ) details in my Gujarati biodata?',
        a: 'Open the Family tab and click "+ Custom Field" to add a "Mosal" or "Mama" field — it will appear neatly in your Family Details section.',
      },
    ],
  },

  'muslim-biodata-format': {
    h1: 'Muslim Marriage Biodata Format (Nikah Biodata PDF)',
    title: 'Muslim Marriage Biodata Format PDF (Nikah Biodata Free)',
    description:
      'Create a dignified Muslim marriage biodata (Nikah biodata) PDF & PNG free online with Bismillah-ir-Rahman-ir-Rahim header, sect/maslak, education, family details, and Emerald Elegant themes.',
    keywords:
      'muslim marriage biodata format, nikah biodata maker free, muslim biodata for marriage pdf, islamic marriage biodata format, muslim girl boy biodata template',
    ctaHref: '/?template=arabesque&theme=emerald&header=bismillah',
    ctaLabel: 'Create Muslim Nikah Biodata →',
    intro:
      'A Muslim marriage biodata (Nikah biodata) begins respectfully with "Bismillah-ir-Rahman-ir-Rahim" and presents personal details, sect/community (Sunni / Shia), education, career, family background, and partner preferences with modesty and clarity — omitting unrelated astrological fields automatically.',
    sample: {
      header: 'Bismillah-ir-Rahman-ir-Rahim',
      name: 'Farhan Ahmed Khan',
      subtitle: 'Senior Architect · Hyderabad',
      accent: '#065F46',
      bg: '#F7FDFA',
      border: '#059669',
      rows: [
        ['Date of Birth / Height', '15 Sep 1996 · 5\'11" · Never Married'],
        ['Religion / Sect / Language', 'Islam · Sunni · Urdu / Hindi'],
        ['Education', 'B.Arch (SPA Delhi), M.Arch'],
        ['Profession', 'Senior Architect, Design Studio · Hyderabad'],
        ['Family Background', 'Father: Retd. Professor · Mother: Homemaker · 1 Elder Brother (Married) · 1 Younger Sister'],
        ['Native Place & Residence', 'Lucknow, UP · Currently in Banjara Hills, Hyderabad'],
        ['Contact', '+91 97XXX XXXXX (Father)'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Bismillah Header & Clean Emerald Styling',
        detail: 'Select "Bismillah" in Community Header Blessing and pair with Emerald Charm or Royal Navy for a graceful Nikah profile.',
      },
      {
        heading: 'Personal, Sect & Religious Outlook',
        detail: 'Include Name, DOB, Height, Marital Status, Sect (Sunni/Shia/etc. in Sub-Caste), Mother Tongue, and optional religious values in About Me.',
      },
      {
        heading: 'Education, Career & Respectable Family Details',
        detail: 'Highlight degrees, profession, parents\' background, siblings\' marital status, and native city clearly.',
      },
      {
        heading: 'Privacy-First Photo Option',
        detail: 'Photos are completely optional — you can share a text-only Nikah biodata first (simply skip uploading photos) and share pictures privately later.',
      },
    ],
    tips: [
      'Leave Hindu horoscope fields (Gotra, Rashi, Nakshatra, Manglik) blank — they are automatically hidden from your PDF.',
      'Photos are optional and never uploaded to any server, making this safe for modest and privacy-conscious Muslim families.',
      'Use Custom Fields in the Personal tab to add "Maslak", "Namaz/Hijab preference", or "Languages Spoken" if desired.',
    ],
    faqs: [
      {
        q: 'Can I create a Muslim marriage biodata with Bismillah at the top and without Gotra or Manglik?',
        a: 'Yes! Choose "Bismillah" under Community Header Blessing and simply leave Gotra, Rashi, Nakshatra, and Manglik empty — none of those rows will appear in your biodata.',
      },
      {
        q: 'Can I create a Muslim girl\'s biodata without uploading a photo?',
        a: 'Yes. Uploading photos is completely optional, and even if you do add photos, they never leave your browser.',
      },
    ],
  },

  'sikh-biodata-format': {
    h1: 'Sikh & Punjabi Marriage Biodata Format',
    title: 'Sikh & Punjabi Marriage Biodata Format (Ik Onkar PDF)',
    description:
      'Create a graceful Sikh or Punjabi marriage biodata PDF & PNG online for free with ੴ ਸਤਿ ਨਾਮੁ (Ik Onkar) header, Amritdhari/Turban custom fields, NRI details, and Royal Navy / Classic Gold themes.',
    keywords:
      'sikh marriage biodata format, punjabi marriage biodata pdf, ik onkar biodata maker free, sikh boy girl biodata template, nri punjabi biodata format',
    ctaHref: '/?template=classic&theme=royal&header=ikonkar',
    ctaLabel: 'Create Sikh Biodata Free →',
    intro:
      'A Sikh or Punjabi marriage biodata opens respectfully with "ੴ ਸਤਿ ਨਾਮੁ" (Ik Onkar) and highlights education, career or family business, hometown/NRI residency status, family background, and lifestyle preferences in a warm, dignified format.',
    sample: {
      header: 'ੴ ਸਤਿ ਨਾਮੁ',
      name: 'Simranjeet Kaur Sandhu',
      subtitle: 'UX Lead · Chandigarh / Toronto',
      accent: '#1E3A5F',
      bg: '#F8FAFC',
      border: '#1E3A5F',
      rows: [
        ['Date of Birth / Height', '04 May 1997 · 5\'6" · Never Married'],
        ['Religion / Community / Diet', 'Sikh · Jat Sikh · Vegetarian · Punjabi'],
        ['Education', 'B.Tech (PEC Chandigarh), MS (University of Waterloo)'],
        ['Profession & Location', 'Senior UX Designer, Toronto, Canada (PR Holder)'],
        ['Family Background', 'Father: Retd. Colonel (Indian Army) · Mother: Homemaker · 1 Younger Brother (Doctor)'],
        ['Native Place', 'Jalandhar / Chandigarh, Punjab'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Ik Onkar Header & Royal Color Themes',
        detail: 'Select "Ik Onkar" (ੴ ਸਤਿ ਨਾਮੁ) in the Header Blessing bar with Classic Gold or Royal Navy for a regal Punjabi matrimonial look.',
      },
      {
        heading: 'Personal, Turban/Gursikh & Diet Details',
        detail: 'Include Height, Diet (Vegetarian / Non-Veg), Community (Jat Sikh, Ramgarhia, Khatri, Arora, etc.), and optional custom fields like "Turban / Keshdhari" or "Visa / PR Status".',
      },
      {
        heading: 'Family, Native Pind & Maternal Details',
        detail: 'Highlight parents\' professions, siblings, family type, and native city/pind clearly.',
      },
    ],
    tips: [
      'For NRI profiles (Canada, UK, USA, Australia), add a Custom Field like "Residency Status: Canadian PR / Citizen" in the Career tab.',
      'Leave horoscope fields blank if your family does not match Kundli — they stay automatically hidden.',
    ],
    faqs: [
      {
        q: 'Does this maker include the Ik Onkar (ੴ ਸਤਿ ਨਾਮੁ) header?',
        a: 'Yes! Select "Ik Onkar" in the Community Header Blessing options (pre-selected when you click the button above).',
      },
      {
        q: 'Can I add Visa/PR status or Amritdhari/Keshdhari fields?',
        a: 'Yes. Use the "+ Custom Field" button in the Personal or Career tab to add any custom label and value.',
      },
    ],
  },

  'christian-biodata-format': {
    h1: 'Christian Marriage Biodata Format',
    title: 'Christian Marriage Biodata Format (Free PDF & PNG)',
    description:
      'Create an elegant Christian marriage biodata PDF & PNG online for free. Includes "With the Blessings of Almighty" or minimal header, Denomination/Church custom fields, and modern templates.',
    keywords:
      'christian marriage biodata format, catholic marriage biodata pdf, christian biodata maker free, malayali christian biodata format, protestant marriage biodata',
    ctaHref: '/?template=sidebar&theme=midnight&header=blessings',
    ctaLabel: 'Create Christian Biodata Free →',
    intro:
      'A Christian marriage biodata focuses on clarity, modern aesthetics, faith/denomination (Roman Catholic, Syrian Christian, Mar Thoma, CSI, Pentecostal, Protestant), education, career, and warm family details — without Hindu horoscope clutter.',
    sample: {
      header: "With the Blessings of Almighty",
      name: 'Rachel Thomas',
      subtitle: 'Clinical Psychologist · Bengaluru / Kochi',
      accent: '#312E81',
      bg: '#FAFAFF',
      border: '#6366F1',
      rows: [
        ['Date of Birth / Height', '28 Feb 1998 · 5\'5" · Never Married'],
        ['Religion / Denomination', 'Christian · Syro-Malabar Catholic · Malayalam'],
        ['Education', 'M.Phil (Clinical Psychology), NIMHANS Bengaluru'],
        ['Occupation', 'Clinical Psychologist, Leading Hospital · Bengaluru'],
        ['Family Background', 'Father: Retd. GM (ONGC) · Mother: Senior Nurse · 1 Elder Brother (Married, UK)'],
        ['Home Parish / Native Place', 'Kottayam, Kerala'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Graceful Minimal Header',
        detail: 'Pick "God\'s Grace" or "None" in Community Header Blessing and pair with Royal Sidebar or Elegant layout.',
      },
      {
        heading: 'Denomination, Parish & Languages',
        detail: 'Enter your Denomination in Sub-Caste (or add a Custom Field for "Church / Parish" and "Diocese").',
      },
      {
        heading: 'Career, Values & Family Background',
        detail: 'Share degrees, profession, parents\' and siblings\' details, hobbies, and a thoughtful About Me paragraph.',
      },
    ],
    tips: [
      'Try the Royal Sidebar template with Midnight Purple or Royal Navy for a sleek modern Christian matrimonial profile.',
      'Add a Custom Field for "Parish / Church" in the Family tab if commonly requested in Kerala, Goa, or Mangalore communities.',
    ],
    faqs: [
      {
        q: 'Can I add Denomination and Home Parish fields to my Christian marriage biodata?',
        a: 'Yes. Enter your denomination in Sub-Caste or use "+ Custom Field" to add Parish, Diocese, or Church Name anywhere.',
      },
      {
        q: 'Will Gotra or Manglik appear if I leave them blank?',
        a: 'No — all blank fields are completely hidden from the final PDF and PNG.',
      },
    ],
  },

  'jain-biodata-format': {
    h1: 'Jain Marriage Biodata Format (Digambar & Shwetambar)',
    title: 'Jain Marriage Biodata Format PDF (Digambar & Shwetambar)',
    description:
      'Create a pure, graceful Jain marriage biodata PDF & PNG online for free with || णमो अरिहंताणं || header, Digambar/Shwetambar sect, Jain diet, Gotra, and family details.',
    keywords:
      'jain marriage biodata format, jain biodata maker free, digambar jain biodata pdf, shwetambar jain biodata format, jain matrimonial biodata',
    ctaHref: '/?template=heritage&theme=classic&header=jain',
    ctaLabel: 'Create Jain Biodata Free →',
    intro:
      'A Jain marriage biodata reflects simplicity, purity, and family values — beginning with "|| णमो अरिहंताणं ||" (Namokar Mantra) or "|| ॐ ||", clearly stating sect (Digambar / Shwetambar — Oswal, Terapanthi, Sthanakvasi, Agarwal Jain, etc.), pure Jain dietary habits, Gotra, education, business or career, and family background.',
    sample: {
      header: '|| णमो अरिहंताणं ||',
      name: 'Naman Jain',
      subtitle: 'Investment Banker · Mumbai / Indore',
      accent: '#6B2D3A',
      bg: '#FDFBF7',
      border: '#C9A96E',
      rows: [
        ['Date, Time & Place of Birth', '09 Dec 1996 · 05:50 AM · Indore, MP'],
        ['Height / Diet', '5\'10" · Pure Jain (No Onion/Garlic)'],
        ['Religion / Sect / Gotra', 'Jain · Digambar (Khandelwal) · Sethi'],
        ['Education', 'MBA (IIM Indore), B.Com (Hons)'],
        ['Occupation & Income', 'Associate Vice President, Mumbai · ₹32 LPA'],
        ['Family Background', 'Father: Industrialist (Pharma) · Mother: Homemaker · 1 Younger Sister (CA)'],
      ],
    },
    sectionsGuide: [
      {
        heading: 'Namokar Header & Classic Gold Palette',
        detail: 'Choose "Namokar" (|| णमो अरिहंताणं ||) in Community Header Blessing paired with Classic Gold or Shubh Vivah Heritage.',
      },
      {
        heading: 'Sect, Sub-Sect & Pure Jain Diet',
        detail: 'Select "Jain (No Onion/Garlic)" or "Vegetarian" in our built-in Diet dropdown and specify Digambar/Shwetambar & sub-sect.',
      },
      {
        heading: 'Business/Career & Extended Family',
        detail: 'Jain families value transparent business/job details, native place, and maternal family (Nanihal) — easily added via Custom Fields.',
      },
    ],
    tips: [
      'Use our built-in "Diet: Jain (No Onion/Garlic)" dropdown option right inside the Personal tab.',
      'Add "Nanihal / Maternal Family" using "+ Custom Field" in the Family tab.',
    ],
    faqs: [
      {
        q: 'Does FreeShaadiBiodata have a Jain Namokar header and Jain Diet option?',
        a: 'Yes! Select "Namokar" (|| णमो अरिहंताणं ||) under Community Header Blessing and choose "Jain (No Onion/Garlic)" in the Diet field.',
      },
      {
        q: 'Is it completely free to download the Jain marriage biodata PDF?',
        a: 'Yes, 100% free with zero watermark, no login, and full browser-only privacy.',
      },
    ],
  },

  ...PHASE2_SEO_PAGES,
  ...COMMUNITY_SEO_PAGES,
};

export default function SEOPage({ params }) {
  const slug = params.slug;
  const page = SEO_PAGES[slug];

  if (!page) {
    notFound();
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.freeshaadibiodata.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: page.h1,
        item: `https://www.freeshaadibiodata.in/${slug}`,
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <div className="min-h-screen gradient-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Free Marriage Biodata Creator</p>
            </div>
          </Link>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <Link href="/templates" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              Templates
            </Link>
            <Link href="/wedding-invitation-maker" className="hidden sm:inline text-sm font-semibold text-purple-700 hover:underline">
              Wedding Invites
            </Link>
            <Link href="/how-to-create-marriage-biodata" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              How to Create
            </Link>
            <Link href="/marriage-biodata-samples" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              Samples
            </Link>
            <Link
              href={page.ctaHref}
              className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Create Biodata →
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-5 flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{page.h1}</span>
        </nav>

        <article className="space-y-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-playfair mb-4 gradient-text">
              {page.h1}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {page.intro}
            </p>
          </div>

          {/* CTA Banner */}
          <div className="rounded-xl p-6 border bg-white shadow-sm border-purple-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold gradient-text">
                Build Your {page.h1} Online — Free
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Pre-configured theme ready to edit. Instant PDF download, zero watermark, 100% browser-private.
              </p>
            </div>
            <Link
              href={page.ctaHref}
              rel="nofollow"
              className="inline-flex items-center justify-center rounded-md text-sm font-semibold h-11 px-6 text-white gradient-primary hover:opacity-90 transition-opacity shrink-0"
            >
              {page.ctaLabel}
            </Link>
          </div>

          {/* Visual Sample Preview Card + Crawlable WebP Template Preview */}
          <section>
            <h2 className="text-xl font-bold mb-4 text-foreground">
              Sample {page.h1} Preview
            </h2>
            {(() => {
              const matchedImg =
                (page.previewId && BIODATA_PREVIEW_BY_ID[page.previewId]) ||
                BIODATA_PREVIEW_IMAGES.find((img) => img.pagePath === `/${slug}`) ||
                BIODATA_PREVIEW_IMAGES[0];
              return (
                <div className="grid md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-5 flex justify-center">
                    <Link
                      href={page.ctaHref}
                      rel="nofollow"
                      className="block w-full max-w-[280px] rounded-xl overflow-hidden shadow-lg border border-purple-100 bg-white hover:scale-[1.015] transition-transform"
                    >
                      <img
                        src={matchedImg.src}
                        alt={matchedImg.alt}
                        width={640}
                        height={906}
                        loading="eager"
                        decoding="async"
                        className="w-full h-auto block"
                      />
                    </Link>
                  </div>
                  <div
                    className="md:col-span-7 rounded-xl p-6 sm:p-7 shadow-md border-2"
                    style={{
                      backgroundColor: page.sample.bg,
                      borderColor: page.sample.border,
                    }}
                  >
                    <div className="text-center pb-4 mb-4 border-b" style={{ borderColor: `${page.sample.border}66` }}>
                      {page.sample.header && (
                        <p className="text-xs tracking-wider mb-1 font-serif" style={{ color: page.sample.accent }}>
                          {page.sample.header}
                        </p>
                      )}
                      <p className="text-2xl font-bold font-playfair" style={{ color: page.sample.accent }}>
                        {page.sample.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{page.sample.subtitle}</p>
                    </div>
                    <dl className="divide-y divide-gray-200/70 text-sm">
                      {page.sample.rows.map(([label, value]) => (
                        <div key={label} className="py-2.5 grid sm:grid-cols-3 gap-1 sm:gap-4">
                          <dt className="font-medium text-gray-600">{label}</dt>
                          <dd className="sm:col-span-2 text-gray-900">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              );
            })()}
          </section>

          {/* Section-by-Section Guide */}
          <section>
            <h2 className="text-xl font-bold mb-4 text-foreground">
              Essential Sections to Include
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {page.sectionsGuide.map((sec) => (
                <div key={sec.heading} className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  <h3 className="font-semibold text-base text-gray-900 mb-1.5">{sec.heading}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{sec.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Tips */}
          <section className="rounded-xl border border-purple-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-foreground">
              Practical Tips for This Format
            </h2>
            <ul className="space-y-3">
              {page.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 gradient-primary">✓</span>
                  <span className="text-sm text-muted-foreground leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Page-Specific FAQ */}
          <section>
            <h2 className="text-xl font-bold mb-4 text-foreground">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {page.faqs.map((faq) => (
                <div key={faq.q} className="border border-border rounded-lg p-5 bg-white">
                  <h3 className="font-semibold text-gray-900 mb-1.5">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Community Biodata Formats Cross-Links */}
          <section className="bg-white rounded-2xl border border-purple-100 p-5 sm:p-6 shadow-sm">
            <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
              Explore Indian Community Marriage Biodata Formats
            </h2>
            <div className="flex flex-wrap gap-2">
              {COMMUNITY_SEO_LIST.filter((c) => c.slug !== slug).map((c) => (
                <Link
                  key={c.slug}
                  href={`/${c.slug}`}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-purple-50/70 text-purple-800 border border-purple-100 hover:bg-purple-100 transition-colors"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <div className="text-center py-6 rounded-2xl bg-purple-50/70 border border-purple-200 px-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Ready to Make Your Biodata PDF?
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              Customize this format in 2 minutes and download a crisp A4 PDF, editable Word (.docx), or WhatsApp text summary.
            </p>
            <Link
              href={page.ctaHref}
              rel="nofollow"
              className="inline-flex items-center justify-center rounded-md text-base font-semibold h-12 px-8 text-white gradient-primary hover:opacity-90 transition-opacity"
            >
              {page.ctaLabel}
            </Link>
            <p className="text-xs text-muted-foreground mt-2.5">No signup • No watermark • 100% Free &amp; Private</p>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 px-4 bg-white/70 mt-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="font-bold mb-2 gradient-text">FreeShaadiBiodata</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Free, privacy-first Indian marriage biodata maker. Everything runs locally in your browser with instant PDF download.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-2 text-sm text-gray-900">Guides &amp; Studios</h3>
              <div className="flex flex-col gap-1.5 text-sm">
                <Link href="/templates" className="text-muted-foreground hover:text-purple-700 hover:underline">
                  All 64+ Biodata Templates
                </Link>
                <Link href="/wedding-invitation-maker" className="font-medium text-purple-700 hover:underline">
                  Wedding &amp; Animated WhatsApp Invites
                </Link>
                <Link href="/how-to-create-marriage-biodata" className="text-muted-foreground hover:text-purple-700 hover:underline">
                  How to Create Marriage Biodata
                </Link>
                <Link href="/biodata-kaise-banaye" className="text-muted-foreground hover:text-purple-700 hover:underline">
                  Biodata Kaise Banaye (Hindi)
                </Link>
                <Link href="/marriage-biodata-samples" className="text-muted-foreground hover:text-purple-700 hover:underline">
                  Marriage Biodata Samples
                </Link>
                <Link href="/privacy-policy" className="text-muted-foreground hover:text-purple-700 hover:underline">
                  Privacy Policy
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-2 text-sm text-gray-900">Popular Formats</h3>
              <div className="flex flex-col gap-1.5 text-sm">
                {(() => {
                  const entries = Object.entries(SEO_PAGES);
                  const idx = entries.findIndex(([k]) => k === slug);
                  const rotated = [...entries.slice(idx + 1), ...entries.slice(0, Math.max(0, idx))].slice(0, 8);
                  return rotated.map(([key, val]) => (
                    <Link key={key} href={`/${key}`} className="text-muted-foreground hover:text-purple-700 hover:underline">
                      {val.h1}
                    </Link>
                  ));
                })()}
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground text-center border-t border-border pt-4">
            FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Shaadi Biodata Maker Online
          </p>
        </div>
      </footer>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(SEO_PAGES).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const page = SEO_PAGES[params.slug];
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `/${params.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      type: 'website',
      locale: 'en_IN',
      url: `/${params.slug}`,
      siteName: 'FreeShaadiBiodata',
      images: [
        {
          url: 'https://www.freeshaadibiodata.in/og-image.jpg',
          width: 1200,
          height: 630,
          alt: page.h1,
        },
      ],
    },
  };
}
