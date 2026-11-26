# Nahida Embroidery — Official B2B Website

International luxury B2B custom embroidery, private-label, and white-label bulk manufacturing web application built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Material UI**, and **Express.js**.

## Prerequisites (Windows 10 / 11)

- **Python 3.9+** (only required to run `export_nahida_embroidery.py`)
- **Node.js 20.19+ or 22+** (includes `npm`)

## Quick Start (Windows PowerShell)

```powershell
# 1. Export the complete React project into ./Nahida-Embroidery
python export_nahida_embroidery.py

# 2. Enter the generated project folder
cd Nahida-Embroidery

# 3. Install dependencies
npm install

# 4. Start the full-stack development server (Express + Vite on http://localhost:3000)
npm run dev
```

Open **http://localhost:3000** in your browser.

## Available Scripts

- `npm run dev` — Starts the Express + Vite middleware development server on port `3000`.
- `npm run build` — Compiles the production React SPA into `dist/`.
- `npm run start` — Serves the production server from `server.ts`.
- `npm run lint` — Runs TypeScript type validation (`tsc --noEmit`).

## Environment Configuration (Optional)

Copy `.env.example` to `.env` to configure optional contact overrides or SMTP email dispatch for `/api/inquiries`:

- `VITE_WHATSAPP_NUMBER` — WhatsApp Business number digits (e.g. `917065481575`)
- `VITE_CONTACT_EMAIL` — Primary B2B business email
- `VITE_BUSINESS_LOCATION` — Atelier address or markets note
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `INQUIRY_TO_EMAIL` — Optional outbound email notification settings

Without SMTP configured, submitted inquiries and uploaded design reference files (`uploads/inquiries/`) are stored locally in `data/inquiries.json`.
