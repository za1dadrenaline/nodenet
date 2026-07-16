# NodeNet — Setup Guide

Run these in order. Each step is copy-pasteable into your terminal.

## 1. Create the Next.js project
```bash
npx create-next-app@latest nodenet --typescript --tailwind --app --src-dir=false --import-alias "@/*"
cd nodenet
```
When prompted: choose **App Router: Yes**, **ESLint: Yes**.

## 2. Install dependencies
```bash
npm install @supabase/supabase-js
npm install @sanity/client @sanity/image-url
npm install framer-motion
npm install @tabler/icons-react
```

## 3. Copy config files
Copy `tailwind.config.js`, `lib/supabaseClient.ts`, `lib/sanity.ts`, and `.env.local.example` from this starter into your new project (same paths).

Rename `.env.local.example` to `.env.local` and fill in real values (Section 5).

## 4. Fonts setup
In `app/layout.tsx`, import fonts from `next/font/google`:
```tsx
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading' })
const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })
```
Apply the variables to your `<body>` className: `${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`

## 5. Set up Supabase
1. Go to supabase.com → New Project
2. Once created, go to **Table Editor** → New Table → name it `leads`
3. Columns: `id` (auto), `name` (text), `phone` (text), `email` (text), `project_details` (text), `created_at` (timestamp, default now())
4. Go to **Project Settings → API** → copy your `Project URL` and `anon public` key into `.env.local`

## 6. Set up Sanity
```bash
npm create sanity@latest -- --project nodenet-cms --dataset production --template clean --typescript
```
Define a `project.ts` schema with fields: `title`, `thumbnail` (image), `category`, `resultLine`, `link`.
Copy your `projectId` and `dataset` into `.env.local`.

## 7. Run locally
```bash
npm run dev
```

## 8. Deploy
Push to GitHub, then import the repo at vercel.com/new. Add the same `.env.local` variables in Vercel's Environment Variables settings before first deploy.

## Build order (recommended)
1. Layout + fonts + Tailwind colors (this file's config)
2. Hero section (static)
3. Problem + Fix sections (static)
4. Services section (static)
5. Process/timeline section (static)
6. Pricing section (static)
7. Portfolio — connect to Sanity
8. Contact form — connect to Supabase
9. Test full mobile scroll, then deploy
