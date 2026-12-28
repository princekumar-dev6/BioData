'use client';

import { useState } from 'react';
import { Sparkles, Check } from 'lucide-react';

const ABOUT_TRAITS = [
  { id: 'family', label: 'Family-Oriented', phrase: 'warm and family-oriented' },
  { id: 'career', label: 'Career-Focused', phrase: 'ambitious and dedicated' },
  { id: 'grounded', label: 'Simple & Grounded', phrase: 'simple, grounded, and respectful' },
  { id: 'modern', label: 'Modern Outlook', phrase: 'progressive with traditional values' },
  { id: 'fitness', label: 'Active & Travel', phrase: 'health-conscious and loves exploring new places' },
  { id: 'creative', label: 'Creative & Calm', phrase: 'easy-going, creative, and optimistic' },
];

const PARTNER_TRAITS = [
  { id: 'educated', label: 'Well-Educated', phrase: 'well-educated' },
  { id: 'family', label: 'Family Values', phrase: 'respects family values' },
  { id: 'understanding', label: 'Understanding', phrase: 'kind, communicative, and understanding' },
  { id: 'career', label: 'Career-Supportive', phrase: 'supports mutual career growth' },
  { id: 'simple', label: 'Simple & Honest', phrase: 'honest, grounded, and joyful' },
  { id: 'relocate', label: 'Flexible Location', phrase: 'open to building a happy home together' },
];

