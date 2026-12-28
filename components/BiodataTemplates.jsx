'use client';

import { BIODATA_LABELS } from '@/lib/biodata-i18n';

// ============================================================
// SHARED HELPERS & SUB-COMPONENTS
// ============================================================

const getSectionFlags = (formData) => {
  const cf = formData.customFields || {};
  const hasCF = (key) => (cf[key] || []).some((f) => f.label && f.value);

  const hasPersonal = Boolean(
    formData.dateOfBirth || formData.timeOfBirth || formData.placeOfBirth ||
    formData.age || formData.gender || formData.height || formData.weight ||
    formData.complexion || formData.bloodGroup || formData.diet ||
    formData.maritalStatus || formData.religion || formData.caste ||
    formData.subCaste || formData.gotra || formData.rashi ||
    formData.nakshatra || formData.manglik || formData.motherTongue ||
    hasCF('personal')
  );

  const hasCareer = Boolean(
    formData.education || formData.college || formData.occupation ||
    formData.company || formData.annualIncome || formData.totalEXP ||
    formData.workLocation || hasCF('career')
  );

  const hasFamily = Boolean(
    formData.fatherName || formData.fatherOccupation ||
    formData.motherName || formData.motherOccupation ||
    formData.brothers || formData.sisters || formData.familyType ||
    formData.nativePlace || hasCF('family')
  );

  const hasContact = Boolean(
    formData.contactNumber || formData.email || formData.address || hasCF('contact')
  );

  return { hasPersonal, hasCareer, hasFamily, hasContact };
};

const getRows = (formData, t) => {
  const cf = formData.customFields || {};
  const cleanCF = (key) => (cf[key] || []).filter((f) => f.label && f.value).map((f) => [f.label, f.value]);

  const personal = [
    [t.dateOfBirth, formData.dateOfBirth],
    [t.timeOfBirth, formData.timeOfBirth],
    [t.placeOfBirth, formData.placeOfBirth],
    [t.age, formData.age ? `${formData.age} ${t.yearsSuffix}` : ''],
    [t.gender, formData.gender],
    [t.height, formData.height],
    [t.weight, formData.weight ? `${formData.weight} kg` : ''],
    [t.complexion, formData.complexion],
    [t.bloodGroup, formData.bloodGroup],
    [t.diet, formData.diet],
    [t.maritalStatus, formData.maritalStatus],
    [t.religion, formData.religion],
    [t.caste, formData.caste],
    [t.subCaste, formData.subCaste],
    [t.gotra, formData.gotra],
    [t.rashi, formData.rashi],
    [t.nakshatra, formData.nakshatra],
    [t.manglik, formData.manglik],
    [t.motherTongue, formData.motherTongue],
    ...cleanCF('personal'),
  ].filter(([, v]) => Boolean(v));

  const career = [
    [t.education, formData.education],
    [t.college, formData.college],
    [t.occupation, formData.occupation],
    [t.company, formData.company],
    [t.annualIncome, formData.annualIncome],
    [t.workLocation, formData.workLocation],
    [t.experience, formData.totalEXP],
    ...cleanCF('career'),
  ].filter(([, v]) => Boolean(v));

  const family = [
    [t.fatherName, formData.fatherName],
    [t.fatherOccupation, formData.fatherOccupation],
    [t.motherName, formData.motherName],
    [t.motherOccupation, formData.motherOccupation],
    [t.brothers, formData.brothers],
    [t.sisters, formData.sisters],
    [t.familyType, formData.familyType],
    [t.nativePlace, formData.nativePlace],
    ...cleanCF('family'),
  ].filter(([, v]) => Boolean(v));

  const contact = [
    [t.contactNo, formData.contactNumber],
    [t.email, formData.email],
    [t.address, formData.address],
    ...cleanCF('contact'),
  ].filter(([, v]) => Boolean(v));

  return { personal, career, family, contact };
};

