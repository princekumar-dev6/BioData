'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import {
  Download, Eye, Edit3, User, GraduationCap, Users, Heart,
  Camera, Trash2, RotateCcw, FileText, Printer, Share2, ImagePlus,
  Sparkles, Save, Plus, X, Image as ImageIcon, Globe,
  Shield, ShieldOff, Crop, FolderDown, FolderUp, ChevronLeft, ChevronRight, FileType2,
  Copy, Check, CheckCircle2
} from 'lucide-react';
import {
  BIODATA_THEMES,
  TEMPLATE_OPTIONS,
  HEADER_INVOCATIONS,
  DIVIDER_ICONS,
  LANGUAGE_OPTIONS,
  SAMPLE_PROFILES,
  DEFAULT_SECTION_ORDER,
  SECTION_LABELS,
  FONT_DENSITY_OPTIONS,
} from '@/lib/biodata-i18n';
import {
  TEMPLATE_COMPONENTS,
  BiodataPage1Classic,
  BiodataPage2,
} from '@/components/BiodataTemplates';
import {
  computeBiodataCompleteness,
  formatBiodataWhatsAppText,
} from '@/lib/biodata-tools';
import PhotoCropModal from '@/components/PhotoCropModal';
import BioWriterHelper from '@/components/BioWriterHelper';

// ============================================================
// FORM OPTIONS & DEFAULTS
// ============================================================

const HEIGHT_OPTIONS = [
  "4'0\"", "4'1\"", "4'2\"", "4'3\"", "4'4\"", "4'5\"", "4'6\"", "4'7\"", "4'8\"", "4'9\"", "4'10\"", "4'11\"",
  "5'0\"", "5'1\"", "5'2\"", "5'3\"", "5'4\"", "5'5\"", "5'6\"", "5'7\"", "5'8\"", "5'9\"", "5'10\"", "5'11\"",
  "6'0\"", "6'1\"", "6'2\"", "6'3\"", "6'4\"", "6'5\"", "6'6\"",
];

const MARITAL_STATUS_OPTIONS = ['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce'];
const COMPLEXION_OPTIONS = ['Very Fair', 'Fair', 'Wheatish', 'Wheatish Brown', 'Dark'];
const BLOOD_GROUP_OPTIONS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const DIET_OPTIONS = ['Vegetarian', 'Eggetarian', 'Non-Vegetarian', 'Jain (No Onion/Garlic)', 'Vegan'];
const FAMILY_TYPE_OPTIONS = ['Joint Family', 'Nuclear Family'];
const RELIGION_OPTIONS = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Parsi', 'Other'];
const GENDER_OPTIONS = ['Male', 'Female'];
const MANGLIK_OPTIONS = ['Non-Manglik', 'Manglik', 'Anshik Manglik', 'Not Sure'];
const RASHI_OPTIONS = [
  'Mesh (Aries)', 'Vrishabh (Taurus)', 'Mithun (Gemini)', 'Kark (Cancer)',
  'Singh (Leo)', 'Kanya (Virgo)', 'Tula (Libra)', 'Vrishchik (Scorpio)',
  'Dhanu (Sagittarius)', 'Makar (Capricorn)', 'Kumbh (Aquarius)', 'Meen (Pisces)',
];

const DEFAULT_FORM_DATA = {
  fullName: '',
  gender: '',
  dateOfBirth: '',
  timeOfBirth: '',
  placeOfBirth: '',
  age: '',
  height: '',
  weight: '',
  complexion: '',
  bloodGroup: '',
  diet: '',
  maritalStatus: 'Never Married',
  religion: '',
  caste: '',
  subCaste: '',
  gotra: '',
  rashi: '',
  nakshatra: '',
  manglik: '',
  motherTongue: '',
  education: '',
  college: '',
  occupation: '',
  company: '',
  annualIncome: '',
  workLocation: '',
  totalEXP: '',
  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  brothers: '',
  sisters: '',
  familyType: '',
  nativePlace: '',
  aboutMe: '',
  partnerExpectations: '',
  hobbies: '',
  contactNumber: '',
  email: '',
  address: '',
  photos: [],
  customFields: { personal: [], career: [], family: [], contact: [] },
};

const PROFILES_STORAGE_KEY = 'biodataProfiles_v1';
const LEGACY_STORAGE_KEY = 'biodataFormData_v2';

// ============================================================
// HELPERS
// ============================================================

const calculateAgeFromDOB = (dobStr) => {
  if (!dobStr) return null;
  const trimmed = dobStr.trim();
  let day, month, year;

  const dmy = /^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/.exec(trimmed);
  if (dmy) {
    day = parseInt(dmy[1], 10);
    month = parseInt(dmy[2], 10);
    year = parseInt(dmy[3], 10);
  } else {
    const ymd = /^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/.exec(trimmed);
    if (ymd) {
      year = parseInt(ymd[1], 10);
      month = parseInt(ymd[2], 10);
      day = parseInt(ymd[3], 10);
    }
  }

  if (!year || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const today = new Date();
  const birth = new Date(year, month - 1, day);
  if (Number.isNaN(birth.getTime()) || birth > today) return null;

  let age = today.getFullYear() - birth.getFullYear();
  const mDiff = today.getMonth() - birth.getMonth();
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age >= 18 && age <= 90 ? String(age) : null;
};

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = (e) => resolve(e.target.result);
    reader.readAsDataURL(file);
  });

