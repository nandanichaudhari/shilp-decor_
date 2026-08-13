import React, { useState } from 'react';
import { MessageCircle, Phone, Navigation, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(
      'Hello Shilp Decor Indore! I am browsing your website and would like to inquire about your curated home decor collection.'
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Floating Desktop & Mobile WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-2 pointer-events-none">
        
        {/* Tooltip */}
        {showTooltip && (
          <div className="pointer-events-auto bg-[#11100F]/90 backdrop-blur-md border border-[#C6A15B]/40 text-[#F5F0E8] px-3.5 py-1.5 rounded-full text-xs font-serif shadow-2xl flex items-center space-x-2 animate-fadeIn mb-1">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span className="font-medium">Chat with Shilp</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="p-0.5 text-[#F5F0E8]/50 hover:text-[#C6A15B]"
              aria-label="Close tooltip"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Floating Action Circle */}
        <button
          onClick={handleOpenWhatsApp}
          className="pointer-events-auto w-14 h-14 rounded-full bg-[#25D366] text-[#11100F] shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-300 flex items-center justify-center border-2 border-[#11100F] group"
          aria-label="Chat with Shilp Decor on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-current group-hover:rotate-12 transition-transform duration-300" />
        </button>

      </div>

      {/* Mobile Sticky Quick Contact Bar (Visible only on small screens < sm) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#11100F]/95 backdrop-blur-xl border-t border-[#C6A15B]/30 p-2 flex items-center justify-around text-[10px] font-semibold uppercase tracking-wider text-[#F5F0E8]">
        <a
          href="https://wa.me/919826012345?text=Hello%20Shilp%20Decor%20Indore!"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 flex flex-col items-center space-y-0.5 text-[#25D366]"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>WhatsApp</span>
        </a>

        <div className="w-[1px] h-6 bg-[#F5F0E8]/10" />

        <a
          href="tel:+919826012345"
          className="flex-1 py-2 flex flex-col items-center space-y-0.5 text-[#C6A15B]"
        >
          <Phone className="w-4 h-4" />
          <span>Call Showroom</span>
        </a>

        <div className="w-[1px] h-6 bg-[#F5F0E8]/10" />

        <a
          href="https://maps.google.com/?q=Shilp+Decor+Shree+Arcade+Kanadia+Main+Road+Indore"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 flex flex-col items-center space-y-0.5 text-[#F5F0E8]"
        >
          <Navigation className="w-4 h-4" />
          <span>Directions</span>
        </a>
      </div>
    </>
  );
};
