/**
 * ROBOTS.TXT
 * Generates the robots.txt file for search engines.
 * Route: /robots.txt
 * 
 * Purpose: Tells search engines which pages they can crawl and where the sitemap is.
 */
// app/robots.ts
// This ensures we use the correct field names (like 'rules' and 'sitemap')
// so the file is generated correctly for Google/Bing.
import { MetadataRoute } from 'next'
// EXPORT: Defines the function that Next.js looks for to build 'robots.txt'.
// ": MetadataRoute.Robots" enforces that this function MUST return a valid 
// robots object. If you try to return something else, the build will fail (Safety).
export default function robots(): MetadataRoute.Robots {
  // ---------------------------------------------------------------------------
  // ROBOTS CONFIGURATION
  // ---------------------------------------------------------------------------
  const baseUrl = 'https://www.theunionmuaythaiboxing.com'
 // RETURN: The Output.
  // Next.js takes this JavaScript object and automatically converts it into 
  // the simple text file (robots.txt) that search engine bots actually read.
  return {
    rules: [
      {
        // General Rule: All robots (Google, Bing, etc.)
        userAgent: '*',
        allow: '/',
      },
      {
        // Specific Rule: Internet Archive (Wayback Machine)
        // Explicitly telling them "Yes, please crawl everything" helps ensure
        // they capture images and assets deeper in the directory.
        userAgent: 'ia_archiver',
        allow: '/',
      }
    ],
    // Direct link to the Sitemap.
    // This creates a handshake: The robot reads this file first, 
    // and this file hands them the map to the rest of the site.
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}