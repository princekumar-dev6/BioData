import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INVITE_EVENTS, INVITE_THEMES } from '@/lib/invite-config';

const CEREMONY_PAGES = {
  'save-the-date': {
    eventId: 'save-the-date',
    h1: 'Free Save the Date Card Maker & Animated WhatsApp Video',
    title: 'Free Save the Date Card Maker Online (Animated WhatsApp Video & PNG)',
    description:
      'Create a free Indian Save the Date invitation card online in 2 minutes. Add your couple photo, pick romantic arch or mandala frames, and download 9:16 Animated WhatsApp Videos, HD 1080×1920 PNG & PDF with zero watermark.',
    keywords:
      'free save the date card maker india, animated save the date whatsapp video free, save the date invitation maker online no watermark, indian wedding save the date template, couple photo save the date card',
    ctaHref: '/wedding-invitation-maker?event=save-the-date&template=arch&theme=champagneRose',
    ctaLabel: 'Create Save the Date Card & Video →',
    badge: 'Trending for WhatsApp Status',
    intro:
      'A Save the Date card is the very first announcement your guests receive — usually 2 to 6 months before the wedding so outstation relatives and NRI friends can book flights and block their calendar. With our free Save the Date Studio, you can drop in a cropped couple photo, choose a romantic Champagne Rose, Ivory Sage, or Midnight Velvet theme, and export both an HD 1080×1920 image and a 6-second Animated WhatsApp Video with floating sparkles.',
    highlights: [
      {
        heading: 'Add a Cropped Couple Photo',
        detail: 'Upload your pre-wedding or engagement photo and frame it seamlessly inside our Editorial Arch layout with drag-and-zoom cropping.',
      },
      {
        heading: '9:16 Animated Video for WhatsApp & Reels',
        detail: 'Export a smooth 6-second vertical video with golden shimmer and floating sparkles — sized perfectly for WhatsApp forwards, Status, and Instagram Stories.',
      },
      {
        heading: 'Keep It Short & Memorable',
        detail: 'Only four details belong on a Save the Date: Couple Names, Wedding Dates, City/Venue, and "Formal invitation to follow".',
      },
      {
        heading: 'Switch to Full Shaadi Card Later',
        detail: 'When your full itinerary is finalized, open the studio and switch to Wedding, Haldi, or Mehendi — your couple names carry over automatically.',
      },
    ],
    wordingSamples: [
      {
        label: 'Modern English (WhatsApp Text)',
        text: '✨ SAVE THE DATE ✨\n\nMeera & Aarav are getting married!\n\n📅 14th – 15th December 2026\n📍 Udaipur, Rajasthan\n\nBlock your calendar for two days of love, laughter & celebrations. Formal wedding invitation to follow soon!\n\nWith love,\nMeera & Aarav',
      },
      {
        label: 'Warm Family Hinglish',
        text: '✨ Save The Date ✨\n\nBade harsh ke saath batate hain ki Meera & Aarav ki shaadi 14–15 December 2026 ko Udaipur mein hone ja rahi hai.\n\nKripya apni dates reserve rakhein! Detailed nimantran patra jald bheja jayega. 🙏',
      },
    ],
    tips: [
      'Send Save the Date cards 3–6 months ahead for destination weddings and 6–10 weeks ahead for hometown weddings.',
      'Use a bright, high-resolution couple portrait with uncluttered background so it shines inside the arch frame.',
      'You do not need exact ceremony timings yet — city + dates + "Formal invitation to follow" is ideal.',
      'Export both the HD PNG (for elderly relatives who prefer quick-loading images) and the Animated Video (for friends & WhatsApp Status).',
    ],
    faqs: [
      {
        q: 'When should we send an Indian wedding Save the Date card on WhatsApp?',
        a: 'For destination weddings or NRI guests, send your Save the Date 4 to 6 months before the wedding. For local city weddings, 2 months in advance gives families plenty of time to plan.',
      },
      {
        q: 'Can I make an animated Save the Date video with a couple photo for free?',
        a: 'Yes! Upload and crop your couple photo inside the Editorial Arch template, pick Gold Sparkles or Floating Petals animation, and click Animated Video to download a watermark-free 9:16 video right from your browser.',
      },
      {
        q: 'Should we include Haldi and Mehendi timings on a Save the Date?',
        a: 'Usually no — keep the Save the Date clean with just the wedding dates and city. You can create separate matching Haldi, Mehendi, and Wedding cards once timings are finalized.',
      },
    ],
  },

  'engagement-invitation': {
    eventId: 'engagement',
    h1: 'Free Engagement / Sagai Invitation Card Maker Online',
    title: 'Free Engagement & Ring Ceremony Invitation Card Maker (WhatsApp Video & PNG)',
    description:
      'Design free Indian Engagement (Sagai / Ring Ceremony) invitation cards and Animated WhatsApp Videos online. Customize couple names, ring exchange schedule, dress code & venue — download HD PNG, PDF & Video with zero watermark.',
    keywords:
      'engagement invitation card maker free, sagai invitation card online, ring ceremony invitation maker india, animated engagement whatsapp invite free, digital engagement card no watermark',
    ctaHref: '/wedding-invitation-maker?event=engagement&template=mandala&theme=champagneRose',
    ctaLabel: 'Create Engagement / Sagai Invite →',
    badge: 'Ring Ceremony & Sagai',
    intro:
      'Celebrate the joy of saying "Yes!" with an elegant digital Engagement (Sagai / Ring Ceremony) invitation. Whether you are hosting an intimate family ring exchange or a glamorous cocktail-ethnic evening, our free Engagement Card Studio gives you Champagne Rose, Royal Navy, and Royal Maroon templates, multi-event itinerary rows (Ring Exchange, Cake & Gala Dinner), optional couple photo, and instant Animated WhatsApp Video download.',
    highlights: [
      {
        heading: 'Ring Ceremony Schedule Blocks',
        detail: 'Add clean time slots like "Ring Exchange – 7:30 PM" and "Cake & Gala Dinner – 8:30 PM" so guests arrive on time for the highlight moment.',
      },
      {
        heading: 'Cocktail & Traditional Themes',
        detail: 'Pick Champagne Rose or Midnight Velvet for modern evening parties, or Royal Maroon & Saffron Gold with Shri Ganeshay Namah for traditional Sagai invites.',
      },
      {
        heading: 'English, Hindi, Marathi & Gujarati',
        detail: 'Switch card labels like Date, Time, Venue, Dress Code, and RSVP across 4 Indian languages in one click.',
      },
      {
        heading: 'Zero Watermark HD Downloads',
        detail: 'Export 1080×1920 HD PNG for crisp WhatsApp forwarding, A4/Card PDF for printing, or a 6-second Animated Sparkle Video.',
      },
    ],
    wordingSamples: [
      {
        label: 'Elegant English Ring Ceremony Invite',
        text: '💍 Engagement Ceremony Invitation 💍\n\nWith immense joy, we invite you to celebrate the Ring Ceremony of\nPriya & Siddharth\n\n📅 Saturday, 17th October 2026\n⏰ 6:30 PM onwards (Ring Exchange at 7:30 PM)\n📍 The Grand Imperial Ballroom, BKC, Mumbai\n👗 Dress Code: Indo-Western / Cocktail Ethnic\n\nWe look forward to celebrating with you!\nWarm regards,\nMehta & Nair Families',
      },
      {
        label: 'Traditional Hindi / Hinglish Sagai Message',
        text: '|| श्री गणेशाय नमः ||\n\nBade harsh aur ullas ke saath aapko Priya aur Siddharth ke Sagai Samaroh (Ring Ceremony) mein sa-parivar aamantrit karte hain.\n\n📅 17 October 2026 | ⏰ Shaam 6:30 baje se\n📍 The Grand Imperial Ballroom, Mumbai\n\nAapki garimamayi upasthiti hamare liye aashirwad hogi. 🙏',
      },
    ],
    tips: [
      'Mention the Ring Exchange time separately from the start time so close friends and elders do not miss the ceremony.',
      'Include a Dress Code line (e.g., "Indo-Western / Pastel Ethnic") — guests genuinely appreciate knowing the vibe.',
      'Add both families\' surnames in the RSVP line so relatives from either side immediately recognize the invite.',
      'If you have a pre-engagement couple photo, switch to the Editorial Arch frame to showcase it right above your names.',
    ],
    faqs: [
      {
        q: 'What should be written on an Indian Engagement (Sagai) invitation card?',
        a: 'Include an optional blessing line, host/parents\' names, bride and groom names, date, start time and ring exchange time, full venue address, optional dress code, and family RSVP phone number.',
      },
      {
        q: 'Can I create both Engagement and Wedding invites in the same style?',
        a: 'Yes! Once you enter your couple names and family RSVP in our studio, simply click between Engagement, Save the Date, Haldi, Mehendi, and Wedding to produce a coordinated suite in minutes.',
      },
      {
        q: 'Is the animated Engagement invitation compatible with WhatsApp?',
        a: 'Yes. Our Animated Video export generates a compact 9:16 vertical video that plays smoothly in WhatsApp chats and Status without requiring any third-party app.',
      },
    ],
  },

  'roka-ceremony': {
    eventId: 'roka',
    h1: 'Free Roka Ceremony Invitation Card Maker Online',
    title: 'Free Roka Ceremony Invitation Card Maker (Shagun & Tilak WhatsApp Invite)',
    description:
      'Create warm, auspicious Roka Ceremony & Shagun invitation cards online for free. Traditional Saffron Gold, Royal Maroon & Floral Mandala templates with Animated WhatsApp Video, HD PNG & PDF download — zero watermark.',
    keywords:
      'roka ceremony invitation card maker free, roka invite whatsapp card, shagun tilak invitation maker online, animated roka invitation video free, indian roka card template no watermark',
    ctaHref: '/wedding-invitation-maker?event=roka&template=banner&theme=saffronGold',
    ctaLabel: 'Create Roka Ceremony Invite →',
    badge: 'Auspicious & Intimate',
    intro:
      'The Roka ceremony marks the official, heartwarming union of two families with shagun, sweets, tilak, and blessings. Because Roka gatherings are usually intimate and organized on shorter notice, a crisp, tasteful digital WhatsApp card or animated video invite is the fastest way to invite close relatives and friends. Choose auspicious Saffron Gold, Royal Maroon, or Ivory Sage palettes with zero signup or watermark.',
    highlights: [
      {
        heading: 'Festive Crest & Toran Frames',
        detail: 'Pick our Festive Crest Banner or Royal Jharokha layout paired with Shri Ganeshay Namah, Ik Onkar, Bismillah, or a custom blessing line.',
      },
      {
        heading: 'Built for Shagun, Tilak & Family Lunch',
        detail: 'Customize the 2-step schedule block for Shagun & Tilak followed by Family Lunch or High Tea.',
      },
      {
        heading: 'Fast 2-Minute Creation on Mobile',
        detail: 'Organizing a Roka on short notice? Edit everything from your phone browser and share the HD PNG or animated petal video directly on WhatsApp.',
      },
      {
        heading: 'Multi-Community Support',
        detail: 'Supports Hindu, Punjabi/Sikh (Ik Onkar), Jain, Muslim (Arabesque frame), and modern minimal headers.',
      },
    ],
    wordingSamples: [
      {
        label: 'Warm English Roka Invitation',
        text: '✨ Roka Ceremony Invitation ✨\n\nWith the blessings of elders, we joyfully invite you to celebrate the Roka Ceremony of\nSimran & Kabir\n\n📅 Sunday, 4th October 2026\n⏰ 12:00 PM onwards (Shagun at 12:30 PM · Lunch follows)\n📍 Hotel Radisson Blu Banquet, Sector 18, Chandigarh\n\nYour warmth and blessings mean the world to us!\nMalhotra & Gill Families',
      },
      {
        label: 'Punjabi / North Indian Hinglish Roka Text',
        text: '🙏 Waheguru Ji Da Khalsa, Waheguru Ji Di Fateh / || श्री गणेशाय नमः ||\n\nBadi khushi ke saath aapko Simran aur Kabir ke Roka Samaroh mein sa-parivar aamantrit karte hain.\n\n📅 4 October 2026 | ⏰ Dopahar 12:00 baje se (Lunch follows)\n📍 Hotel Radisson Blu, Sector 18, Chandigarh\n\nKripya padhar kar naye rishte ko apna aashirwad dein! 🌸',
      },
    ],
    tips: [
      'Mention clearly whether Lunch, High Tea, or Dinner follows the Roka rasam so guests plan their schedule accordingly.',
      'For Punjabi/Sikh families, switch the top blessing to "ੴ Ek Onkar" or customize the blessing line in the Couple tab.',
      'Keep the tone warm and personal since Roka guests are typically immediate relatives and closest friends.',
      'Add a landmark or Banquet Hall floor number in the Venue Address line for hassle-free arrival.',
    ],
    faqs: [
      {
        q: 'How is a Roka invitation different from an Engagement invitation?',
        a: 'A Roka ceremony is usually a smaller, daytime family gathering focused on shagun, tilak, and blessings between both families, whereas an Engagement/Sagai is often a larger evening ring-exchange celebration.',
      },
      {
        q: 'Can I customize the blessing header for Sikh, Jain, or Muslim ceremonies?',
        a: 'Yes! You can edit the top Blessing text freely (e.g., ੴ Ek Onkar, Bismillah, or || श्री गणेशाय नमः ||) and even pick the Islamic Arabesque or Royal Jharokha template.',
      },
      {
        q: 'Can I download the Roka card without any website logo or watermark?',
        a: '100%. Every HD PNG, Print PDF, and Animated WhatsApp Video downloads cleanly with zero watermark.',
      },
    ],
  },

  'haldi-ceremony': {
    eventId: 'haldi',
    h1: 'Free Haldi Ceremony Invitation Card Maker & Animated Video',
    title: 'Free Haldi Ceremony Invitation Card Maker (Yellow Marigold WhatsApp Video & PNG)',
    description:
      'Design vibrant yellow Haldi ceremony invitation cards & Animated Marigold WhatsApp Videos for free. Customize dress code (Shades of Yellow), Phoolon Ki Holi timings & venue — instant HD PNG, PDF & Video with zero watermark.',
    keywords:
      'haldi ceremony invitation card maker free, animated haldi whatsapp invite free, haldi card maker online no watermark, yellow marigold haldi invitation template, shubh haldi card maker',
    ctaHref: '/wedding-invitation-maker?event=haldi&template=mandala&theme=haldiMarigold',
    ctaLabel: 'Create Haldi Ceremony Card & Video →',
    badge: 'Marigold Falling Animation',
    intro:
      'Nothing captures Indian wedding sunshine quite like a vibrant Haldi ceremony! Our free Haldi Card Maker comes pre-styled with a radiant Haldi Marigold yellow-and-orange palette, Festive Toran & Corner Mandala artwork, a dedicated "Dress Code: Shades of Yellow" pill, and a live Falling Marigold Petals animation that exports into a joyful 6-second WhatsApp Video.',
    highlights: [
      {
        heading: 'Falling Marigold Particle Animation',
        detail: 'Watch golden-orange marigold petals drift gently down your card in real time and export as a 9:16 Animated WhatsApp Video.',
      },
      {
        heading: 'Highlight Yellow Dress Code Clearly',
        detail: 'Built-in Dress Code badge displays "Shades of Yellow & Sunshine Gold" (or any custom theme) right where guests notice it.',
      },
      {
        heading: 'Haldi Rasam + Phoolon Ki Holi Itinerary',
        detail: 'Include timings for Dhol Welcome, Haldi Rasam, Phoolon Ki Holi, and Festive Lunch cleanly inside the card.',
      },
      {
        heading: 'Matching Mehendi & Wedding Suite',
        detail: 'Click Mehendi or Wedding right after downloading your Haldi card — your couple names and RSVP stay filled in automatically.',
      },
    ],
    wordingSamples: [
      {
        label: 'Fun English Haldi Invite',
        text: '🌼 SHUBH HALDI INVITATION 🌼\n\nA splash of yellow, a pinch of turmeric, and endless joy!\nJoin us for the Haldi Ceremony of Ananya & Rohan\n\n📅 Saturday, 21st November 2026\n⏰ 10:30 AM onwards (Phoolon Ki Holi & Lunch at 1:00 PM)\n📍 Marigold Courtyard, Civil Lines, Jaipur\n💛 Dress Code: Shades of Yellow & Sunshine Gold\n\nCome ready to get drenched in haldi, flowers & dhol beats!\n— Sharma Family',
      },
      {
        label: 'Festive Hindi / Hinglish Haldi Message',
        text: '🌼 || शुभ हल्दी निमंत्रण || 🌼\n\nPyaar aur khushiyon ke peele rang mein rangne ke liye aap sabhi ko Ananya aur Rohan ki Haldi rasam mein sa-parivar aamantrit karte hain!\n\n📅 21 November 2026 | ⏰ Subah 10:30 baje se\n📍 Marigold Courtyard, Jaipur\n💛 Dress Code: Yellow / Peela Ethnic Wear\n\nDhol, Phoolon ki Holi aur swadisht bhoj aapka intezaar kar rahe hain! ✨',
      },
    ],
    tips: [
      'Always mention the dress code (e.g., "Shades of Yellow" or "White & Yellow") so your Haldi photos look cohesive and festive.',
      'Let guests know if there is Phoolon Ki Holi or a poolside celebration so they wear comfortable, easy-wash outfits.',
      'Pair the Haldi Marigold theme with the Floral Mandala template and Haldi Marigolds animation for the most authentic festive feel.',
      'Send separate Haldi invites to younger cousins and friends via WhatsApp Video — they love sharing it on Status!',
    ],
    faqs: [
      {
        q: 'Can I make an animated Haldi WhatsApp video with falling marigolds for free?',
        a: 'Yes! Open our Haldi Ceremony preset, enter the bride/groom names, date, venue, and yellow dress code, keep "Haldi Marigolds" selected under Animation, and click Animated Video to export a free 6-second 9:16 video.',
      },
      {
        q: 'Can I create a Haldi invitation card in Hindi or Marathi?',
        a: 'Yes! Switch the Card Language dropdown in the Couple tab to हिंदी (Hindi), मराठी (Marathi), or ગુજરાતી (Gujarati) — or type custom Hindi/Hinglish wording directly into any text box.',
      },
      {
        q: 'What is the best image size for sharing a Haldi card on WhatsApp?',
        a: 'Our Studio exports 1080×1920px (9:16 vertical full-screen) HD PNG images and 720×1280 animated videos, which fill modern smartphone screens without awkward white margins.',
      },
    ],
  },

  'mehendi-ceremony': {
    eventId: 'mehendi',
    h1: 'Free Mehendi Ceremony Invitation Card Maker Online',
    title: 'Free Mehendi Ceremony Invitation Card Maker (Emerald Green WhatsApp Video & PNG)',
    description:
      'Create lush emerald-green Mehendi ceremony invitation cards & Animated Floral WhatsApp Videos online for free. Add henna, folk music & dress code details — download HD 1080×1920 PNG, PDF & Video with zero watermark.',
    keywords:
      'mehendi ceremony invitation card maker free, mehndi whatsapp invite maker, animated mehendi video invite free, green mehendi card template online, henna night invitation maker india',
    ctaHref: '/wedding-invitation-maker?event=mehendi&template=mandala&theme=mehendiEmerald',
    ctaLabel: 'Create Mehendi Ceremony Invite →',
    badge: 'Henna, Beats & Joy',
    intro:
      'Set the mood for an unforgettable afternoon of intricate henna art, folk beats, chaat counters, and dancing with a lush emerald-green digital Mehendi invitation. Our free Mehendi Card Studio features intricate corner mandalas, toran borders, a "Shades of Green & Floral Prints" dress code badge, multi-slot schedule (Henna, Live Folk Music, Sangeet Beats), and a Floral Confetti animated WhatsApp video export.',
    highlights: [
      {
        heading: 'Mehendi Emerald & Ivory Sage Palettes',
        detail: 'Rich henna-inspired greens accented with antique gold foil borders give your card a designer boutique look.',
      },
      {
        heading: 'Combine Mehendi & Sangeet Easily',
        detail: 'Hosting Mehendi followed by Sangeet or High Tea? Add 2–3 schedule slots right inside the card with exact timings.',
      },
      {
        heading: 'Floral Confetti WhatsApp Animation',
        detail: 'Export a 6-second 9:16 vertical video with drifting emerald & gold confetti petals ready for WhatsApp groups and Status.',
      },
      {
        heading: 'Supports Hindu, Muslim & Punjabi Mehendi',
        detail: 'Switch smoothly between Floral Mandala, Royal Jharokha, or Islamic Arabesque frames to match your family tradition.',
      },
    ],
    wordingSamples: [
      {
        label: 'Vibrant English Mehendi Invitation',
        text: '🌿 MEHENDI CELEBRATION 🌿\n\nLet the colours of henna brighten our celebration!\nJoin us for the Mehendi of Ananya & Rohan\n\n📅 Saturday, 21st November 2026\n⏰ 4:00 PM onwards\n📍 Emerald Garden Pavilion, Civil Lines, Jaipur\n💚 Dress Code: Shades of Green, Mint & Floral Prints\n\n✨ Henna Art • Live Folk Music • Chaat & Sangeet Beats ✨\n— Kulkarni & Sharma Families',
      },
      {
        label: 'Warm Hinglish Mehendi Message',
        text: '🌿 Mehendi Ki Raat / Celebration 🌿\n\nHaathon mein rachegi pyaar ki mehendi aur goonjenge shaadi ke geet!\nAnanya aur Rohan ke Mehendi samaroh mein aapka hardik swagat hai.\n\n📅 21 November 2026 | ⏰ Shaam 4:00 baje se\n📍 Emerald Garden Pavilion, Jaipur\n💚 Dress Code: Green / Floral Ethnic Wear\n\nAaiye, henna, sangeet aur khushiyon ka rang jamayein! 🎶',
      },
    ],
    tips: [
      'Mention "Shades of Green, Mint, or Floral Prints" in the Dress Code so guests coordinate effortlessly for daytime garden photos.',
      'Note the exact time henna artists start so ladies and friends who want bridal/guest mehendi arrive early.',
      'For Muslim or royal Nikah Mehendi nights, try the Islamic Arabesque frame with the Mehendi Emerald or Royal Navy theme.',
      'Pair your Mehendi card with a matching Haldi card and main Wedding invite using the ceremony switcher at the top of the studio.',
    ],
    faqs: [
      {
        q: 'Can I make a combined Mehendi & Sangeet invitation card?',
        a: 'Yes! Simply change the Card Title to "Mehendi & Sangeet" in the Couple tab and add both timings inside the Event Schedule section (e.g., "Henna & Folk Music – 4:30 PM" and "Sangeet & Dinner – 7:30 PM").',
      },
      {
        q: 'Are there green mandala and Islamic Arabesque templates for Mehendi?',
        a: 'Yes! You can combine our Mehendi Emerald or Ivory Sage color themes with Floral Mandala, Islamic Arabesque, Royal Jharokha, Editorial Arch, or Festive Crest frames.',
      },
      {
        q: 'Does it work on mobile phones without installing an app?',
        a: 'Yes. Everything works directly inside Chrome or Safari on Android and iPhone — edit your details, preview the animation live, and download HD PNG, PDF, or Animated Video instantly.',
      },
    ],
  },

  'animated-whatsapp-invite': {
    eventId: 'wedding',
    displayName: 'Animated WhatsApp Wedding Invite',
    themeKey: 'royalMaroon',
    h1: 'Free Animated WhatsApp Wedding Invitation Video Maker Online',
    title: 'Free Animated WhatsApp Wedding Invite Maker (9:16 Video No Watermark)',
    description:
      'Create free 6-second Animated WhatsApp Wedding, Save-the-Date, Engagement, Roka, Haldi & Mehendi Video Invites online in your browser. Floating petals, gold sparkles & marigold animations — zero watermark, no app download.',
    keywords:
      'animated whatsapp wedding invite free, wedding invitation video maker free no watermark, animated shaadi card maker online, whatsapp status wedding video invite india, free animated save the date video maker, digital wedding video invitation india',
    ctaHref: '/wedding-invitation-maker?event=wedding&template=jharokha&theme=royalMaroon',
    ctaLabel: 'Create Animated WhatsApp Video Invite →',
    badge: '6-Second 9:16 Video Export',
    intro:
      'Skip expensive freelance video editors and watermarked mobile apps. Our browser-based Animated WhatsApp Invite Studio renders a smooth 6-second 720×1280 vertical (9:16) wedding video right on your phone or laptop — complete with luxury zoom-in reveal, diagonal golden shimmer, and drifting petals, sparkles, or Haldi marigolds. Zero signup, zero watermark, and instant WhatsApp sharing.',
    highlights: [
      {
        heading: '4 Built-In Festive Particle Animations',
        detail: 'Pick Floating Rose Petals (Shaadi/Roka), Gold Sparkles (Save-the-Date/Engagement), Falling Haldi Marigolds, or Emerald Floral Confetti (Mehendi).',
      },
      {
        heading: 'Sized Perfectly for WhatsApp & Status',
        detail: '9:16 full-screen vertical video (720×1280, 30fps) fills every smartphone screen cleanly and stays lightweight for instant forwarding in family WhatsApp groups.',
      },
      {
        heading: '100% Browser-Private Video Rendering',
        detail: 'Your couple photos, family names, and venue details never touch an external server — everything renders locally via HTML5 Canvas & MediaRecorder.',
      },
      {
        heading: 'Also Download Matching HD PNG & PDF',
        detail: 'Download the animated video for younger friends & Status, plus the 1080×1920 HD PNG and Print PDF from the exact same design for elders.',
      },
    ],
    wordingSamples: [
      {
        label: 'Caption to Send With Animated Video Invite',
        text: '✨ Please tap the video above to open our Wedding Invitation! ✨\n\nWith the blessings of our elders, we joyfully invite you and your family to celebrate the wedding of\nAnanya & Rohan\n\n📅 Sunday, 22nd November 2026 | ⏰ 7:00 PM onwards\n📍 The Royal Heritage Palace, Jaipur\n\nWe eagerly await your warm presence and blessings! 🙏',
      },
      {
        label: 'Hinglish Caption for Family WhatsApp Groups',
        text: '🙏 || श्री गणेशाय नमः || 🙏\n\nBade harsh ke saath aapko Ananya aur Rohan ke shubh vivah mein sa-parivar aamantrit karte hain.\n\nUpar diya gaya animated video card dekhein aur 22 November 2026 ko Jaipur mein padhar kar apna aashirwad dein! ✨🌸',
      },
    ],
    tips: [
      'Send the Animated Video alongside a short 3-line text caption containing the Date, Time, and Google Maps link so guests can tap directions easily.',
      'Use Royal Jharokha + Floating Petals for traditional weddings, or Editorial Arch + Couple Photo + Gold Sparkles for Save-the-Date videos.',
      'Export both the Animated Video and HD PNG so relatives on slower mobile networks can still open the image instantaneously.',
      'Preview the live animation right inside the Studio before clicking Animated Video to pick your favorite motion style.',
    ],
    faqs: [
      {
        q: 'How long is the generated Animated WhatsApp Wedding Video?',
        a: 'Each animated invite video is 6 seconds long at 30fps in crisp 720×1280 (9:16 vertical) resolution — short enough to auto-loop cleanly on WhatsApp chats and WhatsApp Status.',
      },
      {
        q: 'Is there any website logo or watermark on the exported wedding video?',
        a: 'No! Every animated video, HD PNG, and PDF exports 100% watermark-free with zero subscription or hidden charge.',
      },
      {
        q: 'Does the video exporter work on Android, iPhone, Windows, and Mac?',
        a: 'It works natively in modern Chrome, Edge, Safari, and Firefox browsers with MediaRecorder support, preferring MP4 when supported and falling back to WebM. You can always download HD 1080×1920 PNG and PDF in any browser.',
      },
    ],
  },

  'hindu-wedding-card': {
    eventId: 'wedding',
    displayName: 'Hindu Wedding Card / Vivah Nimantran',
    themeKey: 'royalMaroon',
    h1: 'Free Hindu Wedding Card & Vivah Nimantran Maker Online',
    title: 'Free Hindu Wedding Card Maker Online (Vivah Patrika & Lagna Patrika PDF/PNG)',
    description:
      'Design traditional Hindu wedding cards (Shubh Vivah Nimantran / Lagna Patrika) online for free with Shri Ganeshay Namah header, Royal Jharokha & Floral Mandala frames, Baraat & Pheras itinerary, and Animated WhatsApp Video.',
    keywords:
      'hindu wedding card maker free, shubh vivah invitation card online, vivah nimantran patra maker, digital lagna patrika maker free, hindi shaadi card maker online, marathi lagna patrika maker, gujarati kankotri maker free, royal jharokha wedding card',
    ctaHref: '/wedding-invitation-maker?event=wedding&template=jharokha&theme=royalMaroon&lang=hi',
    ctaLabel: 'Create Hindu Wedding Card Free →',
    badge: 'Shri Ganeshay Namah · 4 Languages',
    intro:
      'Honor timeless Indian wedding traditions with a regal digital Hindu Wedding Card (Shubh Vivah Nimantran / Lagna Patrika / Kankotri). Pre-styled with "|| श्री गणेशाय नमः ||", hanging palace lanterns, Royal Jharokha arches, Floral Mandalas, and a clean Baraat, Varmala & Shubh Pheras schedule — available in English, हिंदी (Hindi), मराठी (Marathi), and ગુજરાતી (Gujarati) with instant HD PNG, PDF, and Animated WhatsApp Video download.',
    highlights: [
      {
        heading: 'Royal Jharokha & Floral Mandala Artwork',
        detail: 'Crisp vector SVG Rajasthani palace arches, hanging lanterns, toran borders, and corner mandalas in Royal Maroon & Saffron Gold.',
      },
      {
        heading: 'Hindi, Marathi, Gujarati & English Labels',
        detail: 'Switch card labels to हिंदी, मराठी, or ગુજરાતી in one tap, or type full Devanagari / Gujarati text directly into any field.',
      },
      {
        heading: 'Baraat, Varmala, Dinner & Pheras Schedule',
        detail: 'Add up to 4 auspicious ceremony timings (e.g., Baraat Swagat, Varmala, Preetibhoj, Shubh Pheras) neatly inside the card.',
      },
      {
        heading: 'Complete Matching Wedding Suite',
        detail: 'Create matching Haldi, Mehendi, Roka, Engagement, and Save-the-Date cards in minutes without retyping bride, groom, or family RSVP details.',
      },
    ],
    wordingSamples: [
      {
        label: 'Traditional Hindi Vivah Nimantran (WhatsApp)',
        text: '|| श्री गणेशाय नमः ||\n\nपरमपिता परमेश्वर की असीम अनुकंपा से\nश्रीमती सुनीता एवं श्री राजेश शर्मा की सुपुत्री\nआयुष्मती अनन्या संग चिरंजीवी रोहन\nके पावन विवाह उत्सव पर आप सपरिवार सादर आमंत्रित हैं।\n\n📅 रविवार, 22 नवंबर 2026 | ⏰ सायं 7:00 बजे से\n📍 द रॉयल हेरिटेज पैलेस, जयपुर\n\nदर्शनाभिलाषी: शर्मा एवं कुलकर्णी परिवार 🙏',
      },
      {
        label: 'Traditional English Hindu Wedding Card Wording',
        text: '|| Shri Ganeshay Namah ||\n\nMrs. Sunita & Mr. Rajesh Sharma cordially solicit your gracious presence and blessings on the auspicious occasion of the wedding of their beloved daughter\n\nAnanya weds Rohan\n\n📅 Sunday, 22nd November 2026\n⏰ Baraat: 7:00 PM | Varmala & Dinner: 8:30 PM | Pheras: 11:00 PM\n📍 The Royal Heritage Palace & Lawns, JLN Marg, Jaipur\n\nWarm Regards: Sharma & Kulkarni Families',
      },
    ],
    tips: [
      'Start with an auspicious blessing like "|| श्री गणेशाय नमः ||", "|| वक्रतुण्ड महाकाय ||", or "|| शुभ विवाह ||" at the top of the card.',
      'List Baraat Welcome and Dinner timings clearly alongside Pheras so guests know both the celebration and ritual start times.',
      'For Marathi Lagna Patrika or Gujarati Kankotri, select मराठी or ગુજરાતી under Card Labels Language in the Style & Motion tab.',
      'Export Print PDF for physical family copies and HD PNG / Animated Video for WhatsApp distribution.',
    ],
    faqs: [
      {
        q: 'Can I make a Hindi Shaadi Card, Marathi Lagna Patrika, or Gujarati Kankotri for free?',
        a: 'Yes! Switch the Card Labels Language in the Style & Motion tab between English, हिंदी, मराठी, and ગુજરાતી, and type your wedding wording in Devanagari, Gujarati, or English.',
      },
      {
        q: 'Can I include parents\' names, grandparents\' blessings, and Baraat timings?',
        a: 'Yes! Use the Host / Opening Line for parents\' or grandparents\' names, the Blessing field for Shri Ganeshay Namah, and the Celebration Schedule section for up to 4 ceremony timings.',
      },
      {
        q: 'Is the Hindu Wedding Card PDF print-ready?',
        a: 'Yes. In addition to 1080×1920 WhatsApp PNG and 6-second Animated Video, you can export a clean high-resolution PDF suitable for sharing or printing.',
      },
    ],
  },

  'muslim-nikah-invitation': {
    eventId: 'wedding',
    displayName: 'Muslim Nikah & Walima Invitation',
    themeKey: 'mehendiEmerald',
    sampleOverride: {
      eventTitle: 'Nikah Invitation',
      blessing: 'Bismillah-ir-Rahman-ir-Rahim',
      hostLine: 'In the name of Allah, the Most Beneficent & Merciful, Mrs. & Mr. Siddiqui cordially invite you to the Nikah of',
      brideName: 'Zoya',
      groomName: 'Ayaan',
      connector: '&',
      subtitle: 'Together with their families, request the honour of your presence and duas',
      eventDate: 'Sunday, 6th December 2026',
      eventTime: '1:00 PM onwards (Nikah followed by Dawat)',
      venueName: 'Emerald Royal Banquet & Gardens',
      venueAddress: 'Banjara Hills, Hyderabad, Telangana',
      dressCode: 'Traditional Festive / Ethnic',
      rsvpName: 'Siddiqui & Khan Families',
      rsvpPhone: '+91 98XXX XXXXX',
      schedule: [
        { title: 'Nikah Ceremony', time: '1:30 PM' },
        { title: 'Dawat-e-Taam (Lunch)', time: '2:30 PM' },
      ],
    },
    h1: 'Free Muslim Nikah & Walima Invitation Card Maker Online',
    title: 'Free Muslim Nikah & Walima Invitation Card Maker (Islamic Arabesque WhatsApp Video)',
    description:
      'Create elegant Muslim Nikah & Dawat-e-Walima invitation cards online for free with Bismillah-ir-Rahman-ir-Rahim, Islamic Arabesque Mihrab arch & geometric star SVG frames, and Animated WhatsApp Video — zero watermark.',
    keywords:
      'muslim nikah invitation card maker free, walima invitation card maker online, islamic wedding invitation card free, bismillah wedding card maker, dawat e walima whatsapp invite, muslim shaadi card maker no watermark',
    ctaHref: '/wedding-invitation-maker?event=wedding&template=arabesque&theme=mehendiEmerald',
    ctaLabel: 'Create Nikah / Walima Invite →',
    badge: 'Islamic Arabesque SVG Frame',
    intro:
      'Design a graceful, reverent digital Muslim Nikah or Dawat-e-Walima invitation card in 2 minutes. Our dedicated Islamic Arabesque template features a delicate Mihrab arch, eight-pointed geometric stars, and "Bismillah-ir-Rahman-ir-Rahim" styling in Mehendi Emerald, Royal Navy, Ivory Sage, or Midnight Velvet — exportable as a 9:16 Animated WhatsApp Video, HD 1080×1920 PNG, or Print PDF with zero watermark.',
    highlights: [
      {
        heading: 'Dedicated Islamic Arabesque Frame',
        detail: 'Crafted specifically for Nikah, Manjha, Mehendi, and Walima invitations with a classic Mihrab arch and twin geometric star dividers.',
      },
      {
        heading: 'Emerald, Royal Navy & Midnight Velvet Themes',
        detail: 'Choose rich Islamic emerald green with antique gold accents, deep royal navy, or serene ivory sage palettes.',
      },
      {
        heading: 'Nikah + Dawat-e-Taam / Walima Schedule',
        detail: 'Clearly list Nikah, Rukhsati, or Dawat-e-Walima timings along with Masjid or Banquet Hall venue details.',
      },
      {
        heading: '100% Free & Browser-Private',
        detail: 'No login, no OTP, no watermark — family details and optional photos remain completely private on your device.',
      },
    ],
    wordingSamples: [
      {
        label: 'Graceful English Nikah Invitation (WhatsApp)',
        text: 'Bismillah-ir-Rahman-ir-Rahim\n\nIn the name of Allah, the Most Beneficent and the Most Merciful.\nMrs. & Mr. Siddiqui cordially invite you and your family to grace the auspicious Nikah Ceremony of\n\nZoya & Ayaan\n\n📅 Sunday, 6th December 2026\n⏰ Nikah: 1:30 PM | Dawat-e-Taam: 2:30 PM\n📍 Emerald Royal Banquet, Banjara Hills, Hyderabad\n\nWe warmly request your presence and duas.\nWith regards, Siddiqui & Khan Families',
      },
      {
        label: 'Dawat-e-Walima WhatsApp Invitation',
        text: 'Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh\n\nBy the grace of Almighty Allah, we joyfully invite you to join us for the Dawat-e-Walima of\nAyaan & Zoya\n\n📅 Monday, 7th December 2026 | ⏰ 7:30 PM onwards\n📍 Imperial Heritage Hall, Hyderabad\n\nYour presence and duas will make this evening truly blessed. 🌙✨',
      },
    ],
    tips: [
      'Select the Islamic Arabesque frame paired with Mehendi Emerald or Royal Navy for an authentic Nikah or Walima aesthetic.',
      'Change the Ceremony Heading to "Nikah Invitation", "Dawat-e-Walima", or "Manjha & Mehendi" in one click.',
      'Include exact Nikah timing before Dawat-e-Taam (Lunch/Dinner) so guests arrive in time for the khutbah and duas.',
      'For ladies-only Mehendi or segregated seating notes, add a brief line in the Invitation Message or Dress Code box.',
    ],
    faqs: [
      {
        q: 'Can I make both a Nikah card and a separate Dawat-e-Walima card for free?',
        a: 'Yes! Customize your Nikah card first and download it, then simply update the Ceremony Heading to "Dawat-e-Walima", adjust the date, time, and venue, and download your matching Walima card and video.',
      },
      {
        q: 'Does the studio have an Islamic / Arabic-style wedding card frame?',
        a: 'Yes — select our Islamic Arabesque frame, which features a Mihrab arch, geometric stars, and clean gold borders with no idol motifs.',
      },
      {
        q: 'Can I write Bismillah in Arabic or Urdu script on the card?',
        a: 'Yes! You can paste Arabic or Urdu Unicode text (such as بسم الله الرحمن الرحيم) directly into the Top Blessing field and it renders cleanly in PNG, PDF, and Animated Video exports.',
      },
    ],
  },

  'sangeet-cocktail-invite': {
    eventId: 'engagement',
    displayName: 'Sangeet & Cocktail Night',
    themeKey: 'midnightVelvet',
    sampleOverride: {
      eventTitle: 'Sangeet & Cocktail Night',
      blessing: 'Beats, Glitz & Celebrations',
      hostLine: 'Put on your dancing shoes! Join us for an unforgettable evening of music, performances & cocktails for',
      brideName: 'Ananya',
      groomName: 'Rohan',
      connector: '&',
      subtitle: 'Live DJ, family dance performances, signature cocktails & gala dinner',
      eventDate: 'Saturday, 21st November 2026',
      eventTime: '7:30 PM onwards',
      venueName: 'The Velvet Ballroom & Terrace',
      venueAddress: 'JLN Marg, Jaipur, Rajasthan',
      dressCode: 'Indo-Western Glam / Shimmer & Velvet',
      rsvpName: 'Sharma & Kulkarni Families',
      rsvpPhone: '+91 98XXX XXXXX',
      schedule: [
        { title: 'Cocktails & Red Carpet', time: '7:30 PM' },
        { title: 'Family Dance Performances', time: '8:30 PM' },
        { title: 'DJ Night & Gala Dinner', time: '10:00 PM' },
      ],
    },
    h1: 'Free Sangeet & Cocktail Night Invitation Card Maker Online',
    title: 'Free Sangeet & Cocktail Invitation Card Maker (Animated WhatsApp Video & PNG)',
    description:
      'Create glamorous Sangeet Night & Cocktail Party invitation cards and Animated Gold Sparkle WhatsApp Videos online for free. Midnight Velvet, Royal Navy & Champagne Rose themes with dress code & DJ itinerary — zero watermark.',
    keywords:
      'sangeet invitation card maker free, cocktail night wedding invite maker, animated sangeet whatsapp video invite, sangeet night card template india, digital sangeet invitation no watermark, mehendi sangeet invitation card free',
    ctaHref: '/wedding-invitation-maker?event=engagement&template=arch&theme=midnightVelvet',
    ctaLabel: 'Create Sangeet & Cocktail Invite →',
    badge: 'Glitz, Beats & Sparkles',
    intro:
      'Kick off the wedding weekend with high energy! Our free Sangeet & Cocktail Invitation Maker lets you design glamorous evening invites in Midnight Velvet, Royal Navy, or Champagne Rose with Gold Sparkles animation, Indo-Western dress code callouts, and an itinerary for Cocktails, Family Dance Performances, and DJ Night — exported free as an Animated WhatsApp Video, HD 1080×1920 PNG, or PDF.',
    highlights: [
      {
        heading: 'Glamorous Midnight Velvet & Royal Navy Palettes',
        detail: 'Rich evening-party colors paired with metallic gold borders and shimmering sparkle animations set the tone for Sangeet & Cocktail night.',
      },
      {
        heading: 'Show Off Dress Code & Performance Schedule',
        detail: 'Highlight "Indo-Western Glam" or "Black & Gold" dress codes plus clear timings for Red Carpet, Dance Performances, and DJ Night.',
      },
      {
        heading: 'Add a Fun Couple Photo in Editorial Arch',
        detail: 'Drop in your favorite candid couple photo using our built-in Crop & Zoom tool for an unforgettable party invite.',
      },
      {
        heading: 'Instant WhatsApp Group & Status Ready',
        detail: 'Download the 6-second 9:16 sparkle video or HD PNG and share directly in your friends and cousins WhatsApp groups.',
      },
    ],
    wordingSamples: [
      {
        label: 'Fun English Sangeet & Cocktail Invite',
        text: '🎶 SANGEET & COCKTAIL NIGHT 🥂\n\nPut on your dancing shoes and bring your best moves!\nJoin us to celebrate Ananya & Rohan\n\n📅 Saturday, 21st November 2026\n⏰ 7:30 PM onwards (Dance Performances at 8:30 PM · DJ Night at 10:00 PM)\n📍 The Velvet Ballroom, Jaipur\n✨ Dress Code: Indo-Western Glam / Shimmer\n\nLet’s dance the night away!\n— Sharma & Kulkarni Families',
      },
      {
        label: 'Lively Hinglish Sangeet Message',
        text: '💃 Shaam-e-Sangeet & Cocktail Night 🥂\n\nNaach-gaane, dhol aur masti ki shaam mein aapka swagat hai!\nAnanya aur Rohan ke Sangeet celebration mein zaroor aayein.\n\n📅 21 November 2026 | ⏰ Shaam 7:30 baje se\n📍 The Velvet Ballroom, Jaipur\n✨ Dress Code: Indo-Western / Party Glam\n\nDance floor par milte hain! 🎶✨',
      },
    ],
    tips: [
      'Pair the Midnight Velvet or Champagne Rose palette with Gold Sparkles animation for an upscale evening feel.',
      'Mention the Dance Performances start time clearly so family and friends do not miss the choreographed acts.',
      'Add a clear Dress Code (e.g., "Indo-Western Glam" or "Cocktail Ethnic") to elevate your Sangeet photos.',
      'If combining Mehendi and Sangeet on the same evening, list both slots cleanly in the Celebration Schedule section.',
    ],
    faqs: [
      {
        q: 'Can I create a dark-gold or glamorous evening Sangeet card for free?',
        a: 'Yes! Select our Midnight Velvet, Royal Navy, or Champagne Rose palette with Gold Sparkles animation and Editorial Arch or Floral Mandala layout — 100% free with zero watermark.',
      },
      {
        q: 'Can I include DJ Night, Cocktails, and Dance Performance timings on one card?',
        a: 'Yes. The Celebration Schedule block supports up to 4 custom timed entries right inside the vertical 9:16 card.',
      },
      {
        q: 'Can I make matching Haldi, Mehendi, Sangeet, and Wedding cards together?',
        a: 'Yes! Enter your bride, groom, and family RSVP details once and switch across ceremonies in the Studio to download a cohesive suite of cards and animated videos.',
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(CEREMONY_PAGES).map((event) => ({ event }));
}

export function generateMetadata({ params }) {
  const page = CEREMONY_PAGES[params.event];
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `/wedding-invitation-maker/${params.event}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      type: 'website',
      locale: 'en_IN',
      url: `/wedding-invitation-maker/${params.event}`,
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

export default function CeremonyInvitePage({ params }) {
  const { event } = params;
  const page = CEREMONY_PAGES[event];
  if (!page) notFound();

  const eventPreset = INVITE_EVENTS.find((e) => e.id === page.eventId) || INVITE_EVENTS[0];
  const displayName = page.displayName || eventPreset.name;
  const theme = INVITE_THEMES[page.themeKey || eventPreset.defaultTheme] || INVITE_THEMES.royalMaroon;
  const sample = page.sampleOverride || eventPreset.sample;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Wedding Invitation Maker',
        item: 'https://www.freeshaadibiodata.in/wedding-invitation-maker',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: page.h1,
        item: `https://www.freeshaadibiodata.in/wedding-invitation-maker/${event}`,
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  const siblingEntries = Object.entries(CEREMONY_PAGES).filter(([slug]) => slug !== event);

  return (
    <div className="min-h-screen gradient-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Wedding &amp; Ceremony Invite Studio</p>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <Link href="/wedding-invitation-maker" className="text-purple-700 font-semibold hover:underline">
              Invite Studio
            </Link>
            <Link href="/" className="hover:text-purple-700 transition-colors">
              Biodata Maker
            </Link>
            <Link href="/templates" className="hover:text-purple-700 transition-colors">
              Templates
            </Link>
          </nav>

          <Link
            href={page.ctaHref}
            className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-semibold h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Open Studio →
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex flex-wrap items-center gap-2 mb-6">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <Link href="/wedding-invitation-maker" className="hover:text-purple-700 hover:underline">Wedding Invitation Maker</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{displayName}</span>
        </nav>

        <article className="space-y-10">
          {/* Hero */}
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                ✨ {page.badge} · 100% Free &amp; Zero Watermark
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold font-playfair gradient-text leading-tight">
                {page.h1}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {page.intro}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href={page.ctaHref}
                  className="inline-flex items-center justify-center rounded-md text-sm sm:text-base font-semibold h-11 px-5 sm:px-6 text-white gradient-primary shadow-md hover:opacity-90 transition-opacity"
                >
                  {page.ctaLabel}
                </Link>
                <Link
                  href="/wedding-invitation-maker"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium h-11 px-4 sm:px-5 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50 transition-colors"
                >
                  Explore All 6 Ceremonies
                </Link>
              </div>
              <p className="text-xs text-muted-foreground">
                Exports: 9:16 Animated WhatsApp Video • HD 1080×1920 PNG • Print PDF • WhatsApp Text
              </p>
            </div>

            {/* Live Styled Vertical 9:16 Sample Card Preview */}
            <div className="md:col-span-5 flex justify-center">
              <div
                className="w-full max-w-[270px] rounded-2xl p-3 shadow-xl border"
                style={{
                  background: theme.bgGrad,
                  borderColor: theme.border,
                  color: theme.text,
                }}
              >
                <div
                  className="rounded-xl p-5 text-center space-y-2.5"
                  style={{ border: `1.5px solid ${theme.accent}` }}
                >
                  {sample.blessing && (
                    <p className="text-[11px] font-semibold tracking-wider" style={{ color: theme.accent }}>
                      {sample.blessing}
                    </p>
                  )}
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold" style={{ color: theme.primary }}>
                    {sample.eventTitle}
                  </p>
                  <p className="text-[10.5px] leading-snug" style={{ color: theme.muted }}>
                    {sample.hostLine}
                  </p>
                  <div className="py-2">
                    <p className="text-2xl font-playfair font-bold leading-tight" style={{ color: theme.primary }}>
                      {sample.brideName}
                    </p>
                    <p className="text-xs italic font-playfair my-0.5" style={{ color: theme.accent }}>
                      {sample.connector}
                    </p>
                    <p className="text-2xl font-playfair font-bold leading-tight" style={{ color: theme.primary }}>
                      {sample.groomName}
                    </p>
                  </div>
                  <div
                    className="rounded-lg py-2 px-3 text-[11px] space-y-0.5"
                    style={{ background: theme.softBg, border: `1px solid ${theme.accent}55` }}
                  >
                    <p className="font-bold" style={{ color: theme.primary }}>{sample.eventDate}</p>
                    <p style={{ color: theme.muted }}>{sample.eventTime}</p>
                  </div>
                  <div className="text-[10.5px] leading-snug pt-1">
                    <p className="font-semibold" style={{ color: theme.text }}>{sample.venueName}</p>
                    <p style={{ color: theme.muted }}>{sample.venueAddress}</p>
                  </div>
                  {sample.dressCode && (
                    <p
                      className="inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
                      style={{ background: `${theme.primary}15`, color: theme.primary }}
                    >
                      Dress Code: {sample.dressCode}
                    </p>
                  )}
                  <p className="text-[10px] pt-1 border-t" style={{ borderColor: `${theme.accent}44`, color: theme.muted }}>
                    RSVP: {sample.rsvpName}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features / Highlights */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Why Make Your {displayName} Here?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {page.highlights.map((item) => (
                <div key={item.heading} className="rounded-xl border border-purple-100 bg-white p-5 shadow-sm">
                  <h3 className="font-semibold text-base text-purple-900 mb-1.5">{item.heading}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Ready-to-Copy WhatsApp Wording Samples */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                Ready-to-Copy {displayName} WhatsApp Wording
              </h2>
              <p className="text-sm text-muted-foreground">
                Pair your downloaded card or Animated Video with one of these warm WhatsApp messages:
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {page.wordingSamples.map((w) => (
                <div key={w.label} className="rounded-xl border border-purple-100 bg-white p-4 sm:p-5 shadow-sm flex flex-col min-w-0">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-700 mb-2">
                    {w.label}
                  </span>
                  <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-sm text-gray-700 leading-relaxed bg-purple-50/40 rounded-lg p-3.5 border border-purple-100 flex-1 overflow-x-auto">
                    {w.text}
                  </pre>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Tips */}
          <section className="rounded-xl border border-purple-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Tips for Designing a Memorable {displayName}
            </h2>
            <ul className="space-y-3">
              {page.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 gradient-primary">
                    ✓
                  </span>
                  <span className="text-sm text-muted-foreground leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Page-Specific FAQs */}
          <section>
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {page.faqs.map((faq) => (
                <div key={faq.q} className="border border-gray-200 rounded-xl p-5 bg-white">
                  <h3 className="font-semibold text-gray-900 mb-1.5">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sibling Ceremony Cards */}
          <section>
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Create Matching Invites for Other Wedding Ceremonies
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link
                href="/wedding-invitation-maker"
                className="rounded-xl border border-purple-200 bg-purple-50/50 p-4 hover:border-purple-400 transition-colors"
              >
                <h3 className="font-bold text-sm text-purple-900">Main Wedding / Shaadi Invite →</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Royal Jharokha &amp; Mandala cards with Baraat, Varmala &amp; Pheras schedule.
                </p>
              </Link>
              {siblingEntries.map(([slug, data]) => {
                const preset = INVITE_EVENTS.find((e) => e.id === data.eventId);
                return (
                  <Link
                    key={slug}
                    href={`/wedding-invitation-maker/${slug}`}
                    className="rounded-xl border border-purple-100 bg-white p-4 hover:border-purple-300 hover:shadow-sm transition-all"
                  >
                    <h3 className="font-bold text-sm text-gray-900">{data.displayName || preset?.name || slug} →</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{data.description}</p>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Bottom CTA */}
          <div className="text-center py-7 rounded-2xl bg-purple-50/70 border border-purple-200 px-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Ready to Create Your {displayName}?
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              Customize couple names, date, venue, photo &amp; animation in 2 minutes — download HD PNG, PDF &amp; Animated WhatsApp Video free.
            </p>
            <Link
              href={page.ctaHref}
              className="inline-flex items-center justify-center rounded-md text-base font-semibold h-12 px-8 text-white gradient-primary hover:opacity-90 transition-opacity"
            >
              {page.ctaLabel}
            </Link>
            <p className="text-xs text-muted-foreground mt-2.5">
              No signup • No watermark • 100% Free &amp; Browser-Private
            </p>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 px-4 bg-white/80 mt-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3 text-xs text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 hover:underline">
              Wedding Invite Studio
            </Link>
            <Link href="/wedding-invitation-maker/animated-whatsapp-invite" className="hover:text-purple-700 hover:underline">
              Animated WhatsApp Invite
            </Link>
            <Link href="/wedding-invitation-maker/hindu-wedding-card" className="hover:text-purple-700 hover:underline">
              Hindu Wedding Card
            </Link>
            <Link href="/wedding-invitation-maker/muslim-nikah-invitation" className="hover:text-purple-700 hover:underline">
              Muslim Nikah Invite
            </Link>
            <Link href="/wedding-invitation-maker/save-the-date" className="hover:text-purple-700 hover:underline">
              Save the Date
            </Link>
            <Link href="/wedding-invitation-maker/engagement-invitation" className="hover:text-purple-700 hover:underline">
              Engagement / Sagai
            </Link>
            <Link href="/wedding-invitation-maker/roka-ceremony" className="hover:text-purple-700 hover:underline">
              Roka
            </Link>
            <Link href="/wedding-invitation-maker/haldi-ceremony" className="hover:text-purple-700 hover:underline">
              Haldi
            </Link>
            <Link href="/wedding-invitation-maker/mehendi-ceremony" className="hover:text-purple-700 hover:underline">
              Mehendi
            </Link>
            <Link href="/wedding-invitation-maker/sangeet-cocktail-invite" className="hover:text-purple-700 hover:underline">
              Sangeet &amp; Cocktail
            </Link>
            <Link href="/" className="hover:text-purple-700 hover:underline">
              Marriage Biodata Maker
            </Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">
              Privacy Policy
            </Link>
          </div>
          <p className="text-center">
            FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Wedding Invitation &amp; Marriage Biodata Maker Online
          </p>
        </div>
      </footer>
    </div>
  );
}
