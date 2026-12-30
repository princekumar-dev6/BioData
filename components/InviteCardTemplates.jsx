'use client';

import { INVITE_UI_LABELS } from '@/lib/invite-config';

// ============================================================
// DECORATIVE SVG MOTIFS FOR INVITATION CARDS (9:16 VERTICAL)
// ============================================================

const HangingLanternSvg = ({ color, accent, style }) => (
  <svg width="26" height="58" viewBox="0 0 26 58" fill="none" style={{ position: 'absolute', pointerEvents: 'none', ...style }}>
    <line x1="13" y1="0" x2="13" y2="18" stroke={accent} strokeWidth="1.2" />
    <path d="M9 18 L17 18 L20 24 L20 40 L15 47 L11 47 L6 40 L6 24 Z" fill={accent} fillOpacity="0.2" stroke={color} strokeWidth="1.3" />
    <ellipse cx="13" cy="32" rx="4" ry="7" fill={accent} fillOpacity="0.45" />
    <line x1="13" y1="47" x2="13" y2="55" stroke={accent} strokeWidth="1.2" />
    <circle cx="13" cy="56" r="1.8" fill={color} />
  </svg>
);

const PalaceArchSvg = ({ color, accent }) => (
  <svg width="260" height="44" viewBox="0 0 260 44" fill="none" style={{ display: 'block', margin: '0 auto' }}>
    <path
      d="M6 42 C22 42 26 26 44 26 C58 26 64 16 80 16 C94 16 100 9 116 9 C122 9 127 5 130 2 C133 5 138 9 144 9 C160 9 166 16 180 16 C196 16 202 26 216 26 C234 26 238 42 254 42"
      stroke={color}
      strokeWidth="1.8"
    />
    <path
      d="M24 42 C36 42 40 30 56 30 C68 30 74 22 90 22 C102 22 108 15 120 15 C124 15 127 12 130 9 C133 12 136 15 140 15 C152 15 158 22 170 22 C186 22 192 30 204 30 C220 30 224 42 236 42"
      stroke={accent}
      strokeWidth="1.1"
    />
    <circle cx="130" cy="2" r="2.5" fill={accent} />
  </svg>
);

const CornerMandalaSvg = ({ color, accent, style }) => (
  <svg width="62" height="62" viewBox="0 0 62 62" fill="none" style={{ position: 'absolute', pointerEvents: 'none', ...style }}>
    <path d="M2 2 L60 2 M2 2 L2 60" stroke={color} strokeWidth="1.4" />
    <path d="M2 2 Q32 5 40 40 Q5 32 2 2 Z" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1" />
    <path d="M2 2 Q20 9 26 26 Q9 20 2 2 Z" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="0.9" />
    <circle cx="15" cy="15" r="3" fill={accent} />
    <circle cx="31" cy="10" r="2" fill={color} />
    <circle cx="10" cy="31" r="2" fill={color} />
  </svg>
);

const ToranStripSvg = ({ color, accent }) => (
  <svg width="100%" height="26" viewBox="0 0 360 26" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <path d="M0 4 Q45 24 90 4 Q135 24 180 4 Q225 24 270 4 Q315 24 360 4" stroke={accent} strokeWidth="1.8" />
    {[45, 135, 225, 315].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="16" r="4" fill={color} fillOpacity="0.85" />
        <circle cx={cx} cy="22" r="1.8" fill={accent} />
      </g>
    ))}
  </svg>
);

const ArabesqueStar = ({ color, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block' }}>
    <rect x="5" y="5" width="14" height="14" stroke={color} strokeWidth="1.3" fill={color} fillOpacity="0.14" />
    <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" stroke={color} strokeWidth="1.3" fill={color} fillOpacity="0.14" />
    <circle cx="12" cy="12" r="2.2" fill={color} />
  </svg>
);

const MihrabSvg = ({ color, accent }) => (
  <svg width="240" height="36" viewBox="0 0 240 36" fill="none" style={{ display: 'block', margin: '0 auto' }}>
    <path d="M12 34 Q64 30 120 4 Q176 30 228 34" stroke={color} strokeWidth="1.7" />
    <path d="M32 34 Q76 28 120 10 Q164 28 208 34" stroke={accent} strokeWidth="1" />
    <circle cx="120" cy="4" r="2.5" fill={accent} />
  </svg>
);

const RingsOrnamentsSvg = ({ color, accent }) => (
  <svg width="46" height="22" viewBox="0 0 46 22" fill="none" style={{ display: 'block', margin: '0 auto' }}>
    <circle cx="18" cy="12" r="7.5" stroke={accent} strokeWidth="1.8" />
    <circle cx="28" cy="12" r="7.5" stroke={color} strokeWidth="1.8" />
    <path d="M23 3 L24.5 5.5 L23 7.5 L21.5 5.5 Z" fill={accent} />
  </svg>
);

const CardDivider = ({ theme }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '8px auto', width: '74%' }}>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent})` }} />
    <span style={{ color: theme.accent, fontSize: '11px', lineHeight: 1 }}>✦</span>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, transparent, ${theme.accent})` }} />
  </div>
);

