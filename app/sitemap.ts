/**
 * SITEMAP.XML
 * Generates the sitemap.xml file for search engines.
 * Route: /sitemap.xml
 * 
 * Purpose: Provides search engines with a list of all pages and images on the site.
 */
// app/sitemap.ts
import { MetadataRoute } from 'next'
// EXPORT: Defines the function that Next.js looks for to build 'sitemap.xml'.
export default function sitemap(): MetadataRoute.Sitemap {
  // ---------------------------------------------------------------------------
  // SITEMAP CONFIGURATION
  // ---------------------------------------------------------------------------
  // Change to 'https://theunionmuaythaiboxing.com' when going live
  const baseUrl = 'https://theunionmuaythaiboxing.com' 
  // Image Path: Points to the public/images folder
  const imgPath = `${baseUrl}/images`
  // RETURN: The Output.
  // Next.js takes this array of JavaScript objects and automatically converts 
  // it into the strict XML format (sitemap.xml) that Google needs to read.
  return [
    {
      url: baseUrl,
      // Auto-updates the date every time you build/deploy.
      // Tells Google the content is fresh as of the last deployment.
      lastModified: new Date(),
      // Set to 'yearly' based on your static content strategy.
      // This signals to Google that they don't need to waste resources crawling 
      // the site daily, as core business info rarely changes.
      changeFrequency: 'yearly',
      // Priority 1.0 is the maximum value.
      // It signals that this is the most important page in your domain structure.
      priority: 1,
      // Image Discovery List (SEO):
      // Explicitly listing these URLs ensures Google Images indexes them,
      // even if they are loaded lazily via JavaScript or CSS backgrounds.
      images: [
        `${imgPath}/the-union-muay-thai-boxing-gym-hero.jpg`,
        `${imgPath}/the-union-muay-thai-boxing-gym-og-image.jpg`,
        `${imgPath}/the-union-muay-thai-boxing-gym-logo.jpg`,
        `${imgPath}/the-union-muay-thai-boxing-gym-favicon.jpg`,
        `${imgPath}/the-union-exterior-parking-entrance-tiger-mural.jpg`,
        `${imgPath}/the-union-smoker-fighters-muay-thai-clinch.jpg`,
        `${imgPath}/the-union-smoker-ringside-spectator-crowd.jpg`,
        `${imgPath}/the-union-smoker-fighters-fighting-front-sweep.jpg`,
        `${imgPath}/the-union-smoker-bunkerd-fairtex-faphimai-coach-big-mike.jpg`,
        `${imgPath}/the-union-gym-smoker-wai-kru.jpg`,
        `${imgPath}/the-union-gym-wide-angle-mixed-class.jpg`,
        `${imgPath}/the-union-prefight-kru-blessing-muay-thai-mongkol.jpg`,
        `${imgPath}/the-union-fight-for-peace-bowing.jpg`,
        `${imgPath}/the-union-muay-thai-boxing-gym-mats.jpg`,
        `${imgPath}/the-union-muay-thai-boxing-booster-headgear.jpg`,
        `${imgPath}/the-union-gym-mat-ringside-ropes.jpg`,
        `${imgPath}/the-union-gym-boxing-stool-fighting-ring-corner.jpg`,
      ],
    },
  ]
}