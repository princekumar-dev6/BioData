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

const OrnamentalDivider = ({ theme, symbol }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '5px 0' }}>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent}, transparent)` }} />
    {symbol && (
      <div style={{ margin: '0 10px', color: theme.accent, fontSize: '11px', lineHeight: 1, position: 'relative', top: '-1px' }}>
        {symbol}
      </div>
    )}
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent}, transparent)` }} />
  </div>
);

const SectionTitle = ({ title, theme, fontScale = 1 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: `${px(9, fontScale)} 0 ${px(5, fontScale)}` }}>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent})` }} />
    <span
      style={{
        fontSize: px(9, fontScale),
        fontWeight: 700,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: theme.heading,
        whiteSpace: 'nowrap',
        fontFamily: 'var(--font-jakarta), "Segoe UI", sans-serif',
      }}
    >
      {title}
    </span>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, transparent, ${theme.accent})` }} />
  </div>
);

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
  showPhotoOnPage1 = true,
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
  showPhotoOnPage1 = true,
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
  showPhotoOnPage1 = true,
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
            <p style={{ fontSize: '10px', color: theme.accent, marginTop: '5px' }}>{dividerSymbol}</p>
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
  showPhotoOnPage1 = true,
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

export const TEMPLATE_COMPONENTS = {
  classic: BiodataPage1Classic,
  elegant: BiodataPage1Elegant,
  sidebar: BiodataPage1Sidebar,
  heritage: BiodataPage1Heritage,
};
