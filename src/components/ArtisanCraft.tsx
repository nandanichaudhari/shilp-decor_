import React from 'react';
import { Award, Compass, ShieldCheck, Sparkles, Feather, MapPin } from 'lucide-react';

export const ArtisanCraft: React.FC = () => {
  const pillars = [
    {
      icon: Award,
      title: 'Gallery-Grade Curation',
      desc: 'Each piece undergoes a 12-point inspection for structural balance, patina depth, and weight before entering our Indore gallery.'
    },
    {
      icon: Feather,
      title: 'Heritage Craftsmanship',
      desc: 'We collaborate with hereditary master metalsmiths, wood carvers, and ceramic artisans across India and Europe.'
    },
    {
      icon: ShieldCheck,
      title: 'Authentic Materials',
      desc: 'Authentic Italian Carrara marble, hand-cast bronze alloy, solid brass framing, and 24K champagne gold leaf foil.'
    },
    {
      icon: Compass,
      title: 'Personal Home Styling',
      desc: 'Our interior decor specialists offer private home consultations in Indore to align scale, color tones, and architectural mood.'
    }
  ];

  return (
    <section id="craft" className="py-24 bg-[#11100F] relative overflow-hidden border-t border-[#F5F0E8]/10">
      
      {/* Background Decorative Gradient Orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#C6A15B]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Editorial Image Collage (5 Columns) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Image */}
              <div className="liquid-glass-card rounded-3xl p-3 border border-[#C6A15B]/30 transform -rotate-1 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80"
                  alt="Shilp Decor Artisan Workshop"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl filter brightness-95"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Secondary Overlapping Inset Badge */}
              <div className="absolute -bottom-6 -right-4 sm:right-4 liquid-glass rounded-2xl p-4 border border-[#C6A15B]/40 max-w-xs shadow-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#C6A15B] text-[#11100F] flex items-center justify-center font-serif font-bold text-lg shrink-0">
                    S
                  </div>
                  <div>
                    <span className="text-xs font-serif font-bold text-[#F5F0E8] block">SHILP DECOR</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#C6A15B]">Kanadia Main Road, Indore</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column Text & Story (7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.25em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>OUR BRAND PHILOSOPHY</span>
              </div>
              
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F5F0E8] leading-tight">
                Where Artistry Meets the Art of Living
              </h2>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#F5F0E8]/75 font-light leading-relaxed">
              <p>
                At <strong className="text-[#F5F0E8] font-semibold">Shilp Decor</strong>, we believe a house becomes a luxury home when it is filled with objects that evoke emotion, craftsmanship, and individuality.
              </p>
              <p>
                Founded in Indore, our showroom at Shree Arcade was established with a singular vision: to curate exceptional home decor items that transcend ordinary retail. From grand 3D metallic murals and architectural wall clocks to delicate bronze artifacts and hand-turned ceramic vessels, every item in our collection carries a story of artistry.
              </p>
            </div>

            {/* 4 Value Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {pillars.map((p, idx) => {
                const IconComponent = p.icon;
                return (
                  <div key={idx} className="liquid-glass-card rounded-2xl p-5 border border-[#C6A15B]/20 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-[#C6A15B]/20 border border-[#C6A15B]/40 flex items-center justify-center text-[#C6A15B]">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#F5F0E8]">{p.title}</h3>
                    <p className="text-xs text-[#F5F0E8]/65 font-light leading-snug">{p.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Showroom Invitation Link */}
            <div className="pt-2 flex items-center space-x-3 text-xs text-[#C6A15B]">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Visit Shop No. 101, Shree Arcade, 1-N, Sanchar Nagar Ext, Kanadia Main Road, Indore.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
