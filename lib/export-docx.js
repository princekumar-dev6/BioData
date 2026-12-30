import {
  BIODATA_LABELS,
  DEFAULT_SECTION_ORDER,
  buildBiodataRows,
} from '@/lib/biodata-i18n';

const stripHash = (hex, fallback = '6B2D3A') =>
  (hex || fallback).replace(/^#/, '').toUpperCase();

const dataUrlToUint8Array = (dataUrl) => {
  const base64 = dataUrl.split(',')[1];
  if (!base64) return null;
  if (typeof window !== 'undefined' && typeof window.atob === 'function') {
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return Uint8Array.from(Buffer.from(base64, 'base64'));
};

const getImageType = (dataUrl) => {
  if (!dataUrl) return 'jpg';
  if (dataUrl.startsWith('data:image/png')) return 'png';
  return 'jpg';
};

/**
 * Generates an editable Microsoft Word (.docx) marriage biodata document
 * 100% client-side using the `docx` library (dynamically imported on click).
 */
export async function generateBiodataDocx({
  formData,
  theme,
  headerText = '',
  language = 'en',
  privacyMode = false,
  sectionOrder = DEFAULT_SECTION_ORDER,
  showPhotoOnPage1 = false,
}) {
  const docx = await import('docx');
  const {
    Document,
    Packer,
    Paragraph,
    TextRun,
    Table,
    TableRow,
    TableCell,
    WidthType,
    AlignmentType,
    BorderStyle,
    ImageRun,
    ShadingType,
  } = docx;

  const t = BIODATA_LABELS[language] || BIODATA_LABELS.en;
  const rows = buildBiodataRows(formData, t, privacyMode);
  const headingHex = stripHash(theme?.heading, '6B2D3A');
  const accentHex = stripHash(theme?.accent, 'C9A96E');
  const labelHex = stripHash(theme?.label, '6B7280');
  const valueHex = stripHash(theme?.value, '1F2937');
  const borderInnerHex = stripHash(theme?.borderInner, 'E5E7EB');

  const sectionTitleMap = {
    personal: t.personalDetails,
    career: t.educationCareer,
    family: t.familyDetails,
    contact: t.contactInfo,
  };

  const noBorder = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const rowBorderBottom = { style: BorderStyle.SINGLE, size: 4, color: borderInnerHex };

  const children = [];

  // Optional community blessing
  if (headerText) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: headerText,
            size: 22,
            color: accentHex,
            font: 'Georgia',
          }),
        ],
      })
    );
  }

  // Biodata Title
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: t.biodataTitle.toUpperCase(),
          size: 18,
          bold: true,
          color: labelHex,
          font: 'Calibri',
        }),
      ],
    })
  );

  // Full Name
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: formData.fullName || t.fullNamePlaceholder,
          size: 44,
          bold: true,
          color: headingHex,
          font: 'Georgia',
        }),
      ],
    })
  );

  // Optional Page 1 Profile Photo
  const primaryPhoto = showPhotoOnPage1 && (formData.photos || [])[0];
  if (primaryPhoto) {
    const imgBytes = dataUrlToUint8Array(primaryPhoto);
    if (imgBytes) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 160 },
          children: [
            new ImageRun({
              data: imgBytes,
              type: getImageType(primaryPhoto),
              transformation: { width: 110, height: 132 },
            }),
          ],
        })
      );
    }
  }

  // About Me
  if (formData.aboutMe) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [
          new TextRun({
            text: formData.aboutMe,
            italics: true,
            size: 20,
            color: labelHex,
            font: 'Calibri',
          }),
        ],
      })
    );
  }

  // Render sections in user's chosen order
  const orderedKeys =
    Array.isArray(sectionOrder) && sectionOrder.length === 4
      ? sectionOrder
      : DEFAULT_SECTION_ORDER;

  const makeSectionBlock = (title, pairList) => {
    if (!pairList || pairList.length === 0) return;

    children.push(
      new Paragraph({
        spacing: { before: 180, after: 100 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 8, color: accentHex },
        },
        children: [
          new TextRun({
            text: title.toUpperCase(),
            bold: true,
            size: 22,
            color: headingHex,
            font: 'Calibri',
          }),
        ],
      })
    );

    const tableRows = pairList.map(
      ([label, val]) =>
        new TableRow({
          children: [
            new TableCell({
              width: { size: 36, type: WidthType.PERCENTAGE },
              borders: { top: noBorder, left: noBorder, right: noBorder, bottom: rowBorderBottom },
              margins: { top: 60, bottom: 60, left: 60, right: 60 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: label,
                      size: 21,
                      color: labelHex,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 64, type: WidthType.PERCENTAGE },
              borders: { top: noBorder, left: noBorder, right: noBorder, bottom: rowBorderBottom },
              margins: { top: 60, bottom: 60, left: 60, right: 60 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: String(val),
                      bold: true,
                      size: 21,
                      color: valueHex,
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
    );

    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: tableRows,
      })
    );
  };

  for (const key of orderedKeys) {
    makeSectionBlock(sectionTitleMap[key], rows[key]);
  }

  // Hobbies / Interests
  if (formData.hobbies) {
    children.push(
      new Paragraph({
        spacing: { before: 180, after: 80 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 8, color: accentHex },
        },
        children: [
          new TextRun({
            text: t.interests.toUpperCase(),
            bold: true,
            size: 22,
            color: headingHex,
            font: 'Calibri',
          }),
        ],
      })
    );
    children.push(
      new Paragraph({
        spacing: { after: 120 },
        children: [
          new TextRun({
            text: formData.hobbies
              .split(',')
              .map((h) => h.trim())
              .filter(Boolean)
              .join('  ·  '),
            size: 21,
            color: valueHex,
            font: 'Calibri',
          }),
        ],
      })
    );
  }

  // Partner Preferences
  if (formData.partnerExpectations) {
    children.push(
      new Paragraph({
        spacing: { before: 160, after: 80 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 8, color: accentHex },
        },
        children: [
          new TextRun({
            text: t.partnerPreferences.toUpperCase(),
            bold: true,
            size: 22,
            color: headingHex,
            font: 'Calibri',
          }),
        ],
      })
    );
    children.push(
      new Paragraph({
        spacing: { after: 120 },
        shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'FAF7F2' },
        children: [
          new TextRun({
            text: formData.partnerExpectations,
            size: 21,
            color: valueHex,
            font: 'Calibri',
          }),
        ],
      })
    );
  }

  const doc = new Document({
    creator: 'FreeShaadiBiodata',
    title: `${formData.fullName || 'Marriage'} Biodata`,
    description: 'Editable Indian Marriage Biodata generated on FreeShaadiBiodata.in',
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, right: 860, bottom: 720, left: 860 },
            borders: {
              pageBorderTop: { style: BorderStyle.DOUBLE, size: 12, space: 16, color: accentHex },
              pageBorderBottom: { style: BorderStyle.DOUBLE, size: 12, space: 16, color: accentHex },
              pageBorderLeft: { style: BorderStyle.DOUBLE, size: 12, space: 16, color: accentHex },
              pageBorderRight: { style: BorderStyle.DOUBLE, size: 12, space: 16, color: accentHex },
            },
          },
        },
        children,
      },
    ],
  });

  return Packer.toBlob ? Packer.toBlob(doc) : Packer.toBuffer(doc);
}
