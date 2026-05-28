# Swastiik Realty — Website

A premium React + Vite + TailwindCSS website for **Swastiik Realty**, an Ahmedabad-based real estate developer with 8 residential & commercial schemes.

## ✨ Highlights

- **Single source of content** — all text, project data, testimonials, contact info live in `src/data/content.json`. Edit one file to update the entire site.
- **Pages**: Home, Projects (with filters), Project Detail, About, Gallery + Testimonials, Contact (WhatsApp-integrated form).
- **Design**: Warm cream + forest green + gold palette, Playfair Display + Inter typography, mobile-first, sticky WhatsApp CTA.
- **Trust-first**: RERA numbers, status badges (Completed / Ready to Move / Ongoing), real-photo first design.

## 🎨 Color Palette

| Role | Color | Hex |
|---|---|---|
| Background | Cream | `#FAF7F2` |
| Surface | Ivory | `#F4EFE6` |
| Primary | Forest Green | `#0F4C3A` |
| Accent | Warm Gold | `#C9A961` |
| Highlight | Terracotta | `#B5562E` |
| Text | Charcoal | `#1F2937` |

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 📝 Edit Content

Open `src/data/content.json` and edit:

- `brand` — phone, WhatsApp, email, address, map embed
- `projects[]` — add/edit/remove the 8 schemes (name, location, status, configurations, RERA number, images, highlights)
- `testimonials[]` — customer quotes
- `gallery[]` — image URLs
- `home`, `about`, `contact`, `footer` — page-level copy

Replace placeholder Unsplash images with your real project photography for production.

## 📦 Build

```bash
npm run build
npm run preview
```

## 🗂️ Structure

```
src/
  data/content.json      ← single source of truth for all text/data
  components/            ← Navbar, Footer, ProjectCard, WhatsAppFab
  pages/                 ← Home, Projects, ProjectDetail, About, Gallery, Contact
  App.jsx, main.jsx, index.css
```

## ✅ Following the Content Guide

- ✅ Strong hero, quick stats, dual CTA on Home
- ✅ Project cards with status badges, RERA, configurations, location
- ✅ "Contact for Pricing" instead of stale prices
- ✅ Real testimonials with name + project
- ✅ 5-item navigation
- ✅ Sticky WhatsApp button
- ✅ No autoplay videos / no chat popups on load