// ============================================================
// LIVE CSS PARTICLE OVERLAY (FOR ANIMATED WHATSAPP PREVIEW)
// ============================================================

const PARTICLES = [
  { left: '8%', delay: '0s', dur: '5.5s', size: 11 },
  { left: '19%', delay: '1.2s', dur: '6.2s', size: 9 },
  { left: '31%', delay: '0.5s', dur: '5.8s', size: 12 },
  { left: '46%', delay: '2.1s', dur: '6.5s', size: 10 },
  { left: '59%', delay: '0.8s', dur: '5.2s', size: 11 },
  { left: '72%', delay: '1.7s', dur: '6.0s', size: 9 },
  { left: '84%', delay: '0.3s', dur: '5.6s', size: 12 },
  { left: '92%', delay: '2.5s', dur: '6.4s', size: 10 },
  { left: '25%', delay: '3.0s', dur: '5.9s', size: 8 },
  { left: '66%', delay: '3.4s', dur: '6.1s', size: 11 },
];

const getParticleGlyph = (animation) => {
  if (animation === 'sparkles') return '✦';
  if (animation === 'marigold') return '✿';
  if (animation === 'floral') return '❀';
  return '❧';
};

const AnimatedOverlay = ({ animation, theme }) => {
  if (!animation || animation === 'none') return null;
  const glyph = getParticleGlyph(animation);
  return (
    <div
      data-html2canvas-ignore="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="invite-particle-fall"
          style={{
            position: 'absolute',
            top: '-24px',
            left: p.left,
            fontSize: `${p.size}px`,
            color: idx % 2 === 0 ? theme.particle : theme.particle2,
            opacity: 0.72,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        >
          {glyph}
        </span>
      ))}
    </div>
  );
};

// ============================================================
// SHARED INNER CONTENT BLOCK FOR ALL 5 VERTICAL INVITE CARDS
// ============================================================

