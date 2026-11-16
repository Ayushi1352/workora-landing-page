# Workora Landing Page

One-page landing page for **Workora HR Consultancy** ([live website](https://workora-coral.vercel.app/)), built with Next.js 16, React 19 and Tailwind CSS 3. It follows the same project structure as the CyberAnexa landing page: every piece of text, image and link lives in `data/templates.json`, and the components only render it.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
app/
  layout.tsx            fonts, metadata, header, footer, scroll reveal
  page.tsx              the sections in page order
  globals.css           theme colours (CSS variables)
components/
  common/               Header (white sticky bar, dropdown menu on phones and tablets), Footer
  sections/             Hero, About, Impact (stats), Services (swipe row on phones), Why,
                        Process, Team, Testimonials (slider), FAQ, Contact (+ contact form)
  ui/                   Icon, SectionHeading, ScrollReveal, CountUp, FormSuccess,
                        useDummySubmit, buttonStyles
data/templates.json     all content (sections and their variants)
types/templates.types.ts
public/images/          Workora photos, logos and favicon
```

Each section's `id` in `templates.json` matches a header link (`#about` → `id="about"`).

## Responsive

Designed for phones, tablets, 1024px and desktop. From 1024px up the root font size follows the 1440px design (`1rem = 100vw / 90`, at most 16px), so the desktop layout scales down evenly. Every section has the same 60px space above and below it on all screens.

## Forms

The contact form uses a dummy submit (`useDummySubmit`): it shows a sending state and a thank-you message over the foot of the form, but nothing is sent anywhere yet.
