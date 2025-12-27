import React from 'react';
import Image from 'next/image';
import { Clock, Calendar, Sword, ShieldAlert } from 'lucide-react';

interface ScheduleProps {
  t: any;
}

const Schedule: React.FC<ScheduleProps> = ({ t }) => {
  const sections = t.schedule.sections;
  const icons = [Clock, Calendar, Sword, ShieldAlert];
  const sectionKeys = ['hours', 'classes', 'technique', 'sparring'];

  const renderItem = (item: string, isTechnique: boolean) => {
    if (isTechnique && item.includes('(')) {
      const [title, description] = item.split('(');
      return (
        <div className="flex flex-col">
          <span className="text-lg md:text-xl font-bold uppercase tracking-tight text-neutral-300 group-hover/item:text-white transition-colors leading-tight">
            {title.trim()}
          </span>
          <span className="text-xs md:text-sm font-medium text-accent/80 uppercase tracking-widest mt-0.5 italic">
            ({description.trim()}
          </span>
        </div>
      );
    }
    return (
      <span className="text-base md:text-lg font-bold uppercase tracking-tight text-neutral-400 group-hover/item:text-white transition-colors leading-tight whitespace-nowrap">
        {item}
      </span>
    );
  };

  return (
    <section id="schedule" className="min-h-screen pb-20 flex items-center bg-neutral-950 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-stretch">
          
          {/* Left Column: Image (5/12) */}
          <div className="lg:col-span-5 relative group lg:h-full">
            <div className="absolute -inset-2 bg-accent/10 blur-2xl rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="relative aspect-[3/4] lg:aspect-auto lg:h-full bg-neutral-900 overflow-hidden border border-neutral-800 shadow-2xl rounded-lg">
              <Image 
                src="/images/the-union-gym-wide-angle-mixed-class.jpg" 
                alt="Mixed-level Muay Thai and Boxing class at The Union Gym in Playa del Carmen, showing authentic old-school training environment with fighters training technique, sparring, and conditioning" 
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover opacity-70 group-hover:opacity-100 transition-all duration-1000 scale-100 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              
              {/* Overlay Caption - Matching About section style */}
              <div className="absolute bottom-8 left-6 bg-accent px-6 py-2 font-teko text-2xl md:text-3xl font-bold uppercase skew-x-[-12deg] shadow-2xl text-white z-10">
                {t.schedule.imageOverlay}
              </div>
            </div>
          </div>

          {/* Right Column: Schedule Grid (7/12) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <header className="mb-6">
              <h2 className="font-banditos text-6xl md:text-7xl font-bold uppercase tracking-tighter leading-none mb-2">
                {t.schedule.title}
              </h2>
              <p className="font-teko text-2xl text-accent uppercase tracking-widest italic">
                {t.schedule.subtitle}
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {sectionKeys.map((key, idx) => {
                const Icon = icons[idx];
                const section = sections[key];
                return (
                  <div key={key} className="space-y-3">
                    <div className="flex items-center gap-4 border-b border-neutral-800 pb-3">
                      <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center border border-neutral-800">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="font-teko text-2xl font-bold uppercase tracking-wider text-white">
                        {section.title}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {section.items.map((item: string, itemIdx: number) => (
                        <li key={itemIdx} className="group/item flex items-center gap-3">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0 group-hover/item:scale-125 transition-transform"></div>
                          {renderItem(item, key === 'technique')}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Schedule;