# The Union Muay Thai & Boxing Gym - Website

Official website for The Union Gym, an authentic old-school Muay Thai and Boxing gym in Playa del Carmen, Mexico.

## 📋 What This Is

This is a single-page website (landing page) built with modern web technologies. When someone visits the site, they see:

- **Hero section** - Big welcome banner with the gym name and call-to-action buttons
- **Reviews** - Customer testimonials scrolling across the screen
- **About** - Information about the gym, Coach Big Mike, and the training philosophy
- **Gallery** - Photos of the gym and training sessions
- **Schedule** - Training times and class information
- **Location** - Address, map, and contact information
- **Footer** - Quick links and social media

The site works in both **English** and **Spanish** - users can switch languages using the button in the navigation bar.

## 🛠️ Technology Stack

- **Next.js 16** - The framework that builds and runs the website (like the engine of a car)
- **React 19** - Handles the interactive parts (buttons, language switching, smooth scrolling)
- **TypeScript** - Adds extra safety to prevent coding mistakes
- **Tailwind CSS** - Handles all the styling (colors, spacing, fonts)
- **Framer Motion** - Adds smooth animations (fade-ins, slide-ins)

## 📁 Project Structure

```
the-union-website/
├── app/                          # Main application folder (Next.js requirement)
│   ├── page.tsx                  # Homepage (the main page you see)
│   ├── layout.tsx                # Wrapper for all pages (fonts, metadata, global settings)
│   ├── not-found.tsx             # 404 error page
│   ├── robots.ts                 # Generates robots.txt for search engines
│   ├── sitemap.ts                # Generates sitemap.xml for search engines
│   ├── globals.css               # Global styles and Tailwind setup
│   ├── data/                     # Content data
│   │   ├── text_translations.ts  # All text in English and Spanish
│   │   └── types.ts              # TypeScript type definitions
│   └── fonts/                    # Custom fonts
│       └── ifc_los_banditos.woff2
├── components/                   # Reusable UI components
│   ├── home/                     # Homepage sections
│   │   ├── hero.tsx              # Hero banner section
│   │   ├── reviews.tsx           # Reviews/testimonials section
│   │   ├── about.tsx             # About the gym section
│   │   ├── gym.tsx               # Gallery section
│   │   ├── schedule.tsx          # Training schedule section
│   │   └── location.tsx          # Location and map section
│   └── layout/                   # Layout components
│       ├── navigation_bar.tsx    # Top navigation bar
│       ├── footer.tsx            # Footer with links and contact info
│       └── legal_bar.tsx         # Legal/copyright bar
├── public/                       # Static files (images, etc.)
│   └── images/                   # All website images
└── package.json                  # Project dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** version 18 or higher
- **npm** (comes with Node.js)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Visit `http://localhost:3000` to see the website

### Building for Production

```bash
npm run build    # Creates optimized production build
npm start        # Runs the production server
```

## 🎨 Design System

The site uses a consistent design system:

- **Fonts:**
  - **Banditos** - Used for main headings (bold, old-school look)
  - **Teko** - Used for navigation, buttons, and accents
  - **Inter** - Used for body text (easy to read)

- **Colors:**
  - **Muay Red** (#DC2626) - Primary brand color (buttons, accents)
  - **Neutral 950** (#0a0a0a) - Dark background
  - **White** - Text color

## 🌐 Features

- ✅ **Bilingual** - English and Spanish language support
- ✅ **Responsive** - Works on desktop, tablet, and mobile
- ✅ **Fast** - Optimized images, lazy loading, modern formats (WebP/AVIF)
- ✅ **SEO Optimized** - Proper metadata, structured data, sitemap
- ✅ **Accessible** - ARIA labels, keyboard navigation, touch-friendly
- ✅ **Smooth Scrolling** - Click navigation links to smoothly scroll to sections

## 📱 Mobile Support

The site is fully responsive and works great on:
- Desktop computers
- Tablets (iPad, Android tablets)
- Mobile phones (iPhone, Android)

All buttons are touch-friendly (at least 44x44px), and the layout adapts to smaller screens.

## 🔍 SEO Features

The site includes:
- **Meta tags** - Titles, descriptions, Open Graph tags for social sharing
- **Structured data (JSON-LD)** - Helps Google understand the business
- **Sitemap** - Lists all pages for search engines
- **Robots.txt** - Controls what search engines can crawl
- **Optimized images** - Proper alt text and responsive sizes

## 📝 Key Files Explained

- **`app/page.tsx`** - The main homepage component that puts everything together
- **`app/layout.tsx`** - Global settings (fonts, metadata, analytics setup)
- **`app/data/text_translations.ts`** - All text content in both languages
- **`components/home/*`** - Individual sections of the homepage
- **`components/layout/*`** - Navigation, footer, and other layout pieces

## 🎯 For Developers

### Adding New Content

To change text content, edit `app/data/text_translations.ts`. Add entries for both English and Spanish.

### Adding New Sections

1. Create a new component in `components/home/`
2. Import and add it to `app/page.tsx`
3. Add corresponding translations to `text_translations.ts`

### Styling

The site uses Tailwind CSS. Custom colors and fonts are defined in:
- `tailwind.config.ts` - Design system configuration
- `app/globals.css` - Global styles and CSS variables

## 📄 License & Credits

© 2025 The Union Muay Thai & Boxing Gym. All rights reserved.

Built by and for Loco Fighters.
