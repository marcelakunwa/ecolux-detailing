# EcoLux Mobile Detailing Website

A modern, responsive web application for an eco-friendly mobile car detailing service built with **Next.js 16**, **React**, **Tailwind CSS**, and **Three.js**.

**Live Site**: http://localhost:3000

---

## ✨ Features Implemented

### 🏠 Pages
- **Home** - Hero section with animated background, services overview, testimonials, and gallery preview
- **Services** - Detailed service cards with pricing and features (6 service tiers)
- **Gallery** - Interactive before/after gallery with category filtering
- **Booking** - Full contact/booking form with date/time selection

### 🎨 Components
- **Header** - Fixed navigation with mobile-responsive hamburger menu
- **Footer** - Multi-column footer with links, services, and contact info
- **Hero** - Animated canvas background with gradient overlay and CTA buttons
- **Services Section** - 6 service cards with hover effects and pricing
- **Gallery** - Filterable gallery with "All", "Exterior", "Interior", "Protection" categories
- **Testimonials** - Client reviews with star ratings and statistics
- **Booking Form** - Form with date/time/location inputs and validation feedback

### 🎯 Design Highlights
- **Color Scheme**: Emerald green (#10b981) accents on slate-900 dark backgrounds
- **Responsive**: Fully mobile-optimized with Tailwind CSS breakpoints
- **Animations**: Canvas particle effects, hover transforms, smooth scroll
- **Modern UI**: Glass morphism effects, gradient buttons, smooth transitions

---

## 🛠️ Tech Stack

```json
{
  "framework": "Next.js 16.2.7",
  "frontend": ["React 19", "TypeScript", "Tailwind CSS 4"],
  "graphics": ["Three.js", "@react-three/fiber", "@react-three/drei"],
  "styling": ["PostCSS", "Tailwind CSS"],
  "bundler": "Turbopack"
}
```

---

## 📁 Project Structure

```
ecolux-detailing/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with Header/Footer
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global Tailwind styles
│   │   ├── services/
│   │   │   └── page.tsx        # Services page
│   │   ├── gallery/
│   │   │   └── page.tsx        # Gallery page
│   │   └── booking/
│   │       └── page.tsx        # Booking page
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Footer.tsx          # Footer component
│   │   ├── Hero.tsx            # Hero section with animations
│   │   ├── ServicesSection.tsx # Services grid
│   │   ├── Gallery.tsx         # Filterable gallery
│   │   ├── BookingForm.tsx     # Contact/booking form
│   │   └── Testimonials.tsx    # Client testimonials
│   └── lib/                    # Utility functions (ready for APIs)
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Development
```bash
cd ecolux-detailing
npm run dev
```
Server runs on **http://localhost:3000**

### Build for Production
```bash
npm run build
npm run start
```

---

## 📋 Service Offerings

1. **Quick Detail** - $49 (30 min express service)
2. **Exterior Detailing** - $89 (wash, clay bar, wax)
3. **Interior Cleaning** - $79 (vacuum, carpet, leather care)
4. **Ceramic Coating** - $299 (9H hardness, 3-year warranty)
5. **Paint Protection** - $599 (full film coverage)
6. **Full Detail Package** - $299 (complete restoration)

---

## 🎮 Interactive Features

### Hero Section
- Animated canvas background with particle effects
- Statistics showcase (500+ clients, 4.9★ rating, 100% eco-friendly)
- Bouncing scroll indicator
- Fully responsive layout

### Services
- Hover transform effects
- Service icons with emojis
- Feature checklists
- Pricing and "Learn More" buttons

### Gallery
- Filter buttons (All, Exterior, Interior, Protection)
- Smooth filter transitions
- Hover overlay effects
- Responsive grid layout

### Booking Form
- Form validation
- Success message feedback
- Date/time/location inputs
- Service selection dropdown
- Ready for backend integration

---

## 🔄 Integration Ready

### Booking Form Integration
```tsx
// In BookingForm.tsx, handleSubmit function
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  // POST to your API endpoint
  fetch('/api/bookings', {
    method: 'POST',
    body: JSON.stringify(formData)
  });
};
```

---

## 📱 Responsive Design
- **Mobile**: < 640px (single column)
- **Tablet**: 640px - 1024px (2 columns)
- **Desktop**: > 1024px (3+ columns)

---

## 🚀 Deployment

Ready to deploy to:
- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Docker containers**

---

## 📞 Contact

EcoLux Mobile Detailing
- Email: info@ecolux.com
- Phone: (123) 456-7890
- Location: Boston, MA
- 100% Eco-Friendly Products

---

Built with ❤️ using Next.js, React, and Tailwind CSS

