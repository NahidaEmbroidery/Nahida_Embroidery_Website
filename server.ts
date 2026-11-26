import express from "express";
import type { NextFunction, Request, Response } from "express";
import multer from "multer";
import nodemailer from "nodemailer";
import type { SendMailOptions } from "nodemailer";
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { generateInquiryPdf } from "./inquiryPdf.js";
dotenv.config();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const UPLOAD_DIR = path.resolve(__dirname, "uploads", "inquiries");
const DATA_DIR = path.resolve(__dirname, "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

// ============================= pdf code add start  ================================
const PDF_DIR = path.resolve(__dirname, "data", "inquiry-pdfs");
fs.mkdirSync(PDF_DIR, { recursive: true });
// ============================= pdf code add end ================================

fs.mkdirSync(UPLOAD_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

const ALLOWED_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".pdf",
  ".svg",
  ".ai",
  ".eps",
]);

const ALLOWED_MIMETYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "application/pdf",
  "application/postscript",
  "application/illustrator",
  "application/octet-stream",
]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeBase = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 48);
    const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
    cb(null, `${safeBase || "design_ref"}-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      cb(
        new Error(
          "Unsupported file format. Accepted formats: PNG, JPG, WEBP, PDF, SVG, AI, EPS.",
        ),
      );
      return;
    }
    if (file.mimetype && !ALLOWED_MIMETYPES.has(file.mimetype)) {
      cb(new Error("Unsupported file MIME type."));
      return;
    }
    cb(null, true);
  },
});

interface InquiryRecord {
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
  emailDispatched: boolean;
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.INQUIRY_TO_EMAIL,
  );
}

function saveInquiryRecord(record: InquiryRecord): void {
  let existing: InquiryRecord[] = [];
  if (fs.existsSync(INQUIRIES_FILE)) {
    try {
      const raw = fs.readFileSync(INQUIRIES_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.unshift(record);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing, null, 2), "utf-8");
}
// ===========================================og code start  ==================================

// async function dispatchInquiryEmail(
//   record: InquiryRecord,
//   uploadedFilePath?: string,
// ): Promise<boolean> {
//   if (!isSmtpConfigured()) {
//     return false;
//   }

//   const transporter = nodemailer.createTransport({
//     host: process.env.SMTP_HOST,
//     port: Number(process.env.SMTP_PORT) || 587,
//     secure: process.env.SMTP_SECURE === "true",
//     auth: {
//       user: process.env.SMTP_USER,
//       pass: process.env.SMTP_PASS,
//     },
//   });

//   const textBody = [
//     `New Bulk Embroidery Inquiry — ${record.referenceId}`,
//     ``,
//     `Company / Brand: ${record.companyName}`,
//     `Contact Person: ${record.contactPerson}`,
//     `Business Email: ${record.email}`,
//     `Country: ${record.country}`,
//     `Website / Brand URL: ${record.websiteUrl || "Not provided"}`,
//     ``,
//     `Inquiry Type: ${record.inquiryType || "Not specified"}`,
//     `Product Category: ${record.productCategory}`,
//     `Order Quantity: ${record.orderQuantity}`,
//     `Design Preference: ${record.designPreference}`,
//     `Expected Delivery Date: ${record.expectedDeliveryDate || "Not specified"}`,
//     ``,
//     `Product Specifications:`,
//     record.specifications,
//     ``,
//     `Additional Requirements:`,
//     record.additionalRequirements || "None",
//   ].join("\n");

//   await transporter.sendMail({
//     from: process.env.INQUIRY_FROM_EMAIL || process.env.SMTP_USER,
//     to: process.env.INQUIRY_TO_EMAIL,
//     replyTo: record.email,
//     subject: `[${record.referenceId}] Bulk Inquiry: ${record.companyName} — ${record.productCategory}`,
//     text: textBody,
//     attachments:
//       uploadedFilePath && record.attachment
//         ? [
//             {
//               filename: record.attachment.originalName,
//               path: uploadedFilePath,
//             },
//           ]
//         : [],
//   });

//   return true;
// }
// ===========================================og code end  ==================================

//====================================== replace coed of OG sart =========================================

// async function dispatchInquiryEmail(
//   record: InquiryRecord,
//   uploadedFilePath?: string,
// ): Promise<boolean> {
//   if (!isSmtpConfigured()) {
//     return false;
//   }

//   const transporter = nodemailer.createTransport({
//     host: process.env.SMTP_HOST,
//     port: Number(process.env.SMTP_PORT) || 587,
//     secure: process.env.SMTP_SECURE === "true",
//     auth: {
//       user: process.env.SMTP_USER,
//       pass: process.env.SMTP_PASS,
//     },
//   });

//   // Escape customer-provided content before inserting it into HTML.
//   const escapeHtml = (value: string): string =>
//     value
//       .replace(/&/g, "&amp;")
//       .replace(/</g, "&lt;")
//       .replace(/>/g, "&gt;")
//       .replace(/"/g, "&quot;")
//       .replace(/'/g, "&#39;");

//   const formatValue = (value?: string | number): string => {
//     const safeValue = escapeHtml(
//       value === undefined || value === null || value === ""
//         ? "Not provided"
//         : String(value),
//     );

//     return safeValue.replace(/\r?\n/g, "<br>");
//   };

//   // Each field appears inside its own bordered white box.
//   const fieldCard = (label: string, value?: string | number): string => `
//     <td class="field-cell" width="50%" valign="top"
//       style="width:50%; padding:0 8px 16px 0;">
//       <div style="font-family:Arial,sans-serif;
//         font-size:12px; line-height:18px; font-weight:600;
//         color:#0B1D38; margin-bottom:7px;">
//         ${escapeHtml(label)}
//       </div>
//       <div style="background:#FFFFFF; border:1px solid #D7C8B6;
//         border-radius:6px; padding:12px 14px;
//         font-family:Arial,sans-serif; font-size:14px;
//         line-height:21px; color:#0B1D38;
//         overflow-wrap:anywhere; word-break:break-word;">
//         ${formatValue(value)}
//       </div>
//     </td>
//   `;

//   // Full-width field for longer information.
//   const fullWidthField = (label: string, value?: string): string => `
//     <tr>
//       <td colspan="2" style="padding:0 0 16px;">
//         <div style="font-family:Arial,sans-serif;
//           font-size:12px; line-height:18px; font-weight:600;
//           color:#0B1D38; margin-bottom:7px;">
//           ${escapeHtml(label)}
//         </div>
//         <div style="background:#FFFFFF; border:1px solid #D7C8B6;
//           border-radius:6px; padding:13px 14px;
//           font-family:Arial,sans-serif; font-size:14px;
//           line-height:22px; color:#0B1D38;
//           overflow-wrap:anywhere; word-break:break-word;">
//           ${formatValue(value)}
//         </div>
//       </td>
//     </tr>
//   `;

//   const twoColumnRow = (
//     leftLabel: string,
//     leftValue: string | number | undefined,
//     rightLabel: string,
//     rightValue: string | number | undefined,
//   ): string => `
//     <tr>
//       ${fieldCard(leftLabel, leftValue)}
//       ${fieldCard(rightLabel, rightValue)}
//     </tr>
//   `;

//   const attachmentField = record.attachment
//     ? `
//       <tr>
//         <td colspan="2" style="padding:0 0 16px;">
//           <div style="font-family:Arial,sans-serif;
//             font-size:12px; line-height:18px; font-weight:600;
//             color:#0B1D38; margin-bottom:7px;">
//             Design Reference / Tech Pack
//           </div>
//           <div style="background:#FFFFFF; border:1px solid #D7C8B6;
//             border-radius:6px; padding:13px 14px;
//             font-family:Arial,sans-serif; font-size:14px;
//             line-height:21px; color:#0B1D38;
//             overflow-wrap:anywhere; word-break:break-word;">
//             &#128196;&nbsp;
//             ${formatValue(record.attachment.originalName)}
//             <div style="font-size:12px; color:#8A765E; margin-top:5px;">
//               Attachment included with this email
//             </div>
//           </div>
//         </td>
//       </tr>
//     `
//     : fullWidthField("Design Reference / Tech Pack", "No file attached");

//   const textBody = [
//     `New Bulk Embroidery Inquiry — ${record.referenceId}`,
//     "",
//     `Company / Brand: ${record.companyName}`,
//     `Contact Person: ${record.contactPerson}`,
//     `Business Email: ${record.email}`,
//     `Country: ${record.country}`,
//     `Website / Brand URL: ${record.websiteUrl || "Not provided"}`,
//     "",
//     `Inquiry Type: ${record.inquiryType || "Not specified"}`,
//     `Product Category: ${record.productCategory}`,
//     `Order Quantity: ${record.orderQuantity}`,
//     `Design Preference: ${record.designPreference}`,
//     `Expected Delivery Date: ${record.expectedDeliveryDate || "Not specified"}`,
//     "",
//     "Product Specifications:",
//     record.specifications,
//     "",
//     "Additional Requirements:",
//     record.additionalRequirements || "None",
//     "",
//     `Attachment: ${record.attachment?.originalName || "Not provided"}`,
//   ].join("\n");

//   const htmlBody = `
//     <!DOCTYPE html>
//     <html lang="en">
//     <head>
//       <meta charset="UTF-8">
//       <meta name="viewport" content="width=device-width, initial-scale=1.0">
//       <style>
//         @media only screen and (max-width: 600px) {
//           .email-container {
//             width: 100% !important;
//           }
//           .field-cell {
//             display: block !important;
//             width: 100% !important;
//             padding-right: 0 !important;
//           }
//         }
//       </style>
//     </head>
//     <body style="margin:0; padding:20px 8px; background:#E9E5DE;">

//       <table role="presentation" width="100%" cellpadding="0"
//         cellspacing="0" border="0" style="background:#E9E5DE;">
//         <tr>
//           <td align="center">

//             <table role="presentation" class="email-container"
//               width="680" cellpadding="0" cellspacing="0" border="0"
//               style="width:100%; max-width:680px; background:#F4F0E8;
//               border:1px solid #D7C8B6; border-radius:8px;
//               overflow:hidden;">

//               <!-- Brand Header -->
//               <tr>
//                 <td style="background:#0B1D38; padding:30px 32px;">

//                   <div style="font-family:Georgia,serif;
//                     font-size:25px; letter-spacing:5px;
//                     color:#FFFFFF;">
//                     NAHIDA
//                   </div>

//                   <div style="font-family:Arial,sans-serif;
//                     font-size:10px; letter-spacing:4px;
//                     color:#B08A60; margin-top:4px;">
//                     EMBROIDERY
//                   </div>

//                   <div style="height:1px; background:#B08A60;
//                     margin:22px 0;"></div>

//                   <div style="font-family:Arial,sans-serif;
//                     font-size:10px; letter-spacing:2px;
//                     color:#B08A60; font-weight:bold;">
//                     PRIVATE B2B MANUFACTURING DESK
//                   </div>

//                   <div style="font-family:Georgia,serif;
//                     font-size:29px; line-height:36px;
//                     color:#FFFFFF; margin-top:10px;">
//                     A New Project Inquiry Has Arrived.
//                   </div>

//                   <div style="font-family:Arial,sans-serif;
//                     font-size:13px; line-height:21px;
//                     color:#E8E2D8; margin-top:10px;">
//                     A prospective business client has submitted
//                     their manufacturing requirements.
//                   </div>

//                   <div style="margin-top:22px; font-family:Arial,sans-serif;
//                     font-size:11px; letter-spacing:1px; color:#D9B98F;">
//                     REFERENCE ID: ${formatValue(record.referenceId)}
//                   </div>

//                 </td>
//               </tr>

//               <!-- Email Content -->
//               <tr>
//                 <td style="padding:28px 24px 18px;">

//                   <!-- Section 01 -->
//                   <div style="font-family:Georgia,serif;
//                     font-size:21px; color:#0B1D38;
//                     margin-bottom:18px;">
//                     <span style="color:#B08A60;">01</span>
//                     &nbsp; Organization &amp; Contact
//                   </div>

//                   <table role="presentation" width="100%"
//                     cellpadding="0" cellspacing="0" border="0">

//                     ${twoColumnRow(
//                       "Company / Brand Name",
//                       record.companyName,
//                       "Contact Person & Role",
//                       record.contactPerson,
//                     )}

//                     ${twoColumnRow(
//                       "Business Email",
//                       record.email,
//                       "Country / Destination Market",
//                       record.country,
//                     )}

//                     ${twoColumnRow(
//                       "Website / Brand Portfolio",
//                       record.websiteUrl,
//                       "Partnership Model",
//                       record.inquiryType,
//                     )}

//                   </table>

//                   <div style="height:1px; background:#D7C8B6;
//                     margin:6px 0 24px;"></div>

//                   <!-- Section 02 -->
//                   <div style="font-family:Georgia,serif;
//                     font-size:21px; color:#0B1D38;
//                     margin-bottom:18px;">
//                     <span style="color:#B08A60;">02</span>
//                     &nbsp; Production Scope &amp; Artwork
//                   </div>

//                   <table role="presentation" width="100%"
//                     cellpadding="0" cellspacing="0" border="0">

//                     ${twoColumnRow(
//                       "Product Categories",
//                       record.productCategory,
//                       "Estimated Order Volume",
//                       `${record.orderQuantity} Units`,
//                     )}

//                     ${twoColumnRow(
//                       "Design Approach",
//                       record.designPreference,
//                       "Target Production Timeline",
//                       record.expectedDeliveryDate,
//                     )}

//                     ${fullWidthField(
//                       "Product & Embroidery Specifications",
//                       record.specifications,
//                     )}

//                     ${attachmentField}

//                     ${fullWidthField(
//                       "Packaging, Compliance or Additional Notes",
//                       record.additionalRequirements,
//                     )}

//                   </table>

//                   <div style="border-top:1px solid #D7C8B6;
//                     margin-top:8px; padding-top:20px;
//                     text-align:center;">

//                     <div style="font-family:Arial,sans-serif;
//                       font-size:11px; font-weight:bold;
//                       letter-spacing:2px; color:#0B1D38;">
//                       NAHIDA EMBROIDERY
//                     </div>

//                     <div style="font-family:Arial,sans-serif;
//                       font-size:10px; letter-spacing:1px;
//                       color:#B08A60; margin-top:6px;">
//                       PRIVATE &amp; CONFIDENTIAL BUSINESS INQUIRY
//                     </div>

//                   </div>

//                 </td>
//               </tr>

//             </table>

//           </td>
//         </tr>
//       </table>

//     </body>
//     </html>
//   `;

//   await transporter.sendMail({
//     from: process.env.INQUIRY_FROM_EMAIL || process.env.SMTP_USER,
//     to: process.env.INQUIRY_TO_EMAIL,
//     replyTo: record.email,
//     subject: `[${record.referenceId}] Bulk Inquiry: ${record.companyName} — ${record.productCategory}`,
//     text: textBody,
//     html: htmlBody,
//     attachments:
//       uploadedFilePath && record.attachment
//         ? [
//             {
//               filename: record.attachment.originalName,
//               path: uploadedFilePath,
//             },
//           ]
//         : [],
//   });

//   return true;
// }



// ========================================================================

async function dispatchInquiryEmail(
  record: InquiryRecord,
  uploadedFilePath?: string,
): Promise<boolean> {
  if (!isSmtpConfigured()) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // Secure PDF download URL
  const pdfSecret = process.env.PDF_DOWNLOAD_SECRET;

  if (!pdfSecret) {
    throw new Error("PDF_DOWNLOAD_SECRET is not configured.");
  }

  const publicAppUrl = (
    process.env.PUBLIC_APP_URL ||
    `http://localhost:${PORT}`
  ).replace(/\/+$/, "");

  const pdfToken = crypto
    .createHmac("sha256", pdfSecret)
    .update(record.referenceId)
    .digest("hex");

  const pdfDownloadUrl =
    `${publicAppUrl}/api/inquiries/${encodeURIComponent(record.referenceId)}/pdf?token=${pdfToken}`;

  // Escape user-provided data before inserting it into HTML
  const escapeHtml = (value: string): string =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatValue = (value?: string | number): string => {
    const safeValue = escapeHtml(
      value === undefined || value === null || value === ""
        ? "Not provided"
        : String(value),
    );

    return safeValue.replace(/\r?\n/g, "<br>");
  };

  // Premium two-column information card
  const fieldCard = (
    label: string,
    value?: string | number,
  ): string => `
    <td width="50%" valign="top"
      style="width:50%; padding:0 8px 12px 0;">

      <table role="presentation" width="100%"
        cellpadding="0" cellspacing="0" border="0"
        style="background:#FFFDF9; border:1px solid #DCC29A;
        border-radius:10px;">

        <tr>
          <td style="padding:13px 15px;">

            <div style="font-family:Arial,sans-serif;
              font-size:13px; line-height:19px;
              font-weight:bold; color:#0B1D38;">
              ${escapeHtml(label)}
            </div>

            <div style="font-family:Arial,sans-serif;
              font-size:16px; line-height:24px;
              color:#0B1D38; margin-top:5px;
              overflow-wrap:anywhere; word-break:break-word;">
              ${formatValue(value)}
            </div>

          </td>
        </tr>
      </table>

    </td>
  `;

  // Two-column row
  const twoColumnRow = (
    leftLabel: string,
    leftValue: string | number | undefined,
    rightLabel: string,
    rightValue: string | number | undefined,
  ): string => `
    <tr>
      ${fieldCard(leftLabel, leftValue)}
      ${fieldCard(rightLabel, rightValue)}
    </tr>
  `;

  // Full-width information card
  const fullWidthField = (
    label: string,
    value?: string,
  ): string => `
    <tr>
      <td colspan="2" style="padding:0 0 12px;">

        <table role="presentation" width="100%"
          cellpadding="0" cellspacing="0" border="0"
          style="background:#FFFDF9; border:1px solid #DCC29A;
          border-radius:10px;">

          <tr>
            <td style="padding:14px 16px;">

              <div style="font-family:Arial,sans-serif;
                font-size:13px; line-height:19px;
                font-weight:bold; color:#0B1D38;">
                ${escapeHtml(label)}
              </div>

              <div style="font-family:Arial,sans-serif;
                font-size:15px; line-height:24px;
                color:#0B1D38; margin-top:6px;
                overflow-wrap:anywhere; word-break:break-word;">
                ${formatValue(value)}
              </div>

            </td>
          </tr>
        </table>

      </td>
    </tr>
  `;

  // Uploaded design reference card
  const attachmentField = record.attachment
    ? `
      <tr>
        <td colspan="2" style="padding:0 0 14px;">

          <table role="presentation" width="100%"
            cellpadding="0" cellspacing="0" border="0"
            style="background:#FFFDF9; border:2px solid #C28A32;
            border-radius:12px;">

            <tr>
              <td style="background:#0B1D38; padding:14px 18px;">
                <span style="font-family:Georgia,serif;
                  font-size:18px; font-weight:bold; color:#FFFFFF;">
                  &#128206;&nbsp; Design Reference / Tech Pack
                </span>
              </td>
            </tr>

            <tr>
              <td style="padding:18px;">

                <div style="font-family:Arial,sans-serif;
                  font-size:16px; font-weight:bold;
                  color:#0B1D38; overflow-wrap:anywhere;">
                  &#128196;&nbsp;
                  ${formatValue(record.attachment.originalName)}
                </div>

                <div style="font-family:Arial,sans-serif;
                  font-size:12px; color:#8A765E;
                  margin-top:7px;">
                  Original attachment included with this email.
                </div>

              </td>
            </tr>
          </table>

        </td>
      </tr>
    `
    : fullWidthField(
        "Design Reference / Tech Pack",
        "No file attached",
      );

  // Plain-text email fallback
  const textBody = [
    "NAHIDA EMBROIDERY",
    "B2B CUSTOM EMBROIDERY MANUFACTURING",
    "",
    `New Project Inquiry for ${record.companyName}`,
    `Reference ID: ${record.referenceId}`,
    "",
    "01 — ORGANIZATION & CONTACT",
    `Company / Brand Name: ${record.companyName}`,
    `Contact Person & Role: ${record.contactPerson}`,
    `Business Email: ${record.email}`,
    `Country / Destination Market: ${record.country}`,
    `Website / Brand Portfolio: ${record.websiteUrl || "Not provided"}`,
    `Partnership Model: ${record.inquiryType || "Not provided"}`,
    "",
    "02 — PRODUCTION SCOPE & ARTWORK",
    `Product Categories: ${record.productCategory}`,
    `Estimated Order Volume: ${record.orderQuantity} Units`,
    `Design Approach: ${record.designPreference}`,
    `Target Production Timeline: ${record.expectedDeliveryDate || "Not provided"}`,
    "",
    "Product & Embroidery Specifications:",
    record.specifications,
    "",
    `Design Reference: ${record.attachment?.originalName || "No file attached"}`,
    "",
    "Packaging, Compliance or Additional Notes:",
    record.additionalRequirements || "Not provided",
    "",
    `Download Inquiry PDF: ${pdfDownloadUrl}`,
    "",
    "PRIVATE & CONFIDENTIAL BUSINESS INQUIRY",
  ].join("\n");

  // Premium email design
  const htmlBody = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">

      <style>
        @media only screen and (max-width:600px) {
          .email-container {
            width:100% !important;
          }

          .mobile-column {
            display:block !important;
            width:100% !important;
            box-sizing:border-box !important;
            padding-right:0 !important;
          }

          .main-padding {
            padding-left:14px !important;
            padding-right:14px !important;
          }
        }
      </style>
    </head>

    <body style="margin:0; padding:20px 8px;
      background:#E9E5DE;">

      <table role="presentation" width="100%"
        cellpadding="0" cellspacing="0" border="0"
        style="background:#E9E5DE;">

        <tr>
          <td align="center">

            <table role="presentation"
              class="email-container"
              width="680"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="width:100%; max-width:680px;
              background:#F8F2E9;
              border:1px solid #DCC29A;
              border-radius:10px; overflow:hidden;">

              <!-- PREMIUM NAVY HEADER -->
              <tr>
                <td style="background:#0B1D38;
                  padding:25px 24px 30px;">

                  <!-- BRAND LOGO AND WORDMARK -->
                  <table role="presentation"
                    cellpadding="0" cellspacing="0" border="0">

                    <tr>
                      <td valign="middle" width="76">

                        <img
                          src="cid:nahidaEmblem"
                          width="66"
                          height="66"
                          alt="Nahida N Emblem"
                          style="display:block;
                          width:66px; height:66px;
                          border-radius:50%;
                          border:2px solid #D9A84F;
                          background:#FFFFFF;"
                        />

                      </td>

                      <td valign="middle"
                        style="padding-left:15px;
                        border-left:2px solid #D9A84F;">

                        <div style="font-family:Georgia,serif;
                          font-size:29px; letter-spacing:5px;
                          color:#FFFFFF; line-height:34px;">
                          NAHIDA
                        </div>

                        <div style="font-family:Arial,sans-serif;
                          font-size:12px; letter-spacing:5px;
                          color:#E5AD43; margin-top:3px;">
                          EMBROIDERY
                        </div>

                      </td>
                    </tr>
                  </table>

                  <!-- GOLD DIVIDER -->
                  <div style="height:1px;
                    background:#B8893C; margin:20px 0 17px;">
                  </div>

                  <div style="font-family:Arial,sans-serif;
                    font-size:12px; font-weight:bold;
                    letter-spacing:3px; color:#E7B34F;">
                    B2B CUSTOM EMBROIDERY MANUFACTURING
                  </div>

                  <!-- MAIN HEADING -->
                  <div style="font-family:Georgia,serif;
                    font-size:32px; line-height:39px;
                    color:#FFFFFF; margin-top:15px;">
                    New Project Inquiry for
                    <br>
                    <span style="color:#E8B04A;">
                      ${formatValue(record.companyName)}
                    </span>
                  </div>

                  <div style="font-family:Arial,sans-serif;
                    font-size:15px; line-height:23px;
                    color:#F1EAE0; margin-top:12px;">
                    A prospective business client has submitted
                    an inquiry through the website with their
                    manufacturing requirements.
                  </div>

                  <!-- REFERENCE ID -->
                  <table role="presentation"
                    cellpadding="0" cellspacing="0" border="0"
                    style="margin-top:19px;
                    border:1px solid #D9A84F;
                    border-radius:25px;">

                    <tr>
                      <td style="padding:10px 17px;
                        font-family:Arial,sans-serif;
                        font-size:12px; letter-spacing:1px;
                        color:#FFFFFF;">
                        &#128193;&nbsp;
                        INQUIRY REFERENCE ID:
                        <strong style="color:#F4C15D;
                          font-size:14px;">
                          ${formatValue(record.referenceId)}
                        </strong>
                      </td>
                    </tr>
                  </table>

                </td>
              </tr>

              <!-- CONTENT AREA -->
              <tr>
                <td class="main-padding"
                  style="padding:27px 22px 20px;
                  background:#F8F2E9;">

                  <!-- SECTION 01 -->
                  <table role="presentation" width="100%"
                    cellpadding="0" cellspacing="0" border="0"
                    style="margin-bottom:17px;">

                    <tr>
                      <td width="65" valign="middle">
                        <div style="background:#B8893C;
                          color:#FFFFFF; text-align:center;
                          font-family:Georgia,serif;
                          font-size:23px; font-weight:bold;
                          padding:7px 9px; border-radius:6px;">
                          01
                        </div>
                      </td>

                      <td valign="middle"
                        style="padding-left:12px;">
                        <div style="font-family:Georgia,serif;
                          font-size:23px; font-weight:bold;
                          color:#0B1D38;">
                          Organization &amp; Contact
                        </div>
                      </td>
                    </tr>
                  </table>

                  <table role="presentation" width="100%"
                    cellpadding="0" cellspacing="0" border="0">

                    ${twoColumnRow(
                      "Company / Brand Name",
                      record.companyName,
                      "Contact Person & Role",
                      record.contactPerson,
                    )}

                    ${twoColumnRow(
                      "Business Email",
                      record.email,
                      "Country / Destination Market",
                      record.country,
                    )}

                    ${twoColumnRow(
                      "Website / Brand Portfolio",
                      record.websiteUrl,
                      "Partnership Model",
                      record.inquiryType,
                    )}

                  </table>

                  <div style="height:1px;
                    background:#DCC29A; margin:9px 0 24px;">
                  </div>

                  <!-- SECTION 02 -->
                  <table role="presentation" width="100%"
                    cellpadding="0" cellspacing="0" border="0"
                    style="margin-bottom:17px;">

                    <tr>
                      <td width="65" valign="middle">
                        <div style="background:#B8893C;
                          color:#FFFFFF; text-align:center;
                          font-family:Georgia,serif;
                          font-size:23px; font-weight:bold;
                          padding:7px 9px; border-radius:6px;">
                          02
                        </div>
                      </td>

                      <td valign="middle"
                        style="padding-left:12px;">
                        <div style="font-family:Georgia,serif;
                          font-size:23px; font-weight:bold;
                          color:#0B1D38;">
                          Production Scope &amp; Artwork
                        </div>
                      </td>
                    </tr>
                  </table>

                  <table role="presentation" width="100%"
                    cellpadding="0" cellspacing="0" border="0">

                    ${twoColumnRow(
                      "Product Categories",
                      record.productCategory,
                      "Estimated Order Volume",
                      `${record.orderQuantity.toLocaleString("en-IN")} Units`,
                    )}

                    ${twoColumnRow(
                      "Design Approach",
                      record.designPreference,
                      "Target Production Timeline",
                      record.expectedDeliveryDate,
                    )}

                    ${fullWidthField(
                      "Product & Embroidery Specifications",
                      record.specifications,
                    )}

                    ${attachmentField}

                    ${fullWidthField(
                      "Packaging, Compliance or Additional Notes",
                      record.additionalRequirements,
                    )}

                  </table>

                  <!-- PDF DOWNLOAD BUTTON -->
                  <div style="border-top:1px solid #DCC29A;
                    text-align:center; padding:27px 5px 28px;">

                    <a href="${escapeHtml(pdfDownloadUrl)}"
                      target="_blank"
                      style="display:inline-block;
                      background:#0B1D38;
                      border:3px solid #D9A84F;
                      border-radius:40px;
                      padding:16px 29px;
                      color:#FFFFFF;
                      font-family:Georgia,serif;
                      font-size:19px;
                      font-weight:bold;
                      text-decoration:none;">
                      &#8681;&nbsp; Download Inquiry (PDF)
                    </a>

                    <div style="font-family:Arial,sans-serif;
                      font-size:11px; line-height:18px;
                      color:#8A765E; margin-top:12px;">
                      Download and print this complete
                      business inquiry for your records.
                    </div>

                  </div>

                </td>
              </tr>

              <!-- PREMIUM NAVY FOOTER -->
              <tr>
                <td style="background:#0B1D38;
                  padding:28px 18px 30px;
                  text-align:center;
                  border-top:4px solid #D9A84F;">

                  <div style="font-family:Georgia,serif;
                    font-size:20px; letter-spacing:5px;
                    color:#FFFFFF;">
                    NAHIDA EMBROIDERY
                  </div>

                  <div style="font-family:Arial,sans-serif;
                    font-size:12px; font-weight:bold;
                    letter-spacing:3px; color:#F1BD4D;
                    margin-top:12px;">
                    PRIVATE &amp; CONFIDENTIAL BUSINESS INQUIRY
                  </div>

                </td>
              </tr>

            </table>

          </td>
        </tr>
      </table>

    </body>
    </html>
  `;

  // Attach the circular emblem inline and preserve
  // the customer's original uploaded design file.
  const logoPath = path.resolve(
    __dirname,
    "public",
    "images",
    "nahida-emblem.png",
  );

  const attachments: SendMailOptions["attachments"] = [
    {
      filename: "nahida-emblem.png",
      path: logoPath,
      cid: "nahidaEmblem",
      contentDisposition: "inline",
    },
  ];
  if (uploadedFilePath && record.attachment) {
    attachments.push({
      filename: record.attachment.originalName,
      path: uploadedFilePath,
    });
  }

  await transporter.sendMail({
    from: process.env.INQUIRY_FROM_EMAIL || process.env.SMTP_USER,
    to: process.env.INQUIRY_TO_EMAIL,
    replyTo: record.email,
    subject: `[${record.referenceId}] New Project Inquiry — ${record.companyName}`,
    text: textBody,
    html: htmlBody,
    attachments,
  });

  return true;
}

// ========================================================================





//====================================== replace coe of OG End =========================================

// ============================  new code edit start ==================================

/**
 * Send inquiry data and attachments to Google Sheets and Drive
 */
async function dispatchToGoogleAppsScript(
  record: InquiryRecord,
  uploadedFilePath?: string,
): Promise<{ success: boolean; attachmentUrl?: string }> {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET;

  if (!scriptUrl || !secret) {
    throw new Error("Google Apps Script configuration is missing.");
  }

  let attachment:
    | {
        originalName: string;
        mimeType: string;
        base64: string;
      }
    | undefined;

  if (uploadedFilePath && record.attachment) {
    const fileBuffer = fs.readFileSync(uploadedFilePath);

    attachment = {
      originalName: record.attachment.originalName,
      mimeType: record.attachment.mimeType,
      base64: fileBuffer.toString("base64"),
    };
  }

  const payload = {
    token: secret,
    referenceId: record.referenceId,
    submittedAt: record.submittedAt,
    companyName: record.companyName,
    contactPerson: record.contactPerson,
    email: record.email,
    country: record.country,
    websiteUrl: record.websiteUrl || "",
    inquiryType: record.inquiryType || "",
    productCategory: record.productCategory,
    orderQuantity: record.orderQuantity,
    designPreference: record.designPreference,
    specifications: record.specifications,
    expectedDeliveryDate: record.expectedDeliveryDate || "",
    additionalRequirements: record.additionalRequirements || "",
    emailStatus: record.emailDispatched ? "Sent" : "Failed",
    attachment,
  };

  const response = await fetch(scriptUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    redirect: "follow",
  });

  const result = (await response.json()) as {
    success?: boolean;
    attachmentUrl?: string;
    message?: string;
  };

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Google Apps Script integration failed.");
  }

  return {
    success: true,
    attachmentUrl: result.attachmentUrl,
  };
}

// ============================  new code edit End ==================================

async function startServer() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", service: "nahida-embroidery-api" });
  });

// ================================ pdf code tokan validation start ===================================
// ================= PDF DOWNLOAD ROUTE =================

app.get(
  '/api/inquiries/:referenceId/pdf',
  (req: Request, res: Response) => {
    try {
      const referenceId = String(req.params.referenceId || '');
      const token = req.query.token;

      const secret = process.env.PDF_DOWNLOAD_SECRET;

      if (!secret) {
        res.status(500).json({
          success: false,
          message: 'PDF download configuration is missing.',
        });
        return;
      }

      // Validate Reference ID format
      if (!/^NE-\d{4}-[A-F0-9]{6}$/.test(referenceId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid inquiry reference ID.',
        });
        return;
      }

      // Validate token format
      if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) {
        res.status(403).json({
          success: false,
          message: 'Invalid or missing PDF access token.',
        });
        return;
      }

      // Generate expected secure token
      const expectedToken = crypto
        .createHmac('sha256', secret)
        .update(referenceId)
        .digest('hex');

      const suppliedBuffer = Buffer.from(token, 'hex');
      const expectedBuffer = Buffer.from(expectedToken, 'hex');

      // Secure token comparison
      if (!crypto.timingSafeEqual(suppliedBuffer, expectedBuffer)) {
        res.status(403).json({
          success: false,
          message: 'PDF access denied.',
        });
        return;
      }

      // Locate the requested PDF
      const pdfPath = path.join(PDF_DIR, `${referenceId}.pdf`);

      if (!fs.existsSync(pdfPath)) {
        res.status(404).json({
          success: false,
          message: 'Inquiry PDF not found.',
        });
        return;
      }

      // Download PDF
      res.download(pdfPath, `${referenceId}.pdf`);

    } catch (error) {
      console.error('PDF download error:', error);

      res.status(500).json({
        success: false,
        message: 'Unable to download inquiry PDF.',
      });
    }
  }
);

// ================= END PDF DOWNLOAD ROUTE =================
// ================================ pdf code tokan validation start ===================================


  app.get("/api/config", (_req: Request, res: Response) => {
    res.json({
      whatsappNumber: (
        process.env.VITE_WHATSAPP_NUMBER || "917065481575"
      ).replace(/[^0-9]/g, ""),
      contactEmail:
        process.env.VITE_CONTACT_EMAIL || "nahida.embroidery1@gmail.com",
      businessLocation:
        process.env.VITE_BUSINESS_LOCATION ||
        "All India & International B2B Inquiries",
      emailDispatchConfigured: isSmtpConfigured(),
    });
  });

  const DOWNLOADABLE_FILES: Record<string, string> = {
    "export_nahida_embroidery.py": path.resolve(
      __dirname,
      "export_nahida_embroidery.py",
    ),
    "README.md": path.resolve(__dirname, "README.md"),
    "Nahida-Embroidery.zip": path.resolve(__dirname, "Nahida-Embroidery.zip"),
  };

  app.get("/api/download/:filename", (req: Request, res: Response) => {
    const filename = String(req.params.filename || "");
    const filePath = DOWNLOADABLE_FILES[filename];
    if (!filePath || !fs.existsSync(filePath)) {
      res
        .status(404)
        .json({ success: false, message: "Requested export file not found." });
      return;
    }
    res.download(filePath, filename);
  });

// ============================= PDF rought code start =====================================
  // ================= PDF DOWNLOAD ROUTE START =================
  app.get(
    '/api/inquiries/:referenceId/pdf',
    (req: Request, res: Response) => {
      try {
        const referenceId = String(req.params.referenceId || '');
        const token = req.query.token;

        const secret = process.env.PDF_DOWNLOAD_SECRET;

        if (!secret || typeof token !== 'string') {
          res.status(401).json({
            success: false,
            message: 'Invalid or missing PDF download authorization.',
          });
          return;
        }

        // Validate the reference ID format
        if (!/^NE-\d{4}-[A-F0-9]{6}$/.test(referenceId)) {
          res.status(400).json({
            success: false,
            message: 'Invalid inquiry reference ID.',
          });
          return;
        }

        // Generate the expected secure token
        const expectedToken = crypto
          .createHmac('sha256', secret)
          .update(referenceId)
          .digest('hex');

        // Compare tokens safely
        if (
          !/^[a-f0-9]{64}$/i.test(token) ||
          !crypto.timingSafeEqual(
            Buffer.from(token, 'hex'),
            Buffer.from(expectedToken, 'hex'),
          )
        ) {
          res.status(403).json({
            success: false,
            message: 'PDF download authorization failed.',
          });
          return;
        }

        // Locate the generated PDF
        const pdfFilePath = path.join(
          PDF_DIR,
          `${referenceId}.pdf`,
        );

        if (!fs.existsSync(pdfFilePath)) {
          res.status(404).json({
            success: false,
            message: 'Inquiry PDF was not found.',
          });
          return;
        }

        // Download the PDF
        res.download(
          pdfFilePath,
          `${referenceId}.pdf`,
          (error) => {
            if (error) {
              console.error('PDF download error:', error);
            }
          },
        );

      } catch (error) {
        console.error('PDF download route error:', error);

        if (!res.headersSent) {
          res.status(500).json({
            success: false,
            message: 'Unable to download inquiry PDF.',
          });
        }
      }
    },
  );

  // ================= PDF DOWNLOAD ROUTE END =================

// ============================= PDF rought code end=====================================

  app.post(
    "/api/inquiries",
    (req: Request, res: Response, next: NextFunction) => {
      upload.single("designReference")(req, res, (err: unknown) => {
        if (err instanceof multer.MulterError) {
          if (err.code === "LIMIT_FILE_SIZE") {
            res.status(400).json({
              success: false,
              message:
                "Design reference file exceeds the 10MB maximum size limit.",
            });
            return;
          }
          res.status(400).json({
            success: false,
            message: err.message || "File upload failed.",
          });
          return;
        }
        if (err instanceof Error) {
          res.status(400).json({
            success: false,
            message: err.message,
          });
          return;
        }
        next();
      });
    },
    async (req: Request, res: Response) => {
      try {
        const body = req.body as Record<string, string | undefined>;
        const companyName = (body.companyName || "").trim();
        const contactPerson = (body.contactPerson || "").trim();
        const email = (body.email || "").trim();
        const country = (body.country || "").trim();
        const websiteUrl = (body.websiteUrl || "").trim();
        const inquiryType = (body.inquiryType || "").trim();
        const productCategory = (body.productCategory || "").trim();
        const orderQuantityRaw = (body.orderQuantity || "").trim();
        const designPreference = (body.designPreference || "").trim();
        const specifications = (body.specifications || "").trim();
        const expectedDeliveryDate = (body.expectedDeliveryDate || "").trim();
        const additionalRequirements = (
          body.additionalRequirements || ""
        ).trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const orderQuantity = Number(orderQuantityRaw);

        if (
          !companyName ||
          !contactPerson ||
          !email ||
          !emailPattern.test(email) ||
          !country ||
          !productCategory ||
          !Number.isFinite(orderQuantity) ||
          orderQuantity < 1 ||
          !designPreference ||
          !specifications
        ) {
          if (req.file?.path && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
          }
          res.status(400).json({
            success: false,
            message:
              "Please complete all required business inquiry fields with valid details.",
          });
          return;
        }

        const referenceId = `NE-${new Date().getFullYear()}-${crypto
          .randomBytes(3)
          .toString("hex")
          .toUpperCase()}`;

        const record: InquiryRecord = {
          referenceId,
          submittedAt: new Date().toISOString(),
          companyName,
          contactPerson,
          email,
          country,
          websiteUrl: websiteUrl || undefined,
          inquiryType: inquiryType || undefined,
          productCategory,
          orderQuantity,
          designPreference,
          specifications,
          expectedDeliveryDate: expectedDeliveryDate || undefined,
          additionalRequirements: additionalRequirements || undefined,
          attachment: req.file
            ? {
                originalName: req.file.originalname,
                storedFileName: req.file.filename,
                sizeBytes: req.file.size,
                mimeType: req.file.mimetype,
              }
            : undefined,
          emailDispatched: false,
        };

        let googleSheetDispatched = false;

        // 1. Send inquiry email
        try {
          record.emailDispatched = await dispatchInquiryEmail(
            record,
            req.file?.path,
          );
        } catch (mailError) {
          console.error("SMTP dispatch warning:", mailError);
          record.emailDispatched = false;
        }

        // 2. Send inquiry to Google Sheets and Drive
        try {
          const sheetResult = await dispatchToGoogleAppsScript(
            record,
            req.file?.path,
          );

          googleSheetDispatched = sheetResult.success;

          console.log(
            "Google Sheets integration successful:",
            record.referenceId,
          );
        } catch (sheetsError) {
          console.error("Google Sheets dispatch warning:", sheetsError);
          googleSheetDispatched = false;
        }

        // saveInquiryRecord(record);

        // =======================pdf code link  start ====================================
        // 3. Generate and save inquiry PDF
        let pdfGenerated = false;

        try {
          const pdfBuffer = await generateInquiryPdf(record);

          const pdfFileName = `${record.referenceId}.pdf`;
          const pdfFilePath = path.join(PDF_DIR, pdfFileName);

          fs.writeFileSync(pdfFilePath, pdfBuffer);

          pdfGenerated = true;

          console.log("Inquiry PDF generated successfully:", pdfFileName);
        } catch (pdfError) {
          console.error("Inquiry PDF generation warning:", pdfError);
        }

        // 4. Save inquiry locally
        saveInquiryRecord(record);
        // =======================pdf code link  end ====================================

        res.status(201).json({
          success: true,
          referenceId: record.referenceId,
          emailDispatched: record.emailDispatched,
          googleSheetDispatched,
          storedLocally: true,
          message: record.emailDispatched
            ? "Your bulk embroidery inquiry has been received and forwarded to our team."
            : "Your bulk embroidery inquiry has been recorded with your reference ID.",
        });
      } catch (error) {
        console.error("Inquiry submission error:", error);
        res.status(500).json({
          success: false,
          message:
            "An unexpected error occurred while processing your inquiry. Please try again.",
        });
      }
    },
  );


  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nahida Embroidery server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
