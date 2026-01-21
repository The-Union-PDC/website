import React from 'react';

interface LegalProps {
  t: any;
}

const Legal: React.FC<LegalProps> = ({ t }) => {
  // Parse copyright text to bold key parts for accessibility
  const parseCopyrightText = (text: string) => {
    // Split by periods to handle each sentence
    const parts = text.split('.');
    const result: React.ReactNode[] = [];
    
    parts.forEach((part, index) => {
      const trimmed = part.trim();
      if (!trimmed) return;
      
      const lowerPart = trimmed.toLowerCase();
      
      // Check for year + gym name (starts with 2026)
      if (trimmed.match(/^2026/i)) {
        result.push(<strong key={`copyright-${index}`}>{trimmed}</strong>);
      }
      // Check for "All rights reserved" or Spanish equivalent
      else if (lowerPart.includes('all rights reserved') || lowerPart.includes('todos los derechos reservados')) {
        result.push(<strong key={`copyright-${index}`}>{trimmed}</strong>);
      }
      // Regular text
      else {
        result.push(<span key={`copyright-${index}`}>{trimmed}</span>);
      }
      
      // Add period separator (except for last part)
      if (index < parts.length - 1) {
        result.push('. ');
      }
    });
    
    return result;
  };

  // Parse design credit text and link the name
  const parseDesignCredit = (text: string) => {
    const creditName = 'Jefferson G. Sanchez';
    
    // Split by " - " to separate text before name and the name
    if (text.includes(' - ')) {
      const parts = text.split(' - ');
      const beforeName = parts[0].trim();
      const namePart = parts.slice(1).join(' - ').trim(); // Handle case where name might have " - " in it
      
      // Remove trailing period from name if present
      const name = namePart.endsWith('.') ? namePart.slice(0, -1) : namePart;
      
      return (
        <>
          <span>{beforeName} - </span>
          <a 
            href="https://www.jeffersonsanchez.com" 
            target="_blank" 
            rel="noopener follow" 
            className="hover:text-accent transition-colors"
          >
            {name}
          </a>
          {namePart.endsWith('.') ? '.' : ''}
        </>
      );
    }
    
    // Fallback: if no " - " found, just return the text
    return <span>{text}</span>;
  };

  // Check if copyrightLine2 exists (Spanish) or use copyright (English)
  const hasCopyrightLine2 = t.footer.copyrightLine2 !== undefined;

  return (
    <div className="bg-neutral-950 border-t border-neutral-900 py-12 text-center">
      <div className="max-w-7xl mx-auto px-4">
        {hasCopyrightLine2 ? (
          // Spanish: 3 lines
          <>
            {/* Copyright line 1 */}
            <p className="text-white text-[10px] md:text-xs uppercase font-bold tracking-[0.3em] max-w-2xl mx-auto">
              {parseCopyrightText(t.footer.copyrightLine1)}
            </p>
            {/* Copyright line 2 */}
            <p className="text-white text-[10px] md:text-xs uppercase font-bold tracking-[0.3em] max-w-2xl mx-auto mt-2">
              {parseCopyrightText(t.footer.copyrightLine2)}
            </p>
            {/* Design credit line */}
            <p className="text-white text-[10px] md:text-xs uppercase font-bold tracking-[0.3em] max-w-2xl mx-auto mt-2">
              {parseDesignCredit(t.footer.designCredit)}
            </p>
          </>
        ) : (
          // English: 2 lines
          <>
            {/* Copyright line */}
            <p className="text-white text-[10px] md:text-xs uppercase font-bold tracking-[0.3em] max-w-2xl mx-auto">
              {parseCopyrightText(t.footer.copyright)}
            </p>
            {/* Design credit line */}
            <p className="text-white text-[10px] md:text-xs uppercase font-bold tracking-[0.3em] max-w-2xl mx-auto mt-2">
              {parseDesignCredit(t.footer.designCredit)}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Legal;
