# Luxe Aesthetics - Premium Medical Aesthetic Clinic Landing Page

A modern, premium landing page for a luxury aesthetic clinic, built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## ✨ Features

- **Premium Design**: Clean, sophisticated aesthetic aligned with international luxury medical brands
- **Fully Responsive**: Mobile-first approach with optimal viewing on all devices
- **Smooth Animations**: Subtle scroll and hover animations using Framer Motion
- **SEO Optimized**: Proper meta tags, semantic HTML, and performance optimization
- **Image Optimization**: Ready for lazy loading and modern image formats
- **Component-Based**: Clean, reusable component architecture

## 📋 Sections

1. **Hero Section** - Impactful headline, CTAs, and premium imagery
2. **About the Clinic** - Institutional content with values and expertise
3. **Treatments/Services** - Grid of aesthetic treatment cards
4. **Why Choose Us** - Differentiators and key benefits
5. **Experience/Testimonials** - Patient stories and transformation journey
6. **CTA Section** - Strong conversion-focused call to action
7. **Footer** - Social links and developer credit with LinkedIn

## 🛠️ Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Brand Colors

Edit `tailwind.config.ts` to customize the color scheme:
```typescript
primary: {
  50: '#faf7f5',
  // ... adjust primary colors
}
```

### Images

Replace Unsplash image URLs in component files with your actual clinic images:
- Hero section: `components/sections/Hero.tsx`
- About section: `components/sections/About.tsx`
- Treatments: `components/sections/Treatments.tsx`
- Experience: `components/sections/Experience.tsx`

### Content

All text content is in English and can be customized in each section component.

## 📱 Responsive Design

The site is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Configuration Files

- `next.config.js` - Next.js configuration with image domains
- `tailwind.config.ts` - Tailwind CSS customization
- `tsconfig.json` - TypeScript configuration
- `postcss.config.js` - PostCSS configuration

## 📄 License

This project was developed by Vitor Moraes.

## 👨‍💻 Developer

**Development by [Vitor Moraes](https://www.linkedin.com/in/vitor-moraes-1492a52a1/)**

---

*Note: If npm is not recognized, ensure Node.js is installed and added to your system PATH. Download from [nodejs.org](https://nodejs.org/)*
