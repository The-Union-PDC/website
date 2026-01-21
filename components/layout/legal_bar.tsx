import React from 'react';

interface LegalProps {
  t: any;
}

const Legal: React.FC<LegalProps> = ({ t }) => {
  // Parse legal text to bold key parts and link design credit
  const parseLegalText = (text: string) => {
    // Split by periods to handle each sentence
    const parts = text.split('.');
    const result: React.ReactNode[] = [];
    
    parts.forEach((part, index) => {
      const trimmed = part.trim();
      if (!trimmed) return;
      
      // Bold key phrases for accessibility
      const lowerPart = trimmed.toLowerCase();
      
      // Check for year + gym name (starts with 2026)
      if (trimmed.match(/^2026/i)) {
        result.push(<strong key={`part-${index}`}>{trimmed}</strong>);
      }
      // Check for "All rights reserved" or Spanish equivalent
      else if (lowerPart.includes('all rights reserved') || lowerPart.includes('todos los derechos reservados')) {
        result.push(<strong key={`part-${index}`}>{trimmed}</strong>);
      }
      // Check for "Built by and for" or Spanish equivalent
      else if (lowerPart.includes('built by and for') || lowerPart.includes('hecho por y para')) {
        // Check if this part contains the design credit
        if (trimmed.includes('Jefferson G. Sanchez')) {
          // Split to separate the text before the name and the name itself
          const creditIndex = trimmed.indexOf('Jefferson G. Sanchez');
          const beforeCredit = trimmed.substring(0, creditIndex).trim();
          const creditName = 'Jefferson G. Sanchez';
          
          if (beforeCredit) {
            result.push(<strong key={`part-${index}-before`}>{beforeCredit} - </strong>);
          } else {
            result.push(<span key={`part-${index}-dash`}> - </span>);
          }
          
          // Make the name a link with SEO-optimized attributes
          result.push(
            <a 
              key={`part-${index}-link`}
              href="https://www.jeffersonsanchez.com" 
              target="_blank" 
              rel="noopener follow" 
              className="hover:text-accent transition-colors"
            >
              {creditName}
            </a>
          );
        } else {
          result.push(<strong key={`part-${index}`}>{trimmed}</strong>);
        }
      }
      // Regular text
      else {
        result.push(<span key={`part-${index}`}>{trimmed}</span>);
      }
      
      // Add period separator (except for last part)
      if (index < parts.length - 1) {
        result.push('. ');
      }
    });
    
    return result;
  };

  return (
    <div className="bg-neutral-950 border-t border-neutral-900 py-12 text-center">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-white text-[10px] md:text-xs uppercase font-bold tracking-[0.3em] max-w-2xl mx-auto">
          {parseLegalText(t.footer.legal)}
        </p>
      </div>
    </div>
  );
};

export default Legal;