// app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = 'https://theunionmuaythaiboxing.com';
  // We point the image base URL to the new folder
  const imgBase = `${domain}/images`; 
  
  return [
    {
      url: domain,
      lastModified: new Date(),
      images: [
          `${imgBase}/the-union-muay-thai-boxing-gym-hero.jpg`,
          `${imgBase}/the-union-muay-thai-boxing-gym-logo.jpg`,
          `${imgBase}/the-union-muay-thai-boxing-gym-favicon.jpg`,
          `${imgBase}/the-union-exterior-parking-entrance-tiger-mural.jpg`,
          `${imgBase}/the-union-smoker-fighters-muay-thai-clinch.jpg`,
          `${imgBase}/the-union-smoker-ringside-spectator-crowd.jpg`,
          `${imgBase}/the-union-smoker-fighters-fighting-front-sweep.jpg`,
          `${imgBase}/the-union-smoker-bunkerd-fairtex-faphimai.jpg`,
          `${imgBase}/the-union-gym-smoker-wai-kru.jpg`,
          `${imgBase}/the-union-gym-wide-angle-mixed-class.jpg`,
          `${imgBase}/the-union-coach-big-mike.jpg`,
          `${imgBase}/the-union-prefight-kru-blessing-muay-thai-mongkol.jpg`,
          `${imgBase}/the-union-fight-for-peace-bowing.jpg`,
          `${imgBase}/the-union-muay-thai-boxing-gym-mats.jpg`,
          `${imgBase}/the-union-muay-thai-boxing-booster-headgear.jpg`,
          `${imgBase}/the-union-gym-mat-ringside-ropes.jpg`,
          `${imgBase}/the-union-gym-boxing-stool-fighting-ring-corner.jpg`,
        ],
      },
    ];
  }