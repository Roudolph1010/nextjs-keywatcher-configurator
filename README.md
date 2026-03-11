# KeyWatcher Configurator

Product configurator for KeyWatcher key management systems. Next.js, TypeScript, Tailwind CSS.

## Features

- 5-step wizard: System selection → Cabinet choice → Module configuration → Access readers → Summary & export
- Progress indicator, contextual hints, smart defaults, optional presets
- 2D cabinet visualization that updates as you configure
- PDF export
- Lead capture form

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project Structure

- `src/app/` – App Router pages and API routes
- `src/components/` – Wizard, steps, cabinet visual
- `src/lib/` – Types, store, configuration data

## API Routes

- `POST /api/pdf` – Generates PDF from configuration state
- `POST /api/lead` – Submits lead form

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Zustand
- React Hook Form + Zod
- jsPDF