const createInitialProfile = (name = 'My Biodata', data = DEFAULT_FORM_DATA, fixedId = null) => ({
  id: fixedId || `profile_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
  name,
  data: { ...DEFAULT_FORM_DATA, ...data },
});

// ============================================================
// CONTAINER-AWARE RESPONSIVE PREVIEW SCALER
// ============================================================

const ScaledPreview = ({ children, visibleTrigger }) => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      if (availableWidth > 0 && availableWidth < 595) {
        setScale(Math.max(availableWidth / 595, 0.35));
      } else if (availableWidth >= 595) {
        setScale(1);
      }
    };

    updateScale();
    const raf = requestAnimationFrame(updateScale);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateScale);
      ro.observe(el);
      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
      };
    }
    window.addEventListener('resize', updateScale);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateScale);
    };
  }, [visibleTrigger]);

  const scaledHeight = Math.ceil(842 * scale);

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="biodata-scale-box"
        style={{
          width: `${Math.ceil(595 * scale)}px`,
          height: `${scaledHeight}px`,
          overflow: 'hidden',
          position: 'relative',
          margin: '0 auto',
        }}
      >
        <div
          className="biodata-scale-inner"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: '595px',
            position: 'absolute',
            top: 0,
            left: 0,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// FORM COMPONENTS
// ============================================================

const FormField = ({ label, field, placeholder, type = 'text', value, onChange, ...props }) => (
  <div className="space-y-1.5 min-w-0">
    <Label htmlFor={field} className="text-xs sm:text-sm font-medium text-foreground block truncate">{label}</Label>
    <Input
      id={field}
      type={type}
      value={value || ''}
      onChange={(e) => onChange(field, e.target.value)}
      placeholder={placeholder}
      className="h-10 bg-white border-border focus:border-purple-400 focus:ring-purple-200"
      {...props}
    />
  </div>
);

const FormSelectField = ({ label, field, options, placeholder, value, onChange }) => (
  <div className="space-y-1.5 min-w-0">
    <Label className="text-xs sm:text-sm font-medium text-foreground block truncate">{label}</Label>
    <Select value={value || ''} onValueChange={(v) => onChange(field, v === '__clear__' ? '' : v)}>
      <SelectTrigger className="h-10 bg-white border-border focus:border-purple-400 focus:ring-purple-200">
        <SelectValue placeholder={placeholder || `Select ${label}`} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="__clear__" className="text-muted-foreground">Select</SelectItem>
        {options.map((opt) => (
          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

const FormTextareaField = ({ label, field, placeholder, rows = 3, value, onChange }) => (
  <div className="space-y-1.5 min-w-0">
    <Label htmlFor={field} className="text-xs sm:text-sm font-medium text-foreground">{label}</Label>
    <Textarea
      id={field}
      value={value || ''}
      onChange={(e) => onChange(field, e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="bg-white border-border focus:border-purple-400 focus:ring-purple-200 resize-none"
    />
  </div>
);

const CustomFieldsEditor = ({ fields, onUpdate, showAddAtTop }) => {
  const addField = () => onUpdate([...fields, { label: '', value: '' }]);
  const removeField = (idx) => onUpdate(fields.filter((_, i) => i !== idx));
  const updateFieldData = (idx, key, val) => {
    const updated = [...fields];
    updated[idx] = { ...updated[idx], [key]: val };
    onUpdate(updated);
  };

  if (showAddAtTop) {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-end">
          <Button
            variant="outline"
            size="sm"
            className="text-xs rounded-full border-purple-200 !text-purple-700 hover:!bg-purple-50 hover:!text-purple-900 px-4"
            onClick={addField}
          >
            <Plus size={12} className="mr-1" /> Custom Field
          </Button>
        </div>
        {fields.map((field, idx) => (
          <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
            <Input
              value={field.label}
              onChange={(e) => updateFieldData(idx, 'label', e.target.value)}
              placeholder="Label (e.g., Mama)"
              className="h-9 text-sm flex-1 min-w-0 bg-purple-50/50 border-purple-100 rounded-full px-3 sm:px-4 focus:border-purple-400 focus:ring-purple-200"
            />
            <Input
              value={field.value}
              onChange={(e) => updateFieldData(idx, 'value', e.target.value)}
              placeholder="Value"
              className="h-9 text-sm flex-1 min-w-0 bg-purple-50/50 border-purple-100 rounded-full px-3 sm:px-4 focus:border-purple-400 focus:ring-purple-200"
            />
            <button
              type="button"
              aria-label="Remove custom field"
              onClick={() => removeField(idx)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-red-50 shrink-0 border border-transparent hover:border-red-200 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Separator className="bg-purple-100" />
      <p className="text-xs font-medium text-muted-foreground">Custom Fields</p>
      {fields.map((field, idx) => (
        <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
          <Input
            value={field.label}
            onChange={(e) => updateFieldData(idx, 'label', e.target.value)}
            placeholder="Label (e.g., Kuldaivat)"
            className="h-9 text-sm flex-1 min-w-0 bg-white"
          />
          <Input
            value={field.value}
            onChange={(e) => updateFieldData(idx, 'value', e.target.value)}
            placeholder="Value"
            className="h-9 text-sm flex-1 min-w-0 bg-white"
          />
          <button
            type="button"
            aria-label="Remove custom field"
            onClick={() => removeField(idx)}
            className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-red-50 shrink-0"
          >
            <X size={14} />
          </button>
        </div>
      ))}
      <Button variant="outline" size="sm" className="w-full text-xs" onClick={addField}>
        <Plus size={12} className="mr-1" /> Add Custom Field
      </Button>
    </div>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function BiodataApp({ children }) {
  const [profiles, setProfiles] = useState(() => [createInitialProfile('My Biodata', DEFAULT_FORM_DATA, 'profile_default')]);
  const [activeProfileId, setActiveProfileId] = useState('profile_default');
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);
  const [activeTab, setActiveTab] = useState('personal');
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [autoSaved, setAutoSaved] = useState(false);

  // Design & layout preferences
  const [selectedTheme, setSelectedTheme] = useState('classic');
  const [selectedIcon, setSelectedIcon] = useState('flower');
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [selectedHeader, setSelectedHeader] = useState('ganesh');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [showPhotoOnPage1] = useState(false);
  const [photoShape] = useState('rounded');
  const [privacyMode, setPrivacyMode] = useState(false);
  const [fontDensity, setFontDensity] = useState('normal');
  const [sectionOrder, setSectionOrder] = useState(DEFAULT_SECTION_ORDER);

  // Photo Crop modal state & WhatsApp text copy feedback
  const [cropState, setCropState] = useState(null); // { src: string, replaceIndex: number | null }
  const [copiedWaText, setCopiedWaText] = useState(false);

  const hasMountedRef = useRef(false);
  const fileInputRef = useRef(null);
  const draftImportInputRef = useRef(null);
  const previewScrollRef = useRef(null);

  const currentTheme = BIODATA_THEMES[selectedTheme] || BIODATA_THEMES.classic;
  const currentDividerSymbol = DIVIDER_ICONS.find((i) => i.id === selectedIcon)?.symbol || '';
  const currentHeaderText = HEADER_INVOCATIONS.find((h) => h.id === selectedHeader)?.text ?? '|| श्री गणेशाय नमः ||';
  const currentFontScale = FONT_DENSITY_OPTIONS.find((f) => f.id === fontDensity)?.scale || 1;
  const TemplateComponent = TEMPLATE_COMPONENTS[selectedTemplate] || BiodataPage1Classic;
  const completeness = useMemo(() => computeBiodataCompleteness(formData), [formData]);

  // Load saved profiles (with legacy migration) + URL query presets on mount
  useEffect(() => {
    try {
      const savedProfilesRaw = localStorage.getItem(PROFILES_STORAGE_KEY);
      if (savedProfilesRaw) {
        const parsed = JSON.parse(savedProfilesRaw);
        if (Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          const validProfiles = parsed.profiles.map((p) => ({
            ...p,
            data: { ...DEFAULT_FORM_DATA, ...(p.data || {}) },
          }));
          const active = validProfiles.find((p) => p.id === parsed.activeId) || validProfiles[0];
          setProfiles(validProfiles);
          setActiveProfileId(active.id);
          setFormData(active.data);
        }
      } else {
        // Migrate legacy single-profile save seamlessly
        const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
        const initialData = legacy ? { ...DEFAULT_FORM_DATA, ...JSON.parse(legacy) } : DEFAULT_FORM_DATA;
        const first = createInitialProfile(initialData.fullName || 'My Biodata', initialData);
        setProfiles([first]);
        setActiveProfileId(first.id);
        setFormData(first.data);
      }
    } catch (e) {
      console.error('Failed to load saved profiles:', e);
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const themeParam = params.get('theme');
      const templateParam = params.get('template');
      const headerParam = params.get('header');
      const langParam = params.get('lang');
      const sampleParam = params.get('sample');
      const aboutParam = params.get('about');
      const partnerParam = params.get('partner');

      if (themeParam && BIODATA_THEMES[themeParam]) setSelectedTheme(themeParam);
      if (templateParam && TEMPLATE_COMPONENTS[templateParam]) setSelectedTemplate(templateParam);
      if (headerParam && HEADER_INVOCATIONS.some((h) => h.id === headerParam)) setSelectedHeader(headerParam);
      if (langParam && LANGUAGE_OPTIONS.some((l) => l.id === langParam)) setSelectedLanguage(langParam);
      if (sampleParam && SAMPLE_PROFILES[sampleParam]) {
        setFormData({ ...DEFAULT_FORM_DATA, ...SAMPLE_PROFILES[sampleParam] });
      }
      if (aboutParam || partnerParam) {
        setFormData((prev) => ({
          ...prev,
          ...(aboutParam ? { aboutMe: aboutParam.slice(0, 700) } : {}),
          ...(partnerParam ? { partnerExpectations: partnerParam.slice(0, 700) } : {}),
        }));
        setActiveTab('about');
      }
    } catch {
      // Ignore query param parsing issues
    }
  }, []);

  // Keep active profile synced & auto-save debounced
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const timer = setTimeout(() => {
      setProfiles((prev) => {
        const targetId = activeProfileId || prev[0]?.id;
        const nextProfiles = prev.map((p) =>
          p.id === targetId
            ? {
                ...p,
                name: formData.fullName?.trim() ? formData.fullName.trim().slice(0, 26) : p.name,
                data: formData,
              }
            : p
        );

        const persist = (list) => {
          localStorage.setItem(
            PROFILES_STORAGE_KEY,
            JSON.stringify({ activeId: targetId, profiles: list })
          );
          localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(formData));
        };

        try {
          persist(nextProfiles);
          setAutoSaved(true);
          setTimeout(() => setAutoSaved(false), 1800);
        } catch {
          // Storage quota fallback: persist text fields without base64 photos
          try {
            const stripped = nextProfiles.map((p) => ({
              ...p,
              data: { ...p.data, photos: [] },
            }));
            localStorage.setItem(
              PROFILES_STORAGE_KEY,
              JSON.stringify({ activeId: targetId, profiles: stripped })
            );
          } catch {
            // Ignore if storage disabled
          }
        }
        return nextProfiles;
      });
    }, 800);

    return () => clearTimeout(timer);
  }, [formData, activeProfileId]);

  // Multi-profile actions
  const switchProfile = (profileId) => {
    const found = profiles.find((p) => p.id === profileId);
    if (!found) return;
    setActiveProfileId(found.id);
    setFormData({ ...DEFAULT_FORM_DATA, ...found.data });
    toast.success(`Switched to "${found.name}"`);
  };

  const addNewProfile = () => {
    if (profiles.length >= 6) {
      toast.error('Maximum 6 saved profiles in browser');
      return;
    }
    const label = `Profile ${profiles.length + 1}`;
    const created = createInitialProfile(label, DEFAULT_FORM_DATA);
    setProfiles((prev) => [...prev, created]);
    setActiveProfileId(created.id);
    setFormData(DEFAULT_FORM_DATA);
    toast.success(`Created "${label}"`);
  };

  const deleteActiveProfile = () => {
    if (profiles.length <= 1) return;
    const current = profiles.find((p) => p.id === activeProfileId) || profiles[0];
    if (!window.confirm(`Delete saved profile "${current.name}"?`)) return;
    const remaining = profiles.filter((p) => p.id !== current.id);
    setProfiles(remaining);
    setActiveProfileId(remaining[0].id);
    setFormData({ ...DEFAULT_FORM_DATA, ...remaining[0].data });
    toast.success(`Deleted "${current.name}"`);
  };

  // Save & Load portable JSON draft backup
  const exportDraftJson = () => {
    try {
      const payload = {
        app: 'FreeShaadiBiodata',
        version: 2,
        exportedAt: new Date().toISOString(),
        settings: {
          selectedTheme,
          selectedIcon,
          selectedTemplate,
          selectedHeader,
          selectedLanguage,
          showPhotoOnPage1,
          photoShape,
          privacyMode,
          fontDensity,
          sectionOrder,
        },
        formData,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = (formData.fullName || 'Biodata_Draft').trim().replace(/\s+/g, '_');
      a.href = url;
      a.download = `${safeName}_Draft.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Draft backup (.json) saved! You can reload it anytime on any device.');
    } catch {
      toast.error('Failed to save draft file');
    }
  };

  const handleImportDraftJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const incoming = parsed.formData || parsed;
      if (!incoming || typeof incoming !== 'object') {
        throw new Error('Invalid draft format');
      }
      setFormData({ ...DEFAULT_FORM_DATA, ...incoming });
      const s = parsed.settings;
      if (s) {
        if (s.selectedTheme && BIODATA_THEMES[s.selectedTheme]) setSelectedTheme(s.selectedTheme);
        if (s.selectedIcon && DIVIDER_ICONS.some((i) => i.id === s.selectedIcon)) setSelectedIcon(s.selectedIcon);
        if (s.selectedTemplate && TEMPLATE_COMPONENTS[s.selectedTemplate]) setSelectedTemplate(s.selectedTemplate);
        if (s.selectedHeader && HEADER_INVOCATIONS.some((h) => h.id === s.selectedHeader)) setSelectedHeader(s.selectedHeader);
        if (s.selectedLanguage && LANGUAGE_OPTIONS.some((l) => l.id === s.selectedLanguage)) setSelectedLanguage(s.selectedLanguage);
        if (typeof s.privacyMode === 'boolean') setPrivacyMode(s.privacyMode);
        if (s.fontDensity && FONT_DENSITY_OPTIONS.some((f) => f.id === s.fontDensity)) setFontDensity(s.fontDensity);
        if (Array.isArray(s.sectionOrder) && s.sectionOrder.length === 4) setSectionOrder(s.sectionOrder);
      }
      toast.success('Draft restored successfully!');
    } catch {
      toast.error('Invalid draft file. Please choose a .json file saved from FreeShaadiBiodata.');
    }
    e.target.value = '';
  };

  // Section Reordering helper
  const moveSection = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= sectionOrder.length) return;
    const next = [...sectionOrder];
    [next[index], next[target]] = [next[target], next[index]];
    setSectionOrder(next);
  };

  // Update field (auto-calculate age when DOB is valid)
  const updateField = useCallback((field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'dateOfBirth') {
        const computedAge = calculateAgeFromDOB(value);
        if (computedAge) next.age = computedAge;
      }
      return next;
    });
  }, []);

  const loadSample = (type) => {
    const profile = SAMPLE_PROFILES[type];
    if (!profile) return;
    setFormData((prev) => ({
      ...DEFAULT_FORM_DATA,
      ...profile,
      photos: prev.photos || [],
    }));
    toast.success(`Loaded sample ${type} marriage biodata! Edit any field freely.`);
  };

  // Handle photo upload -> open interactive Crop & Zoom Modal
  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const currentCount = (formData.photos || []).length;
    if (currentCount >= 4) {
      toast.error('Maximum 4 photos allowed');
      e.target.value = '';
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      toast.error('Image size should be less than 15MB');
      e.target.value = '';
      return;
    }

    try {
      const rawDataUrl = await readFileAsDataUrl(file);
      setCropState({ src: rawDataUrl, replaceIndex: null });
    } catch {
      toast.error('Failed to read image');
    }

    e.target.value = '';
  };

  const handleCropConfirm = (croppedDataUrl) => {
    if (!cropState) return;
    if (typeof cropState.replaceIndex === 'number') {
      setFormData((prev) => {
        const photos = [...(prev.photos || [])];
        photos[cropState.replaceIndex] = croppedDataUrl;
        return { ...prev, photos };
      });
      toast.success('Photo cropped & updated!');
    } else {
      setFormData((prev) => ({
        ...prev,
        photos: [...(prev.photos || []), croppedDataUrl],
      }));
      toast.success('Photo added to Page 2 Photo Gallery!');
    }
    setCropState(null);
  };

  const removePhoto = (index) => {
    setFormData((prev) => ({
      ...prev,
      photos: (prev.photos || []).filter((_, i) => i !== index),
    }));
    toast.success('Photo removed');
  };

  // Off-screen clone for sharp html2canvas export
  const captureElement = async (html2canvas, element, options) => {
    const clone = element.cloneNode(true);
    clone.style.position = 'fixed';
    clone.style.left = '0';
    clone.style.top = '0';
    clone.style.zIndex = '-9999';
    clone.style.pointerEvents = 'none';
    // Compensate for html2canvas 1.4.1 text baseline shift relative to 1px horizontal rules
    clone.querySelectorAll('[data-biodata-section-line="true"]').forEach((lineEl) => {
      const td = lineEl.parentElement;
      if (td) {
        td.style.verticalAlign = 'bottom';
        td.style.paddingBottom = '1px';
      }
    });
    document.body.appendChild(clone);

    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const canvas = await html2canvas(clone, {
      ...options,
      onclone: (clonedDoc) => {
        const style = clonedDoc.createElement('style');
        style.textContent = 'img, svg { display: inline-block; }';
        clonedDoc.head.appendChild(style);
        if (options?.onclone) options.onclone(clonedDoc);
      },
    });
    document.body.removeChild(clone);
    return canvas;
  };

  // Export 1: Compact WhatsApp-friendly A4 PDF
  const downloadPDF = async () => {
    setIsExporting(true);
    toast.loading('Generating print-ready PDF...');

    try {
      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const page1 = document.getElementById('biodata-page1');
      if (page1) {
        const canvas1 = await captureElement(html2canvas, page1, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: currentTheme.bg,
          allowTaint: true,
          width: 595,
          height: 842,
        });
        const img1 = canvas1.toDataURL('image/jpeg', 0.93);
        pdf.addImage(img1, 'JPEG', 0, 0, pageWidth, pageHeight);
      }

      const page2 = document.getElementById('biodata-page2');
      if (page2 && (formData.photos || []).length > 0) {
        pdf.addPage();
        const canvas2 = await captureElement(html2canvas, page2, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#FFFFFF',
          allowTaint: true,
          width: 595,
          height: 842,
        });
        const img2 = canvas2.toDataURL('image/jpeg', 0.92);
        pdf.addImage(img2, 'JPEG', 0, 0, pageWidth, pageHeight);
      }

      const safeName = (formData.fullName || 'Marriage_Biodata').trim().replace(/\s+/g, '_');
      pdf.save(`${safeName}_Biodata.pdf`);

      toast.dismiss();
      toast.success('Biodata PDF downloaded! Ready to share on WhatsApp.');
    } catch (err) {
      console.error('PDF generation failed:', err);
      toast.dismiss();
      toast.error('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  // Export 2: Editable Microsoft Word (.docx)
  const downloadDOCX = async () => {
    setIsExporting(true);
    toast.loading('Generating editable Word (.docx)...');

    try {
      const { generateBiodataDocx } = await import('@/lib/export-docx');
      const blob = await generateBiodataDocx({
        formData,
        theme: currentTheme,
        headerText: currentHeaderText,
        language: selectedLanguage,
        privacyMode,
        sectionOrder,
        showPhotoOnPage1,
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const safeName = (formData.fullName || 'Marriage_Biodata').trim().replace(/\s+/g, '_');
      link.href = url;
      link.download = `${safeName}_Biodata.docx`;
      link.click();
      URL.revokeObjectURL(url);

      toast.dismiss();
      toast.success('Editable Word (.docx) downloaded!');
    } catch (err) {
      console.error('DOCX generation failed:', err);
      toast.dismiss();
      toast.error('Failed to generate Word file. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  // Export 3: HD PNG Image
  const downloadImage = async () => {
    setIsExporting(true);
    toast.loading('Generating HD Image...');

    try {
      const html2canvas = (await import('html2canvas')).default;
      const page1 = document.getElementById('biodata-page1');
      if (!page1) throw new Error('Preview not found');

      const canvas = await captureElement(html2canvas, page1, {
        scale: 2.5,
        useCORS: true,
        logging: false,
        backgroundColor: currentTheme.bg,
        allowTaint: true,
        width: 595,
        height: 842,
      });

      const link = document.createElement('a');
      const safeName = (formData.fullName || 'Marriage_Biodata').trim().replace(/\s+/g, '_');
      link.download = `${safeName}_Biodata.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      toast.dismiss();
      toast.success('HD Biodata Image downloaded!');
    } catch (err) {
      console.error('Image generation failed:', err);
      toast.dismiss();
      toast.error('Failed to generate image. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => window.print();

  const buildWhatsAppSummary = () =>
    formatBiodataWhatsAppText({
      formData,
      language: selectedLanguage,
      headerText: currentHeaderText,
      privacyMode,
      sectionOrder,
    });

  const copyWhatsAppBiodata = async () => {
    if (completeness.score === 0) {
      toast.info('Fill in at least a few details (or click Load Groom/Bride Sample) first.');
      return;
    }
    const text = buildWhatsAppSummary();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedWaText(true);
      toast.success(
        privacyMode
          ? 'WhatsApp biodata copied (with contact masked)!'
          : 'WhatsApp biodata text copied! Paste in any family chat.'
      );
      setTimeout(() => setCopiedWaText(false), 2200);
    } catch {
      toast.error('Unable to copy automatically — please use Share on WhatsApp.');
    }
  };

  const shareWhatsApp = () => {
    const text =
      completeness.score >= 25
        ? buildWhatsAppSummary()
        : `I created my marriage biodata for free (PDF, PNG & Word, zero watermark) on FreeShaadiBiodata:\nhttps://www.freeshaadibiodata.in/`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    if (window.confirm('Clear all fields in the current profile? This cannot be undone.')) {
      setFormData(DEFAULT_FORM_DATA);
      toast.success('Current profile cleared');
    }
  };

  const tabItems = [
    { value: 'personal', label: 'Personal', icon: User },
    { value: 'career', label: 'Career', icon: GraduationCap },
    { value: 'family', label: 'Family', icon: Users },
    { value: 'about', label: 'About', icon: Heart },
    { value: 'photos', label: 'Photos', icon: Camera },
  ];

  const currentProfileId = activeProfileId || profiles[0]?.id || '';

  return (
    <div className="min-h-screen gradient-bg">
      <Toaster richColors position="top-center" />

      {/* Interactive Photo Crop & Zoom Modal */}
      {cropState && (
        <PhotoCropModal
          imageSrc={cropState.src}
          photoShape={photoShape}
          onCancel={() => setCropState(null)}
          onConfirm={handleCropConfirm}
        />
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md print:hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <FileText size={17} className="text-white" />
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Free Marriage Biodata Maker</p>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <Link href="/templates" className="hover:text-purple-700 transition-colors">
              Templates
            </Link>
            <Link
              href="/wedding-invitation-maker"
              className="inline-flex items-center gap-1.5 font-semibold text-purple-700 hover:text-purple-900 transition-colors"
            >
              Wedding Invites
              <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                New
              </span>
            </Link>
            <Link href="/how-to-create-marriage-biodata" className="hover:text-purple-700 transition-colors">
              How to Create
            </Link>
            <Link href="/indian-wedding-rituals" className="hover:text-purple-700 transition-colors">
              State Rituals
            </Link>
            <Link href="/marriage-biodata-samples" className="hover:text-purple-700 transition-colors">
              Samples
            </Link>
            <Link href="/biodata-kaise-banaye" className="hover:text-purple-700 transition-colors">
              Hindi Guide
            </Link>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/wedding-invitation-maker"
              className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors whitespace-nowrap"
            >
              ✨ Invites
            </Link>
            {autoSaved && (
              <span className="hidden sm:flex text-xs text-green-600 items-center gap-1">
                <Save size={12} /> Saved
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={resetForm}
              className="text-muted-foreground hover:bg-red-50 hover:text-red-600 hover:border-red-200 border-border px-2.5 sm:px-3 text-xs"
            >
              <RotateCcw size={13} className="mr-1" /> Reset
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Edit / Preview Toggle */}
      <div className="lg:hidden sticky top-[57px] z-40 bg-white/90 backdrop-blur-md border-b px-3 sm:px-4 py-2 flex gap-2 print:hidden">
        <Button
          variant={!showMobilePreview ? 'default' : 'outline'}
          size="sm"
          className={!showMobilePreview ? 'flex-1 text-white gradient-primary' : 'flex-1'}
          onClick={() => setShowMobilePreview(false)}
        >
          <Edit3 size={14} className="mr-1" /> Edit Details
        </Button>
        <Button
          variant={showMobilePreview ? 'default' : 'outline'}
          size="sm"
          className={showMobilePreview ? 'flex-1 text-white gradient-primary' : 'flex-1'}
          onClick={() => setShowMobilePreview(true)}
        >
          <Eye size={14} className="mr-1" /> Live Preview
        </Button>
      </div>

      {/* Main Content */}
      <main>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 pt-5 pb-8">
          {/* Visible SEO Hero Heading */}
          <div className="text-center mb-5 max-w-3xl mx-auto print:hidden">
            <h1 className="text-2xl sm:text-3xl font-bold font-playfair gradient-text leading-snug">
              Free Marriage Biodata Maker Online — PDF, Word &amp; PNG Download
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
              Make a modern Indian marriage biodata in 10 Indian languages (English, हिंदी, मराठी, ગુજરાતી, বাংলা, தமிழ், తెలుగు, ಕನ್ನಡ, ਪੰਜਾਬੀ, മലയാളം) in 2 minutes. 64+ free designs, photo crop &amp; zoom, smart bio writer, privacy mask &amp; zero watermark.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs">
              <span className="text-muted-foreground">Try a sample:</span>
              <button
                type="button"
                onClick={() => loadSample('groom')}
                className="px-3 py-1 rounded-full bg-white border border-purple-200 text-purple-700 font-medium hover:bg-purple-50 transition-colors"
              >
                Load Groom Sample
              </button>
              <button
                type="button"
                onClick={() => loadSample('bride')}
                className="px-3 py-1 rounded-full bg-white border border-pink-200 text-pink-700 font-medium hover:bg-pink-50 transition-colors"
              >
                Load Bride Sample
              </button>
              <Link
                href="/templates"
                className="px-3 py-1 rounded-full bg-purple-50 text-purple-800 font-medium hover:bg-purple-100 transition-colors"
              >
                Browse All 64 Designs →
              </Link>
              <Link
                href="/wedding-invitation-maker"
                className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-semibold hover:bg-amber-100 transition-colors"
              >
                ✨ Wedding &amp; Animated WhatsApp Invites →
              </Link>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Form Panel */}
            <div className={`w-full lg:w-[430px] xl:w-[470px] shrink-0 print:hidden ${showMobilePreview ? 'hidden lg:block' : ''}`}>
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden border-border/60">
                <div className="p-4 sm:p-5 border-b border-border/40 gradient-primary">
                  <h2 className="text-lg font-bold font-playfair text-white">Create Your Marriage Biodata</h2>
                  <p className="text-xs text-white/80 mt-0.5">All fields are optional — blank fields stay hidden automatically.</p>
                </div>

                {/* Multiple Profiles & Draft Backup (.json) Toolbar */}
                <div className="px-3 sm:px-3.5 py-2.5 bg-purple-50/50 border-b border-purple-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                    <select
                      aria-label="Switch saved profile"
                      value={currentProfileId}
                      onChange={(e) => switchProfile(e.target.value)}
                      className="h-7 rounded-md border border-purple-200 bg-white px-2 text-xs font-medium text-gray-800 max-w-[140px]"
                    >
                      {profiles.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={addNewProfile}
                      title="Create another profile (e.g., for sibling)"
                      className="h-7 px-2 rounded-md border border-purple-200 bg-white text-purple-700 hover:bg-purple-50 font-medium inline-flex items-center gap-1"
                    >
                      <Plus size={11} /> New
                    </button>
                    {profiles.length > 1 && (
                      <button
                        type="button"
                        onClick={deleteActiveProfile}
                        title="Delete current profile"
                        className="h-7 w-7 rounded-md border border-red-200 bg-white text-red-500 hover:bg-red-50 inline-flex items-center justify-center"
                      >
                        <Trash2 size={11} />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={exportDraftJson}
                      title="Download portable .json draft backup"
                      className="h-7 px-2 rounded-md border border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:text-purple-700 font-medium inline-flex items-center gap-1"
                    >
                      <FolderDown size={12} /> Save Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => draftImportInputRef.current?.click()}
                      title="Load a previously saved .json draft"
                      className="h-7 px-2 rounded-md border border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:text-purple-700 font-medium inline-flex items-center gap-1"
                    >
                      <FolderUp size={12} /> Load
                    </button>
                    <input
                      ref={draftImportInputRef}
                      type="file"
                      accept=".json,application/json"
                      className="hidden"
                      onChange={handleImportDraftJson}
                    />
                  </div>
                </div>

                {/* Live Biodata Completeness Score Meter */}
                <div className="px-3 sm:px-3.5 py-2.5 bg-white border-b border-purple-100/80 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-gray-800 inline-flex items-center gap-1.5">
                      <CheckCircle2
                        size={13}
                        className={
                          completeness.tone === 'emerald'
                            ? 'text-emerald-600'
                            : completeness.tone === 'purple'
                            ? 'text-purple-600'
                            : 'text-amber-600'
                        }
                      />
                      Biodata Strength: {completeness.score}%
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        completeness.tone === 'emerald'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : completeness.tone === 'purple'
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {completeness.level}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        completeness.tone === 'emerald'
                          ? 'bg-emerald-500'
                          : completeness.tone === 'purple'
                          ? 'gradient-primary'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${Math.max(completeness.score, 4)}%` }}
                    />
                  </div>
                  {completeness.missing.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 pt-0.5">
                      <span className="text-[10px] text-muted-foreground mr-0.5">Missing:</span>
                      {completeness.missing.slice(0, 3).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveTab(item.tab)}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-purple-50/70 text-purple-800 border border-purple-100 hover:bg-purple-100 transition-colors"
                        >
                          + {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <div className="px-2.5 sm:px-3 pt-3">
                    <TabsList className="w-full h-auto grid grid-cols-5 gap-1 bg-secondary/50 p-1">
                      {tabItems.map(({ value, label, icon: Icon }) => (
                        <TabsTrigger
                          key={value}
                          value={value}
                          className="flex flex-col sm:flex-row items-center justify-center min-w-0 py-1.5 px-1 sm:px-2 text-[10px] sm:text-xs gap-0.5 sm:gap-1 data-[state=active]:bg-white data-[state=active]:shadow-sm"
                          style={{ color: activeTab === value ? '#7C3AED' : undefined }}
                        >
                          <Icon size={13} className="shrink-0" />
                          <span className="truncate max-w-full leading-none">{label}</span>
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </div>

                  <div className="p-3.5 sm:p-4 lg:max-h-[calc(100vh-310px)] lg:overflow-y-auto scrollbar-thin">
                    {/* Personal Tab */}
                    <TabsContent value="personal" className="mt-0 space-y-4">
                      <FormField label="Full Name" field="fullName" placeholder="Enter your full name" value={formData.fullName} onChange={updateField} />
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Date of Birth" field="dateOfBirth" placeholder="DD/MM/YYYY" value={formData.dateOfBirth} onChange={updateField} />
                        <FormField label="Time of Birth" field="timeOfBirth" placeholder="e.g., 10:30 AM" value={formData.timeOfBirth} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Place of Birth" field="placeOfBirth" placeholder="e.g., Jaipur" value={formData.placeOfBirth} onChange={updateField} />
                        <FormSelectField label="Gender" field="gender" options={GENDER_OPTIONS} placeholder="Select" value={formData.gender} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Age (Auto)" field="age" placeholder="e.g., 27" value={formData.age} onChange={updateField} />
                        <FormSelectField label="Height" field="height" options={HEIGHT_OPTIONS} placeholder="Select" value={formData.height} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Weight (kg)" field="weight" placeholder="Optional" value={formData.weight} onChange={updateField} />
                        <FormSelectField label="Complexion" field="complexion" options={COMPLEXION_OPTIONS} placeholder="Optional" value={formData.complexion} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormSelectField label="Diet (Optional)" field="diet" options={DIET_OPTIONS} placeholder="Select" value={formData.diet} onChange={updateField} />
                        <FormSelectField label="Blood Group" field="bloodGroup" options={BLOOD_GROUP_OPTIONS} placeholder="Optional" value={formData.bloodGroup} onChange={updateField} />
                      </div>
                      <FormSelectField label="Marital Status" field="maritalStatus" options={MARITAL_STATUS_OPTIONS} placeholder="Select" value={formData.maritalStatus} onChange={updateField} />
                      <Separator className="bg-purple-100" />
                      <FormSelectField label="Religion" field="religion" options={RELIGION_OPTIONS} placeholder="Select religion" value={formData.religion} onChange={updateField} />
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Caste / Community" field="caste" placeholder="e.g., Brahmin, Sunni, Sikh" value={formData.caste} onChange={updateField} />
                        <FormField label="Sub-Caste / Sect" field="subCaste" placeholder="Optional" value={formData.subCaste} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Gotra" field="gotra" placeholder="Optional" value={formData.gotra} onChange={updateField} />
                        <FormField label="Mother Tongue" field="motherTongue" placeholder="e.g., Hindi, Marathi" value={formData.motherTongue} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormSelectField label="Rashi (Optional)" field="rashi" options={RASHI_OPTIONS} placeholder="Select" value={formData.rashi} onChange={updateField} />
                        <FormField label="Nakshatra (Optional)" field="nakshatra" placeholder="e.g., Rohini" value={formData.nakshatra} onChange={updateField} />
                      </div>
                      <FormSelectField label="Manglik (Optional)" field="manglik" options={MANGLIK_OPTIONS} placeholder="Select" value={formData.manglik} onChange={updateField} />
                      <CustomFieldsEditor
                        fields={(formData.customFields || {}).personal || []}
                        onUpdate={(fields) => setFormData((prev) => ({ ...prev, customFields: { ...prev.customFields, personal: fields } }))}
                      />
                    </TabsContent>

                    {/* Career Tab */}
                    <TabsContent value="career" className="mt-0 space-y-4">
                      <CustomFieldsEditor
                        fields={(formData.customFields || {}).career || []}
                        onUpdate={(fields) => setFormData((prev) => ({ ...prev, customFields: { ...prev.customFields, career: fields } }))}
                        showAddAtTop
                      />
                      <FormField label="Highest Education" field="education" placeholder="e.g., B.Tech, MBA, MBBS" value={formData.education} onChange={updateField} />
                      <FormField label="College / University" field="college" placeholder="e.g., IIT Delhi" value={formData.college} onChange={updateField} />
                      <FormField label="Occupation / Designation" field="occupation" placeholder="e.g., Software Engineer" value={formData.occupation} onChange={updateField} />
                      <FormField label="Company / Business Name" field="company" placeholder="e.g., Infosys / Family Business" value={formData.company} onChange={updateField} />
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Annual Income (Opt.)" field="annualIncome" placeholder="e.g., ₹15–18 LPA" value={formData.annualIncome} onChange={updateField} />
                        <FormField label="Work Experience" field="totalEXP" placeholder="e.g., 4 years" value={formData.totalEXP} onChange={updateField} />
                      </div>
                      <FormField label="Work Location" field="workLocation" placeholder="e.g., Bengaluru" value={formData.workLocation} onChange={updateField} />
                      <Separator className="bg-purple-100" />
                      <FormField label="Interests / Hobbies" field="hobbies" placeholder="e.g., Badminton, Reading, Trekking (comma separated)" value={formData.hobbies} onChange={updateField} />
                    </TabsContent>

                    {/* Family Tab */}
                    <TabsContent value="family" className="mt-0 space-y-4">
                      <CustomFieldsEditor
                        fields={(formData.customFields || {}).family || []}
                        onUpdate={(fields) => setFormData((prev) => ({ ...prev, customFields: { ...prev.customFields, family: fields } }))}
                        showAddAtTop
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Father's Name" field="fatherName" placeholder="Full name" value={formData.fatherName} onChange={updateField} />
                        <FormField label="Father's Occupation" field="fatherOccupation" placeholder="e.g., Businessman" value={formData.fatherOccupation} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Mother's Name" field="motherName" placeholder="Full name" value={formData.motherName} onChange={updateField} />
                        <FormField label="Mother's Occupation" field="motherOccupation" placeholder="e.g., Homemaker" value={formData.motherOccupation} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormField label="Brothers" field="brothers" placeholder="e.g., 1 (Married)" value={formData.brothers} onChange={updateField} />
                        <FormField label="Sisters" field="sisters" placeholder="e.g., 1 (Unmarried)" value={formData.sisters} onChange={updateField} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <FormSelectField label="Family Type" field="familyType" options={FAMILY_TYPE_OPTIONS} placeholder="Select" value={formData.familyType} onChange={updateField} />
                        <FormField label="Native Place" field="nativePlace" placeholder="e.g., Jaipur, Rajasthan" value={formData.nativePlace} onChange={updateField} />
                      </div>
                    </TabsContent>

                    {/* About & Contact Tab */}
                    <TabsContent value="about" className="mt-0 space-y-4">
                      {/* Smart 1-Click About Me & Partner Writer */}
                      <BioWriterHelper
                        formData={formData}
                        onSelectAbout={(text) => {
                          updateField('aboutMe', text);
                          toast.success('Updated About Me!');
                        }}
                        onSelectPartner={(text) => {
                          updateField('partnerExpectations', text);
                          toast.success('Updated Partner Preferences!');
                        }}
                      />

                      <FormTextareaField
                        label="About Me"
                        field="aboutMe"
                        placeholder="Write 2–3 warm lines about yourself, your values, and lifestyle..."
                        rows={3}
                        value={formData.aboutMe}
                        onChange={updateField}
                      />
                      <FormTextareaField
                        label="Partner Preferences (Optional)"
                        field="partnerExpectations"
                        placeholder="e.g., Looking for an understanding, well-educated partner with strong family values..."
                        rows={2}
                        value={formData.partnerExpectations}
                        onChange={updateField}
                      />
                      <Separator className="bg-purple-100" />

                      {/* Privacy Mask Toggle */}
                      <div className={`rounded-xl border p-3 transition-colors ${privacyMode ? 'bg-amber-50 border-amber-300' : 'bg-purple-50/40 border-purple-100'}`}>
                        <label className="flex items-start justify-between gap-3 cursor-pointer">
                          <div>
                            <p className="text-xs font-semibold text-gray-900 flex items-center gap-1.5">
                              {privacyMode ? <Shield size={13} className="text-amber-700" /> : <ShieldOff size={13} className="text-purple-600" />}
                              Privacy Mask Mode (WhatsApp Group Safe)
                            </p>
                            <p className="text-[11px] text-muted-foreground mt-0.5">
                              Hides phone, email &amp; address on the PDF/Word/PNG and shows &ldquo;Available on request&rdquo; without deleting your saved details.
                            </p>
                          </div>
                          <input
                            type="checkbox"
                            checked={privacyMode}
                            onChange={(e) => setPrivacyMode(e.target.checked)}
                            className="mt-0.5 h-4 w-4 rounded border-purple-300 text-purple-600 focus:ring-purple-500 shrink-0"
                          />
                        </label>
                      </div>

                      <CustomFieldsEditor
                        fields={(formData.customFields || {}).contact || []}
                        onUpdate={(fields) => setFormData((prev) => ({ ...prev, customFields: { ...prev.customFields, contact: fields } }))}
                        showAddAtTop
                      />
                      <p className="text-sm font-semibold text-purple-700">Contact Information</p>
                      <FormField label="Contact Number" field="contactNumber" placeholder="e.g., +91 98765 43210 (Parents)" value={formData.contactNumber} onChange={updateField} />
                      <FormField label="Email Address" field="email" placeholder="e.g., family@email.com" type="email" value={formData.email} onChange={updateField} />
                      <FormTextareaField
                        label="Address / City"
                        field="address"
                        placeholder="Area & city (e.g., Indiranagar, Bengaluru)"
                        rows={2}
                        value={formData.address}
                        onChange={updateField}
                      />
                    </TabsContent>

                    {/* Photos Tab */}
                    <TabsContent value="photos" className="mt-0 space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <Label className="text-sm font-medium">Photos ({(formData.photos || []).length}/4)</Label>
                          {(formData.photos || []).length < 4 && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs rounded-full border-purple-200 !text-purple-700 hover:!bg-purple-50 hover:!text-purple-900 px-3 sm:px-4"
                              onClick={() => fileInputRef.current?.click()}
                            >
                              <Plus size={12} className="mr-1" /> Add &amp; Crop Photo
                            </Button>
                          )}
                        </div>

                        <p className="text-xs text-muted-foreground">
                          Upload up to 4 photos with built-in crop, zoom &amp; rotate. All photos appear cleanly on your dedicated Page 2 Photo Gallery — 100% browser-private.
                        </p>

                        {/* Photo Grid */}
                        <div className="grid grid-cols-2 gap-3">
                          {(formData.photos || []).map((photo, i) => (
                            <div key={i} className="relative group rounded-lg overflow-hidden border border-border" style={{ aspectRatio: '3/4' }}>
                              <img src={photo} alt={`Biodata photo ${i + 1}`} className="w-full h-full object-contain bg-gray-50" />
                              {/* Always accessible on touchscreens, hover overlay on desktop */}
                              <div className="absolute top-1.5 right-1.5 sm:inset-0 sm:bg-black/0 sm:group-hover:bg-black/40 transition-all flex items-center justify-center gap-1.5 sm:opacity-0 sm:group-hover:opacity-100">
                                <button
                                  type="button"
                                  title="Crop / zoom photo"
                                  aria-label="Crop photo"
                                  onClick={() => setCropState({ src: photo, replaceIndex: i })}
                                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 text-purple-700 flex items-center justify-center shadow-md hover:bg-purple-50"
                                >
                                  <Crop size={13} />
                                </button>
                                <button
                                  type="button"
                                  title="Remove photo"
                                  aria-label="Remove photo"
                                  onClick={() => removePhoto(i)}
                                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 text-red-500 flex items-center justify-center shadow-md hover:bg-red-50"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                              <div className="absolute bottom-0 left-0 right-0 bg-black/55 text-white text-[10px] text-center py-1">
                                Photo {i + 1}
                              </div>
                            </div>
                          ))}

                          {(formData.photos || []).length < 4 && (
                            <div
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
                              className="rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer hover:opacity-75 transition-opacity border-purple-300 bg-purple-50/50 p-2 text-center"
                              style={{ aspectRatio: '3/4' }}
                              onClick={() => fileInputRef.current?.click()}
                            >
                              <ImagePlus size={26} className="text-purple-400" />
                              <span className="text-xs mt-1 text-purple-600 font-medium">Add &amp; Crop Photo</span>
                            </div>
                          )}
                        </div>

                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handlePhotoUpload}
                        />
                      </div>
                    </TabsContent>
                  </div>
                </Tabs>

                {/* Desktop & Mobile Export Buttons (PDF, Word .docx, PNG, Print, Share) */}
                <div className="p-3.5 sm:p-4 border-t border-border/40 space-y-2 bg-muted/30">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      className="font-semibold h-11 text-white gradient-primary hover:opacity-90 transition-opacity text-xs sm:text-sm px-2 sm:px-4"
                      onClick={downloadPDF}
                      disabled={isExporting}
                    >
                      <Download size={15} className="mr-1 sm:mr-1.5 shrink-0" />
                      <span className="truncate">{isExporting ? 'Working...' : 'Download PDF'}</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="font-semibold h-11 border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800 text-xs sm:text-sm px-2 sm:px-4"
                      onClick={downloadDOCX}
                      disabled={isExporting}
                    >
                      <FileType2 size={15} className="mr-1 sm:mr-1.5 shrink-0" />
                      <span className="truncate">Word (.docx)</span>
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
                    <Button variant="outline" size="sm" onClick={downloadImage} disabled={isExporting} className="text-xs px-2">
                      <ImageIcon size={13} className="mr-1 shrink-0" /> PNG
                    </Button>
                    <Button variant="outline" size="sm" onClick={handlePrint} className="text-xs px-2">
                      <Printer size={13} className="mr-1 shrink-0" /> Print
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={copyWhatsAppBiodata}
                      className={`text-xs px-2 ${copiedWaText ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'text-purple-700 hover:text-purple-800 border-purple-200'}`}
                    >
                      {copiedWaText ? <Check size={13} className="mr-1 shrink-0" /> : <Copy size={13} className="mr-1 shrink-0" />}
                      <span className="truncate">{copiedWaText ? 'Copied!' : 'WA Text'}</span>
                    </Button>
                    <Button variant="outline" size="sm" onClick={shareWhatsApp} className="text-xs text-green-700 hover:text-green-800 border-green-200 px-2">
                      <Share2 size={13} className="mr-1 shrink-0" /> WhatsApp
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Panel */}
            <div className={`flex-1 w-full min-w-0 ${showMobilePreview ? '' : 'hidden lg:block'}`}>
              <div className="lg:sticky lg:top-[70px]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 print:hidden">
                  <h2 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                    <Eye size={14} /> Live A4 Preview
                  </h2>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setPrivacyMode((p) => !p)}
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors ${
                        privacyMode
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <Shield size={11} />
                      {privacyMode ? 'Contact Hidden' : 'Mask Contact'}
                    </button>
                    <Badge variant="secondary" className="text-[10px] bg-purple-50 text-purple-700 border-purple-200">
                      <Sparkles size={10} className="mr-1" /> PDF · Word · PNG
                    </Badge>
                  </div>
                </div>

                {/* Customization Bar */}
                <div className="mb-3 bg-white/85 rounded-xl border border-border/60 p-2.5 sm:p-3 space-y-2.5 print:hidden">
                  {/* Row 1: Language + Template */}
                  <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
                        <Globe size={11} /> Language
                      </span>
                      <div className="flex flex-wrap justify-center gap-1">
                        {LANGUAGE_OPTIONS.map((lang) => (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => setSelectedLanguage(lang.id)}
                            className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${selectedLanguage === lang.id ? 'bg-purple-600 text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-600 hover:border-purple-300'}`}
                          >
                            {lang.native}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-medium text-muted-foreground">Template</span>
                      <div className="flex flex-wrap justify-center gap-1">
                        {TEMPLATE_OPTIONS.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setSelectedTemplate(t.id)}
                            title={t.desc}
                            className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${selectedTemplate === t.id ? 'bg-purple-600 text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-600 hover:border-purple-300'}`}
                          >
                            {t.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Color Theme + Text Fit + Divider */}
                  <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 border-t border-gray-100">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-medium text-muted-foreground">Color Theme</span>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {Object.entries(BIODATA_THEMES).map(([key, t]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setSelectedTheme(key)}
                            title={t.name}
                            aria-label={t.name}
                            className={`w-6 h-6 rounded-full border-2 transition-all ${selectedTheme === key ? 'border-purple-600 scale-110 shadow-md ring-2 ring-purple-200' : 'border-gray-200 hover:scale-105'}`}
                            style={{ background: t.preview }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-medium text-muted-foreground">Text Fit</span>
                      <div className="flex gap-1">
                        {FONT_DENSITY_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setFontDensity(opt.id)}
                            className={`px-2 py-0.5 rounded text-[11px] font-medium border ${fontDensity === opt.id ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-600 border-gray-200 hover:border-purple-300'}`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-medium text-muted-foreground">Divider</span>
                      <div className="flex gap-1">
                        {DIVIDER_ICONS.map((icon) => (
                          <button
                            key={icon.id}
                            type="button"
                            onClick={() => setSelectedIcon(icon.id)}
                            title={icon.label}
                            className={`w-6 h-6 rounded border flex items-center justify-center text-xs ${selectedIcon === icon.id ? 'border-purple-600 bg-purple-50 text-purple-700 font-bold' : 'border-gray-200 bg-white text-gray-600'}`}
                          >
                            {icon.symbol || '—'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Community Header + Section Order */}
                  <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 border-t border-gray-100">
                    <div className="flex flex-col items-center gap-1">
                      <label htmlFor="header-blessing-select" className="text-[11px] font-medium text-muted-foreground">
                        Community Header
                      </label>
                      <select
                        id="header-blessing-select"
                        value={selectedHeader}
                        onChange={(e) => setSelectedHeader(e.target.value)}
                        className="h-7 rounded-md border border-purple-200 bg-white px-2.5 text-xs font-medium text-gray-800 focus:border-purple-400 focus:outline-none max-w-full"
                      >
                        {HEADER_INVOCATIONS.map((h) => (
                          <option key={h.id} value={h.id}>
                            {h.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-medium text-muted-foreground">Section Order</span>
                      <div className="flex flex-wrap justify-center gap-1">
                        {sectionOrder.map((sec, idx) => (
                          <div
                            key={sec}
                            className="inline-flex items-center rounded border border-purple-200 bg-white text-[11px] text-gray-700 overflow-hidden"
                          >
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveSection(idx, -1)}
                              aria-label={`Move ${SECTION_LABELS[sec]} earlier`}
                              className="px-1 py-0.5 hover:bg-purple-50 disabled:opacity-30"
                            >
                              <ChevronLeft size={11} />
                            </button>
                            <span className="px-1 font-medium">{SECTION_LABELS[sec]}</span>
                            <button
                              type="button"
                              disabled={idx === sectionOrder.length - 1}
                              onClick={() => moveSection(idx, 1)}
                              aria-label={`Move ${SECTION_LABELS[sec]} later`}
                              className="px-1 py-0.5 hover:bg-purple-50 disabled:opacity-30"
                            >
                              <ChevronRight size={11} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Printable Preview Container */}
                <div className="rounded-xl p-2 sm:p-4 border border-border/40 bg-slate-50/80 print:border-0 print:p-0 print:bg-white">
                  <div
                    id="biodata-preview"
                    ref={previewScrollRef}
                    className="lg:max-h-[calc(100vh-150px)] lg:overflow-auto rounded-lg space-y-4 print:overflow-visible"
                  >
                    <div className="print-page">
                      <p className="text-[10px] text-muted-foreground mb-1 font-medium print:hidden">
                        Page 1 — Information
                      </p>
                      <ScaledPreview visibleTrigger={showMobilePreview}>
                        <TemplateComponent
                          formData={formData}
                          theme={currentTheme}
                          dividerSymbol={currentDividerSymbol}
                          headerText={currentHeaderText}
                          language={selectedLanguage}
                          showPhotoOnPage1={showPhotoOnPage1}
                          photoShape={photoShape}
                          privacyMode={privacyMode}
                          fontScale={currentFontScale}
                          sectionOrder={sectionOrder}
                        />
                      </ScaledPreview>
                    </div>

                    {(formData.photos || []).length > 0 && (
                      <div className="print-page">
                        <p className="text-[10px] text-muted-foreground mb-1 font-medium print:hidden">
                          Page 2 — Photo Gallery
                        </p>
                        <ScaledPreview visibleTrigger={showMobilePreview}>
                          <BiodataPage2 formData={formData} theme={currentTheme} />
                        </ScaledPreview>
                      </div>
                    )}
                  </div>
                </div>

                {/* Mobile Preview Export Buttons */}
                {showMobilePreview && (
                  <div className="lg:hidden mt-4 space-y-2 print:hidden">
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        className="font-semibold h-11 text-white gradient-primary hover:opacity-90"
                        onClick={downloadPDF}
                        disabled={isExporting}
                      >
                        <Download size={15} className="mr-1.5" />
                        {isExporting ? 'Working...' : 'PDF'}
                      </Button>
                      <Button
                        variant="outline"
                        className="font-semibold h-11 border-blue-200 text-blue-700"
                        onClick={downloadDOCX}
                        disabled={isExporting}
                      >
                        <FileType2 size={15} className="mr-1.5" /> Word (.docx)
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" onClick={downloadImage} disabled={isExporting}>
                        <ImageIcon size={14} className="mr-1" /> PNG
                      </Button>
                      <Button variant="outline" size="sm" onClick={handlePrint}>
                        <Printer size={14} className="mr-1" /> Print
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={copiedWaText ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'text-purple-700 border-purple-200'}
                        onClick={copyWhatsAppBiodata}
                      >
                        {copiedWaText ? <Check size={14} className="mr-1" /> : <Copy size={14} className="mr-1" />}
                        {copiedWaText ? 'Copied!' : 'Copy WA Text'}
                      </Button>
                      <Button variant="outline" size="sm" className="text-green-700 border-green-200" onClick={shareWhatsApp}>
                        <Share2 size={14} className="mr-1" /> WhatsApp
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Server-rendered informational SEO content inside main, before footer */}
        <div className="print:hidden">{children}</div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 px-4 bg-white/85 print:hidden">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <Link href="/templates" className="hover:text-purple-700 hover:underline">
              Biodata Templates
            </Link>
            <Link href="/wedding-invitation-maker" className="font-semibold text-purple-700 hover:underline">
              Wedding &amp; WhatsApp Invites
            </Link>
            <Link href="/vivah-muhurat-2027" className="hover:text-purple-700 hover:underline">
              Vivah Muhurat 2027
            </Link>
            <Link href="/wedding-invitation-wording" className="hover:text-purple-700 hover:underline">
              Wedding Card Wording
            </Link>
            <Link href="/marriage-biodata-about-me-examples" className="hover:text-purple-700 hover:underline">
              About Me Examples
            </Link>
            <Link href="/indian-wedding-rituals" className="hover:text-purple-700 hover:underline">
              Indian Wedding Rituals by State
            </Link>
            <Link href="/how-to-create-marriage-biodata" className="hover:text-purple-700 hover:underline">
              How to Create Marriage Biodata
            </Link>
            <Link href="/biodata-kaise-banaye" className="hover:text-purple-700 hover:underline">
              Biodata Kaise Banaye (Hindi)
            </Link>
            <Link href="/marriage-biodata-samples" className="hover:text-purple-700 hover:underline">
              Biodata Samples
            </Link>
            <Link href="/marriage-biodata-format" className="hover:text-purple-700 hover:underline">
              Biodata Formats
            </Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">
              Privacy Policy
            </Link>
          </div>
          <a
            href="https://forms.gle/FqdEvsViAW3dT5nT6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-purple-700 bg-purple-50 border border-purple-200 rounded-full hover:bg-purple-100 transition-colors"
          >
            <Edit3 size={14} />
            Feedback &amp; Feature Request
          </a>
          <p className="text-xs text-muted-foreground text-center">
            Made with &#10084; | FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Indian Marriage Biodata Maker Online
          </p>
        </div>
      </footer>
    </div>
  );
}
