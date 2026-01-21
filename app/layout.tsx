// app/layout.tsx
// -----------------------------------------------------------------------------
// IMPORTS
// -----------------------------------------------------------------------------
// Imports the "Rulebook" for SEO tags from Next.js.
// This allows TypeScript to check your spelling (e.g. 'title' vs 'titel') 
// and gives you autocomplete options for OpenGraph and Twitter cards.
// Metadata: Provides strict typing for SEO tags (prevents typos like 'titel').
import type { Metadata } from "next";
// Google Fonts: We load these from Vercel's optimized CDN.
import { Inter, Teko } from "next/font/google";
// Local Font: Loads your custom "Los Banditos" file from /app/fonts.
import localFont from "next/font/local";
// Script: Optimized loader for 3rd party tools (GA4, Pixel) so they don't slow down the page.
import Script from "next/script";
// Speed Insights: Vercel's Web Vitals monitoring for performance metrics.
import { SpeedInsights } from "@vercel/speed-insights/next";
// Analytics: Vercel Web Analytics for tracking user behavior and page performance.
import { Analytics } from "@vercel/analytics/next";
// Globals: The "Laws of Physics" for the site (Tailwind directives, scroll behavior).
import "./globals.css";
// -----------------------------------------------------------------------------
// FONT CONFIGURATION
// -----------------------------------------------------------------------------
// GOOGLE FONT: TEKO (Headings/UI)
// We specify weights to ensure we only download what we need. Maps to 'font-teko'.
// 'variable' creates a CSS tag (--font-teko) that Tailwind looks for in tailwind.config.ts.
const teko = Teko({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-teko",
  display: "swap",
});
// GOOGLE FONT: INTER (Body Text)
// Inter is a "Variable Font", so it automatically includes all weights 
// without us listing them. It is optimized for high readability. Maps to 'font-inter'.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
// LOCAL FONT: IFC LOS BANDITOS (Brand/Accent)
// This loads the raw .ttf file from your /app/fonts/ folder.
// 'display: swap' is crucial: it shows a fallback font immediately 
// so the user doesn't stare at invisible text while this file downloads.
const banditos = localFont({
  src: "./fonts/ifc_los_banditos.woff2", // New optimized file
  variable: "--font-banditos",
  display: "swap", 
  // NOTE: Currently using this for H1/H2 headers to maximize the "Old School" vibe.
  // We may revert H2 to Teko later if Banditos is too hard to read on mobile.
});
// -----------------------------------------------------------------------------
// SEO METADATA
// -----------------------------------------------------------------------------
// EXPORT: Next.js looks for this specific named export 'metadata'
// to automatically generate the <head> HTML tags (Title, Meta Description, etc.).
// TYPE: ': Metadata' enforces strict rules so you don't make typos 
// (e.g., it will flag an error if you type 'titel' instead of 'title').
// SCOPE: Since this is in the Root Layout, these tags apply to the WHOLE site.
export const metadata: Metadata = {
  // BASE URL:
  // Next.js needs this to turn relative paths (like '/image.jpg') into 
  // absolute URLs (like 'https://site.com/image.jpg') for SEO tags.
  metadataBase: new URL('https://www.theunionmuaythaiboxing.com'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  //  CORE SEO:
  // Title: Appears in the browser tab and the big blue link on Google. (Max 60 chars)
  title: "Muay Thai & Boxing Gym Playa del Carmen | The Union",
  // Description: The gray text under the link on Google. (Max 160 chars)
  description: "Train old-school Muay Thai and Boxing in Playa del Carmen with Coach Big Mike at the Union gym. All levels welcome. Near 5th Ave. Join the Loco Fighters!",
  // Canonical URL

  // KEYWORDS:
  // While Google Ranking ignores this, smaller search engines and directories 
  // still scan it. Good for specific niche categorization.
  keywords: [
    "Muay Thai Playa del Carmen", "Boxing Gym Mexico", "Kickboxing Riviera Maya", "Coach Big Mike", "Coach Miguel Valdez", "Boxeo Playa del Carmen", 
    "Escuela de Boxeo", "Muay Thai México", "Artes Marciales Quintana Roo", "Thai Boxing Mexico", "Self Defense Classes", "Combat Sports Gym", 
    "Kids Boxing Playa del Carmen", "Beginner Muay Thai", "Fight Camp"
  ],
  // OPEN GRAPH (Social Sharing):
  // This controls how your link looks when shared on Facebook, WhatsApp, LinkedIn, iMessage.
  openGraph: {
    title: "Muay Thai & Boxing Gym Playa del Carmen | The Union",
    description: "Train authentic, old-school Muay Thai and Boxing in Playa del Carmen with Coach Big Mike. Authentic fight conditioning and technique for all skill levels.",
    url: 'https://www.theunionmuaythaiboxing.com',
    siteName: 'The Union Muay Thai & Boxing Gym',
    // The image people see in the link preview. MUST be 1200x630px for best results. 50-60 char title, 110-160 description, CTA/Headline.
    images: [
      {
        url: 'https://www.theunionmuaythaiboxing.com/images/the-union-muay-thai-boxing-gym-og-image.jpg', // 1200x630px
        width: 1200,
        height: 630,
        alt: 'The Union Muay Thai Gym Ring and Logo', // Update alt text
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  // TWITTER / X CARD:
  // Specifically controls the preview on X (Twitter).
  // 'summary_large_image' ensures you get the big photo card, not a tiny thumbnail.
  twitter: {
    card: 'summary_large_image',
    title: "Muay Thai & Boxing Gym Playa del Carmen | The Union",
    description: "Train authentic, old-school Muay Thai and Boxing in Playa del Carmen with Coach Big Mike. Authentic fight conditioning and technique for all skill levels.",
    images: ['https://www.theunionmuaythaiboxing.com/images/the-union-muay-thai-boxing-gym-og-image.jpg'],
  },
  // ICONS:
  // Controls the tiny logos in the browser.
  icons: {
    // The "Old School" fallback (browsers find this automatically if in /public, but listing it is safe)
    shortcut: '/favicon.ico',
    // The iPhone/iPad Home Screen Icon
    apple: '/apple-touch-icon.png',
  },
  // --------------------------------------------------------------------
  // OWNERSHIP VERIFICATION TAGS (DNS METHOD RECOMMENDED)
  // --------------------------------------------------------------------
  // We have commented this out. It is cleaner to verify via DNS (Namecheap).
  // If you must use Meta Tags, uncomment the lines below and paste your IDs.
  // Next.js automatically turns these into <meta name="..." content="..." /> tags.
  // Replace the text inside the quotes ("...") with your actual codes.
  /*
  verification: {
    // Google Search Console (HTML Tag method)
    google: "Paste_Your_GSC_ID_Here",
    
    // Other Services (Bing/Yahoo,Ahrefs, Pinterest, Facebook, TikTok, LinkedIn, Yandex)
    other: {
      "msvalidate.01": "Paste_Your_Bing_ID_Here",
      "ahrefs-site-verification": "Paste_Your_Ahrefs_ID_Here", 
      "p:domain_verify": "Paste_Your_Pinterest_ID_Here", 
      "facebook-domain-verification": "Paste_Your_Facebook_ID_Here", 
      "tiktok-site-verification": "Paste_Your_TikTok_ID_Here", 
      "linkedin-site-verification": "Paste_Your_LinkedIn_ID_Here", 
      "yandex-verification": "Paste_Your_Yandex_ID_Here", // For Russian/Eastern Euro Tourists
    },
  },
  */
};
// -----------------------------------------------------------------------------
// JSON-LD SCHEMA / STRUCTURED DATA
// -----------------------------------------------------------------------------
// This helps Google "understand" the business (Address, Reviews, Socials).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
  // ENTITY 1: THE PHYSICAL GYM
  {
    "@type": "SportsActivityLocation", // Precise type for a Gym
  // CORE IDENTITY
  // The Goal: This is what you want to rank for now.
  "name": "The Union Muay Thai & Boxing Gym",
  "@id": "https://www.theunionmuaythaiboxing.com/#gym",
  "url": "https://www.theunionmuaythaiboxing.com",
  "description": "Old-School Muay Thai & Boxing Gym in Playa del Carmen. Located on 10th Avenue (between 42nd and 44th Street), just 1 block West of the famous 5th Avenue strip. Home of the Loco Fighters.",
  // The Bridge: These link your old identities to the new one.
  "alternateName": [
    "THE UNION",                        // Common colloquial name
    "theunionpdc",                     // Matches the Twitter/Insta handle (people search this!)
    "theuniongym",
    "the.union.pdc",
    "The Union Gym",
    "The Union PDC",                  // Most common legacy name
    "The union. pdc",                 // Matches specific legacy social handle
    "theunionpdc2197",
    "Union Boxing Gym",
    "the-union-503589637",
    "The Union boxing gym",
    "The union, Boxing gym",
    "TheUnionMuayThaiBoxing",
    "theunionplayadelcarmen",
    "TheUnionMuayThaiPlayadelCarmen",
    "the-union-pdc-playa-del-carmen",
    "The Union Muay Thai Boxing Gym",  // Common colloquial name
    "The Union Gym in Playa del Carmen",
    "The Union Muay Thai Playa del Carmen", // Strong SEO variation
    "THE UNION Muay Thai, Boxing, Physical Conditioning",
  ],
  // URL & CONTACT
  "telephone": "+529841474454",
  "email": "theunionpdc@gmail.com",
  "knowsLanguage": ["English", "Spanish", "Russian"], // Language capability without subdirectories
  // BUSINESS DETAILS
  "priceRange": "$$", // $$ = Standard Professional Rates (Not Budget $, Not Luxury $$$)
  // ADDRESS (Must match Google Business Profile EXACTLY)
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Mza 144 Lte 12, 10 Avenida Nte., Zazil-ha", 
    "addressLocality": "Playa del Carmen",
    "addressRegion": "Q.R.",
    "postalCode": "77710",
    "addressCountry": "MX",
  },
  // MAP COORDINATES (Pins the location precisely)
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 20.637535,
    "longitude": -87.0657154,
  },
  // BUSINESS OPERATIONs DETAILS
  "openingHoursSpecification": [
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "21:00"
  },
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": "Saturday",
    "opens": "09:00",
    "closes": "12:00"
  }
  ],
"currenciesAccepted": "MXN, USD",
"paymentAccepted": "Cash, Credit Card, PayPal",
"publicAccess": "True",
"smokingAllowed": "True",
// SERVICE AREA (Crucial for capturing traffic from nearby cities)
"areaServed": [
  { "@type": "City", "name": "Playa del Carmen" },
  { "@type": "City", "name": "Tulum" },
  { "@type": "City", "name": "Cancun" },
  { "@type": "City", "name": "Cozumel" },
  { "@type": "City", "name": "Puerto Morelos" },
  { "@type": "City", "name": "Puerto Aventuras" },
  { "@type": "AdministrativeArea", "name": "Quintana Roo" }
],
// This list applies to the BRAND itself
"knowsAbout": [
  "Muay Thai",
  "Boxing",
  "Kickboxing",
  "Physical Fitness",
  "Combat Sports",
  "Strength and Conditioning"
 ],
  // EXTERNAL PROOF LINKS (SameAs / SubjectOf)
  // Brand channels and profiles (Identity)
  "sameAs": [
    // Business Locations / Accounts
    "https://www.instagram.com/explore/locations/544820919/", // Instagram Geotag/Location, updated if rebranded
    "https://maps.google.com/maps?cid=10388853091040901055", // The CID (The "Social Security Number" for your Map Pin)
    "https://www.google.com/search?q=The+Union+Muay+Thai+%26+Boxing+Gym&kgmid=/g/11b70k49wp", // The KGID (Google's internal "Brain" ID for your entity)
    // --- Social Accounts ---
    // NOTE: When rebranding to @TheUnionMuayThaiBoxing, update these URLs.
    "https://share.google/j3kfylytwcjeZiCxV",
    "https://www.facebook.com/theunionmuaythaiboxing",
    "https://www.instagram.com/theunionmuaythaiboxing",
    "https://www.youtube.com/@theunionmuaythaiboxing",
    "https://www.tiktok.com/@the.union.pdc",
    "https://www.tiktok.com/@theunionmuaythaiboxing",
    "https://www.pinterest.com/TheUnionMuayThaiBoxing",
    "https://www.threads.com/@theunionmuaythaiboxing", 
    "https://x.com/theuniongym", 
    "https://www.linkedin.com/company/the-union-muay-thai-boxing-gym",
    "https://www.tripadvisor.com/Profile/theunionmuaythai",
    // --- Directories / Review Platforms ---
    "https://www.tripadvisor.com/Attraction_Review-g150812-d10394285-Reviews-The_Union-Playa_del_Carmen_Yucatan_Peninsula.html",
    "https://www.yelp.com/biz/the-union-muay-thai-y-boxing-gym-playa-del-carmen",
    "https://the-union-3.wheree.com/",
    "https://www.yoys.mx/phone-52-9841474454-gimnasio-Playa-del-Carmen-MX308187.html",
  ],
  "subjectOf": [
    // Editorial and news (social validation)
    {
      "@type": "VideoObject",
      "name": "Jóvenes de Playa del Carmen ganan medallas en nacional de Muay Thai",
      "description": "Local news coverage of The Union's victory at the National Muay Thai competition.",
      // Mandatory field for Rich Snippets
      "uploadDate": "2023-12-11T08:00:00-06:00", 
      // YouTube ID is JCDjKkB3llQ, we use the high-res thumbnail link
      "thumbnailUrl": [
            "https://i.ytimg.com/vi/JCDjKkB3IlQ/maxresdefault.jpg",
            "https://i.ytimg.com/vi/JCDjKkB3IlQ/hqdefault.jpg"
      ],
      "url": "https://www.youtube.com/watch?v=JCDjKkB3IlQ",
      "embedUrl": "https://www.youtube.com/watch?v=JCDjKkB3IlQ",
      "contentUrl": "https://www.youtube.com/watch?v=JCDjKkB3IlQ"
    },
    {
      "@type": "Article",
      "headline": "The Union Gym: Playa's Best Place for Boxing",
      "url": "https://everythingplayadelcarmen.com/the-union-gym-playas-best-place-for-boxing/",
      "image": {
        "@type": "ImageObject",
        "url": "https://everythingplayadelcarmen.com/wp-content/uploads/2015/09/SAM_1308-e1442500199200.jpg",
        "width": 1200,
        "height": 675,
        "caption": "The Union boxing gym"
      },
      "author": { 
        "@type": "Organization", 
        "name": "Everything Playa Del Carmen",
        "url": "https://everythingplayadelcarmen.com/"
      }
    },
    {
      "@type": "Article",
      "headline": "The Ultimate Guide to the Best Gyms in Playa del Carmen",
      "url": "https://www.tulumpersonaltrainer.com/post/the-ultimate-guide-to-the-best-gyms-in-playa-del-carmen",
      "image": {
        "@type": "ImageObject",
        "url": "https://static.wixstatic.com/media/79304c_a87556343b0043b3aab02c902b8f9858~mv2.jpg/v1/fill/w_740,h_417,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/79304c_a87556343b0043b3aab02c902b8f9858~mv2.jpg",
        "width": 1200,
        "height": 800,
        "caption": "The Union Gym interior - training area and mats"
      },
      "author": { 
        "@type": "Person", 
        "name": "Tulum Personal Trainer",
        "url": "https://www.tulumpersonaltrainer.com/"
      }
    }
  ],
  // SOCIAL PROOF
  // Summary of real-world stats
  "aggregateRating": {
      "@type": "AggregateRating",
    "ratingValue": "4.9",
    "bestRating": "5",
    "worstRating": "1",
    "reviewCount": "485" 
  },
  // Individual reviews that support the summary above
  "review": [
    { 
      "@type": "Review", 
      "author": { "@type": "Person", "name": "Niam Patel" }, 
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }, 
      "reviewBody": "Great gym. Big Mike fought out of Fairtex gym for 14 years under Philip Wong, and trained with more golden age fighters than I can count, so what he teaches is legit. Learned so much at this gym - always a few fighters knocking about too which is great, as there's always decent training partners about. Don't let that put you off if you're a beginner though, loads of people new to the sport come as well. If you're in Playa and want to train real Muay Thai, this is your spot.",
      "publisher": { "@type": "Organization", "name": "Google Business Profile" },
      "url": "https://share.google/qJfNQVVoCFlGdRJsC"
    },
    { 
      "@type": "Review", 
      "author": { "@type": "Person", "name": "AYE-1 DV" }, 
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }, 
      "reviewBody": "The Union is the Muay Thai HOT SPOT in Playa Del Carmen!!! Big Mike is a SUPER LEGIT Trainer! I stopped in and got the day pass, 1hour of Muay Thai and 1hour of boxing, left the spot feeling like a world champion!!!",
      "publisher": { "@type": "Organization", "name": "Google Business Profile" },
      "url": "https://share.google/nS8u3ColDay2Si9VK"
    },
    { 
      "@type": "Review", 
      "author": { "@type": "Person", "name": "Brenda V." }, 
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }, 
      "reviewBody": "The Union! El Mejoy Gym! Vine a mexico buscando mejorar mis tecnicas y a aprender mucho sobre muay thai y esta fue la mejor eleccion que hice! en the union encontre familia! es hermoso todo lo que se comparte! todo lo que se aprende dia a dia! y como te impulsan a ser mejor! la verdad agradezco muchisimo estar entrenando en esta academia y agradezco muchisimo a mike porque es un excelente coach!🖤",
      "publisher": { "@type": "Organization", "name": "TripAdvisor" },
      "url": "https://www.tripadvisor.com/Attraction_Review-g150812-d10394285-Reviews-The_Union-Playa_del_Carmen_Yucatan_Peninsula.html"
    },
    { 
      "@type": "Review", 
      "author": { "@type": "Person", "name": "Brandon L." }, 
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }, 
      "reviewBody": "Awesome Muay Thai Gym. Great great great Muay Thai and boxing gym in Playa. It's a solid place to take classes, learn some Muay Thai and make friends. Classes are fun and Mike, the owner has a sense of humor. He makes classes fun. Very clean and sanitary gym too. I'd highly recommend you check this place out!",
      "publisher": { "@type": "Organization", "name": "TripAdvisor" },
      "url": "https://www.tripadvisor.com/Attraction_Review-g150812-d10394285-Reviews-The_Union-Playa_del_Carmen_Yucatan_Peninsula.html"
    },
    { 
      "@type": "Review", 
      "author": { "@type": "Person", "name": "Antonine M." }, 
      "reviewRating": { "@type": "Rating", "ratingValue": "5" }, 
      "reviewBody": "Muy buen lugar para aprender el Muay Thai en Playa del Carmen 👌🏼 Recomendado para todo nivel, Big Mike es un gran coach apasionado por su trabajo",
      "publisher": { "@type": "Organization", "name": "Google Business Profile" },
      "url": "https://share.google/PN97GirSRnpevvj9H"
    }
  ],
  // PEOPLE & EXPERTISE
  // Mike (The Expert Coach)
  "founder": {
    "@type": "Person",
    "name": "Miguel \"Big Mike\" Valdez",
    "jobTitle": "Head Coach",
        // Mike's skills are pure combat sports & instruction
    "description": "Founder of The Union. Helped launch the Fairtex Gym brand in Chandler, Arizona and San Francisco  alongside Philip Wong. Fought Golden Era legends including Samart Payakaroon in Thailand. Trained for over 14 years under multiple-time Lumpinee Champion Bunkerd Faphimai at Fairtex.",    
    "knowsAbout": ["Muay Thai", "Boxing", "Kickboxing", "Golden Era Muay Thai", "Fairtex Style Training", "Physical Fitness", "Combat Sports", "Fight Strategy", "Strength Conditioning"],
    "affiliation": {
      "@type": "Organization",
      "name": "Fairtex Muay Thai",
      "url": "https://www.fairtex.com"
    },
    "sameAs": [
      "https://www.pinterest.com/theunion_big_mike"
    ]
  },
  "member": [
    {
      // 1. BUNKERD (Fixed: Unwrap from OrganizationRole)
      "@type": "Person",
      "name": "Bunkerd Faphimai",
      "jobTitle": "Mentor & Trainer (14+ Years)",
      "sameAs": [
        "https://www.instagram.com/bunkerdfaphimai/",
        "https://en.wikipedia.org/wiki/Fairtex_Gym",
        "https://risecombatsf.com/about"
      ]
    },
    {
      // 2. PHILIP WONG (Fixed: Unwrap from OrganizationRole)
      "@type": "Person",
      "name": "Philip Wong",
      "jobTitle": "Historical Brand Mentor & Affiliate",
      "description": "Founder of Fairtex Muay Thai. Collaborated with Miguel 'Big Mike' Valdez to establish the Fairtex USA brand in Arizona and San Francisco.",
      "sameAs": "https://www.fairtex.com/" 
    },
    {
      // JEFFERSON (The Hybrid Operator)
      "@type": "Person",
      "@id": "https://www.jeffersonsanchez.com/#person",
      "name": "Jefferson G. Sanchez",
      "jobTitle": "Digital Strategist & Fight Team",
      "url": "https://www.jeffersonsanchez.com",
      // Your skills mix Business Strategy AND Fighting
      "knowsAbout": ["Business Strategy", "Web Development", "Digital Operations", "Muay Thai", "Combat Sports"],
      "sameAs": [
        "https://www.linkedin.com/in/jeffersonsanchez/",
        "https://github.com/jefferson-g-sanchez",
        "https://www.crunchbase.com/person/jefferson-sanchez-4ef2",
        "https://wwww.jeffersonsanchez.com/",
        "https://scholar.google.com/citations?user=VuwniGQAAAAJ",
        "https://orcid.org/0009-0004-9437-0498",
        "https://mit.academia.edu/jeffersonsanchez",
        "https://ess.umich.edu/about/alumni/",
        "https://stackoverflow.com/users/32021322/jefferson-g-sanchez",
        "https://www.indiehackers.com/jeffersonsanchez",
        "https://medium.com/@jeffersongustavosanchez",        
        "https://www.instagram.com/jfsnchz/",
        "https://x.com/mrjfsnchz",
        "https://www.youtube.com/@jefferson.sanchez"
      ]
    }
  ],
  // IMAGES (Enhanced with SEO Captions)
  // We use ImageObject here to give Google context about WHAT is in the photo.
  "image": [
  // 1. PRIMARY: THE MURAL (Hyper-Local Entity)
  {
    "@type": "ImageObject",
    "@id": "https://www.theunionmuaythaiboxing.com/images/the-union-exterior-parking-entrance-tiger-mural.jpg",
    "url": "https://www.theunionmuaythaiboxing.com/images/the-union-exterior-parking-entrance-tiger-mural.jpg",
    "caption": "The Union Gym Entrance & Tiger Mural on 10th Avenue",
    "description": "The iconic street entrance of The Union Muay Thai & Boxing Gym in Playa del Carmen, featuring the tiger mural and Coach Mike's vintage VW Beetle.",
    "contentLocation": {
      "@type": "Place",
      "name": "Zazil-ha, Playa del Carmen"
    },
    "representativeOfPage": "True"
  },
  // 2. THE HERO (National/Niche Authority)
  {
    "@type": "ImageObject",
    "@id": "https://www.theunionmuaythaiboxing.com/images/the-union-muay-thai-boxing-gym-hero.jpg",
    "url": "https://www.theunionmuaythaiboxing.com/images/the-union-muay-thai-boxing-gym-hero.jpg",
    "caption": "Old-School Cage and Training Floor",
    "description": "Authentic Golden Era Muay Thai training environment and professional boxing cage at The Union, the premier fight gym in Quintana Roo.",
    "contentLocation": {
      "@type": "Place",
      "name": "Quintana Roo, Mexico"
    }
  },
  // 3. THE LEGENDS (Regional Authority & Lineage)
  {
    "@type": "ImageObject",
    "url": "https://www.theunionmuaythaiboxing.com/images/the-union-smoker-bunkerd-fairtex-faphimai-coach-big-mike.jpg",
    "caption": "Legendary Champion Bunkerd Fairtex with Coach Big Mike",
    "description": "Coach Big Mike with his mentor, Lumpinee Champion Bunkerd Faphimai at The Union Muay Thai & Boxing Gym during a Smoker fight event,continuing the Fairtex Muay Thai lineage.",
    "contentLocation": {
      "@type": "Place",
      "name": "Riviera Maya, Mexico"
    }
  },
  // 4. THE FACILITY (Municipal Authority)
  {
    "@type": "ImageObject",
    "url": "https://www.theunionmuaythaiboxing.com/images/the-union-muay-thai-boxing-gym-mats.jpg",
    "caption": "Professional striking and MMA mats",
    "description": "Clean, high-density training mats for professional Muay Thai, Boxing, and BJJ instruction in Solidaridad.",
    "contentLocation": {
      "@type": "Place",
      "name": "Solidaridad, Playa del Carmen"
    }
  },
  // 5. THE RING (Atmosphere & Grit)
  {
    "@type": "ImageObject",
    "url": "https://www.theunionmuaythaiboxing.com/images/the-union-gym-boxing-stool-fighting-ring-corner.jpg",
    "caption": "Old-School Boxing Ring Corner",
    "description": "The fighter's corner at The Union Gym, representing over a decade of combat sports tradition and grit in the Mexican Caribbean.",
    "contentLocation": {
      "@type": "Place",
      "name": "Mexican Caribbean"
    }
  }
  ]
  },
  // ENTITY THE WEBSITE (Your Creative Credit)
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.theunionmuaythaiboxing.com/#website",
    "name": "The Union Muay Thai Official Site",
    "url": "https://www.theunionmuaythaiboxing.com",
    "publisher": { "@id": "https://www.theunionmuaythaiboxing.com/#gym" },
    "about": {"@id": "https://www.theunionmuaythaiboxing.com/#gym",},
        // YOUR DIGITAL CREDIT
    "creator": { "@id": "https://jeffersonsanchez.com/#person" },
    // Links this site to the main topic (The Gym)
  },
    // THE WEB PAGE (The home page)
    {
      "@type": "WebPage",
      "@id": "https://www.theunionmuaythaiboxing.com/#webpage",
      "url": "https://www.theunionmuaythaiboxing.com",
      "name": "Muay Thai & Boxing Gym Playa del Carmen | The Union",
      "isPartOf": { "@id": "https://www.theunionmuaythaiboxing.com/#website" },
      "about": { "@id": "https://www.theunionmuaythaiboxing.com/#gym" },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "/images/the-union-exterior-parking-entrance-tiger-mural.jpg"
      },
      "description": "Authentic Fairtex Lineage Muay Thai and Professional Boxing in Playa del Carmen."
    },
