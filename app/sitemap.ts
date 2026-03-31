/**
 * SITEMAP.XML
 * Generates the sitemap.xml file for search engines.
 * Route: /sitemap.xml
 *
 * Includes both English (/) and Spanish (/es) pages with hreflang alternates.
 */
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.theunionmuaythaiboxing.com'
  const imgPath = `${baseUrl}/images`

  const images = [
    `${imgPath}/the-union-muay-thai-boxing-gym-hero.jpg`,
    `${imgPath}/the-union-muay-thai-boxing-gym-og-image.jpg`,
    `${imgPath}/the-union-muay-thai-boxing-gym-logo.jpg`,
    `${imgPath}/the-union-muay-thai-boxing-gym-favicon.png`,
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
  ]

  const hreflangAlternates = {
    languages: {
      en: baseUrl,
      es: `${baseUrl}/es`,
      'x-default': baseUrl,
    },
  }

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
      images,
      alternates: hreflangAlternates,
    },
    {
      url: `${baseUrl}/es`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.9,
      images,
      alternates: hreflangAlternates,
    },
  ]
}