const getPhotoRadius = (photoShape) => {
  if (photoShape === 'circle') return '9999px';
  if (photoShape === 'square') return '3px';
  return '10px';
};

const ProfilePhotoBox = ({ photo, theme, photoShape = 'rounded', size = 86 }) => {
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
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '6px 0' }}>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent}, transparent)` }} />
    {symbol && (
      <div style={{ margin: '0 10px', color: theme.accent, fontSize: '11px', lineHeight: 1, position: 'relative', top: '-1px' }}>
        {symbol}
      </div>
    )}
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent}, transparent)` }} />
  </div>
);

const SectionTitle = ({ title, theme }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0 6px' }}>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, transparent, ${theme.accent})` }} />
    <span
      style={{
        fontSize: '9px',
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

const DetailRow = ({ label, value, theme, fontSize = '10.5px' }) => {
  if (!value) return null;
  return (
    <tr>
      <td
        style={{
          padding: '2.5px 0',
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
          padding: '2.5px 6px',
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
          padding: '2.5px 0',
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
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const { hasPersonal, hasCareer, hasFamily, hasContact } = getSectionFlags(formData);
  const rows = getRows(formData, t);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];
  const familyMid = Math.ceil(rows.family.length / 2);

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
            padding: '18px 22px',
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
                <p style={{ fontSize: '10.5px', marginBottom: '3px', color: theme.accent, fontFamily: 'Georgia, serif', letterSpacing: '0.05em' }}>
                  {headerText}
                </p>
              ) : null}
              {!profilePhoto && <OrnamentalDivider theme={theme} symbol={dividerSymbol} />}
              <p
                style={{
                  fontSize: '23px',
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
                    fontSize: '10px',
                    lineHeight: 1.55,
                    color: theme.subtext,
                    maxWidth: profilePhoto ? '410px' : '440px',
                    margin: profilePhoto ? '4px 0 0' : '4px auto 0',
                  }}
                >
                  {formData.aboutMe}
                </p>
              )}
            </div>
            {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={82} />}
          </div>
          {profilePhoto && <OrnamentalDivider theme={theme} symbol={dividerSymbol} />}

          {/* Body */}
          <div style={{ flex: 1 }}>
            {(hasPersonal || hasCareer) && (
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  {hasPersonal && (
                    <>
                      <SectionTitle title={t.personalDetails} theme={theme} />
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                          {rows.personal.map(([l, v], i) => (
                            <DetailRow key={`p${i}`} label={l} value={v} theme={theme} />
                          ))}
                        </tbody>
                      </table>
                    </>
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  {hasCareer && (
                    <>
                      <SectionTitle title={t.educationCareer} theme={theme} />
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                          {rows.career.map(([l, v], i) => (
                            <DetailRow key={`c${i}`} label={l} value={v} theme={theme} />
                          ))}
                        </tbody>
                      </table>
                    </>
                  )}

                  {formData.hobbies && (
                    <div style={{ marginTop: '8px' }}>
                      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.heading, marginBottom: '3px' }}>
                        {t.interests}
                      </p>
                      <p style={{ fontSize: '10px', color: theme.value, lineHeight: 1.55 }}>
                        {formData.hobbies.split(',').map((h) => h.trim()).filter(Boolean).join('  |  ')}
                      </p>
                    </div>
                  )}

                  {formData.partnerExpectations && (
                    <div style={{ marginTop: '8px' }}>
                      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.heading, marginBottom: '3px' }}>
                        {t.partnerPreferences}
                      </p>
                      <p style={{ fontSize: '10px', color: theme.value, lineHeight: 1.55 }}>
                        {formData.partnerExpectations}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Balanced 2-Column Family Details */}
            {hasFamily && (
              <div>
                <SectionTitle title={t.familyDetails} theme={theme} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                      {rows.family.slice(0, familyMid).map(([l, v], i) => (
                        <DetailRow key={`f1${i}`} label={l} value={v} theme={theme} />
                      ))}
                    </tbody>
                  </table>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                      {rows.family.slice(familyMid).map(([l, v], i) => (
                        <DetailRow key={`f2${i}`} label={l} value={v} theme={theme} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Contact Info */}
            {hasContact && (
              <div>
                <SectionTitle title={t.contactInfo} theme={theme} />
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {rows.contact.map(([l, v], i) => (
                      <DetailRow key={`ct${i}`} label={l} value={v} theme={theme} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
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
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const { hasPersonal, hasCareer, hasFamily, hasContact } = getSectionFlags(formData);
  const rows = getRows(formData, t);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];

  const ElegantRow = ({ label, value }) => {
    if (!value) return null;
    return (
      <div style={{ display: 'flex', padding: '3px 0', borderBottom: `0.5px solid ${theme.borderInner}` }}>
        <span style={{ fontSize: '10px', color: theme.label, width: '112px', flexShrink: 0 }}>{label}</span>
        <span style={{ fontSize: '10px', fontWeight: 600, color: theme.value, flex: 1, wordBreak: 'break-word' }}>{value}</span>
      </div>
    );
  };

  const splitGrid = (list, prefix) => {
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
      <div style={{ padding: '16px 28px 14px', borderBottom: `1px solid ${theme.borderInner}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
        <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
          {headerText ? (
            <p style={{ fontSize: '10.5px', color: theme.accent, fontFamily: 'Georgia, serif', letterSpacing: '0.08em', marginBottom: '4px' }}>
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
          <p style={{ fontSize: '26px', fontWeight: 700, color: theme.name, margin: '4px 0 0', fontFamily: 'var(--font-cormorant), Georgia, serif', letterSpacing: '0.03em' }}>
            {formData.fullName || t.fullNamePlaceholder}
          </p>
          {formData.aboutMe && (
            <p style={{ fontSize: '10px', color: theme.subtext, margin: profilePhoto ? '6px 0 0' : '6px auto 0', lineHeight: 1.55, maxWidth: '410px', fontStyle: 'italic' }}>
              {formData.aboutMe}
            </p>
          )}
        </div>
        {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={82} />}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '12px 28px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {hasPersonal && (
          <div>
            <div style={{ textAlign: 'center', margin: '2px 0 6px' }}>
              <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
                {t.personalDetails}
              </span>
            </div>
            {splitGrid(rows.personal, 'ep')}
          </div>
        )}

        {hasCareer && (
          <div>
            <div style={{ textAlign: 'center', margin: '4px 0 6px' }}>
              <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
                {t.educationCareer}
              </span>
            </div>
            {splitGrid(rows.career, 'ec')}
          </div>
        )}

        {hasFamily && (
          <div>
            <div style={{ textAlign: 'center', margin: '4px 0 6px' }}>
              <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
                {t.familyDetails}
              </span>
            </div>
            {splitGrid(rows.family, 'ef')}
          </div>
        )}

        {hasContact && (
          <div>
            <div style={{ textAlign: 'center', margin: '4px 0 6px' }}>
              <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
                {t.contactInfo}
              </span>
            </div>
            {rows.contact.map(([l, v], i) => <ElegantRow key={`ect${i}`} label={l} value={v} />)}
          </div>
        )}

        {formData.hobbies && (
          <div style={{ textAlign: 'center', marginTop: '2px' }}>
            <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
              {t.interests}
            </span>
            <p style={{ fontSize: '10px', color: theme.value, marginTop: '3px' }}>
              {formData.hobbies.split(',').map((h) => h.trim()).filter(Boolean).join('  ·  ')}
            </p>
          </div>
        )}

        {formData.partnerExpectations && (
          <div style={{ textAlign: 'center', marginTop: '2px' }}>
            <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: theme.heading }}>
              {t.partnerPreferences}
            </span>
            <p style={{ fontSize: '10px', color: theme.value, marginTop: '3px', lineHeight: 1.45 }}>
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
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const { hasPersonal, hasCareer, hasFamily, hasContact } = getSectionFlags(formData);
  const rows = getRows(formData, t);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];
  const sidebarBg = theme.sidebarBg || theme.heading;
  const sidebarText = theme.sidebarText || '#FFFFFF';

  const SidebarHeading = ({ title }) => (
    <p
      style={{
        fontSize: '8.5px',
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
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0 6px' }}>
      <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.heading }}>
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
          padding: '22px 16px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          {headerText && (
            <p style={{ fontSize: '9.5px', color: theme.borderInner, fontFamily: 'Georgia, serif', marginBottom: '8px' }}>
              {headerText}
            </p>
          )}
          {profilePhoto ? (
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
              <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={108} />
            </div>
          ) : (
            <div
              style={{
                width: '74px',
                height: '74px',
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
              fontSize: '20px',
              fontWeight: 700,
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              lineHeight: 1.2,
              color: '#FFFFFF',
            }}
          >
            {formData.fullName || t.fullNamePlaceholder}
          </p>
          {formData.occupation && (
            <p style={{ fontSize: '10px', color: theme.borderInner, marginTop: '4px' }}>
              {formData.occupation}
            </p>
          )}
          {dividerSymbol && (
            <p style={{ fontSize: '10px', color: theme.accent, marginTop: '6px' }}>{dividerSymbol}</p>
          )}
        </div>

        {formData.aboutMe && (
          <div>
            <SidebarHeading title={t.aboutMe} />
            <p style={{ fontSize: '9.5px', lineHeight: 1.55, color: 'rgba(255,255,255,0.9)' }}>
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
                    fontSize: '9px',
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

        {hasContact && (
          <div style={{ marginTop: 'auto' }}>
            <SidebarHeading title={t.contactInfo} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {rows.contact.map(([l, v], i) => (
                <div key={`sc${i}`}>
                  <p style={{ fontSize: '8.5px', color: theme.borderInner, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</p>
                  <p style={{ fontSize: '9.5px', fontWeight: 500, color: '#FFFFFF', wordBreak: 'break-word' }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Main Panel */}
      <div style={{ flex: 1, padding: '20px 24px', backgroundColor: theme.bg, boxSizing: 'border-box', overflow: 'hidden' }}>
        <div style={{ borderBottom: `2px solid ${theme.accent}`, paddingBottom: '6px', marginBottom: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: theme.heading }}>
            {t.biodataTitle}
          </span>
          {formData.workLocation && (
            <span style={{ fontSize: '9.5px', color: theme.subtext }}>{formData.workLocation}</span>
          )}
        </div>

        {hasPersonal && (
          <div>
            <MainHeading title={t.personalDetails} />
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {rows.personal.map(([l, v], i) => (
                  <DetailRow key={`sp${i}`} label={l} value={v} theme={theme} fontSize="10px" />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {hasCareer && (
          <div>
            <MainHeading title={t.educationCareer} />
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {rows.career.map(([l, v], i) => (
                  <DetailRow key={`sca${i}`} label={l} value={v} theme={theme} fontSize="10px" />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {hasFamily && (
          <div>
            <MainHeading title={t.familyDetails} />
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {rows.family.map(([l, v], i) => (
                  <DetailRow key={`sf${i}`} label={l} value={v} theme={theme} fontSize="10px" />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {formData.partnerExpectations && (
          <div>
            <MainHeading title={t.partnerPreferences} />
            <p style={{ fontSize: '10px', color: theme.value, lineHeight: 1.55 }}>{formData.partnerExpectations}</p>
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
  elementId = 'biodata-page1',
}) => {
  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const { hasPersonal, hasCareer, hasFamily, hasContact } = getSectionFlags(formData);
  const rows = getRows(formData, t);
  const profilePhoto = showPhotoOnPage1 && (formData.photos || [])[0];
  const familyMid = Math.ceil(rows.family.length / 2);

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
      {/* Triple festive wedding border */}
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
              padding: '14px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
            }}
          >
            <div style={{ flex: 1, textAlign: profilePhoto ? 'left' : 'center' }}>
              {headerText && (
                <p style={{ fontSize: '11px', color: theme.borderInner, fontFamily: 'Georgia, serif', letterSpacing: '0.08em', marginBottom: '2px' }}>
                  {headerText}
                </p>
              )}
              <p style={{ fontSize: '9px', letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', marginBottom: '2px' }}>
                {dividerSymbol ? `${dividerSymbol}  ${t.biodataTitle}  ${dividerSymbol}` : t.biodataTitle}
              </p>
              <p style={{ fontSize: '25px', fontWeight: 700, fontFamily: 'var(--font-cormorant), Georgia, serif', color: '#FFFFFF', margin: '2px 0 0' }}>
                {formData.fullName || t.fullNamePlaceholder}
              </p>
              {formData.aboutMe && (
                <p style={{ fontSize: '9.5px', color: 'rgba(255,255,255,0.88)', marginTop: '4px', lineHeight: 1.5, maxWidth: '410px', marginInline: profilePhoto ? '0' : 'auto' }}>
                  {formData.aboutMe}
                </p>
              )}
            </div>
            {profilePhoto && <ProfilePhotoBox photo={profilePhoto} theme={theme} photoShape={photoShape} size={80} />}
          </div>

          {/* Content */}
          <div style={{ flex: 1, padding: '12px 22px' }}>
            {(hasPersonal || hasCareer) && (
              <div style={{ display: 'flex', gap: '18px' }}>
                <div style={{ flex: 1 }}>
                  {hasPersonal && (
                    <>
                      <SectionTitle title={t.personalDetails} theme={theme} />
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                          {rows.personal.map(([l, v], i) => (
                            <DetailRow key={`hp${i}`} label={l} value={v} theme={theme} />
                          ))}
                        </tbody>
                      </table>
                    </>
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  {hasCareer && (
                    <>
                      <SectionTitle title={t.educationCareer} theme={theme} />
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>
                          {rows.career.map(([l, v], i) => (
                            <DetailRow key={`hc${i}`} label={l} value={v} theme={theme} />
                          ))}
                        </tbody>
                      </table>
                    </>
                  )}

                  {formData.hobbies && (
                    <div style={{ marginTop: '8px' }}>
                      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.heading, marginBottom: '3px' }}>
                        {t.interests}
                      </p>
                      <p style={{ fontSize: '10px', color: theme.value, lineHeight: 1.5 }}>
                        {formData.hobbies.split(',').map((h) => h.trim()).filter(Boolean).join('  ·  ')}
                      </p>
                    </div>
                  )}

                  {formData.partnerExpectations && (
                    <div style={{ marginTop: '8px' }}>
                      <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: theme.heading, marginBottom: '3px' }}>
                        {t.partnerPreferences}
                      </p>
                      <p style={{ fontSize: '10px', color: theme.value, lineHeight: 1.5 }}>
                        {formData.partnerExpectations}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {hasFamily && (
              <div>
                <SectionTitle title={t.familyDetails} theme={theme} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 18px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                      {rows.family.slice(0, familyMid).map(([l, v], i) => (
                        <DetailRow key={`hf1${i}`} label={l} value={v} theme={theme} />
                      ))}
                    </tbody>
                  </table>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                      {rows.family.slice(familyMid).map(([l, v], i) => (
                        <DetailRow key={`hf2${i}`} label={l} value={v} theme={theme} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {hasContact && (
              <div>
                <SectionTitle title={t.contactInfo} theme={theme} />
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {rows.contact.map(([l, v], i) => (
                      <DetailRow key={`hct${i}`} label={l} value={v} theme={theme} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Bottom ornamental strip */}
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