export default function BioWriterHelper({ formData, onSelectAbout, onSelectPartner }) {
  const [openMode, setOpenMode] = useState(null); // 'about' | 'partner' | null
  const [tone, setTone] = useState('warm'); // 'warm' | 'modern' | 'hinglish'
  const [selectedTraits, setSelectedTraits] = useState(['family', 'grounded']);
  const [selectedPartnerTraits, setSelectedPartnerTraits] = useState(['educated', 'understanding', 'family']);

  const toggleItem = (list, setter, id) => {
    if (list.includes(id)) {
      if (list.length > 1) setter(list.filter((x) => x !== id));
    } else if (list.length < 3) {
      setter([...list, id]);
    }
  };

  const roleText = formData.occupation
    ? `working as a ${formData.occupation}${formData.workLocation ? ` in ${formData.workLocation}` : ''}`
    : formData.workLocation
      ? `based in ${formData.workLocation}`
      : 'focused on building a meaningful life and career';

  const hobbiesText = formData.hobbies
    ? formData.hobbies
        .split(',')
        .map((h) => h.trim())
        .filter(Boolean)
        .slice(0, 3)
        .join(', ')
    : 'reading, music, and spending quality time with family';

  const familyNote =
    formData.familyType === 'Joint Family'
      ? 'raised in a close-knit joint family'
      : 'raised in a loving, supportive family';

  const pickedAboutPhrases = ABOUT_TRAITS.filter((t) => selectedTraits.includes(t.id)).map((t) => t.phrase);
  const aboutSummary = pickedAboutPhrases.join(', ');

  const aboutSuggestions =
    tone === 'hinglish'
      ? [
          `Main ek ${aboutSummary} person hoon, jo filhaal ${roleText} hoon. Free time mein mujhe ${hobbiesText} pasand hai aur main family values aur mutual respect ko sabse zyada ahmiyat deta/deti hoon.`,
          `Ek caring family background se belong karte hue, main modern thinking aur sanskar dono mein balance rakhta/rakhti hoon. Hobbies mein ${hobbiesText} shamil hain.`,
          `Simple, honest aur positive nature ke saath main apni career aur family dono ko equally priority deta/deti hoon.`,
        ]
      : tone === 'modern'
        ? [
            `I am a ${aboutSummary} individual currently ${roleText}. Outside of work, I enjoy ${hobbiesText} and believe in honesty, laughter, and lifelong learning.`,
            `Currently ${roleText}, I value a balanced blend of ambition and warm family ties. Friends describe me as ${aboutSummary}, and I unwind with ${hobbiesText}.`,
            `Grounded yet forward-looking, I was ${familyNote}. I take pride in my work while making time for ${hobbiesText} and meaningful conversations.`,
          ]
        : [
            `I am a ${aboutSummary} person, ${familyNote} and currently ${roleText}. In my spare time, I enjoy ${hobbiesText} and cherish strong family bonds.`,
            `With a blend of traditional values and a modern outlook, I am currently ${roleText}. I love ${hobbiesText} and believe respect and kindness form the foundation of a happy marriage.`,
            `I consider myself ${aboutSummary}. Born and brought up with strong cultural roots, I enjoy ${hobbiesText} and look forward to starting a joyful new chapter with the right family.`,
          ];

  const pickedPartnerPhrases = PARTNER_TRAITS.filter((t) => selectedPartnerTraits.includes(t.id)).map((t) => t.phrase);
  const partnerJoin = pickedPartnerPhrases.join(', ');

  const partnerSuggestions = [
    `Looking for a ${partnerJoin} life partner from a warm family background who values trust, companionship, and mutual respect.`,
    `Seeking an affectionate, ${partnerJoin} partner with whom I can share laughter, grow together, and build a peaceful, happy home.`,
    `We are looking for a compatible, ${partnerJoin} match who balances modern aspirations with caring family traditions.`,
  ];

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setOpenMode(openMode === 'about' ? null : 'about')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            openMode === 'about'
              ? 'bg-purple-600 text-white border-purple-600'
              : 'bg-purple-50/70 text-purple-700 border-purple-200 hover:bg-purple-100'
          }`}
        >
          <Sparkles size={12} /> Smart About Me Writer
        </button>
        <button
          type="button"
          onClick={() => setOpenMode(openMode === 'partner' ? null : 'partner')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            openMode === 'partner'
              ? 'bg-pink-600 text-white border-pink-600'
              : 'bg-pink-50/70 text-pink-700 border-pink-200 hover:bg-pink-100'
          }`}
        >
          <Sparkles size={12} /> Partner Preferences Helper
        </button>
      </div>

      {openMode === 'about' && (
        <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-purple-900">Pick up to 3 traits &amp; tone:</span>
            <div className="flex gap-1">
              {[
                { id: 'warm', label: 'Warm' },
                { id: 'modern', label: 'Modern' },
                { id: 'hinglish', label: 'Hinglish' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id)}
                  className={`px-2 py-0.5 rounded text-[11px] font-medium ${tone === t.id ? 'bg-purple-600 text-white' : 'bg-white border border-purple-200 text-gray-600'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ABOUT_TRAITS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => toggleItem(selectedTraits, setSelectedTraits, tr.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                  selectedTraits.includes(tr.id)
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-purple-300'
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {aboutSuggestions.map((text, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-purple-100 p-2.5 space-y-2">
                <p className="text-xs text-gray-700 leading-relaxed">{text}</p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectAbout(text);
                    setOpenMode(null);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 hover:underline"
                >
                  <Check size={12} /> Use This in About Me
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {openMode === 'partner' && (
        <div className="rounded-xl border border-pink-200 bg-pink-50/40 p-3.5 space-y-3">
          <span className="text-xs font-semibold text-pink-900 block">Pick up to 3 partner qualities:</span>
          <div className="flex flex-wrap gap-1.5">
            {PARTNER_TRAITS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => toggleItem(selectedPartnerTraits, setSelectedPartnerTraits, tr.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                  selectedPartnerTraits.includes(tr.id)
                    ? 'bg-pink-600 text-white border-pink-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-pink-300'
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {partnerSuggestions.map((text, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-pink-100 p-2.5 space-y-2">
                <p className="text-xs text-gray-700 leading-relaxed">{text}</p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPartner(text);
                    setOpenMode(null);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-pink-700 hover:underline"
                >
                  <Check size={12} /> Use This in Partner Preferences
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
