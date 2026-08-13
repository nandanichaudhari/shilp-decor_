import React, { useState, useEffect } from 'react';
import { Heart, Search, MapPin, Menu, X, Phone, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  wishlistCount: number;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  wishlistCount,
  onOpenWishlist,
  onOpenSearch,
  onNavigateSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'Collection', id: 'collection' },
    { label: 'Room Studio', id: 'visualizer' },
    { label: 'Lookbook', id: 'lookbook' },
    { label: 'Our Story', id: 'craft' },
    { label: 'Visit Showroom', id: 'showroom' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className={`liquid-glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300 ${
            isScrolled ? 'gold-glow bg-[#11100F]/85 border-[#C6A15B]/25' : ''
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => handleNavClick('hero')}
            className="group text-left flex items-center space-x-3 focus:outline-none"
            aria-label="Shilp Decor Home"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C6A15B] via-[#9A7736] to-[#11100F] p-[1px] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-[#11100F] rounded-[7px] flex items-center justify-center border border-[#C6A15B]/30">
                <span className="font-serif text-xl font-bold tracking-widest text-[#C6A15B] group-hover:text-[#F5F0E8] transition-colors">
                  S
                </span>
              </div>
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#F5F0E8] block leading-none group-hover:text-[#C6A15B] transition-colors">
                SHILP DECOR
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#C6A15B] block mt-1 font-medium">
                INDORE • LUXURY HOME DECOR
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-xs uppercase tracking-[0.18em] font-medium text-[#F5F0E8]/80 hover:text-[#C6A15B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C6A15B] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Action Icons & Visit Button */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#F5F0E8]/80 hover:text-[#C6A15B] transition-colors rounded-full hover:bg-[#F5F0E8]/5"
              aria-label="Search Collection"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenWishlist}
              className="p-2 text-[#F5F0E8]/80 hover:text-[#C6A15B] transition-colors rounded-full hover:bg-[#F5F0E8]/5 relative"
              aria-label="View Saved Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C6A15B] text-[#11100F] text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Visit Showroom CTA */}
            <button
              onClick={() => handleNavClick('showroom')}
              className="hidden sm:inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#A3803C] text-[#11100F] text-xs uppercase tracking-wider font-semibold hover:opacity-95 hover:shadow-lg hover:shadow-[#C6A15B]/20 transition-all duration-300 transform active:scale-95"
            >
              <span>Visit Showroom</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 lg:hidden text-[#F5F0E8] hover:text-[#C6A15B] transition-colors rounded-lg"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 liquid-glass rounded-2xl p-6 border border-[#C6A15B]/20 animate-fadeIn">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-left text-sm uppercase tracking-widest font-medium text-[#F5F0E8] hover:text-[#C6A15B] py-2 border-b border-[#F5F0E8]/10 transition-colors"
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-2 flex flex-col space-y-3">
                <button
                  onClick={() => handleNavClick('showroom')}
                  className="w-full py-3 rounded-xl bg-[#C6A15B] text-[#11100F] text-xs uppercase tracking-wider font-bold flex items-center justify-center space-x-2"
                >
                  <span>Visit Indore Showroom</span>
                  <MapPin className="w-4 h-4" />
                </button>

                <a
                  href="tel:+919826012345"
                  className="w-full py-2.5 rounded-xl border border-[#C6A15B]/30 text-[#F5F0E8] text-xs uppercase tracking-wider font-medium flex items-center justify-center space-x-2 hover:bg-[#C6A15B]/10"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Call +91 98260 12345</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
