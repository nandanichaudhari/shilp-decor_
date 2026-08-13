import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Clock, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0C0B0A] text-[#F5F0E8] border-t border-[#C6A15B]/20 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Col (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-[#C6A15B] text-[#11100F] font-serif font-bold text-xl flex items-center justify-center">
                S
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-[#F5F0E8] block leading-none">
                  SHILP DECOR
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C6A15B] block mt-1">
                  INDORE • LUXURY HOME DECOR
                </span>
              </div>
            </div>

            <p className="text-xs text-[#F5F0E8]/70 font-light leading-relaxed max-w-sm">
              Shilp Decor is your one-stop home decor destination in Indore for curated luxury artifacts, 3D metallic murals, architectural wall clocks, fine paintings, and contemporary showpieces.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#11100F] border border-[#C6A15B]/30 flex items-center justify-center text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#11100F] transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#11100F] border border-[#C6A15B]/30 flex items-center justify-center text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#11100F] transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#C6A15B]">Navigation</h4>
            <ul className="space-y-2 text-xs font-light text-[#F5F0E8]/80">
              <li>
                <button onClick={() => onNavigateSection('hero')} className="hover:text-[#C6A15B] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('collection')} className="hover:text-[#C6A15B] transition-colors">
                  Collection Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('visualizer')} className="hover:text-[#C6A15B] transition-colors">
                  Room Studio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('lookbook')} className="hover:text-[#C6A15B] transition-colors">
                  Indore Lookbooks
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('craft')} className="hover:text-[#C6A15B] transition-colors">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('showroom')} className="hover:text-[#C6A15B] transition-colors">
                  Visit Showroom
                </button>
              </li>
            </ul>
          </div>

          {/* Categories List (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#C6A15B]">Collections</h4>
            <ul className="grid grid-cols-2 gap-2 text-xs font-light text-[#F5F0E8]/80">
              <li>Artifacts</li>
              <li>Showpieces</li>
              <li>Wall Clocks</li>
              <li>Paintings</li>
              <li>Murals</li>
              <li>Artificial Plants</li>
              <li>Vases</li>
              <li>Sculptures</li>
              <li>Decorative Objects</li>
              <li>Home Accessories</li>
            </ul>
          </div>

          {/* Contact & Address (3 Cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#C6A15B]">Showroom Address</h4>
            
            <div className="space-y-2 text-[#F5F0E8]/80 font-light">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <span>Shop No. 101, Shree Arcade, 1-N, Kanadia Main Road, Sanchar Nagar Extension, Indore, MP 452016</span>
              </p>

              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <span>+91 98260 12345 / +91 731 4001234</span>
              </p>

              <p className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <span>Mon–Sun: 10:30 AM – 9:00 PM</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F5F0E8]/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F5F0E8]/50 space-y-3 sm:space-y-0 font-light">
          <p>© {new Date().getFullYear()} Shilp Decor. All rights reserved. Registered Showroom, Indore, MP.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-[#C6A15B] hover:text-[#F5F0E8] transition-colors"
          >
            <span className="uppercase tracking-widest">Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
