'use client';

import {
  BIODATA_LABELS,
  DEFAULT_SECTION_ORDER,
  buildBiodataRows,
} from '@/lib/biodata-i18n';

// ============================================================
// SHARED HELPERS & SUB-COMPONENTS
// ============================================================

const px = (base, scale = 1) => `${(base * scale).toFixed(2)}px`;

const normalizeOrder = (sectionOrder) =>
  Array.isArray(sectionOrder) && sectionOrder.length === 4
    ? sectionOrder
    : DEFAULT_SECTION_ORDER;

const getPhotoRadius = (photoShape) => {
  if (photoShape === 'circle') return '9999px';
  if (photoShape === 'square') return '3px';
  return '10px';
};

const ProfilePhotoBox = ({ photo, theme, photoShape = 'rounded', size = 84 }) => {
  if (!photo) return null;
  const radius = getPhotoRadius(photoShape);
  return (
    <div
      style={{
        width: `${size}px`,
        height: photoShape === 'circle' ? `${size}px` : `${Math.round(size * 1.15)}px`,
        borderRadius: radius,
        overflow: 'hidden',
        border: `2px solid ${theme.accent}`,
        padding: '2px',
        backgroundColor: '#FFFFFF',
        flexShrink: 0,
        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
      }}
    >
      <img
        src={photo}
        alt="Profile"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'top center',
          borderRadius: photoShape === 'circle' ? '9999px' : '6px',
          display: 'block',
        }}
      />
    </div>
  );
};

const DividerIconPaths = ({ symbol, color }) => {
  switch (symbol) {
    case '✿':
      return (
        <>
          <circle cx="8" cy="3.6" r="2.2" fill={color} />
          <circle cx="11.8" cy="5.8" r="2.2" fill={color} />
          <circle cx="11.8" cy="10.2" r="2.2" fill={color} />
          <circle cx="8" cy="12.4" r="2.2" fill={color} />
          <circle cx="4.2" cy="10.2" r="2.2" fill={color} />
          <circle cx="4.2" cy="5.8" r="2.2" fill={color} />
          <circle cx="8" cy="8" r="1.7" fill="#FFFFFF" />
          <circle cx="8" cy="8" r="0.9" fill={color} />
        </>
      );
    case '✦':
      return <path d="M8 1 L9.7 6.3 L15 8 L9.7 9.7 L8 15 L6.3 9.7 L1 8 L6.3 6.3 Z" fill={color} />;
    case '◆':
      return <path d="M8 2 L14 8 L8 14 L2 8 Z" fill={color} />;
    case '❖':
      return (
        <>
          <path d="M8 1.5 L10.2 4.3 L8 7.1 L5.8 4.3 Z" fill={color} />
          <path d="M8 8.9 L10.2 11.7 L8 14.5 L5.8 11.7 Z" fill={color} />
          <path d="M1.5 8 L4.3 5.8 L7.1 8 L4.3 10.2 Z" fill={color} />
          <path d="M8.9 8 L11.7 5.8 L14.5 8 L11.7 10.2 Z" fill={color} />
        </>
      );
    case '❧':
      return (
        <>
          <path d="M2.5 8 C4.5 4.2 8.5 3.5 13.5 5.5 C11.5 8.2 10.5 11.8 6.5 12.2 C4.5 12.4 3.2 10.8 2.5 8 Z" fill={color} />
          <path d="M2.5 8 C6 7.8 9.2 7.2 12.8 5.8" stroke="#FFFFFF" strokeWidth="0.9" fill="none" />
        </>
      );
    case '●':
      return <circle cx="8" cy="8" r="3.4" fill={color} />;
    default:
      return <path d="M8 2 L14 8 L8 14 L2 8 Z" fill={color} />;
  }
};

const DividerIconSvg = ({ symbol, color, size = 12 }) => {
  if (!symbol) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ display: 'block', flexShrink: 0 }} aria-hidden="true">
      <DividerIconPaths symbol={symbol} color={color} />
    </svg>
  );
};

