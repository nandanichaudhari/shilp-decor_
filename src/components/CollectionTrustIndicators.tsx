import React from 'react';
import { Gem, ShieldCheck, Grid, MapPin, UserCheck } from 'lucide-react';

export const CollectionTrustIndicators: React.FC = () => {
  const indicators = [
    {
      icon: Gem,
      title: 'Curated Rarity',
      description: 'Handpicked limited-edition showpieces and sculpture works.',
    },
    {
      icon: ShieldCheck,
      title: 'Premium Finishing',
      description: '24K Gold Leaf, Solid Brass casting & Italian Carrara Marble.',
    },
    {
      icon: Grid,
      title: '10+ Specialized Categories',
      description: 'From 3D wall murals to botanical silk foliage and clocks.',
    },
    {
      icon: MapPin,
      title: 'Indore Flagship Gallery',
      description: 'Tactile inspection available at Shree Arcade, Kanadia Road.',
    },
    {
      icon: UserCheck,
      title: 'Personal Assistance',
      description: 'Bespoke interior styling guidance and home trials.',
    },
  ];

  return (
    <section className="py-16 bg-[#161412] border-t border-b border-[#C6A15B]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {indicators.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group p-5 rounded-2xl bg-[#11100F]/60 border border-[#C6A15B]/15 hover:border-[#C6A15B]/60 transition-all duration-500 flex flex-col items-center text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#1A1816] border border-[#C6A15B]/30 flex items-center justify-center text-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-[#11100F] transition-all duration-500 shadow-lg">
                  <Icon className="w-5 h-5 stroke-[1.5] group-hover:scale-110 transition-transform duration-300" />
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif text-base font-medium text-[#F5F0E8] group-hover:text-[#C6A15B] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-[#F5F0E8]/60 font-light leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