// --- THE FAQ ENTITY ---
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "name": "The Union Muay Thai & Boxing Gym FAQ",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does The Union allow drop-ins for tourists in Playa del Carmen?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! The Union welcomes travelers and tourists visiting Playa del Carmen, Tulum, and the Riviera Maya. We offer day passes and weekly rates for those looking for authentic old-school training while on vacation."
      }
    },
    {
      "@type": "Question",
      "name": "Who is the Head Coach at The Union Muay Thai?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The gym is led by Head Coach Miguel 'Big Mike' Valdez, fought alongside Goldern Era Muay Thai legends, helped build the Fairtex brand in the USA alongside Philip Wong, and trained under the legendary Bunkerd Faphimai."
      }
    },
    {
      "@type": "Question",
      "name": "Is The Union Gym beginner-friendly?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. While we are home to professional 'Loco Fighters,' we provide expert instruction for beginners and kids, focusing on proper 'Golden Era' technique and conditioning in a family-style environment."
      }
    }
  ]
},

// --- THE SERVICES ENTITY ---
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Muay Thai & Boxing Training",
  "provider": { "@id": "https://www.theunionmuaythaiboxing.com/#gym" },
  "areaServed": { "@type": "City", "name": "Playa del Carmen" },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Combat Sports Programs",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Traditional Muay Thai",
          "description": "Authentic Thai Boxing instruction following the Fairtex and Golden Era lineage."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Old-School Boxing",
          "description": "Professional western boxing fundamentals, sparring, and fight strategy."
        }
      }
    ]
  }
  }
]
};
// -----------------------------------------------------------------------------
// ROOT LAYOUT COMPONENT
// -----------------------------------------------------------------------------
/**
 * ROOT LAYOUT
 * This is the main wrapper for all pages in the application.
 * 
 * Responsibilities:
 * - Loads fonts (Teko, Inter, Banditos)
 * - Sets up global styles and metadata
 * - Includes JSON-LD structured data for SEO
 * - Configures analytics scripts (commented out, ready to enable)
 * - Wraps all page content
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <html lang="en">: Essential for accessibility (screen readers).
    // className="scroll-smooth": Enables the nice gliding effect when clicking 
    // Anchor Links in the Navbar (e.g., clicking "Location" slides down instead of snapping).
    <html lang="en" className="scroll-smooth">
      <head>
        {/* 
        -----------------------------------------------------------------------------
        FAVICON LINKS (SEO-Friendly)
        -----------------------------------------------------------------------------
        Explicit link tags with proper type and sizes attributes for Google indexing.
        */}
        <link rel="icon" href="/images/the-union-muay-thai-boxing-gym-favicon.png" type="image/png" sizes="192x192" />
        <link rel="shortcut icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* 
        -----------------------------------------------------------------------------
        JSON-LD INJECTION
        -----------------------------------------------------------------------------
        We use 'dangerouslySetInnerHTML' to inject the JSON object directly into the HTML.
        This allows Google to read our Business Info, Socials, and Address instantly.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      {/* 
        CLASSNAME EXPLAINED:
        1. Font Variables: Injects our 3 fonts (${teko}, ${inter}, ${banditos}) as CSS variables.
        2. font-sans: Sets Inter as the default font for body text.
        3. bg-neutral-950: Sets the global "Dark Mode" background color.
        4. text-neutral-50: Sets the global "Off-White" text color.
        5. antialiased: Makes fonts look sharper on Mac/iOS screens.
      */}
      <body
        className={`${teko.variable} ${inter.variable} ${banditos.variable} font-sans bg-neutral-950 text-neutral-50 antialiased`}
      >
        {/* 
        -----------------------------------------------------------------------------
        ANALYTICS & TRACKING SCRIPTS
        -----------------------------------------------------------------------------
        STRATEGY: strategy="lazyOnload"
        This tells Next.js: "Load the page visual content FIRST, then load these scripts."
        This ensures your "Largest Contentful Paint" (LCP) score stays high (Green).
        
        NOTE: All scripts below are currently COMMENTED OUT.
        To enable a script, remove the surrounding comment markers.
        */}
        
