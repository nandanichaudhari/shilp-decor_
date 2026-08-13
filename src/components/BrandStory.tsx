import React from 'react';
import { Gem, Sparkles, Feather, ShieldCheck, Compass, Layers } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

export const BrandStory: React.FC = () => {
  const whyShilpPoints = [
    {
      number: '01',
      tag: 'CURATED COLLECTION',
      title: 'Thoughtfully Selected',
      description: 'Pieces chosen with a deliberate eye for character, depth, and spatial gravity.',
      icon: Gem,
    },
    {
      number: '02',
      tag: 'PREMIUM AESTHETIC',
      title: 'Form & Finish',
      description: 'Italian Carrara marble, hand-cast bronze alloy, solid brass, and 24K gold leaf foil.',
      icon: Layers,
    },
    {
      number: '03',
      tag: 'VARIETY WITH CHARACTER',
      title: 'Diverse Expressions',
      description: 'From 3D metallic wall murals to architectural clocks, sculptures, and botanical silk.',
      icon: Feather,
    },
    {
      number: '04',
      tag: 'PERSONAL ASSISTANCE',
      title: 'Thoughtful Guidance',
      description: 'A more personal, consultative approach to finding pieces tailored to your home.',
      icon: Compass,
    },
  ];

  return (
    <section id="brand-story" className="py-28 bg-[#11100F] relative border-t border-[#F5F0E8]/10 overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#C6A15B]/5 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-[#6B4E35]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* 1. Split Editorial Brand Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Cinematic Image with Controlled Vignette */}
          <div className="lg:col-span-6 relative group">
            <div className="relative rounded-3xl overflow-hidden border border-[#C6A15B]/30 shadow-2xl bg-[#1A1816]">
              <img
                src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=85"
                alt="Shilp Decor Curated Showroom Detail"
                className="w-full h-[450px] sm:h-[560px] object-cover object-center transform group-hover:scale-[1.03] transition-transform duration-1000 ease-out filter brightness-[0.92] contrast-[1.08]"
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />
              {/* Soft Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-transparent to-transparent opacity-80" />
              
              {/* Subtle Glass Label */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#11100F]/80 backdrop-blur-md border border-[#C6A15B]/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A15B] block">
                    THE SHILP DECOR PHILOSOPHY
                  </span>
                  <span className="font-serif text-sm text-[#F5F0E8] font-medium">
                    Shree Arcade Flagship Store, Indore
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#C6A15B]/20 border border-[#C6A15B]/40 flex items-center justify-center text-[#C6A15B] font-serif font-bold text-xs">
                  S
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Typography & Short Story */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>ABOUT SHILP DECOR</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#F5F0E8] leading-[1.12] tracking-tight">
                More Than Decor. <br />
                <span className="italic font-normal text-[#C6A15B]">A Reflection of You.</span>
              </h2>
            </div>

            <div className="space-y-5 text-sm sm:text-base text-[#F5F0E8]/75 font-light leading-relaxed">
              <p>
                At <strong className="text-[#F5F0E8] font-medium">Shilp Decor</strong>, we believe that objects are not merely meant to fill empty spaces — they are meant to capture light, create quiet intrigue, and reflect the unique identity of the people who live with them.
              </p>
              <p>
                Founded in Indore, our showroom brings together a curated collection of sculptures, wall clocks, original paintings, 3D metallic murals, and decorative showpieces. Each piece is chosen for its structural balance, material richness, and ability to elevate a room from ordinary to memorable.
              </p>
            </div>

            <div className="pt-2 flex items-center space-x-6 text-xs text-[#C6A15B] font-mono tracking-widest uppercase border-t border-[#F5F0E8]/10">
              <span>• HANDPICKED CURATION</span>
              <span>• AUTHENTIC MATERIALS</span>
              <span>• INDORE GALLERY</span>
            </div>
          </div>

        </div>

        {/* 2. "Why Shilp" Trust-Building Section */}
        <div id="why-shilp" className="pt-12 border-t border-[#F5F0E8]/10 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#C6A15B] block mb-2">
                THE SHILP STANDARD
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl font-light text-[#F5F0E8]">
                Why Shilp
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#F5F0E8]/65 font-light max-w-md leading-relaxed">
              Four foundational principles behind every object we introduce to your home.
            </p>
          </div>

          {/* 4 Elegant Editorial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyShilpPoints.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="group p-7 rounded-3xl bg-[#1A1816]/80 border border-[#C6A15B]/20 hover:border-[#C6A15B]/60 transition-all duration-500 flex flex-col justify-between space-y-6 transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-light text-[#C6A15B]/60 group-hover:text-[#C6A15B] transition-colors">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#11100F] border border-[#C6A15B]/30 flex items-center justify-center text-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-[#11100F] transition-all duration-500">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#C6A15B] uppercase block">
                      {item.tag}
                    </span>
                    <h4 className="font-serif text-xl font-medium text-[#F5F0E8] group-hover:text-[#C6A15B] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#F5F0E8]/70 font-light leading-relaxed">
                      "{item.description}"
                    </p>
                  </div>

                  <div className="w-8 h-[1px] bg-[#C6A15B]/40 group-hover:w-16 group-hover:bg-[#C6A15B] transition-all duration-500" />
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
