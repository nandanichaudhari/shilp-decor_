import React from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface CategoryShowcaseProps {
  onSelectCategory: (categoryId: string) => void;
}

interface EditorialCategory {
  id: string;
  name: string;
  tagline: string;
  image: string;
  itemsCount: number;
  gridClass: string;
  featured?: boolean;
}

const EDITORIAL_CATEGORIES: EditorialCategory[] = [
  {
    id: 'sculptures',
    name: 'Sculptures',
    tagline: 'Bold forms. Distinctive presence.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    itemsCount: 26,
    gridClass: 'col-span-1 md:col-span-2 md:row-span-2 min-h-[420px] md:min-h-[560px]',
    featured: true,
  },
  {
    id: 'artifacts',
    name: 'Artifacts',
    tagline: 'Heritage relics. Timeless soul.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
    itemsCount: 24,
    gridClass: 'col-span-1 md:col-span-1 min-h-[270px]',
  },
  {
    id: 'paintings',
    name: 'Paintings',
    tagline: 'Textured brushwork. Infinite mood.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
    itemsCount: 28,
    gridClass: 'col-span-1 md:col-span-1 min-h-[270px]',
  },
  {
    id: 'murals',
    name: 'Wall Art & Murals',
    tagline: 'Architectural depth. 3D metallic presence.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    itemsCount: 15,
    gridClass: 'col-span-1 md:col-span-2 min-h-[300px]',
  },
  {
    id: 'vases',
    name: 'Vases',
    tagline: 'Sculptural silhouettes. Organic grace.',
    image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1000&q=80',
    itemsCount: 30,
    gridClass: 'col-span-1 md:col-span-1 min-h-[280px]',
  },
  {
    id: 'wall-clocks',
    name: 'Wall Clocks',
    tagline: 'Solid marble & brass timepieces.',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=1000&q=80',
    itemsCount: 18,
    gridClass: 'col-span-1 md:col-span-1 min-h-[280px]',
  },
  {
    id: 'artificial-plants',
    name: 'Artificial Plants',
    tagline: 'Botanical silk realism. Evergreen elegance.',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80',
    itemsCount: 22,
    gridClass: 'col-span-1 md:col-span-1 min-h-[280px]',
  },
  {
    id: 'showpieces',
    name: 'Showpieces',
    tagline: 'Captivating accents. Conversation anchors.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    itemsCount: 32,
    gridClass: 'col-span-1 md:col-span-1 min-h-[280px]',
  },
];

export const CategoryShowcase: React.FC<CategoryShowcaseProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="py-24 bg-[#11100F] relative border-t border-[#F5F0E8]/10 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#C6A15B]/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-[#6B4E35]/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0 pb-8 border-b border-[#F5F0E8]/10">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em] mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>COLLECTION PORTFOLIO</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#F5F0E8] tracking-tight">
              The Shilp Collection
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F5F0E8]/70 font-light max-w-md leading-relaxed">
            Objects chosen to give your space its own character.
          </p>
        </div>

        {/* Controlled Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {EDITORIAL_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-end p-6 sm:p-8 border border-[#C6A15B]/20 hover:border-[#C6A15B]/60 transition-all duration-700 ${cat.gridClass}`}
            >
              {/* Background HD Image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center transform group-hover:scale-[1.04] transition-transform duration-1000 ease-out filter brightness-[0.8] contrast-[1.1]"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />
                {/* Subtle Cinematic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-[#11100F]/40 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-700" />
              </div>

              {/* Liquid Glass Badge (Top Right) */}
              <div className="absolute top-5 right-5 z-20">
                <div className="px-3 py-1.5 rounded-full bg-[#11100F]/70 backdrop-blur-md border border-[#F5F0E8]/20 group-hover:border-[#C6A15B]/60 flex items-center space-x-1.5 transition-all duration-300 shadow-xl">
                  <span className="font-serif text-xs tracking-wider text-[#F5F0E8] group-hover:text-[#C6A15B] uppercase font-medium">
                    {cat.name}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A15B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </div>
              </div>

              {/* Bottom Editorial Copy Overlay */}
              <div className="relative z-10 space-y-2 transform group-hover:-translate-y-1 transition-transform duration-500">
                <span className="text-[10px] font-mono tracking-widest text-[#C6A15B] uppercase block">
                  {cat.itemsCount} CREATIONS
                </span>

                <h3 className={`font-serif text-[#F5F0E8] group-hover:text-[#C6A15B] transition-colors leading-tight font-normal ${
                  cat.featured ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'
                }`}>
                  {cat.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#F5F0E8]/70 font-light leading-snug max-w-xs">
                  {cat.tagline}
                </p>

                {/* Subtle Gold Accent Line */}
                <div className="w-8 h-[1px] bg-[#C6A15B] opacity-0 group-hover:opacity-100 group-hover:w-14 transition-all duration-500 pt-1" />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