// Single unified SVG ensures 0px vertical drift between lines & ornament in both browser and html2canvas PDF exports
const OrnamentalDivider = ({ theme, symbol }) => {
  const gradSuffix = (theme.accent || '#C9A96E').replace(/[^a-zA-Z0-9]/g, '');
  const leftId = `divL_${gradSuffix}`;
  const rightId = `divR_${gradSuffix}`;
  const fullId = `divF_${gradSuffix}`;

  return (
    <div style={{ width: '100%', height: '14px', margin: '4px 0', lineHeight: 0 }}>
      <svg
        width="100%"
        height="14"
        viewBox="0 0 500 14"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: 'block', width: '100%', height: '14px' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={leftId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.accent} stopOpacity="0" />
            <stop offset="100%" stopColor={theme.accent} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={rightId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={fullId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.accent} stopOpacity="0" />
            <stop offset="50%" stopColor={theme.accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {symbol ? (
          <>
            <rect x="0" y="6.5" width="234" height="1" fill={`url(#${leftId})`} />
            <g transform="translate(243, 0) scale(0.875)">
              <DividerIconPaths symbol={symbol} color={theme.accent} />
            </g>
            <rect x="266" y="6.5" width="234" height="1" fill={`url(#${rightId})`} />
          </>
        ) : (
          <rect x="0" y="6.5" width="500" height="1" fill={`url(#${fullId})`} />
        )}
      </svg>
    </div>
  );
};

const SectionTitle = ({ title, theme, fontScale = 1 }) => {
  const fs = 9 * fontScale;
  return (
    <table
      data-biodata-section-title="true"
      style={{
        width: '100%',
        borderCollapse: 'collapse',
        margin: `${px(9, fontScale)} 0 ${px(5, fontScale)}`,
      }}
    >
      <tbody>
        <tr>
          <td style={{ width: '50%', verticalAlign: 'middle', padding: 0 }}>
            <div
              data-biodata-section-line="true"
              style={{
                height: '1px',
                background: `linear-gradient(to right, transparent, ${theme.accent})`,
              }}
            />
          </td>
          <td style={{ verticalAlign: 'middle', padding: '0 8px', whiteSpace: 'nowrap', textAlign: 'center' }}>
            <span
              data-biodata-section-label="true"
              style={{
                display: 'inline-block',
                fontSize: `${fs.toFixed(2)}px`,
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: theme.heading,
                fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
              }}
            >
              {title}
            </span>
          </td>
          <td style={{ width: '50%', verticalAlign: 'middle', padding: 0 }}>
            <div
              data-biodata-section-line="true"
              style={{
                height: '1px',
                background: `linear-gradient(to left, transparent, ${theme.accent})`,
              }}
            />
          </td>
        </tr>
      </tbody>
    </table>
  );
};

const DetailRow = ({ label, value, theme, fontScale = 1, baseSize = 10.5 }) => {
  if (!value) return null;
  const fontSize = px(baseSize, fontScale);
  const padY = px(2.3, fontScale);
  return (
    <tr>
      <td
        style={{
          padding: `${padY} 0`,
          fontSize,
          fontWeight: 500,
          color: theme.label,
          whiteSpace: 'nowrap',
          verticalAlign: 'top',
          fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        }}
      >
        {label}
      </td>
      <td
        style={{
          padding: `${padY} 6px`,
          fontSize,
          color: theme.colon,
          verticalAlign: 'top',
          width: '8px',
        }}
      >
        :
      </td>
      <td
        style={{
          padding: `${padY} 0`,
          fontSize,
          fontWeight: 600,
          color: theme.value,
          verticalAlign: 'top',
          wordBreak: 'break-word',
          fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        }}
      >
        {value}
      </td>
    </tr>
  );
};

// Helper to render ordered sections cleanly in 2-col top + full-width bottom (Classic & Heritage)
const renderOrderedClassicSections = ({
  rows,
  sectionOrder,
  t,
  theme,
  formData,
  fontScale,
  prefix,
}) => {
  const titleMap = {
    personal: t.personalDetails,
    career: t.educationCareer,
    family: t.familyDetails,
    contact: t.contactInfo,
  };

  const activeKeys = normalizeOrder(sectionOrder).filter((k) => (rows[k] || []).length > 0);
  const topTwo = activeKeys.slice(0, 2);
  const rest = activeKeys.slice(2);

  const renderSingleCol = (key) => (
    <div key={`${prefix}-${key}`} style={{ flex: 1 }}>
      <SectionTitle title={titleMap[key]} theme={theme} fontScale={fontScale} />
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <tbody>
          {rows[key].map(([l, v], i) => (
            <DetailRow key={`${prefix}-${key}-${i}`} label={l} value={v} theme={theme} fontScale={fontScale} />
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderWideSection = (key) => {
    const list = rows[key];
    const useTwoCol = list.length >= 4;
    const mid = Math.ceil(list.length / 2);
    return (
      <div key={`${prefix}-${key}`}>
        <SectionTitle title={titleMap[key]} theme={theme} fontScale={fontScale} />
        {useTwoCol ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {list.slice(0, mid).map(([l, v], i) => (
                  <DetailRow key={`${prefix}-${key}-a-${i}`} label={l} value={v} theme={theme} fontScale={fontScale} />
                ))}
              </tbody>
            </table>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {list.slice(mid).map(([l, v], i) => (
                  <DetailRow key={`${prefix}-${key}-b-${i}`} label={l} value={v} theme={theme} fontScale={fontScale} />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {list.map(([l, v], i) => (
                <DetailRow key={`${prefix}-${key}-${i}`} label={l} value={v} theme={theme} fontScale={fontScale} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    );
  };

  return (
    <>
      {topTwo.length === 2 ? (
        <div style={{ display: 'flex', gap: '16px' }}>
          {renderSingleCol(topTwo[0])}
          <div style={{ flex: 1 }}>
            {renderSingleCol(topTwo[1])}
            {formData.hobbies && (
              <div style={{ marginTop: px(7, fontScale) }}>
                <p style={{ fontSize: px(9, fontScale), fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.heading, marginBottom: '2px' }}>
                  {t.interests}
                </p>
                <p style={{ fontSize: px(10, fontScale), color: theme.value, lineHeight: 1.5 }}>
                  {formData.hobbies.split(',').map((h) => h.trim()).filter(Boolean).join('  |  ')}
                </p>
              </div>
            )}
            {formData.partnerExpectations && (
              <div style={{ marginTop: px(7, fontScale) }}>
                <p style={{ fontSize: px(9, fontScale), fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.heading, marginBottom: '2px' }}>
                  {t.partnerPreferences}
                </p>
                <p style={{ fontSize: px(10, fontScale), color: theme.value, lineHeight: 1.5 }}>
                  {formData.partnerExpectations}
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        topTwo.map((k) => renderWideSection(k))
      )}

      {rest.map((k) => renderWideSection(k))}

      {topTwo.length < 2 && formData.hobbies && (
        <div style={{ marginTop: px(7, fontScale) }}>
          <SectionTitle title={t.interests} theme={theme} fontScale={fontScale} />
          <p style={{ fontSize: px(10, fontScale), color: theme.value, lineHeight: 1.5 }}>
            {formData.hobbies.split(',').map((h) => h.trim()).filter(Boolean).join('  |  ')}
          </p>
        </div>
      )}

      {topTwo.length < 2 && formData.partnerExpectations && (
        <div style={{ marginTop: px(7, fontScale) }}>
          <SectionTitle title={t.partnerPreferences} theme={theme} fontScale={fontScale} />
          <p style={{ fontSize: px(10, fontScale), color: theme.value, lineHeight: 1.5 }}>
            {formData.partnerExpectations}
          </p>
        </div>
      )}
    </>
  );
};

// ============================================================
// TEMPLATE 1: CLASSIC — Ornate double border with corners
// ============================================================

export const BiodataPage1Classic = ({
  formData,
  theme,
  dividerSymbol,
  headerText,
  language = 'en',
  showPhotoOnPage1 = false,
  photoShape = 'rounded',
  privacyMode = false,
  fontScale = 1,
  sectionOrder = DEFAULT_SECTION_ORDER,
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];

  return (
    <div
      id={elementId}
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: theme.bg,
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        padding: '12px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          border: `1.5px solid ${theme.border}`,
          padding: '4px',
          height: '100%',
          boxSizing: 'border-box',
          position: 'relative',
          borderRadius: '4px',
        }}
      >
        <div
          style={{
            border: `0.5px solid ${theme.borderInner}`,
            padding: '16px 22px',
            height: '100%',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '2px',
          }}
        >
          {/* Corner decorations */}
          <div style={{ position: 'absolute', top: '8px', left: '8px', width: '14px', height: '14px', borderTop: `2px solid ${theme.corner}`, borderLeft: `2px solid ${theme.corner}`, borderTopLeftRadius: '2px' }} />
          <div style={{ position: 'absolute', top: '8px', right: '8px', width: '14px', height: '14px', borderTop: `2px solid ${theme.corner}`, borderRight: `2px solid ${theme.corner}`, borderTopRightRadius: '2px' }} />
          <div style={{ position: 'absolute', bottom: '8px', left: '8px', width: '14px', height: '14px', borderBottom: `2px solid ${theme.corner}`, borderLeft: `2px solid ${theme.corner}`, borderBottomLeftRadius: '2px' }} />
          <div style={{ position: 'absolute', bottom: '8px', right: '8px', width: '14px', height: '14px', borderBottom: `2px solid ${theme.corner}`, borderRight: `2px solid ${theme.corner}`, borderBottomRightRadius: '2px' }} />

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '4px' }}>
            <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
              {headerText ? (
                <p style={{ fontSize: px(10.5, fontScale), marginBottom: '3px', color: theme.accent, fontFamily: 'Georgia, serif', letterSpacing: '0.05em' }}>
                  {headerText}
                </p>
              ) : null}
              {!profilePhoto && <OrnamentalDivider theme={theme} symbol={dividerSymbol} />}
              <p
                style={{
                  fontSize: px(23, fontScale),
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                  margin: '4px 0 2px',
                  color: theme.name,
                  fontFamily: 'var(--font-cormorant), Georgia, serif',
                }}
              >
                {formData.fullName || t.fullNamePlaceholder}
              </p>
              {formData.aboutMe && (
                <p
                  style={{
                    fontSize: px(10, fontScale),
                    lineHeight: 1.5,
                    color: theme.subtext,
                    maxWidth: profilePhoto ? '410px' : '440px',
                    margin: profilePhoto ? '4px 0 0' : '4px auto 0',
                  }}
                >
                  {formData.aboutMe}
                </p>
              )}
            </div>
            {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={80} />}
          </div>
          {profilePhoto && <OrnamentalDivider theme={theme} symbol={dividerSymbol} />}

          {/* Ordered Sections Body */}
          <div style={{ flex: 1 }}>
            {renderOrderedClassicSections({
              rows,
              sectionOrder,
              t,
              theme,
              formData,
              fontScale,
              prefix: 'cl',
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE 2: ELEGANT — Centered editorial decorative band
// ============================================================

export const BiodataPage1Elegant = ({
  formData,
  theme,
  dividerSymbol,
  headerText,
  language = 'en',
  showPhotoOnPage1 = false,
  photoShape = 'circle',
  privacyMode = false,
  fontScale = 1,
  sectionOrder = DEFAULT_SECTION_ORDER,
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];

  const titleMap = {
    personal: t.personalDetails,
    career: t.educationCareer,
    family: t.familyDetails,
    contact: t.contactInfo,
  };

  const ElegantRow = ({ label, value }) => {
    if (!value) return null;
    return (
      <div style={{ display: 'flex', padding: `${px(2.8, fontScale)} 0`, borderBottom: `0.5px solid ${theme.borderInner}` }}>
        <span style={{ fontSize: px(10, fontScale), color: theme.label, width: '112px', flexShrink: 0 }}>{label}</span>
        <span style={{ fontSize: px(10, fontScale), fontWeight: 600, color: theme.value, flex: 1, wordBreak: 'break-word' }}>{value}</span>
      </div>
    );
  };

  const splitGrid = (list, prefix) => {
    if (list.length <= 3) {
      return <div>{list.map(([l, v], i) => <ElegantRow key={`${prefix}${i}`} label={l} value={v} />)}</div>;
    }
    const mid = Math.ceil(list.length / 2);
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 22px' }}>
        <div>{list.slice(0, mid).map(([l, v], i) => <ElegantRow key={`${prefix}a${i}`} label={l} value={v} />)}</div>
        <div>{list.slice(mid).map(([l, v], i) => <ElegantRow key={`${prefix}b${i}`} label={l} value={v} />)}</div>
      </div>
    );
  };

  return (
    <div
      id={elementId}
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: theme.bg,
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div style={{ height: '8px', background: `linear-gradient(to right, ${theme.corner}, ${theme.accent}, ${theme.corner})` }} />

      {/* Header area */}
      <div style={{ padding: '14px 28px 12px', borderBottom: `1px solid ${theme.borderInner}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
        <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
          {headerText ? (
            <p style={{ fontSize: px(10.5, fontScale), color: theme.accent, fontFamily: 'Georgia, serif', letterSpacing: '0.08em', marginBottom: '4px' }}>
              {headerText}
            </p>
          ) : null}
          {!profilePhoto && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', margin: '2px 0' }}>
              <div style={{ width: '40px', height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent})` }} />
              {dividerSymbol && <span style={{ color: theme.accent, fontSize: '13px' }}>{dividerSymbol}</span>}
              <div style={{ width: '40px', height: '1px', background: `linear-gradient(to left, transparent, ${theme.accent})` }} />
            </div>
          )}
          <p style={{ fontSize: px(25, fontScale), fontWeight: 700, color: theme.name, margin: '4px 0 0', fontFamily: 'var(--font-cormorant), Georgia, serif', letterSpacing: '0.03em' }}>
            {formData.fullName || t.fullNamePlaceholder}
          </p>
          {formData.aboutMe && (
            <p style={{ fontSize: px(9.8, fontScale), color: theme.subtext, margin: profilePhoto ? '5px 0 0' : '5px auto 0', lineHeight: 1.5, maxWidth: '410px', fontStyle: 'italic' }}>
              {formData.aboutMe}
            </p>
          )}
        </div>
        {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={80} />}
      </div>

      {/* Ordered Content */}
      <div style={{ flex: 1, padding: '10px 28px', display: 'flex', flexDirection: 'column', gap: px(7, fontScale) }}>
        {normalizeOrder(sectionOrder).map((key) => {
          const list = rows[key] || [];
          if (list.length === 0) return null;
          return (
            <div key={`el-${key}`}>
              <div style={{ textAlign: 'center', margin: '2px 0 5px' }}>
                <span style={{ fontSize: px(9, fontScale), fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
                  {titleMap[key]}
                </span>
              </div>
              {splitGrid(list, `el-${key}`)}
            </div>
          );
        })}

        {formData.hobbies && (
          <div style={{ textAlign: 'center', marginTop: '2px' }}>
            <span style={{ fontSize: px(9, fontScale), fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
              {t.interests}
            </span>
            <p style={{ fontSize: px(9.8, fontScale), color: theme.value, marginTop: '2px' }}>
              {formData.hobbies.split(',').map((h) => h.trim()).filter(Boolean).join('  ·  ')}
            </p>
          </div>
        )}

        {formData.partnerExpectations && (
          <div style={{ textAlign: 'center', marginTop: '2px' }}>
            <span style={{ fontSize: px(9, fontScale), fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
              {t.partnerPreferences}
            </span>
            <p style={{ fontSize: px(9.8, fontScale), color: theme.value, marginTop: '2px', lineHeight: 1.45 }}>
              {formData.partnerExpectations}
            </p>
          </div>
        )}
      </div>

      <div style={{ height: '5px', background: `linear-gradient(to right, ${theme.corner}, ${theme.accent}, ${theme.corner})` }} />
    </div>
  );
};

// ============================================================
// TEMPLATE 3: ROYAL SIDEBAR — Modern two-tone profile layout
// ============================================================

export const BiodataPage1Sidebar = ({
  formData,
  theme,
  dividerSymbol,
  headerText,
  language = 'en',
  showPhotoOnPage1 = false,
  photoShape = 'circle',
  privacyMode = false,
  fontScale = 1,
  sectionOrder = DEFAULT_SECTION_ORDER,
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];
  const sidebarBg = theme.sidebarBg || theme.heading;
  const sidebarText = theme.sidebarText || '#FFFFFF';

  const titleMap = {
    personal: t.personalDetails,
    career: t.educationCareer,
    family: t.familyDetails,
    contact: t.contactInfo,
  };

  // Contact sits cleanly in sidebar; main right panel follows user's order for the remaining sections
  const mainOrder = normalizeOrder(sectionOrder).filter((k) => k !== 'contact');

  const SidebarHeading = ({ title }) => (
    <p
      style={{
        fontSize: px(8.5, fontScale),
        fontWeight: 700,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: theme.borderInner,
        borderBottom: `1px solid ${theme.accent}66`,
        paddingBottom: '4px',
        marginBottom: '6px',
      }}
    >
      {title}
    </p>
  );

  const MainHeading = ({ title }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: `${px(9, fontScale)} 0 ${px(5, fontScale)}` }}>
      <span style={{ fontSize: px(9.8, fontScale), fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.heading }}>
        {title}
      </span>
      <div style={{ flex: 1, height: '1px', backgroundColor: theme.borderInner }} />
    </div>
  );

  return (
    <div
      id={elementId}
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: '#FFFFFF',
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        display: 'flex',
        overflow: 'hidden',
      }}
    >
      {/* Left Accent Sidebar */}
      <div
        style={{
          width: '195px',
          backgroundColor: sidebarBg,
          color: sidebarText,
          padding: '20px 16px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          {headerText && (
            <p style={{ fontSize: px(9.5, fontScale), color: theme.borderInner, fontFamily: 'Georgia, serif', marginBottom: '8px' }}>
              {headerText}
            </p>
          )}
          {profilePhoto ? (
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
              <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={104} />
            </div>
          ) : (
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '9999px',
                border: `1.5px solid ${theme.borderInner}`,
                margin: '0 auto 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontFamily: 'var(--font-cormorant), Georgia, serif',
                fontWeight: 700,
                color: theme.borderInner,
                backgroundColor: 'rgba(255,255,255,0.08)',
              }}
            >
              {(formData.fullName || 'B').trim().charAt(0).toUpperCase()}
            </div>
          )}
          <p
            style={{
              fontSize: px(20, fontScale),
              fontWeight: 700,
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              lineHeight: 1.2,
              color: '#FFFFFF',
            }}
          >
            {formData.fullName || t.fullNamePlaceholder}
          </p>
          {formData.occupation && (
            <p style={{ fontSize: px(9.8, fontScale), color: theme.borderInner, marginTop: '4px' }}>
              {formData.occupation}
            </p>
          )}
          {dividerSymbol && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '6px' }}>
              <DividerIconSvg symbol={dividerSymbol} color={theme.accent} size={11} />
            </div>
          )}
        </div>

        {formData.aboutMe && (
          <div>
            <SidebarHeading title={t.aboutMe} />
            <p style={{ fontSize: px(9.3, fontScale), lineHeight: 1.5, color: 'rgba(255,255,255,0.9)' }}>
              {formData.aboutMe}
            </p>
          </div>
        )}

        {formData.hobbies && (
          <div>
            <SidebarHeading title={t.interests} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {formData.hobbies.split(',').map((h) => h.trim()).filter(Boolean).map((hobby, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: px(8.8, fontScale),
                    padding: '2px 7px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255,255,255,0.14)',
                    color: '#FFFFFF',
                  }}
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>
        )}

        {rows.contact.length > 0 && (
          <div style={{ marginTop: 'auto' }}>
            <SidebarHeading title={t.contactInfo} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {rows.contact.map(([l, v], i) => (
                <div key={`sc${i}`}>
                  <p style={{ fontSize: px(8.2, fontScale), color: theme.borderInner, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</p>
                  <p style={{ fontSize: px(9.3, fontScale), fontWeight: 500, color: '#FFFFFF', wordBreak: 'break-word' }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Main Panel */}
      <div style={{ flex: 1, padding: '18px 22px', backgroundColor: theme.bg, boxSizing: 'border-box', overflow: 'hidden' }}>
        <div style={{ borderBottom: `2px solid ${theme.accent}`, paddingBottom: '6px', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: px(11.5, fontScale), fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: theme.heading }}>
            {t.biodataTitle}
          </span>
          {formData.workLocation && (
            <span style={{ fontSize: px(9.3, fontScale), color: theme.subtext }}>{formData.workLocation}</span>
          )}
        </div>

        {mainOrder.map((key) => {
          const list = rows[key] || [];
          if (list.length === 0) return null;
          return (
            <div key={`sb-${key}`}>
              <MainHeading title={titleMap[key]} />
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {list.map(([l, v], i) => (
                    <DetailRow key={`sb-${key}-${i}`} label={l} value={v} theme={theme} fontScale={fontScale} baseSize={10} />
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}

        {formData.partnerExpectations && (
          <div>
            <MainHeading title={t.partnerPreferences} />
            <p style={{ fontSize: px(9.8, fontScale), color: theme.value, lineHeight: 1.5 }}>{formData.partnerExpectations}</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE 4: SHUBH VIVAH HERITAGE — Festive Indian Wedding Frame
// ============================================================

export const BiodataPage1Heritage = ({
  formData,
  theme,
  dividerSymbol,
  headerText,
  language = 'en',
  showPhotoOnPage1 = false,
  photoShape = 'rounded',
  privacyMode = false,
  fontScale = 1,
  sectionOrder = DEFAULT_SECTION_ORDER,
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];

  return (
    <div
      id={elementId}
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: theme.bg,
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        padding: '10px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          border: `3px double ${theme.border}`,
          padding: '4px',
          height: '100%',
          boxSizing: 'border-box',
          borderRadius: '6px',
        }}
      >
        <div
          style={{
            border: `1px solid ${theme.accent}`,
            height: '100%',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '3px',
            overflow: 'hidden',
          }}
        >
          {/* Festive Header Banner */}
          <div
            style={{
              background: `linear-gradient(135deg, ${theme.sidebarBg || theme.heading}, ${theme.corner})`,
              color: '#FFFFFF',
              padding: '12px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
            }}
          >
            <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
              {headerText && (
                <p style={{ fontSize: px(10.5, fontScale), color: theme.borderInner, fontFamily: 'Georgia, serif', letterSpacing: '0.08em', marginBottom: '2px' }}>
                  {headerText}
                </p>
              )}
              <p style={{ fontSize: px(8.8, fontScale), letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', marginBottom: '2px' }}>
                {dividerSymbol ? `${dividerSymbol}  ${t.biodataTitle}  ${dividerSymbol}` : t.biodataTitle}
              </p>
              <p style={{ fontSize: px(24, fontScale), fontWeight: 700, fontFamily: 'var(--font-cormorant), Georgia, serif', color: '#FFFFFF', margin: '2px 0 0' }}>
                {formData.fullName || t.fullNamePlaceholder}
              </p>
              {formData.aboutMe && (
                <p style={{ fontSize: px(9.5, fontScale), color: 'rgba(255,255,255,0.88)', marginTop: '4px', lineHeight: 1.45, maxWidth: '410px', marginInline: profilePhoto ? '0' : 'auto' }}>
                  {formData.aboutMe}
                </p>
              )}
            </div>
            {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={78} />}
          </div>

          {/* Ordered Sections Body */}
          <div style={{ flex: 1, padding: '10px 22px' }}>
            {renderOrderedClassicSections({
              rows,
              sectionOrder,
              t,
              theme,
              formData,
              fontScale,
              prefix: 'hr',
            })}
          </div>

          <div style={{ height: '10px', background: `linear-gradient(to right, ${theme.corner}, ${theme.accent}, ${theme.corner})` }} />
        </div>
      </div>
    </div>
  );
};

// ============================================================
// PAGE 2: PHOTO GALLERY TEMPLATE
// ============================================================

export const BiodataPage2 = ({ formData, theme }) => {
  const photos = formData.photos || [];
  if (photos.length === 0) return null;

  return (
    <div
      id="biodata-page2"
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: '#FFFFFF',
        fontFamily: 'var(--font-cormorant), Georgia, serif',
        padding: '28px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          border: `1.5px solid ${theme?.border || '#C9A96E'}`,
          padding: '22px',
          height: '100%',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '4px',
        }}
      >
        {formData.fullName && (
          <p style={{ textAlign: 'center', fontSize: '18px', fontWeight: 700, color: theme?.heading || '#6B2D3A', marginBottom: '16px' }}>
            {formData.fullName} — Photo Gallery
          </p>
        )}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: photos.length === 1 ? '1fr' : '1fr 1fr',
            gridTemplateRows: photos.length <= 2 ? '1fr' : '1fr 1fr',
            gap: '18px',
            width: '100%',
          }}
        >
          {photos.slice(0, 4).map((photo, i) => (
            <div
              key={i}
              style={{
                backgroundColor: '#FAFAFA',
                borderRadius: '6px',
                border: `1px solid ${theme?.borderInner || '#E5E7EB'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: '6px',
              }}
            >
              <img
                src={photo}
                alt={`Photo ${i + 1}`}
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  display: 'block',
                  borderRadius: '4px',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE 5: ROYAL JHAROKHA — Rajasthani Palace Scalloped Arch SVG
// ============================================================

const JharokhaArchSvg = ({ color, accent }) => (
  <svg width="260" height="40" viewBox="0 0 260 40" fill="none" style={{ display: 'block', margin: '0 auto' }}>
    <path
      d="M8 38 C22 38 26 24 44 24 C56 24 62 15 78 15 C92 15 98 9 114 9 C121 9 126 5 130 2 C134 5 139 9 146 9 C162 9 168 15 182 15 C198 15 204 24 216 24 C234 24 238 38 252 38"
      stroke={color}
      strokeWidth="1.8"
      fill="none"
    />
    <path
      d="M22 38 C34 38 38 28 54 28 C66 28 72 20 88 20 C100 20 106 14 118 14 C124 14 127 11 130 8 C133 11 136 14 142 14 C154 14 160 20 172 20 C188 20 194 28 206 28 C222 28 226 38 238 38"
      stroke={accent}
      strokeWidth="1"
      fill="none"
    />
    <circle cx="130" cy="2" r="2.2" fill={color} />
    <circle cx="8" cy="38" r="2" fill={accent} />
    <circle cx="252" cy="38" r="2" fill={accent} />
  </svg>
);

export const BiodataPage1Jharokha = ({
  formData,
  theme,
  dividerSymbol,
  headerText,
  language = 'en',
  showPhotoOnPage1 = false,
  photoShape = 'rounded',
  privacyMode = false,
  fontScale = 1,
  sectionOrder = DEFAULT_SECTION_ORDER,
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];

  return (
    <div
      id={elementId}
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: theme.bg,
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        padding: '12px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          border: `2px solid ${theme.border}`,
          padding: '5px',
          height: '100%',
          boxSizing: 'border-box',
          borderRadius: '14px 14px 4px 4px',
          position: 'relative',
        }}
      >
        <div
          style={{
            border: `1px solid ${theme.accent}`,
            padding: '12px 22px 14px',
            height: '100%',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '10px 10px 2px 2px',
          }}
        >
          {/* Scalloped Palace Arch Crown */}
          <JharokhaArchSvg color={theme.corner} accent={theme.accent} />

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', marginTop: '-4px' }}>
            <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
              {headerText && (
                <p style={{ fontSize: px(10, fontScale), color: theme.accent, fontFamily: 'Georgia, serif', letterSpacing: '0.06em' }}>
                  {headerText}
                </p>
              )}
              <p style={{ fontSize: px(24, fontScale), fontWeight: 700, color: theme.name, fontFamily: 'var(--font-cormorant), Georgia, serif', margin: '2px 0' }}>
                {formData.fullName || t.fullNamePlaceholder}
              </p>
              {formData.aboutMe && (
                <p style={{ fontSize: px(9.8, fontScale), color: theme.subtext, lineHeight: 1.5, maxWidth: '410px', margin: profilePhoto ? '3px 0 0' : '3px auto 0' }}>
                  {formData.aboutMe}
                </p>
              )}
            </div>
            {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={78} />}
          </div>
          <OrnamentalDivider theme={theme} symbol={dividerSymbol} />

          <div style={{ flex: 1 }}>
            {renderOrderedClassicSections({
              rows,
              sectionOrder,
              t,
              theme,
              formData,
              fontScale,
              prefix: 'jh',
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE 6: FLORAL MANDALA — Lotus Corner Mandala SVG Frame
// ============================================================

const MandalaCornerSvg = ({ color, accent, style }) => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" style={{ position: 'absolute', pointerEvents: 'none', ...style }}>
    <path d="M2 2 L54 2 M2 2 L2 54" stroke={color} strokeWidth="1.5" />
    <path d="M2 2 Q28 4 36 36 Q4 28 2 2 Z" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1" />
    <path d="M2 2 Q18 8 24 24 Q8 18 2 2 Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="0.9" />
    <circle cx="14" cy="14" r="3" fill={accent} />
    <circle cx="28" cy="9" r="1.8" fill={color} />
    <circle cx="9" cy="28" r="1.8" fill={color} />
    <path d="M2 40 Q18 36 26 26 Q36 18 40 2" stroke={accent} strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
  </svg>
);

const LotusBadgeSvg = ({ color, accent }) => (
  <svg width="46" height="22" viewBox="0 0 46 22" fill="none" style={{ display: 'block', margin: '0 auto 2px' }}>
    <path d="M23 2 C26 8 26 14 23 19 C20 14 20 8 23 2 Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.2" />
    <path d="M23 19 C17 15 13 10 13 6 C18 8 21 13 23 19 Z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.1" />
    <path d="M23 19 C29 15 33 10 33 6 C28 8 25 13 23 19 Z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.1" />
    <path d="M23 19 C14 19 8 16 4 12 C10 12 17 15 23 19 Z" stroke={color} strokeWidth="1" fill="none" />
    <path d="M23 19 C32 19 38 16 42 12 C36 12 29 15 23 19 Z" stroke={color} strokeWidth="1" fill="none" />
  </svg>
);

export const BiodataPage1Mandala = ({
  formData,
  theme,
  dividerSymbol,
  headerText,
  language = 'en',
  showPhotoOnPage1 = false,
  photoShape = 'circle',
  privacyMode = false,
  fontScale = 1,
  sectionOrder = DEFAULT_SECTION_ORDER,
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];

  return (
    <div
      id={elementId}
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: theme.bg,
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        padding: '12px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          height: '100%',
          border: `1.5px solid ${theme.border}`,
          padding: '16px 24px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '6px',
        }}
      >
        {/* 4 Mandala Corners */}
        <MandalaCornerSvg color={theme.corner} accent={theme.accent} style={{ top: '4px', left: '4px' }} />
        <MandalaCornerSvg color={theme.corner} accent={theme.accent} style={{ top: '4px', right: '4px', transform: 'scaleX(-1)' }} />
        <MandalaCornerSvg color={theme.corner} accent={theme.accent} style={{ bottom: '4px', left: '4px', transform: 'scaleY(-1)' }} />
        <MandalaCornerSvg color={theme.corner} accent={theme.accent} style={{ bottom: '4px', right: '4px', transform: 'scale(-1,-1)' }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '2px' }}>
          <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
            {!profilePhoto && <LotusBadgeSvg color={theme.corner} accent={theme.accent} />}
            {headerText && (
              <p style={{ fontSize: px(10, fontScale), color: theme.accent, fontFamily: 'Georgia, serif', letterSpacing: '0.06em' }}>
                {headerText}
              </p>
            )}
            <p style={{ fontSize: px(24, fontScale), fontWeight: 700, color: theme.name, fontFamily: 'var(--font-cormorant), Georgia, serif', margin: '2px 0' }}>
              {formData.fullName || t.fullNamePlaceholder}
            </p>
            {formData.aboutMe && (
              <p style={{ fontSize: px(9.8, fontScale), color: theme.subtext, lineHeight: 1.5, maxWidth: '410px', margin: profilePhoto ? '3px 0 0' : '3px auto 0' }}>
                {formData.aboutMe}
              </p>
            )}
          </div>
          {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={80} />}
        </div>
        <OrnamentalDivider theme={theme} symbol={dividerSymbol || '✿'} />

        <div style={{ flex: 1 }}>
          {renderOrderedClassicSections({
            rows,
            sectionOrder,
            t,
            theme,
            formData,
            fontScale,
            prefix: 'md',
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE 7: ISLAMIC ARABESQUE — Geometric Star & Mihrab Arch SVG
// ============================================================

const ArabesqueStarSvg = ({ color, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block' }}>
    <rect x="5" y="5" width="14" height="14" stroke={color} strokeWidth="1.3" fill={color} fillOpacity="0.12" />
    <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" stroke={color} strokeWidth="1.3" fill={color} fillOpacity="0.12" />
    <circle cx="12" cy="12" r="2.2" fill={color} />
  </svg>
);

const MihrabArchSvg = ({ color, accent }) => (
  <svg width="240" height="32" viewBox="0 0 240 32" fill="none" style={{ display: 'block', margin: '0 auto' }}>
    <path d="M12 30 Q60 28 120 3 Q180 28 228 30" stroke={color} strokeWidth="1.6" fill="none" />
    <path d="M30 30 Q72 26 120 8 Q168 26 210 30" stroke={accent} strokeWidth="1" fill="none" />
    <circle cx="120" cy="3" r="2.2" fill={accent} />
  </svg>
);

export const BiodataPage1Arabesque = ({
  formData,
  theme,
  headerText,
  language = 'en',
  showPhotoOnPage1 = false,
  photoShape = 'rounded',
  privacyMode = false,
  fontScale = 1,
  sectionOrder = DEFAULT_SECTION_ORDER,
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];

  return (
    <div
      id={elementId}
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: theme.bg,
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        padding: '12px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          height: '100%',
          border: `2px solid ${theme.border}`,
          padding: '4px',
          boxSizing: 'border-box',
          position: 'relative',
        }}
      >
        <div
          style={{
            height: '100%',
            border: `1px dashed ${theme.accent}`,
            padding: '14px 22px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          {/* 4 Geometric Rub-el-Hizb Corner Medallions */}
          <div style={{ position: 'absolute', top: '6px', left: '6px' }}><ArabesqueStarSvg color={theme.accent} size={18} /></div>
          <div style={{ position: 'absolute', top: '6px', right: '6px' }}><ArabesqueStarSvg color={theme.accent} size={18} /></div>
          <div style={{ position: 'absolute', bottom: '6px', left: '6px' }}><ArabesqueStarSvg color={theme.accent} size={18} /></div>
          <div style={{ position: 'absolute', bottom: '6px', right: '6px' }}><ArabesqueStarSvg color={theme.accent} size={18} /></div>

          <MihrabArchSvg color={theme.heading} accent={theme.accent} />

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginTop: '-2px' }}>
            <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
              {headerText && (
                <p style={{ fontSize: px(10.5, fontScale), color: theme.accent, fontFamily: 'Georgia, serif', fontStyle: 'italic', marginBottom: '2px' }}>
                  {headerText}
                </p>
              )}
              <p style={{ fontSize: px(24, fontScale), fontWeight: 700, color: theme.name, fontFamily: 'var(--font-cormorant), Georgia, serif', margin: '2px 0' }}>
                {formData.fullName || t.fullNamePlaceholder}
              </p>
              {formData.aboutMe && (
                <p style={{ fontSize: px(9.8, fontScale), color: theme.subtext, lineHeight: 1.5, maxWidth: '410px', margin: profilePhoto ? '3px 0 0' : '3px auto 0' }}>
                  {formData.aboutMe}
                </p>
              )}
            </div>
            {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={78} />}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', margin: '5px 0' }}>
            <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent})` }} />
            <ArabesqueStarSvg color={theme.heading} size={14} />
            <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, transparent, ${theme.accent})` }} />
          </div>

          <div style={{ flex: 1 }}>
            {renderOrderedClassicSections({
              rows,
              sectionOrder,
              t,
              theme,
              formData,
              fontScale,
              prefix: 'ar',
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE 8: SOUTH INDIAN TEMPLE GOLD — Silk & Toran SVG Motif
// ============================================================

const ToranGarlandSvg = ({ color, accent }) => (
  <svg width="100%" height="24" viewBox="0 0 540 24" preserveAspectRatio="none" fill="none" style={{ display: 'block' }}>
    <path d="M0 4 Q45 22 90 4 Q135 22 180 4 Q225 22 270 4 Q315 22 360 4 Q405 22 450 4 Q495 22 540 4" stroke={accent} strokeWidth="1.6" fill="none" />
    {[45, 135, 225, 315, 405, 495].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="15" r="3" fill={color} />
        <circle cx={cx} cy="20" r="1.4" fill={accent} />
      </g>
    ))}
  </svg>
);

export const BiodataPage1Temple = ({
  formData,
  theme,
  dividerSymbol,
  headerText,
  language = 'en',
  showPhotoOnPage1 = false,
  photoShape = 'rounded',
  privacyMode = false,
  fontScale = 1,
  sectionOrder = DEFAULT_SECTION_ORDER,
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];

  return (
    <div
      id={elementId}
      style={{
        width: '595px',
        height: '842px',
        backgroundColor: theme.bg,
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
        padding: '10px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Kanchipuram-style silk gold border */}
      <div
        style={{
          height: '100%',
          border: `4px solid ${theme.heading}`,
          padding: '3px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            height: '100%',
            border: `2px solid ${theme.accent}`,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Top festive toran */}
          <div style={{ backgroundColor: `${theme.accent}18`, padding: '4px 12px 2px', borderBottom: `1px solid ${theme.borderInner}` }}>
            <ToranGarlandSvg color={theme.heading} accent={theme.accent} />
          </div>

          <div style={{ flex: 1, padding: '10px 22px 12px', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '2px' }}>
              <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
                {headerText && (
                  <p style={{ fontSize: px(10.5, fontScale), color: theme.heading, fontWeight: 600, fontFamily: 'Georgia, serif', marginBottom: '2px' }}>
                    {headerText}
                  </p>
                )}
                <p style={{ fontSize: px(8.5, fontScale), letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.accent, fontWeight: 700 }}>
                  {t.biodataTitle}
                </p>
                <p style={{ fontSize: px(24, fontScale), fontWeight: 700, color: theme.name, fontFamily: 'var(--font-cormorant), Georgia, serif', margin: '2px 0' }}>
                  {formData.fullName || t.fullNamePlaceholder}
                </p>
                {formData.aboutMe && (
                  <p style={{ fontSize: px(9.8, fontScale), color: theme.subtext, lineHeight: 1.5, maxWidth: '410px', margin: profilePhoto ? '3px 0 0' : '3px auto 0' }}>
                    {formData.aboutMe}
                  </p>
                )}
              </div>
              {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={78} />}
            </div>

            <OrnamentalDivider theme={theme} symbol={dividerSymbol || '✦'} />

            <div style={{ flex: 1 }}>
              {renderOrderedClassicSections({
                rows,
                sectionOrder,
                t,
                theme,
                formData,
                fontScale,
                prefix: 'tp',
              })}
            </div>
          </div>

          {/* Bottom silk border band */}
          <div style={{ height: '8px', background: `repeating-linear-gradient(90deg, ${theme.heading} 0 14px, ${theme.accent} 14px 28px)` }} />
        </div>
      </div>
    </div>
  );
};

export const TEMPLATE_COMPONENTS = {
  classic: BiodataPage1Classic,
  elegant: BiodataPage1Elegant,
  sidebar: BiodataPage1Sidebar,
  heritage: BiodataPage1Heritage,
  jharokha: BiodataPage1Jharokha,
  mandala: BiodataPage1Mandala,
  arabesque: BiodataPage1Arabesque,
  temple: BiodataPage1Temple,
};
