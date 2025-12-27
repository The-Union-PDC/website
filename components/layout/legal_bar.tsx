import React from 'react';

interface LegalProps {
  t: any;
}

const Legal: React.FC<LegalProps> = ({ t }) => {
  return (
    <div className="bg-neutral-950 border-t border-neutral-900 py-12 text-center">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-neutral-600 text-[10px] md:text-xs uppercase font-bold tracking-[0.3em] max-w-2xl mx-auto">
          {t.footer.legal}
        </p>
      </div>
    </div>
  );
};

export default Legal;