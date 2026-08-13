import React from 'react';
import { MapPin, Navigation, Clock, Phone, ArrowUpRight, Building2, Sparkles } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

interface ShowroomGalleryItem {
  id: string;
  title: string;
  label: string;
  image: string;
  gridClass: string;
}

const SHOWROOM_GALLERY: ShowroomGalleryItem[] = [
  {
    id: 'storefront',
    title: 'The Flagship Storefront',
    label: 'SHREE ARCADE • INDORE',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gridClass: 'col-span-1 md:col-span-2 md:row-span-2 min-h-[380px] sm:min-h-[500px]',
  },
  {
    id: 'sculptures-lounge',
    title: 'Bronze Sculpture Gallery',
    label: 'THE SHOWROOM',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    gridClass: 'col-span-1 md:col-span-1 min-h-[250px]',
  },
  {
    id: 'wall-art-corner',
    title: '3D Murals & Wall Art Alcove',
    label: 'KANADIA MAIN ROAD',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
    gridClass: 'col-span-1 md:col-span-1 min-h-[250px]',
  },
  {
    id: 'vases-display',
    title: 'Ceramic & Crystal Vessel Display',
    label: 'SANCHAR NAGAR EXT',
    image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1000&q=80',
    gridClass: 'col-span-1 md:col-span-2 min-h-[260px]',
  },
];

export const ShowroomExperience: React.FC = () => {
  return (
    <section id="showroom" className="py-28 bg-[#11100F] relative border-t border-[#F5F0E8]/10 overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[#C6A15B]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0 pb-8 border-b border-[#F5F0E8]/10">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em] mb-3">
              <Building2 className="w-3.5 h-3.5" />
              <span>PHYSICAL DESTINATION</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#F5F0E8] tracking-tight">
              Experience Shilp in Person.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F5F0E8]/70 font-light max-w-md leading-relaxed">
            See the textures, scale and details up close at our Indore showroom.
          </p>
        </div>

        {/* Cinematic Asymmetrical Showroom Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {SHOWROOM_GALLERY.map((item) => (
            <div
              key={item.id}
              className={`group relative rounded-3xl overflow-hidden border border-[#C6A15B]/20 hover:border-[#C6A15B]/60 transition-all duration-700 flex flex-col justify-end p-6 sm:p-8 cursor-pointer shadow-2xl ${item.gridClass}`}
            >
              {/* Image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-[1.03] transition-transform duration-1000 ease-out filter brightness-[0.82] contrast-[1.1] group-hover:brightness-[0.95]"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-[#11100F]/30 to-transparent opacity-85 group-hover:opacity-60 transition-opacity duration-700" />
              </div>

              {/* Location Badge (Top Right) */}
              <div className="absolute top-5 right-5 z-10">
                <div className="px-3 py-1.5 rounded-full bg-[#11100F]/80 backdrop-blur-md border border-[#C6A15B]/30 flex items-center space-x-1 text-[10px] font-mono tracking-widest text-[#C6A15B] uppercase">
                  <span>{item.label}</span>
                </div>
              </div>

              {/* Overlay Content (Bottom Left) */}
              <div className="relative z-10 space-y-2">
                <h3 className="font-serif text-xl sm:text-2xl text-[#F5F0E8] group-hover:text-[#C6A15B] transition-colors font-medium">
                  {item.title}
                </h3>
                <div className="w-6 h-[1px] bg-[#C6A15B] group-hover:w-12 transition-all duration-500" />
              </div>

            </div>
          ))}
        </div>

        {/* Location Block & Map Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          
          {/* Location Information Card */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-[#1A1816] border border-[#C6A15B]/30 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-[#C6A15B]/20 border border-[#C6A15B]/40 flex items-center justify-center text-[#C6A15B]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C6A15B] block">
                    FLAGSHIP GALLERY
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[#F5F0E8]">
                    Visit Shilp Decor
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#F5F0E8]/80 font-light leading-relaxed">
                Shop No. 101, Shree Arcade, 1-N, Kanadia Main Road, Sanchar Nagar Extension, Indore, MP 452016
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-light pt-2">
                <div className="flex items-center space-x-3 text-[#F5F0E8]/80 bg-[#11100F] p-3 rounded-xl border border-[#F5F0E8]/10">
                  <Clock className="w-4 h-4 text-[#C6A15B]" />
                  <span>Mon – Sun: 10:30 AM – 9:00 PM</span>
                </div>
                <div className="flex items-center space-x-3 text-[#F5F0E8]/80 bg-[#11100F] p-3 rounded-xl border border-[#F5F0E8]/10">
                  <Phone className="w-4 h-4 text-[#C6A15B]" />
                  <span>+91 98260 12345</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F5F0E8]/10 flex flex-col sm:flex-row gap-3">
              <a
                href="https://maps.google.com/?q=Shilp+Decor+Shree+Arcade+Kanadia+Main+Road+Indore"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 rounded-2xl bg-[#C6A15B] text-[#11100F] text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-[#F5F0E8] transition-colors shadow-lg"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/919826012345?text=Hello%20Shilp%20Decor,%20I%20would%20like%20to%20visit%20your%20Indore%20showroom."
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 rounded-2xl bg-[#11100F] border border-[#C6A15B]/40 text-[#C6A15B] text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 hover:border-[#C6A15B] hover:text-[#F5F0E8] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Contact Shilp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Compact Premium Map Card */}
          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#C6A15B]/30 relative min-h-[300px] bg-[#11100F] group shadow-2xl">
            <iframe
              title="Shilp Decor Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.370425893268!2d75.9080!3d22.7150!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e2c8a7000001%3A0x1!2sShree+Arcade%2C+Kanadia+Main+Rd%2C+Indore%2C+Madhya+Pradesh+452016!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              className="w-full h-full min-h-[300px] filter invert-[0.9] hue-rotate-180 opacity-75 group-hover:opacity-100 transition-opacity"
              style={{ border: 0 }}
              loading="lazy"
            />
            
            {/* Glass Overlay Card */}
            <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#11100F]/90 backdrop-blur-md border border-[#C6A15B]/40 flex items-center justify-between">
              <div>
                <h4 className="font-serif text-sm font-bold text-[#F5F0E8]">SHILP DECOR</h4>
                <p className="text-[11px] text-[#C6A15B] font-mono">Indore, Madhya Pradesh</p>
              </div>

              <a
                href="https://maps.google.com/?q=Shilp+Decor+Shree+Arcade+Kanadia+Main+Road+Indore"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#C6A15B] text-[#11100F] text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1"
              >
                <span>Directions</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