{/* Google Analytics 4 (Traffic & User Behavior) */}
        {/* Load GTM only after user interaction for better mobile performance */}
        <Script
          id="google-analytics-loader"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                let gtmLoaded = false;
                const loadGTM = function() {
                  if (gtmLoaded) return;
                  gtmLoaded = true;
                  
                  // Load GTM script
                  const script = document.createElement('script');
                  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-6FWQ9W37D6';
                  script.async = true;
                  document.head.appendChild(script);
                  
                  // Initialize GTM
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-6FWQ9W37D6');
                };
                
                // Load on first user interaction (click, scroll, touchstart)
                ['click', 'scroll', 'touchstart', 'keydown'].forEach(function(event) {
                  document.addEventListener(event, loadGTM, { once: true, passive: true });
                });
                
                // Fallback: Load after 3 seconds if no interaction
                setTimeout(loadGTM, 3000);
              })();
            `,
          }}
        />
        {/* Microsoft Clarity (Heatmaps & Session Recording) */}
        {/* Load Clarity only after user interaction for better mobile performance */}
        <Script
          id="clarity-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                let clarityLoaded = false;
                const loadClarity = function() {
                  if (clarityLoaded) return;
                  clarityLoaded = true;
                  
                  (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                  })(window, document, "clarity", "script", "urxoxfyxjs");
                };
                
                // Load on first user interaction
                ['click', 'scroll', 'touchstart', 'keydown'].forEach(function(event) {
                  document.addEventListener(event, loadClarity, { once: true, passive: true });
                });
                
                // Fallback: Load after 5 seconds if no interaction
                setTimeout(loadClarity, 5000);
              })();
            `,
          }}
        />
        {/* Meta Pixel (Facebook/Instagram Ads Tracking) */}
        {/*
        <Script id="meta-pixel" strategy="lazyOnload">
          {`
            // !function(f,b,e,v,n,t,s)
            // {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            // n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            // if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            // n.queue=[];t=b.createElement(e);t.async=!0;
            // t.src=v;s=b.getElementsByTagName(e)[0];
            // s.parentNode.insertBefore(t,s)}(window, document,'script',
            // 'https://connect.facebook.net/en_US/fbevents.js');
            // fbq('init', 'YOUR_PIXEL_ID');
            // fbq('track', 'PageView');
          `}
        </Script>
        */} 

        {/* Pinterest Tag (Traffic from Pinterest) */}
        {/*
        <Script id="pinterest-tag" strategy="lazyOnload">
          {`
            // !function(e){if(!window.pintrk){window.pintrk = function () {
            // window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var
            // n=window.pintrk;n.queue=[],n.version="3.0";var
            // t=document.createElement("script");t.async=!0,t.src=e;var
            // r=document.getElementsByTagName("script")[0];
            // r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");
            // pintrk('load', 'YOUR_PINTEREST_ID');
            // pintrk('page');
          `}
        </Script>
        */} 
        {/* TikTok Pixel (For Fight Videos / Younger Demographic) */}
        {/*
        <Script id="tiktok-pixel" strategy="lazyOnload">
          {`
            // !function (w, d, t) {
            //   w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
            //   ttq.load('YOUR_TIKTOK_PIXEL_ID');
            //   ttq.page();
            // }(window, document, 'ttq');
          `}
        </Script>
        */} 

        {/* LinkedIn Insight Tag (For Corporate/Business Targeting) */}
        {/*
        <Script id="linkedin-tag" strategy="lazyOnload">
          {`
            // _linkedin_partner_id = "YOUR_LINKEDIN_PARTNER_ID";
            // window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            // window._linkedin_data_partner_ids.push(_linkedin_partner_id);
            // (function(l) {
            // if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
            // window.lintrk.q=[]}
            // var s = document.getElementsByTagName("script")[0];
            // var b = document.createElement("script");
            // b.type = "text/javascript";b.async = true;
            // b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            // s.parentNode.insertBefore(b, s);})(window.lintrk);
          `}
        </Script>
        */} 
        {/* Ahrefs Web Analytics */}
        {/* Load Ahrefs only after user interaction for better mobile performance */}
        <Script
          id="ahrefs-loader"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                let ahrefsLoaded = false;
                const loadAhrefs = function() {
                  if (ahrefsLoaded) return;
                  ahrefsLoaded = true;
                  
                  const script = document.createElement('script');
                  script.src = 'https://analytics.ahrefs.com/analytics.js';
                  script.setAttribute('data-key', 'KScE2QKwJsmVo0XPICAYqw');
                  script.async = true;
                  document.head.appendChild(script);
                };
                
                // Load on first user interaction
                ['click', 'scroll', 'touchstart', 'keydown'].forEach(function(event) {
                  document.addEventListener(event, loadAhrefs, { once: true, passive: true });
                });
                
                // Fallback: Load after 7 seconds if no interaction
                setTimeout(loadAhrefs, 7000);
              })();
            `,
          }}
        />
        {/* 
        -----------------------------------------------------------------------------
        PAGE CONTENT
        -----------------------------------------------------------------------------
        The {children} prop is where the content from 'app/page.tsx' is inserted.
        Everything above this line (Navbar, Scripts, SEO) wraps around your page.
        */}
        <main>{children}</main>
        {/* Speed Insights: Vercel Web Vitals monitoring for real-time performance metrics */}
        <SpeedInsights />
        {/* Analytics: Vercel Web Analytics for tracking user behavior and interactions */}
        <Analytics />
      </body>
    </html>
  );
}
