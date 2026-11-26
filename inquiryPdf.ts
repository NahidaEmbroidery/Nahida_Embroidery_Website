
import PDFDocument from 'pdfkit';
import fs from 'node:fs';
import path from 'node:path';

export interface InquiryPdfData {
  referenceId: string;
  submittedAt: string;
  companyName: string;
  contactPerson: string;
  email: string;
  country: string;
  websiteUrl?: string;
  inquiryType?: string;
  productCategory: string;
  orderQuantity: number;
  designPreference: string;
  specifications: string;
  expectedDeliveryDate?: string;
  additionalRequirements?: string;
  attachment?: {
    originalName: string;
    storedFileName: string;
    sizeBytes: number;
    mimeType: string;
  };
}

const COLORS = {
  navy: '#0B1D38',
  gold: '#B08A60',
  ivory: '#F4F0E8',
  white: '#FFFFFF',
  border: '#D7C8B6',
  text: '#17233A',
  muted: '#8A765E',
};

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 42;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;

function clean(value?: string | number): string {
  return value === undefined || value === null || value === ''
    ? 'Not provided'
    : String(value);
}

export function generateInquiryPdf(
  record: InquiryPdfData
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margins: {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
      bufferPages: true,
      info: {
        Title: `Inquiry - ${record.companyName}`,
        Author: 'Nahida Embroidery',
        Subject: `Business Inquiry ${record.referenceId}`,
      },
    });

    const chunks: Buffer[] = [];

    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const logoPath = path.resolve(
      process.cwd(),
      'public',
      'images',
      'nahida-emblem.png'
    );

    let y = 0;
    let pageNumber = 1;

    const setFill = (color: string) => doc.fillColor(color);
    const setStroke = (color: string) => doc.strokeColor(color);

    function drawPageBackground() {
      doc.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT)
        .fill(COLORS.ivory);
    }

    function drawBrandHeader() {
      doc.rect(0, 0, PAGE_WIDTH, 185)
        .fill(COLORS.navy);

      const logoX = MARGIN;
      const logoY = 24;
      const logoSize = 57;

      if (fs.existsSync(logoPath)) {
        doc.save();
        doc.circle(
          logoX + logoSize / 2,
          logoY + logoSize / 2,
          logoSize / 2
        ).clip();

        doc.image(logoPath, logoX, logoY, {
          fit: [logoSize, logoSize],
          align: 'center',
          valign: 'center',
        });

        doc.restore();

        doc.circle(
          logoX + logoSize / 2,
          logoY + logoSize / 2,
          logoSize / 2
        )
          .lineWidth(1.5)
          .strokeColor(COLORS.gold)
          .stroke();
      }

      const brandX = logoX + logoSize + 16;

      doc.font('Times-Bold')
        .fontSize(23)
        .fillColor(COLORS.white)
        .text('NAHIDA', brandX, 28);

      doc.font('Helvetica-Bold')
        .fontSize(9)
        .fillColor(COLORS.gold)
        .text('E M B R O I D E R Y', brandX, 57);

      doc.moveTo(MARGIN, 94)
        .lineTo(PAGE_WIDTH - MARGIN, 94)
        .lineWidth(0.8)
        .strokeColor(COLORS.gold)
        .stroke();

      doc.font('Helvetica-Bold')
        .fontSize(9)
        .fillColor(COLORS.gold)
        .text('B2B CUSTOM EMBROIDERY MANUFACTURING', MARGIN, 110);

      doc.font('Times-Bold')
        .fontSize(23)
        .fillColor(COLORS.white)
        .text('New Project Inquiry', MARGIN, 130);

      doc.font('Helvetica')
        .fontSize(9)
        .fillColor(COLORS.white)
        .text(
          `Company: ${record.companyName}`,
          MARGIN,
          158,
          { width: CONTENT_WIDTH }
        );

      y = 207;
    }

    function drawSection(title: string, number: string) {
      ensureSpace(55);

      doc.roundedRect(MARGIN, y, 42, 28, 5)
        .fill(COLORS.gold);

      doc.font('Times-Bold')
        .fontSize(16)
        .fillColor(COLORS.white)
        .text(number, MARGIN + 9, y + 5);

      doc.font('Times-Bold')
        .fontSize(17)
        .fillColor(COLORS.navy)
        .text(title, MARGIN + 53, y + 5);

      doc.moveTo(MARGIN, y + 39)
        .lineTo(PAGE_WIDTH - MARGIN, y + 39)
        .lineWidth(0.7)
        .strokeColor(COLORS.gold)
        .stroke();

      y += 53;
    }

    function ensureSpace(height: number) {
      if (y + height > PAGE_HEIGHT - 65) {
        drawFooter();
        doc.addPage();
        pageNumber += 1;
        drawPageBackground();
        y = 48;
      }
    }

    function drawFooter() {
      doc.moveTo(MARGIN, PAGE_HEIGHT - 48)
        .lineTo(PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 48)
        .lineWidth(0.7)
        .strokeColor(COLORS.gold)
        .stroke();

      doc.font('Helvetica-Bold')
        .fontSize(8)
        .fillColor(COLORS.navy)
        .text(
          'NAHIDA EMBROIDERY  |  PRIVATE & CONFIDENTIAL',
          MARGIN,
          PAGE_HEIGHT - 35,
          { width: CONTENT_WIDTH, align: 'center' }
        );

      doc.font('Helvetica')
        .fontSize(7)
        .fillColor(COLORS.muted)
        .text(
          `Reference: ${record.referenceId}  |  Page ${pageNumber}`,
          MARGIN,
          PAGE_HEIGHT - 22,
          { width: CONTENT_WIDTH, align: 'center' }
        );
    }

    function drawField(
      x: number,
      label: string,
      value: string | number | undefined,
      width: number,
      fullWidth = false
    ) {
      const padding = 11;
      const labelHeight = 15;
      const valueText = clean(value);

      doc.font('Helvetica-Bold').fontSize(8);

      const labelTextHeight = doc.heightOfString(label, {
        width: width - padding * 2,
      });

      doc.font('Helvetica').fontSize(10);

      const valueHeight = doc.heightOfString(valueText, {
        width: width - padding * 2,
        lineGap: 3,
      });

      const height = Math.max(
        52,
        padding + labelHeight + 5 + valueHeight + padding
      );

      ensureSpace(height + 10);

      doc.roundedRect(x, y, width, height, 6)
        .lineWidth(0.8)
        .fillAndStroke(COLORS.white, COLORS.border);

      doc.font('Helvetica-Bold')
        .fontSize(8)
        .fillColor(COLORS.navy)
        .text(label, x + padding, y + padding, {
          width: width - padding * 2,
        });

      doc.font('Helvetica')
        .fontSize(10)
        .fillColor(COLORS.text)
        .text(valueText, x + padding, y + padding + labelTextHeight + 5, {
          width: width - padding * 2,
          lineGap: 3,
        });

      y += height + 10;
    }

    function drawTwoColumns(
      leftLabel: string,
      leftValue: string | number | undefined,
      rightLabel: string,
      rightValue: string | number | undefined
    ) {
      const gap = 12;
      const columnWidth = (CONTENT_WIDTH - gap) / 2;
      const startY = y;

      drawField(MARGIN, leftLabel, leftValue, columnWidth);
      const leftEnd = y;

      y = startY;

      drawField(
        MARGIN + columnWidth + gap,
        rightLabel,
        rightValue,
        columnWidth
      );

      y = Math.max(leftEnd, y) + 2;
    }

    drawPageBackground();
    drawBrandHeader();

    // Inquiry reference and date
    doc.roundedRect(MARGIN, y, CONTENT_WIDTH, 42, 7)
      .fillAndStroke(COLORS.white, COLORS.gold);

    doc.font('Helvetica-Bold')
      .fontSize(8)
      .fillColor(COLORS.gold)
      .text('INQUIRY REFERENCE ID', MARGIN + 12, y + 8);

    doc.font('Helvetica-Bold')
      .fontSize(12)
      .fillColor(COLORS.navy)
      .text(record.referenceId, MARGIN + 12, y + 21);

    doc.font('Helvetica')
      .fontSize(8)
      .fillColor(COLORS.muted)
      .text(
        new Date(record.submittedAt).toLocaleString('en-IN'),
        MARGIN + 260,
        y + 17,
        { width: CONTENT_WIDTH - 275, align: 'right' }
      );

    y += 58;

    // Section 01
    drawSection('Organization & Contact', '01');

    drawTwoColumns(
      'Company / Brand Name',
      record.companyName,
      'Contact Person & Role',
      record.contactPerson
    );

    drawTwoColumns(
      'Business Email',
      record.email,
      'Country / Destination Market',
      record.country
    );

    drawTwoColumns(
      'Website / Brand Portfolio',
      record.websiteUrl,
      'Partnership Model',
      record.inquiryType
    );

    y += 8;

    // Section 02
    drawSection('Production Scope & Artwork', '02');

    drawTwoColumns(
      'Product Categories',
      record.productCategory,
      'Estimated Order Volume',
      `${record.orderQuantity} Units`
    );

    drawTwoColumns(
      'Design Approach',
      record.designPreference,
      'Target Production Timeline',
      record.expectedDeliveryDate
    );

    drawField(
      MARGIN,
      'Product & Embroidery Specifications',
      record.specifications,
      CONTENT_WIDTH,
      true
    );

    drawField(
      MARGIN,
      'Design Reference / Tech Pack',
      record.attachment?.originalName || 'No file attached',
      CONTENT_WIDTH,
      true
    );

    drawField(
      MARGIN,
      'Packaging, Compliance or Additional Notes',
      record.additionalRequirements,
      CONTENT_WIDTH,
      true
    );

    drawFooter();
    doc.end();
  });
}
