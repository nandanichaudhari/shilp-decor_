import React from 'react';
import { Star, Quote, MapPin, Instagram, ArrowUpRight, Sparkles } from 'lucide-react';
import { REVIEWS } from '../data/products';
import { handleImageError } from '../utils/imageFallback';

interface InstagramPost {
  id: string;
  image: string;
  likes: string;
  category: string;
  caption: string;
}

const INSTAGRAM_GRID: InstagramPost[] = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    likes: '1.2k',
    category: 'Sculpture Art',
    caption: 'Kinetic Golden Ribbon Sculpture catching evening light in Saket Nagar.',
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
    likes: '940',
    category: 'Wall Clock',
    caption: 'Solid Italian Carrara Marble clock placed in Vijay Nagar penthouse.',
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    likes: '2.1k',
    category: 'Cobalt Glass',
    caption: 'Fluid Cobalt Blue glass wave sculpture frozen in motion.',
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    likes: '1.8k',
    category: '3D Mural',
    caption: 'Golden Ginkgo Leaf 3D metallic mural installed in Manoramaganj foyer.',
  },
];

export const SocialProofInstagram: React.FC = () => {
  return (
    <section id="social-proof" className="py-28 bg-[#11100F] relative border-t border-[#F5F0E8]/10 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#C6A15B]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* 1. Real Verified Testimonials */}
        <div className="space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0 pb-6 border-b border-[#F5F0E8]/10">
            <div>
              <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>INDORE CLIENT RESIDENCES</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F5F0E8]">
                Spaces, Chosen With Shilp.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F5F0E8]/70 font-light max-w-md leading-relaxed">
              Real stories from homes styled across Saket Nagar, Vijay Nagar, and Manoramaganj in Indore.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="p-7 rounded-3xl bg-[#1A1816] border border-[#C6A15B]/20 space-y-6 flex flex-col justify-between hover:border-[#C6A15B]/50 transition-all duration-500 shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex text-[#C6A15B] space-x-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#C6A15B]/30" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#F5F0E8]/80 font-light italic leading-relaxed">
                    "{rev.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F5F0E8]/10 flex items-center space-x-3">
                  <img
                    src={rev.image}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#C6A15B]/40"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  <div>
                    <h4 className="font-serif text-sm font-medium text-[#F5F0E8]">{rev.name}</h4>
                    <span className="text-[10px] text-[#C6A15B] font-mono block flex items-center space-x-1">
                      <MapPin className="w-2.5 h-2.5" />
                      <span>{rev.location}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* 2. "Follow the Shilp Edit" Instagram Discovery */}
        <div id="instagram-edit" className="pt-12 border-t border-[#F5F0E8]/10 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
            <div>
              <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em] mb-2">
                <Instagram className="w-3.5 h-3.5" />
                <span>INSTAGRAM ARCHIVE</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-5xl font-light text-[#F5F0E8]">
                Follow the Shilp Edit.
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F0E8]/70 font-light mt-1">
                Discover new pieces, styling inspiration and showroom moments.
              </p>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-[#1A1816] border border-[#C6A15B]/40 text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#11100F] text-xs font-bold uppercase tracking-widest transition-all flex items-center space-x-2 shadow-lg shrink-0"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow @shilp_indore</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Instagram Visuals Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {INSTAGRAM_GRID.map((post) => (
              <a
                key={post.id}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl overflow-hidden aspect-square border border-[#C6A15B]/20 hover:border-[#C6A15B]/60 transition-all duration-500 shadow-xl"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-105"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#11100F]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A15B] bg-[#11100F] px-2.5 py-1 rounded-full border border-[#C6A15B]/30 self-start">
                    {post.category}
                  </span>

                  <div className="space-y-2">
                    <p className="text-xs text-[#F5F0E8] font-light leading-snug line-clamp-2">
                      {post.caption}
                    </p>
                    <div className="flex items-center space-x-1.5 text-[10px] text-[#C6A15B] font-mono">
                      <Instagram className="w-3 h-3" />
                      <span>{post.likes} Likes</span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
