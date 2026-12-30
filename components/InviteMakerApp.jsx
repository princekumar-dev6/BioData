'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import {
  Sparkles, Download, Image as ImageIcon, Film, Share2,
  FileText, Calendar, Palette, Heart, Plus, X, ImagePlus,
  Trash2, Crop, Eye, Edit3, RotateCcw, QrCode, MapPin,
  Volume2, VolumeX, Music
} from 'lucide-react';
import {
  INVITE_EVENTS,
  INVITE_THEMES,
  INVITE_TEMPLATE_OPTIONS,
  INVITE_ANIMATION_OPTIONS,
  INVITE_MUSIC_OPTIONS,
  INVITE_LANGUAGES,
} from '@/lib/invite-config';
import InviteCardCanvas from '@/components/InviteCardTemplates';
import PhotoCropModal from '@/components/PhotoCropModal';

const STORAGE_KEY = 'weddingInviteDraft_v1';

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = (e) => resolve(e.target.result);
    reader.readAsDataURL(file);
  });

const ResponsiveInviteScaler = ({ children, visibleTrigger }) => {
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0 && w < 405) {
        setScale(Math.max(w / 405, 0.5));
      } else if (w >= 405) {
        setScale(1);
      }
    };
    update();
    const raf = requestAnimationFrame(update);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
      };
    }
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', update);
    };
  }, [visibleTrigger]);

  return (
    <div ref={wrapRef} className="w-full flex justify-center">
      <div
        style={{
          width: `${Math.ceil(405 * scale)}px`,
          height: `${Math.ceil(720 * scale)}px`,
          overflow: 'hidden',
          position: 'relative',
          borderRadius: '14px',
          boxShadow: '0 14px 40px rgba(0,0,0,0.14)',
        }}
      >
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: '405px',
            height: '720px',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default function InviteMakerApp({ initialEvent = 'wedding', children }) {
  const defaultEventObj = INVITE_EVENTS.find((e) => e.id === initialEvent) || INVITE_EVENTS[0];

  const [eventId, setEventId] = useState(defaultEventObj.id);
  const [data, setData] = useState(defaultEventObj.sample);
  const [selectedTemplate, setSelectedTemplate] = useState(defaultEventObj.defaultTemplate);
  const [selectedTheme, setSelectedTheme] = useState(defaultEventObj.defaultTheme);
  const [selectedAnimation, setSelectedAnimation] = useState(defaultEventObj.defaultAnimation);
  const [selectedMusic, setSelectedMusic] = useState('shehnai');
  const [isPreviewingMusic, setIsPreviewingMusic] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [couplePhoto, setCouplePhoto] = useState('');
  const [venueQrDataUrl, setVenueQrDataUrl] = useState('');
  const [cropSrc, setCropSrc] = useState(null);
  const [activeTab, setActiveTab] = useState('couple');
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const photoInputRef = useRef(null);
  const hasMountedRef = useRef(false);
  const musicPreviewRef = useRef(null);

  const currentTheme = INVITE_THEMES[selectedTheme] || INVITE_THEMES.royalMaroon;

  // Stop any live speaker audio preview on unmount
  useEffect(() => {
    return () => {
      musicPreviewRef.current?.stop();
      musicPreviewRef.current = null;
    };
  }, []);

  // Generate crisp theme-tinted Google Maps Venue QR Code whenever URL or theme changes
  useEffect(() => {
    const rawUrl = (data.venueMapUrl || '').trim();
    if (!rawUrl) {
      setVenueQrDataUrl('');
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const QRCode = (await import('qrcode')).default;
        const dataUrl = await QRCode.toDataURL(rawUrl, {
          width: 180,
          margin: 1,
          errorCorrectionLevel: 'M',
          color: {
            dark: currentTheme.isDark ? '#1E1B4B' : (currentTheme.primary || '#581C87'),
            light: '#FFFFFF',
          },
        });
        if (!cancelled) setVenueQrDataUrl(dataUrl);
      } catch {
        if (!cancelled) setVenueQrDataUrl('');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [data.venueMapUrl, currentTheme.primary, currentTheme.isDark]);

  // Load saved draft or URL query preset on mount
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qEvent = params.get('event');
      const qTemplate = params.get('template');
      const qTheme = params.get('theme');
      const qLang = params.get('lang');
      const qMusic = params.get('music');
      const qDate = params.get('date');
      const qTime = params.get('time');
      const qBlessing = params.get('blessing');
      const qMessage = params.get('message');

      if (qEvent || qDate || qMessage || qBlessing || qLang) {
        const found = INVITE_EVENTS.find((e) => e.id === qEvent) || defaultEventObj;
        setEventId(found.id);
        setData({
          ...found.sample,
          ...(qDate ? { eventDate: qDate } : {}),
          ...(qTime ? { eventTime: qTime } : {}),
          ...(qBlessing ? { blessing: qBlessing } : {}),
          ...(qMessage ? { subtitle: qMessage } : {}),
        });
        setSelectedTemplate(qTemplate && INVITE_TEMPLATE_OPTIONS.some((t) => t.id === qTemplate) ? qTemplate : found.defaultTemplate);
        setSelectedTheme(qTheme && INVITE_THEMES[qTheme] ? qTheme : found.defaultTheme);
        setSelectedAnimation(found.defaultAnimation);
        if (qLang && INVITE_LANGUAGES.some((l) => l.id === qLang)) setSelectedLanguage(qLang);
        if (qMusic && INVITE_MUSIC_OPTIONS.some((m) => m.id === qMusic)) setSelectedMusic(qMusic);
        return;
      }

      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.data) setData(parsed.data);
        if (parsed.eventId) setEventId(parsed.eventId);
        if (parsed.selectedTemplate) setSelectedTemplate(parsed.selectedTemplate);
        if (parsed.selectedTheme && INVITE_THEMES[parsed.selectedTheme]) setSelectedTheme(parsed.selectedTheme);
        if (parsed.selectedAnimation) setSelectedAnimation(parsed.selectedAnimation);
        if (parsed.selectedMusic && INVITE_MUSIC_OPTIONS.some((m) => m.id === parsed.selectedMusic)) {
          setSelectedMusic(parsed.selectedMusic);
        }
        if (parsed.selectedLanguage && INVITE_LANGUAGES.some((l) => l.id === parsed.selectedLanguage)) {
          setSelectedLanguage(parsed.selectedLanguage);
        }
        if (parsed.couplePhoto) setCouplePhoto(parsed.couplePhoto);
      }
    } catch {
      // ignore
    }
  }, []);

  // Auto-save draft
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            eventId,
            data,
            selectedTemplate,
            selectedTheme,
            selectedAnimation,
            selectedMusic,
            selectedLanguage,
            couplePhoto,
          })
        );
      } catch {
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              eventId,
              data,
              selectedTemplate,
              selectedTheme,
              selectedAnimation,
              selectedMusic,
              selectedLanguage,
              couplePhoto: '',
            })
          );
        } catch {
          // ignore
        }
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [eventId, data, selectedTemplate, selectedTheme, selectedAnimation, selectedMusic, selectedLanguage, couplePhoto]);

  const updateField = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const autoBuildMapsLink = () => {
    const query = [data.venueName, data.venueAddress].filter(Boolean).join(', ').trim();
    if (!query) {
      toast.error('Enter Venue Name or Address first to build a Google Maps QR');
      return;
    }
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    updateField('venueMapUrl', mapsUrl);
    toast.success('Scannable Google Maps QR Code added to your invitation card!');
  };

  const stopMusicPreview = () => {
    musicPreviewRef.current?.stop();
    musicPreviewRef.current = null;
    setIsPreviewingMusic(false);
  };

  const toggleMusicPreview = async (trackId = selectedMusic) => {
    if (isPreviewingMusic && trackId === selectedMusic) {
      stopMusicPreview();
      return;
    }
    stopMusicPreview();
    if (!trackId || trackId === 'none') return;
    try {
      const { previewWeddingMusic } = await import('@/lib/wedding-audio-synth');
      setIsPreviewingMusic(true);
      const handle = await previewWeddingMusic(trackId, 5.8, () => {
        musicPreviewRef.current = null;
        setIsPreviewingMusic(false);
      });
      if (!handle) {
        setIsPreviewingMusic(false);
        toast.error('Audio preview is not supported in this browser');
        return;
      }
      musicPreviewRef.current = handle;
    } catch {
      setIsPreviewingMusic(false);
      toast.error('Could not play music preview');
    }
  };

  // Switch ceremony type smoothly while preserving user's Bride/Groom/RSVP if already customized
  const handleSelectEvent = (newEventId) => {
    const preset = INVITE_EVENTS.find((e) => e.id === newEventId);
    if (!preset) return;

    const isDefaultCouple = INVITE_EVENTS.some(
      (e) => e.sample.brideName === data.brideName && e.sample.groomName === data.groomName
    );

    setEventId(preset.id);
    setSelectedTheme(preset.defaultTheme);
    setSelectedTemplate(preset.defaultTemplate);
    setSelectedAnimation(preset.defaultAnimation);
    setData({
      ...preset.sample,
      brideName: isDefaultCouple ? preset.sample.brideName : data.brideName,
      groomName: isDefaultCouple ? preset.sample.groomName : data.groomName,
      rsvpName: isDefaultCouple ? preset.sample.rsvpName : data.rsvpName,
      rsvpPhone: isDefaultCouple ? preset.sample.rsvpPhone : data.rsvpPhone,
      ...(data.venueMapUrl ? { venueMapUrl: data.venueMapUrl } : {}),
    });
    setReplayKey((k) => k + 1);
    toast.success(`Switched to ${preset.name} invite template!`);
  };

  const addScheduleItem = () => {
    const list = data.schedule || [];
    if (list.length >= 4) {
      toast.error('Maximum 4 schedule items fit cleanly on a card');
      return;
    }
    setData((prev) => ({ ...prev, schedule: [...(prev.schedule || []), { title: '', time: '' }] }));
  };

  const updateScheduleItem = (idx, key, val) => {
    setData((prev) => {
      const next = [...(prev.schedule || [])];
      next[idx] = { ...next[idx], [key]: val };
      return { ...prev, schedule: next };
    });
  };

  const removeScheduleItem = (idx) => {
    setData((prev) => ({
      ...prev,
      schedule: (prev.schedule || []).filter((_, i) => i !== idx),
    }));
  };

  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      toast.error('Image should be less than 15MB');
      e.target.value = '';
      return;
    }
    try {
      const src = await readFileAsDataUrl(file);
      setCropSrc(src);
    } catch {
      toast.error('Could not read photo');
    }
    e.target.value = '';
  };

  // Capture clean full-opacity card without transform scaling or restarted CSS animations
  const captureInviteCanvas = async (scale = 2.666) => {
    const html2canvas = (await import('html2canvas')).default;
    const node = document.getElementById('invite-card-canvas');
    if (!node) throw new Error('Card preview not found');

    const clone = node.cloneNode(true);
    clone.style.position = 'fixed';
    clone.style.left = '0';
    clone.style.top = '0';
    clone.style.zIndex = '-9999';
    clone.style.pointerEvents = 'none';

    // Ensure cloned content never restarts CSS fade-in at opacity 0 during html2canvas capture
    clone.querySelectorAll('.invite-fade-up').forEach((el) => {
      el.classList.remove('invite-fade-up');
      el.style.animation = 'none';
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    // Strip CSS particle overlays so exported PNG/PDF and video base frames stay crisp
    clone.querySelectorAll('.invite-particle-fall').forEach((el) => {
      el.style.display = 'none';
    });

    document.body.appendChild(clone);

    try {
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return await html2canvas(clone, {
        scale,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: currentTheme.bg,
        width: 405,
        height: 720,
      });
    } finally {
      if (clone.parentNode) clone.parentNode.removeChild(clone);
    }
  };

  const safeFileSlug = () =>
    `${(data.brideName || 'Bride').trim()}_${(data.groomName || 'Groom').trim()}_${eventId}`.replace(/\s+/g, '_');

  // Export 1: HD PNG (1080x1920 WhatsApp Status / Forward Ready)
  const downloadPNG = async () => {
    setIsExporting(true);
    toast.loading('Generating HD 1080×1920 WhatsApp Invite...');
    try {
      const canvas = await captureInviteCanvas(1080 / 405);
      const link = document.createElement('a');
      link.download = `${safeFileSlug()}_Invite.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast.dismiss();
      toast.success('HD WhatsApp Invite PNG downloaded!');
    } catch (err) {
      console.error(err);
      toast.dismiss();
      toast.error('Failed to generate PNG');
    } finally {
      setIsExporting(false);
    }
  };

  // Export 2: Animated 6-Second Vertical WhatsApp Video Invite (.mp4 / .webm)
  const downloadAnimatedVideo = async () => {
    stopMusicPreview();
    setIsExporting(true);
    setVideoProgress(5);
    toast.loading(
      selectedMusic !== 'none'
        ? 'Recording 6-second Animated Invite Video with wedding music...'
        : 'Creating 6-second Animated WhatsApp Video Invite...'
    );
    try {
      const baseCanvas = await captureInviteCanvas(720 / 405);
      const { recordAnimatedInviteVideo } = await import('@/lib/export-animated-invite');
      const { blob, ext, hasAudio } = await recordAnimatedInviteVideo({
        baseCanvas,
        theme: currentTheme,
        animation: selectedAnimation === 'none' ? 'sparkles' : selectedAnimation,
        musicTrack: selectedMusic,
        durationMs: 6000,
        onProgress: (p) => setVideoProgress(p),
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${safeFileSlug()}_Animated_Invite.${ext}`;
      link.click();
      URL.revokeObjectURL(url);

      toast.dismiss();
      toast.success(
        hasAudio
          ? `Animated Invite Video (.${ext}) with wedding music downloaded! Ready for WhatsApp.`
          : `Animated Invite Video (.${ext}) downloaded! Ready for WhatsApp & Status.`
      );
    } catch (err) {
      console.error(err);
      toast.dismiss();
      toast.error(err?.message || 'Video export unavailable in this browser — try HD PNG or PDF.');
    } finally {
      setIsExporting(false);
      setVideoProgress(0);
    }
  };

  // Export 3: Print-Ready Vertical PDF
  const downloadPDF = async () => {
    setIsExporting(true);
    toast.loading('Generating Invitation PDF...');
    try {
      const canvas = await captureInviteCanvas(2.5);
      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [108, 192] });
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, 108, 192);
      pdf.save(`${safeFileSlug()}_Invite.pdf`);
      toast.dismiss();
      toast.success('Invitation PDF downloaded!');
    } catch (err) {
      console.error(err);
      toast.dismiss();
      toast.error('Failed to generate PDF');
    } finally {
      setIsExporting(false);
    }
  };

  // Share formatted text invite on WhatsApp
  const shareWhatsApp = () => {
    const lines = [
      data.blessing || '',
      `✨ *${data.eventTitle || 'Wedding Invitation'}* ✨`,
      '',
      `*${data.brideName || 'Bride'} ${data.connector || '&'} ${data.groomName || 'Groom'}*`,
      data.hostLine ? `\n${data.hostLine}` : '',
      data.eventDate ? `\n📅 *Date:* ${data.eventDate}` : '',
      data.eventTime ? `⏰ *Time:* ${data.eventTime}` : '',
      data.venueName ? `📍 *Venue:* ${data.venueName}${data.venueAddress ? `, ${data.venueAddress}` : ''}` : '',
      data.venueMapUrl ? `🗺️ *Google Maps:* ${data.venueMapUrl}` : '',
      data.dressCode ? `👗 *Dress Code:* ${data.dressCode}` : '',
      data.rsvpName ? `\n💐 Warm Regards: ${data.rsvpName}${data.rsvpPhone ? ` (${data.rsvpPhone})` : ''}` : '',
      `\nMade free on https://www.freeshaadibiodata.in/wedding-invitation-maker`,
    ].filter(Boolean);
    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  };

  const resetToPreset = () => {
    stopMusicPreview();
    const preset = INVITE_EVENTS.find((e) => e.id === eventId) || INVITE_EVENTS[0];
    setData(preset.sample);
    setCouplePhoto('');
    toast.success(`Reset to ${preset.name} sample`);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Toaster richColors position="top-center" />

      {cropSrc && (
        <PhotoCropModal
          imageSrc={cropSrc}
          photoShape="rounded"
          onCancel={() => setCropSrc(null)}
          onConfirm={(cropped) => {
            setCouplePhoto(cropped);
            setCropSrc(null);
            toast.success('Couple photo added to invitation card!');
          }}
        />
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <FileText size={17} className="text-white" />
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden xs:block sm:block text-[10px] text-muted-foreground leading-tight truncate">Wedding Cards &amp; Biodata Studio</p>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-purple-700 transition-colors">
              Biodata Maker
            </Link>
            <Link href="/wedding-invitation-maker" className="text-purple-700 font-semibold">
              Wedding Invites
            </Link>
            <Link href="/indian-wedding-rituals" className="hover:text-purple-700 transition-colors">
              State Rituals
            </Link>
            <Link href="/templates" className="hover:text-purple-700 transition-colors">
              Biodata Templates
            </Link>
            <Link href="/how-to-create-marriage-biodata" className="hover:text-purple-700 transition-colors">
              Guides
            </Link>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/"
              className="md:hidden inline-flex items-center px-2.5 py-1.5 rounded-md text-xs font-semibold bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100 transition-colors whitespace-nowrap"
            >
              Biodata
            </Link>
            <Button variant="outline" size="sm" onClick={resetToPreset} className="text-xs text-muted-foreground px-2.5 sm:px-3">
              <RotateCcw size={13} className="mr-1" /> Sample
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Edit / Preview Toggle */}
      <div className="lg:hidden sticky top-[57px] z-40 bg-white/90 backdrop-blur-md border-b px-3 sm:px-4 py-2 flex gap-2">
        <Button
          variant={!showMobilePreview ? 'default' : 'outline'}
          size="sm"
          className={!showMobilePreview ? 'flex-1 text-white gradient-primary' : 'flex-1'}
          onClick={() => setShowMobilePreview(false)}
        >
          <Edit3 size={14} className="mr-1" /> Edit Card
        </Button>
        <Button
          variant={showMobilePreview ? 'default' : 'outline'}
          size="sm"
          className={showMobilePreview ? 'flex-1 text-white gradient-primary' : 'flex-1'}
          onClick={() => setShowMobilePreview(true)}
        >
          <Eye size={14} className="mr-1" /> Animated Preview
        </Button>
      </div>

      <main>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 pt-5 pb-10">
          {/* Visible SEO Hero */}
          <div className="text-center max-w-3xl mx-auto mb-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800 mb-2">
              <Sparkles size={12} /> 10 Indian Languages · Venue Maps QR · Wedding Music · Zero Watermark
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold font-playfair gradient-text leading-snug">
              Free Indian Wedding, Save-the-Date, Roka, Haldi &amp; Mehendi Card Maker
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
              Design stunning vertical 9:16 digital invites and <strong>Animated WhatsApp Video Invites with Wedding Music &amp; Scannable Google Maps QR</strong> in 10 Indian languages. Download HD PNG, Print PDF, or Video free — no login, no watermark.
            </p>
          </div>

          {/* Ceremony Selector Bar */}
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-5 sm:mb-6">
            {INVITE_EVENTS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => handleSelectEvent(ev.id)}
                className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                  eventId === ev.id
                    ? 'text-white gradient-primary shadow-md sm:scale-[1.02]'
                    : 'bg-white border border-purple-200 text-gray-700 hover:bg-purple-50'
                }`}
              >
                <span>{ev.name}</span>
                <span
                  className={`hidden sm:inline text-[10px] px-1.5 py-0.5 rounded-full ${
                    eventId === ev.id ? 'bg-white/20 text-white' : 'bg-purple-50 text-purple-700'
                  }`}
                >
                  {ev.badge}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Left Editor Panel */}
            <div className={`w-full lg:w-[460px] xl:w-[500px] shrink-0 ${showMobilePreview ? 'hidden lg:block' : ''}`}>
              <div className="bg-white rounded-xl shadow-sm border border-border/60 overflow-hidden">
                <div className="p-4 border-b gradient-primary text-white">
                  <h2 className="text-lg font-bold font-playfair">Customize Your Invitation Card</h2>
                  <p className="text-xs text-white/80 mt-0.5">Live animated WhatsApp card updates as you type.</p>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <div className="px-3 pt-3">
                    <TabsList className="w-full h-auto bg-secondary/50 p-1 grid grid-cols-3 gap-1">
                      <TabsTrigger value="couple" className="text-[11px] sm:text-xs gap-1 px-1.5 sm:px-3 py-2 data-[state=active]:bg-white whitespace-nowrap">
                        <Heart size={13} className="shrink-0" /> Couple
                      </TabsTrigger>
                      <TabsTrigger value="details" className="text-[11px] sm:text-xs gap-1 px-1.5 sm:px-3 py-2 data-[state=active]:bg-white whitespace-nowrap">
                        <Calendar size={13} className="shrink-0" /> Date &amp; Venue
                      </TabsTrigger>
                      <TabsTrigger value="style" className="text-[11px] sm:text-xs gap-1 px-1.5 sm:px-3 py-2 data-[state=active]:bg-white whitespace-nowrap">
                        <Palette size={13} className="shrink-0" /> Style &amp; Motion
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  <div className="p-4 lg:max-h-[calc(100vh-300px)] lg:overflow-y-auto scrollbar-thin space-y-4">
                    {/* Tab 1: Couple & Wording */}
                    <TabsContent value="couple" className="mt-0 space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs font-medium">Ceremony Heading</Label>
                          <Input value={data.eventTitle || ''} onChange={(e) => updateField('eventTitle', e.target.value)} placeholder="Wedding Invitation" />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs font-medium">Top Blessing / Tagline</Label>
                          <Input value={data.blessing || ''} onChange={(e) => updateField('blessing', e.target.value)} placeholder="|| श्री गणेशाय नमः ||" />
                        </div>
                      </div>

                      <div className="grid grid-cols-12 gap-2">
                        <div className="col-span-5 space-y-1 min-w-0">
                          <Label className="text-xs font-medium">Bride Name</Label>
                          <Input value={data.brideName || ''} onChange={(e) => updateField('brideName', e.target.value)} placeholder="Ananya" />
                        </div>
                        <div className="col-span-2 space-y-1 min-w-0">
                          <Label className="text-xs font-medium">Word</Label>
                          <Input value={data.connector || ''} onChange={(e) => updateField('connector', e.target.value)} placeholder="weds" className="text-center px-1" />
                        </div>
                        <div className="col-span-5 space-y-1 min-w-0">
                          <Label className="text-xs font-medium">Groom Name</Label>
                          <Input value={data.groomName || ''} onChange={(e) => updateField('groomName', e.target.value)} placeholder="Rohan" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs font-medium">Host / Opening Line</Label>
                        <Textarea
                          rows={2}
                          value={data.hostLine || ''}
                          onChange={(e) => updateField('hostLine', e.target.value)}
                          placeholder="Mrs. & Mr. Sharma cordially invite you..."
                          className="resize-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs font-medium">Invitation Message</Label>
                        <Textarea
                          rows={2}
                          value={data.subtitle || ''}
                          onChange={(e) => updateField('subtitle', e.target.value)}
                          placeholder="Request the honour of your presence..."
                          className="resize-none"
                        />
                      </div>

                      {/* Optional Couple Photo */}
                      <div className="rounded-xl border border-purple-100 bg-purple-50/40 p-3 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Label className="text-xs font-semibold text-purple-900">Couple Photo (Optional — Great for Save-the-Date)</Label>
                          {couplePhoto && (
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => setCropSrc(couplePhoto)}
                                className="text-xs text-purple-700 hover:underline inline-flex items-center gap-1"
                              >
                                <Crop size={12} /> Crop
                              </button>
                              <button
                                type="button"
                                onClick={() => setCouplePhoto('')}
                                className="text-xs text-red-600 hover:underline inline-flex items-center gap-1"
                              >
                                <Trash2 size={12} /> Remove
                              </button>
                            </div>
                          )}
                        </div>
                        {couplePhoto ? (
                          <div className="flex items-center gap-3">
                            <img src={couplePhoto} alt="Couple preview" className="w-14 h-16 rounded-lg object-cover border border-purple-200 shrink-0" />
                            <p className="text-xs text-muted-foreground">Photo added! Tip: Try the <strong>Editorial Arch</strong> template for a magazine Save-the-Date look.</p>
                          </div>
                        ) : (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => photoInputRef.current?.click()}
                            className="w-full text-xs border-dashed border-purple-300 text-purple-700 hover:bg-purple-50"
                          >
                            <ImagePlus size={14} className="mr-1.5" /> Add &amp; Crop Couple Photo
                          </Button>
                        )}
                        <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoSelect} />
                      </div>
                    </TabsContent>

                    {/* Tab 2: Date, Venue, Dress Code, RSVP & Schedule */}
                    <TabsContent value="details" className="mt-0 space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs font-medium">Event Date</Label>
                          <Input value={data.eventDate || ''} onChange={(e) => updateField('eventDate', e.target.value)} placeholder="Sunday, 22 Nov 2026" />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs font-medium">Event Time</Label>
                          <Input value={data.eventTime || ''} onChange={(e) => updateField('eventTime', e.target.value)} placeholder="7:00 PM onwards" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs font-medium">Venue Name</Label>
                        <Input value={data.venueName || ''} onChange={(e) => updateField('venueName', e.target.value)} placeholder="The Royal Heritage Palace" />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs font-medium">Venue Address / City</Label>
                        <Input value={data.venueAddress || ''} onChange={(e) => updateField('venueAddress', e.target.value)} placeholder="JLN Marg, Jaipur, Rajasthan" />
                      </div>

                      {/* Scannable Google Maps Venue QR Code */}
                      <div className="rounded-xl border border-purple-100 bg-purple-50/45 p-3 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Label className="text-xs font-semibold text-purple-900 inline-flex items-center gap-1.5">
                            <QrCode size={13} className="text-purple-700" /> Venue Google Maps QR Code
                          </Label>
                          <div className="flex items-center gap-1.5">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={autoBuildMapsLink}
                              className="h-7 text-[11px] rounded-full border-purple-300 bg-white text-purple-800 hover:bg-purple-50"
                            >
                              <MapPin size={11} className="mr-1" /> Auto-Build Maps QR
                            </Button>
                            {data.venueMapUrl && (
                              <button
                                type="button"
                                onClick={() => updateField('venueMapUrl', '')}
                                className="text-[11px] text-red-600 hover:underline px-1"
                              >
                                Clear
                              </button>
                            )}
                          </div>
                        </div>
                        <Input
                          value={data.venueMapUrl || ''}
                          onChange={(e) => updateField('venueMapUrl', e.target.value)}
                          placeholder="Paste Google Maps link or click Auto-Build Maps QR"
                          className="h-8 text-xs bg-white"
                        />
                        <p className="text-[10.5px] text-muted-foreground leading-relaxed">
                          {venueQrDataUrl
                            ? 'Scannable QR added to your card footer! Works in HD PNG, Print PDF & Animated WhatsApp Video.'
                            : 'Guests can scan the QR on your digital or printed card to open venue directions instantly in Google Maps.'}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs font-medium">Dress Code (Optional — e.g., Yellow for Haldi)</Label>
                        <Input value={data.dressCode || ''} onChange={(e) => updateField('dressCode', e.target.value)} placeholder="Shades of Yellow / Traditional" />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs font-medium">RSVP Family / Host Name</Label>
                          <Input value={data.rsvpName || ''} onChange={(e) => updateField('rsvpName', e.target.value)} placeholder="Sharma Family" />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs font-medium">RSVP Phone (Optional)</Label>
                          <Input value={data.rsvpPhone || ''} onChange={(e) => updateField('rsvpPhone', e.target.value)} placeholder="+91 98XXX XXXXX" />
                        </div>
                      </div>

                      {/* Multi-Event Schedule */}
                      <div className="space-y-2 pt-2 border-t border-purple-100">
                        <div className="flex items-center justify-between gap-2">
                          <Label className="text-xs font-semibold text-purple-900">Celebration Schedule (Optional)</Label>
                          <Button type="button" variant="outline" size="sm" onClick={addScheduleItem} className="h-7 text-xs rounded-full border-purple-200 text-purple-700 shrink-0">
                            <Plus size={12} className="mr-1" /> Add Ritual
                          </Button>
                        </div>
                        {(data.schedule || []).map((item, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
                            <Input
                              value={item.title}
                              onChange={(e) => updateScheduleItem(idx, 'title', e.target.value)}
                              placeholder="e.g., Baraat / Haldi"
                              className="h-9 text-xs flex-1 min-w-0"
                            />
                            <Input
                              value={item.time}
                              onChange={(e) => updateScheduleItem(idx, 'time', e.target.value)}
                              placeholder="7:00 PM"
                              className="h-9 text-xs w-24 sm:w-28 shrink-0"
                            />
                            <button
                              type="button"
                              onClick={() => removeScheduleItem(idx)}
                              aria-label="Remove schedule item"
                              className="w-8 h-8 rounded-md text-muted-foreground hover:text-red-600 hover:bg-red-50 flex items-center justify-center shrink-0"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    {/* Tab 3: Design, Theme, Language, Animation & Music */}
                    <TabsContent value="style" className="mt-0 space-y-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-gray-800">Card Design Frame</Label>
                        <div className="grid grid-cols-2 gap-2">
                          {INVITE_TEMPLATE_OPTIONS.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                setSelectedTemplate(t.id);
                                setReplayKey((k) => k + 1);
                              }}
                              className={`p-2.5 rounded-lg border text-left transition-all min-w-0 ${
                                selectedTemplate === t.id
                                  ? 'border-purple-600 bg-purple-50/70 ring-1 ring-purple-300'
                                  : 'border-gray-200 bg-white hover:border-purple-300'
                              }`}
                            >
                              <p className="text-xs font-bold text-gray-900 truncate">{t.name}</p>
                              <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-2">{t.desc}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-gray-800">Color Palette</Label>
                        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                          {Object.entries(INVITE_THEMES).map(([key, th]) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setSelectedTheme(key)}
                              className={`p-1.5 rounded-lg border flex flex-col items-center gap-1 transition-all min-w-0 ${
                                selectedTheme === key ? 'border-purple-600 bg-purple-50' : 'border-gray-200 bg-white hover:border-purple-300'
                              }`}
                            >
                              <span className="w-6 h-6 rounded-full border border-white shadow-sm shrink-0" style={{ background: th.preview }} />
                              <span className="text-[10px] font-medium text-gray-700 truncate w-full text-center">{th.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-gray-800">WhatsApp Video Animation Effect</Label>
                        <div className="flex flex-wrap gap-1.5">
                          {INVITE_ANIMATION_OPTIONS.map((anim) => (
                            <button
                              key={anim.id}
                              type="button"
                              onClick={() => {
                                setSelectedAnimation(anim.id);
                                setReplayKey((k) => k + 1);
                              }}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                                selectedAnimation === anim.id
                                  ? 'bg-purple-600 text-white border-purple-600'
                                  : 'bg-white text-gray-700 border-gray-200 hover:border-purple-300'
                              }`}
                            >
                              {anim.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Built-In Royalty-Free Wedding Instrumental Music */}
                      <div className="space-y-2 rounded-xl border border-purple-100 bg-purple-50/40 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <Label className="text-xs font-semibold text-purple-950 inline-flex items-center gap-1.5">
                            <Music size={13} className="text-purple-700" /> Wedding Video Music (Royalty-Free)
                          </Label>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={selectedMusic === 'none'}
                            onClick={() => toggleMusicPreview(selectedMusic)}
                            className="h-7 text-[11px] rounded-full border-purple-300 bg-white text-purple-800 hover:bg-purple-50"
                          >
                            {isPreviewingMusic ? (
                              <>
                                <VolumeX size={12} className="mr-1 text-red-600" /> Stop
                              </>
                            ) : (
                              <>
                                <Volume2 size={12} className="mr-1" /> Preview Audio
                              </>
                            )}
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {INVITE_MUSIC_OPTIONS.map((track) => (
                            <button
                              key={track.id}
                              type="button"
                              onClick={() => {
                                setSelectedMusic(track.id);
                                if (isPreviewingMusic) {
                                  if (track.id === 'none') stopMusicPreview();
                                  else toggleMusicPreview(track.id);
                                }
                              }}
                              className={`p-2 rounded-lg border text-left transition-all min-w-0 ${
                                selectedMusic === track.id
                                  ? 'border-purple-600 bg-white ring-1 ring-purple-300 shadow-xs'
                                  : 'border-gray-200 bg-white/80 hover:border-purple-300'
                              }`}
                            >
                              <p className="text-xs font-semibold text-gray-900 truncate">{track.label}</p>
                              <p className="text-[10px] text-muted-foreground truncate mt-0.5">{track.desc}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-gray-800">Card Labels Language (10 Indian Languages)</Label>
                        <div className="flex flex-wrap gap-1.5">
                          {INVITE_LANGUAGES.map((l) => (
                            <button
                              key={l.id}
                              type="button"
                              onClick={() => setSelectedLanguage(l.id)}
                              title={l.label}
                              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                                selectedLanguage === l.id
                                  ? 'bg-purple-600 text-white border-purple-600'
                                  : 'bg-white text-gray-700 border-gray-200 hover:border-purple-300'
                              }`}
                            >
                              {l.native}
                            </button>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                  </div>
                </Tabs>

                {/* Export Bar */}
                <div className="p-3.5 sm:p-4 border-t bg-muted/30 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={downloadAnimatedVideo}
                      disabled={isExporting}
                      className="h-11 font-semibold text-white gradient-primary hover:opacity-90 text-xs sm:text-sm px-2 sm:px-4"
                    >
                      <Film size={15} className="mr-1 sm:mr-1.5 shrink-0" />
                      <span className="truncate">{videoProgress > 0 ? `Recording ${videoProgress}%` : 'Animated Video'}</span>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={downloadPNG}
                      disabled={isExporting}
                      className="h-11 font-semibold border-purple-200 text-purple-800 hover:bg-purple-50 text-xs sm:text-sm px-2 sm:px-4"
                    >
                      <ImageIcon size={15} className="mr-1 sm:mr-1.5 shrink-0" />
                      <span className="truncate">HD PNG (Status)</span>
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" onClick={downloadPDF} disabled={isExporting} className="text-xs">
                      <Download size={13} className="mr-1" /> Print PDF
                    </Button>
                    <Button variant="outline" size="sm" onClick={shareWhatsApp} className="text-xs text-green-700 hover:text-green-800">
                      <Share2 size={13} className="mr-1" /> Share on WhatsApp
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Live Vertical 9:16 Animated Card Preview */}
            <div className={`flex-1 w-full min-w-0 ${showMobilePreview ? '' : 'hidden lg:block'}`}>
              <div className="lg:sticky lg:top-[70px] flex flex-col items-center">
                <div className="w-full max-w-[420px] flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h2 className="text-sm font-semibold text-muted-foreground flex items-center gap-1.5">
                    <Eye size={14} /> Live 9:16 Animated Preview
                  </h2>
                  <Badge variant="secondary" className="text-[10px] bg-purple-50 text-purple-700 border-purple-200">
                    {venueQrDataUrl ? 'Maps QR + WhatsApp Ready' : 'WhatsApp Status & Forward Ready'}
                  </Badge>
                </div>

                {/* Quick Style Pills above card */}
                <div className="w-full max-w-[440px] flex flex-wrap justify-center gap-1.5 mb-3">
                  {INVITE_TEMPLATE_OPTIONS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setSelectedTemplate(t.id);
                        setReplayKey((k) => k + 1);
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                        selectedTemplate === t.id
                          ? 'bg-purple-600 text-white shadow-sm'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-purple-300'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>

                <ResponsiveInviteScaler key={replayKey} visibleTrigger={showMobilePreview}>
                  <InviteCardCanvas
                    templateId={selectedTemplate}
                    eventId={eventId}
                    data={data}
                    theme={currentTheme}
                    language={selectedLanguage}
                    animation={selectedAnimation}
                    couplePhoto={couplePhoto}
                    venueQrDataUrl={venueQrDataUrl}
                    showAnimationOverlay={true}
                  />
                </ResponsiveInviteScaler>

                {/* Mobile Preview Export Buttons */}
                {showMobilePreview && (
                  <div className="lg:hidden w-full max-w-[405px] mt-4 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <Button onClick={downloadAnimatedVideo} disabled={isExporting} className="h-11 text-white gradient-primary font-semibold text-xs">
                        <Film size={14} className="mr-1" />
                        {videoProgress > 0 ? `Recording ${videoProgress}%` : 'Animated Video'}
                      </Button>
                      <Button variant="outline" onClick={downloadPNG} disabled={isExporting} className="h-11 font-semibold text-xs">
                        <ImageIcon size={14} className="mr-1" /> HD PNG
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" onClick={downloadPDF} disabled={isExporting}>
                        <Download size={13} className="mr-1" /> PDF
                      </Button>
                      <Button variant="outline" size="sm" onClick={shareWhatsApp} className="text-green-700">
                        <Share2 size={13} className="mr-1" /> WhatsApp
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Server-rendered SEO section below studio, above footer */}
        {children}
      </main>

      <footer className="border-t py-8 px-4 bg-white/85">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-purple-700 hover:underline">Marriage Biodata Maker</Link>
            <Link href="/vivah-muhurat-2027" className="hover:text-purple-700 hover:underline">Vivah Muhurat 2027</Link>
            <Link href="/wedding-invitation-wording" className="hover:text-purple-700 hover:underline">Wedding Card Wording</Link>
            <Link href="/indian-wedding-rituals" className="hover:text-purple-700 hover:underline">Indian Wedding Rituals (17 States)</Link>
            <Link href="/wedding-invitation-maker/animated-whatsapp-invite" className="hover:text-purple-700 hover:underline">Animated WhatsApp Video</Link>
            <Link href="/wedding-invitation-maker/hindu-wedding-card" className="hover:text-purple-700 hover:underline">Hindu Wedding Card</Link>
            <Link href="/wedding-invitation-maker/muslim-nikah-invitation" className="hover:text-purple-700 hover:underline">Muslim Nikah Invite</Link>
            <Link href="/wedding-invitation-maker/marathi-lagna-patrika" className="hover:text-purple-700 hover:underline">Marathi Lagna Patrika</Link>
            <Link href="/wedding-invitation-maker/gujarati-kankotri-card" className="hover:text-purple-700 hover:underline">Gujarati Kankotri</Link>
            <Link href="/wedding-invitation-maker/tamil-kalyana-patrikai" className="hover:text-purple-700 hover:underline">Tamil Kalyana Patrikai</Link>
            <Link href="/wedding-invitation-maker/telugu-subhalekha-card" className="hover:text-purple-700 hover:underline">Telugu Subhalekha</Link>
            <Link href="/wedding-invitation-maker/bengali-biyer-card" className="hover:text-purple-700 hover:underline">Bengali Biyer Card</Link>
            <Link href="/wedding-invitation-maker/punjabi-anand-karaj-invite" className="hover:text-purple-700 hover:underline">Punjabi Anand Karaj</Link>
            <Link href="/wedding-invitation-maker/save-the-date" className="hover:text-purple-700 hover:underline">Save the Date</Link>
            <Link href="/wedding-invitation-maker/engagement-invitation" className="hover:text-purple-700 hover:underline">Engagement / Sagai</Link>
            <Link href="/wedding-invitation-maker/roka-ceremony" className="hover:text-purple-700 hover:underline">Roka</Link>
            <Link href="/wedding-invitation-maker/haldi-ceremony" className="hover:text-purple-700 hover:underline">Haldi</Link>
            <Link href="/wedding-invitation-maker/mehendi-ceremony" className="hover:text-purple-700 hover:underline">Mehendi</Link>
            <Link href="/wedding-invitation-maker/sangeet-cocktail-invite" className="hover:text-purple-700 hover:underline">Sangeet &amp; Cocktail</Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">Privacy Policy</Link>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Made with &#10084; | FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Indian Wedding Invitation &amp; Biodata Maker
          </p>
        </div>
      </footer>
    </div>
  );
}