const InviteInnerContent = ({ data, theme, language, eventId, couplePhoto, venueQrDataUrl = '', animate = true }) => {
  const t = INVITE_UI_LABELS[language] || INVITE_UI_LABELS.en;
  const validSchedule = (data.schedule || []).filter((s) => s.title || s.time);
  const animClass = animate ? 'invite-fade-up' : '';
  const compactMode = Boolean(couplePhoto && venueQrDataUrl);
  const hasFooterText = Boolean(data.dressCode || data.rsvpName || data.rsvpPhone);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        textAlign: 'center',
        padding: compactMode ? '2px 10px 4px' : '4px 10px 6px',
        zIndex: 5,
      }}
    >
      {/* Top Blessing & Ceremony Badge */}
      <div className={animClass} style={{ width: '100%' }}>
        {data.blessing && (
          <p
            style={{
              fontSize: '11px',
              color: theme.accent,
              fontFamily: 'Georgia, serif',
              letterSpacing: '0.07em',
              marginBottom: '4px',
            }}
          >
            {data.blessing}
          </p>
        )}
        <div
          style={{
            display: 'inline-block',
            padding: '3px 14px',
            borderRadius: '9999px',
            backgroundColor: theme.softBg,
            border: `1px solid ${theme.accent}66`,
            fontSize: '9.5px',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: theme.primary,
            marginBottom: '6px',
          }}
        >
          {data.eventTitle || 'Wedding Invitation'}
        </div>
        {data.hostLine && (
          <p
            style={{
              fontSize: '10.5px',
              lineHeight: 1.5,
              color: theme.muted,
              maxWidth: '300px',
              margin: '2px auto 0',
            }}
          >
            {data.hostLine}
          </p>
        )}
      </div>

      {/* Optional Couple Photo */}
      {couplePhoto && (
        <div
          className={animClass}
          style={{
            width: compactMode ? '92px' : '106px',
            height: compactMode ? '106px' : '124px',
            borderRadius: '54px 54px 10px 10px',
            overflow: 'hidden',
            border: `2.5px solid ${theme.accent}`,
            padding: '3px',
            backgroundColor: theme.isDark ? '#1E1B4B' : '#FFFFFF',
            boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
            margin: compactMode ? '3px auto' : '6px auto',
          }}
        >
          <img
            src={couplePhoto}
            alt="Couple"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              borderRadius: '50px 50px 7px 7px',
              display: 'block',
            }}
          />
        </div>
      )}

      {/* Couple Names Hero */}
      <div className={animClass} style={{ width: '100%', margin: couplePhoto ? '2px 0' : '6px 0' }}>
        {eventId === 'engagement' && !couplePhoto && (
          <div style={{ marginBottom: '4px' }}>
            <RingsOrnamentsSvg color={theme.primary} accent={theme.accent} />
          </div>
        )}
        <p
          style={{
            fontSize: compactMode ? '29px' : couplePhoto ? '32px' : '37px',
            fontWeight: 700,
            lineHeight: 1.08,
            color: theme.primary,
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            letterSpacing: '0.02em',
          }}
        >
          {data.brideName || 'Bride'}
        </p>
        <p
          style={{
            fontSize: '13px',
            fontStyle: 'italic',
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            color: theme.accent,
            fontWeight: 600,
            margin: '2px 0',
            letterSpacing: '0.12em',
          }}
        >
          {data.connector || '&'}
        </p>
        <p
          style={{
            fontSize: compactMode ? '29px' : couplePhoto ? '32px' : '37px',
            fontWeight: 700,
            lineHeight: 1.08,
            color: theme.primary,
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            letterSpacing: '0.02em',
          }}
        >
          {data.groomName || 'Groom'}
        </p>
        {data.subtitle && (
          <p
            style={{
              fontSize: '10px',
              lineHeight: 1.4,
              color: theme.muted,
              maxWidth: '290px',
              margin: compactMode ? '3px auto 0' : '5px auto 0',
            }}
          >
            {data.subtitle}
          </p>
        )}
      </div>

      <CardDivider theme={theme} />

      {/* Date, Time & Venue Box */}
      <div
        className={animClass}
        style={{
          width: '100%',
          backgroundColor: theme.isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.72)',
          border: `1px solid ${theme.accent}55`,
          borderRadius: '10px',
          padding: compactMode ? '8px 12px' : '10px 14px',
          boxSizing: 'border-box',
        }}
      >
        {(data.eventDate || data.eventTime) && (
          <div style={{ marginBottom: data.venueName || data.venueAddress ? '7px' : 0 }}>
            <p style={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.accent }}>
              {t.when}
            </p>
            {data.eventDate && (
              <p style={{ fontSize: '12.5px', fontWeight: 700, color: theme.primary, marginTop: '2px' }}>
                {data.eventDate}
              </p>
            )}
            {data.eventTime && (
              <p style={{ fontSize: '10.5px', color: theme.text, marginTop: '1px' }}>
                {data.eventTime}
              </p>
            )}
          </div>
        )}

        {(data.venueName || data.venueAddress) && (
          <div style={{ paddingTop: '6px', borderTop: `0.5px dashed ${theme.accent}66` }}>
            <p style={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.accent }}>
              {t.where}
            </p>
            {data.venueName && (
              <p style={{ fontSize: '11.5px', fontWeight: 700, color: theme.primary, marginTop: '2px' }}>
                {data.venueName}
              </p>
            )}
            {data.venueAddress && (
              <p style={{ fontSize: '9.5px', color: theme.muted, marginTop: '1px', lineHeight: 1.38 }}>
                {data.venueAddress}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Multi-Event Schedule (Optional) */}
      {validSchedule.length > 0 && (
        <div className={animClass} style={{ width: '100%', marginTop: '5px' }}>
          <p style={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.accent, marginBottom: '3px' }}>
            {t.schedule}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px' }}>
            {validSchedule.slice(0, 4).map((ev, i) => (
              <div
                key={i}
                style={{
                  padding: '2.5px 8px',
                  borderRadius: '6px',
                  backgroundColor: theme.softBg,
                  border: `0.5px solid ${theme.accent}55`,
                  fontSize: '9px',
                  color: theme.text,
                }}
              >
                <strong style={{ color: theme.primary }}>{ev.title}</strong>
                {ev.time ? ` · ${ev.time}` : ''}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dress Code, RSVP & Optional Google Maps QR Footer */}
      {(hasFooterText || venueQrDataUrl) && (
        <div
          className={animClass}
          style={{
            width: '100%',
            marginTop: '5px',
            paddingTop: '5px',
            borderTop: `0.5px solid ${theme.accent}44`,
            display: venueQrDataUrl ? 'flex' : 'block',
            alignItems: 'center',
            justifyContent: hasFooterText ? 'space-between' : 'center',
            gap: '10px',
          }}
        >
          {hasFooterText && (
            <div style={{ flex: 1, minWidth: 0, textAlign: venueQrDataUrl ? 'left' : 'center' }}>
              {data.dressCode && (
                <p style={{ fontSize: '9px', color: theme.text, marginBottom: (data.rsvpName || data.rsvpPhone) ? '3px' : 0, lineHeight: 1.35 }}>
                  <span style={{ color: theme.accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '8px' }}>
                    {t.dressCode}:{' '}
                  </span>
                  {data.dressCode}
                </p>
              )}
              {(data.rsvpName || data.rsvpPhone) && (
                <div>
                  <p style={{ fontSize: '7.5px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.accent }}>
                    {t.rsvp}
                  </p>
                  <p style={{ fontSize: '10px', fontWeight: 600, color: theme.primary, marginTop: '1px', lineHeight: 1.3 }}>
                    {data.rsvpName}
                    {data.rsvpName && data.rsvpPhone ? ' · ' : ''}
                    {data.rsvpPhone}
                  </p>
                </div>
              )}
            </div>
          )}

          {venueQrDataUrl && (
            <div
              style={{
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                border: `1px solid ${theme.accent}88`,
                borderRadius: '7px',
                padding: '4px 5px 5px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src={venueQrDataUrl}
                alt="Venue Google Maps QR"
                style={{ width: '44px', height: '44px', display: 'block', borderRadius: '3px' }}
              />
              <span
                style={{
                  fontSize: '6.5px',
                  fontWeight: 700,
                  color: theme.isDark ? '#1E1B4B' : theme.primary,
                  marginTop: '2px',
                  letterSpacing: '0.02em',
                  lineHeight: 1.2,
                  whiteSpace: 'nowrap',
                }}
              >
                {t.scanMap || 'Scan for Maps'}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================
// MAIN INVITE CARD RENDERER (SUPPORTS ALL 5 TEMPLATES)
// ============================================================

export default function InviteCardCanvas({
  templateId = 'jharokha',
  eventId = 'wedding',
  data,
  theme,
  language = 'en',
  animation = 'petals',
  couplePhoto = '',
  venueQrDataUrl = '',
  elementId = 'invite-card-canvas',
  showAnimationOverlay = true,
}) {
  const baseStyle = {
    width: '405px',
    height: '720px',
    background: theme.bgGrad || theme.bg,
    fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
  };

  if (templateId === 'mandala') {
    return (
      <div id={elementId} style={{ ...baseStyle, padding: '12px' }}>
        {showAnimationOverlay && <AnimatedOverlay animation={animation} theme={theme} />}
        <div
          style={{
            flex: 1,
            position: 'relative',
            border: `2px solid ${theme.border}`,
            borderRadius: '10px',
            padding: '10px 16px 14px',
            display: 'flex',
            flexDirection: 'column',
            boxSizing: 'border-box',
          }}
        >
          <CornerMandalaSvg color={theme.primary} accent={theme.accent} style={{ top: '4px', left: '4px' }} />
          <CornerMandalaSvg color={theme.primary} accent={theme.accent} style={{ top: '4px', right: '4px', transform: 'scaleX(-1)' }} />
          <CornerMandalaSvg color={theme.primary} accent={theme.accent} style={{ bottom: '4px', left: '4px', transform: 'scaleY(-1)' }} />
          <CornerMandalaSvg color={theme.primary} accent={theme.accent} style={{ bottom: '4px', right: '4px', transform: 'scale(-1,-1)' }} />

          <div style={{ padding: '0 24px 4px' }}>
            <ToranStripSvg color={theme.primary} accent={theme.accent} />
          </div>

          <InviteInnerContent
            data={data}
            theme={theme}
            language={language}
            eventId={eventId}
            couplePhoto={couplePhoto}
            venueQrDataUrl={venueQrDataUrl}
            animate={showAnimationOverlay && animation !== 'none'}
          />
        </div>
      </div>
    );
  }

  if (templateId === 'arch') {
    return (
      <div id={elementId} style={{ ...baseStyle, padding: '18px' }}>
        {showAnimationOverlay && <AnimatedOverlay animation={animation} theme={theme} />}
        <div
          style={{
            flex: 1,
            border: `2px solid ${theme.accent}`,
            borderRadius: '185px 185px 12px 12px',
            padding: '28px 18px 16px',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            boxSizing: 'border-box',
            backgroundColor: theme.isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.45)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '6px',
              border: `0.8px solid ${theme.border}66`,
              borderRadius: '180px 180px 8px 8px',
              pointerEvents: 'none',
            }}
          />
          <InviteInnerContent
            data={data}
            theme={theme}
            language={language}
            eventId={eventId}
            couplePhoto={couplePhoto}
            venueQrDataUrl={venueQrDataUrl}
            animate={showAnimationOverlay && animation !== 'none'}
          />
        </div>
      </div>
    );
  }

  if (templateId === 'banner') {
    return (
      <div id={elementId} style={{ ...baseStyle, padding: '10px' }}>
        {showAnimationOverlay && <AnimatedOverlay animation={animation} theme={theme} />}
        <div
          style={{
            flex: 1,
            border: `3px double ${theme.border}`,
            borderRadius: '8px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              height: '22px',
              background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent}, ${theme.primary})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: '10px',
              letterSpacing: '0.35em',
            }}
          >
            ✦ ✿ ✦
          </div>
          <div style={{ flex: 1, padding: '14px 16px', display: 'flex', flexDirection: 'column' }}>
            <InviteInnerContent
              data={data}
              theme={theme}
              language={language}
              eventId={eventId}
              couplePhoto={couplePhoto}
              venueQrDataUrl={venueQrDataUrl}
              animate={showAnimationOverlay && animation !== 'none'}
            />
          </div>
          <div
            style={{
              height: '14px',
              background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent}, ${theme.primary})`,
            }}
          />
        </div>
      </div>
    );
  }

  if (templateId === 'arabesque') {
    return (
      <div id={elementId} style={{ ...baseStyle, padding: '12px' }}>
        {showAnimationOverlay && <AnimatedOverlay animation={animation} theme={theme} />}
        <div
          style={{
            flex: 1,
            border: `2px solid ${theme.border}`,
            padding: '5px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              flex: 1,
              border: `1px dashed ${theme.accent}`,
              padding: '12px 16px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ position: 'absolute', top: '6px', left: '6px' }}><ArabesqueStar color={theme.accent} size={18} /></div>
            <div style={{ position: 'absolute', top: '6px', right: '6px' }}><ArabesqueStar color={theme.accent} size={18} /></div>
            <div style={{ position: 'absolute', bottom: '6px', left: '6px' }}><ArabesqueStar color={theme.accent} size={18} /></div>
            <div style={{ position: 'absolute', bottom: '6px', right: '6px' }}><ArabesqueStar color={theme.accent} size={18} /></div>

            <MihrabSvg color={theme.primary} accent={theme.accent} />

            <InviteInnerContent
              data={data}
              theme={theme}
              language={language}
              eventId={eventId}
              couplePhoto={couplePhoto}
              venueQrDataUrl={venueQrDataUrl}
              animate={showAnimationOverlay && animation !== 'none'}
            />
          </div>
        </div>
      </div>
    );
  }

  // Default: Royal Jharokha Palace with Hanging Lanterns
  return (
    <div id={elementId} style={{ ...baseStyle, padding: '12px' }}>
      {showAnimationOverlay && <AnimatedOverlay animation={animation} theme={theme} />}
      <div
        style={{
          flex: 1,
          border: `2px solid ${theme.border}`,
          borderRadius: '14px 14px 6px 6px',
          padding: '4px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            flex: 1,
            border: `1px solid ${theme.accent}`,
            borderRadius: '10px 10px 3px 3px',
            padding: '10px 16px 14px',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            boxSizing: 'border-box',
          }}
        >
          <HangingLanternSvg color={theme.primary} accent={theme.accent} style={{ top: '0px', left: '12px' }} />
          <HangingLanternSvg color={theme.primary} accent={theme.accent} style={{ top: '0px', right: '12px' }} />

          <PalaceArchSvg color={theme.primary} accent={theme.accent} />

          <InviteInnerContent
            data={data}
            theme={theme}
            language={language}
            eventId={eventId}
            couplePhoto={couplePhoto}
            venueQrDataUrl={venueQrDataUrl}
            animate={showAnimationOverlay && animation !== 'none'}
          />
        </div>
      </div>
    </div>
  );
}
