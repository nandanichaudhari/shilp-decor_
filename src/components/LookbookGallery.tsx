import React, { useState } from 'react';
import { LOOKBOOKS, REVIEWS } from '../data/products';
import { Sparkles, Star, MapPin, Quote, ArrowRight } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

export const LookbookGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lookbooks' | 'reviews'>('lookbooks');

  return (
    <section id="lookbook" className="py-24 bg-[#11100F] relative border-t border-[#F5F0E8]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.25em] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INDORE RESIDENTIAL PROJECTS</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F5F0E8]">
              Styled Homes & Client Experiences
            </h2>
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center p-1 rounded-xl bg-[#1A1816] border border-[#C6A15B]/30 shrink-0">
            <button
              onClick={() => setActiveTab('lookbooks')}
              className={`px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'lookbooks'
                  ? 'bg-[#C6A15B] text-[#11100F] shadow-md'
                  : 'text-[#F5F0E8]/70 hover:text-[#C6A15B]'
              }`}
            >
              Lookbook Gallery
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'reviews'
                  ? 'bg-[#C6A15B] text-[#11100F] shadow-md'
                  : 'text-[#F5F0E8]/70 hover:text-[#C6A15B]'
              }`}
            >
              Indore Testimonials
            </button>
          </div>
        </div>

        {/* Tab Content 1: Lookbook Cards */}
        {activeTab === 'lookbooks' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LOOKBOOKS.map((lb) => (
              <div
                key={lb.id}
                className="group liquid-glass-card rounded-3xl overflow-hidden border border-[#C6A15B]/20 hover:border-[#C6A15B]/50 transition-all duration-500"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-[#1A1816]">
                  <img
                    src={lb.image}
                    alt={lb.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-transparent to-transparent opacity-80" />

                  <span className="absolute top-4 left-4 bg-[#11100F]/90 text-[#C6A15B] text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-[#C6A15B]/30 flex items-center space-x-1.5 backdrop-blur-md">
                    <MapPin className="w-3 h-3" />
                    <span>{lb.location}</span>
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-2xl font-medium text-[#F5F0E8] group-hover:text-[#C6A15B] transition-colors">
                    {lb.title}
                  </h3>
                  <p className="text-xs text-[#F5F0E8]/70 font-light leading-relaxed">
                    {lb.description}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-xs text-[#C6A15B] font-semibold">
                    <span>{lb.itemsCount} Styled Decor Pieces</span>
                    <span className="group-hover:translate-x-1 transition-transform inline-flex items-center space-x-1">
                      <span>View Look</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Content 2: Verified Indore Client Reviews */}
        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="liquid-glass-card rounded-3xl p-6 border border-[#C6A15B]/20 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-[#C6A15B] space-x-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#C6A15B]/30" />
                  </div>

                  <p className="text-xs text-[#F5F0E8]/80 font-light italic leading-relaxed">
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
                    <h4 className="font-serif text-sm font-semibold text-[#F5F0E8]">{rev.name}</h4>
                    <span className="text-[10px] text-[#C6A15B] uppercase tracking-wider block">{rev.location}</span>
                    <span className="text-[10px] text-[#F5F0E8]/50 block">Purchased: {rev.purchasedItem}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
