import React, { useState } from 'react';
import { MessageCircle, Send, CheckCircle2, ShieldCheck, Sparkles, MapPin } from 'lucide-react';

export const EnquirySection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    lookingFor: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      'Hello Shilp Decor, I discovered your collection through your website and would like to know more about your decor pieces.'
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const text = encodeURIComponent(
      `Hello Shilp Decor! Direct enquiry from website:\n\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Looking for: ${formData.lookingFor || 'General Collection Inquiry'}\n• Note: ${formData.message || 'N/A'}`
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact-enquiry" className="py-28 bg-[#161412] relative border-t border-[#F5F0E8]/10 overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C6A15B]/5 blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading, Direct WhatsApp Action & Reassuring Copy */}
          <div className="lg:col-span-6 space-y-8">
            
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.3em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CONSULTATIVE ENQUIRY</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#F5F0E8] leading-[1.12] tracking-tight">
                Find the Piece That Belongs in Your Space.
              </h2>

              <p className="text-base sm:text-lg text-[#F5F0E8]/75 font-light leading-relaxed max-w-lg">
                Have something specific in mind? Talk to Shilp and discover the collection.
              </p>
            </div>

            {/* Primary Direct WhatsApp CTA Card */}
            <div className="p-6 rounded-3xl bg-[#11100F] border border-[#C6A15B]/30 space-y-4 shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#F5F0E8]">
                    Direct WhatsApp Dialogue
                  </h3>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C6A15B]">
                    FASTEST RESPONSE • INSTANT CATALOGUE
                  </span>
                </div>
              </div>

              <button
                onClick={handleWhatsAppDirect}
                className="w-full py-4 rounded-2xl bg-[#25D366] text-[#11100F] text-xs font-bold uppercase tracking-[0.18em] flex items-center justify-center space-x-2.5 hover:bg-[#20bd5a] transition-all shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Enquire on WhatsApp</span>
              </button>
            </div>

            {/* Reassuring Microcopy */}
            <div className="space-y-2 text-xs text-[#F5F0E8]/60 font-light flex items-start space-x-3 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
              <p>
                We’ll help you find the right piece. No complicated process. Just a conversation about your space.
              </p>
            </div>

            <div className="pt-4 border-t border-[#F5F0E8]/10 text-xs text-[#C6A15B] font-mono flex items-center space-x-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Shree Arcade, Kanadia Main Road, Indore</span>
            </div>

          </div>

          {/* Right Column: Short 4-Field Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#11100F] border border-[#C6A15B]/30 shadow-2xl space-y-6">
              
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C6A15B] block mb-1">
                  QUICK ENQUIRY FORM
                </span>
                <h3 className="font-serif text-2xl text-[#F5F0E8] font-normal">
                  Share Your Vision
                </h3>
              </div>

              {submitted ? (
                <div className="p-8 text-center space-y-4 bg-[#C6A15B]/10 rounded-2xl border border-[#C6A15B]/40 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-[#C6A15B] mx-auto" />
                  <h4 className="font-serif text-2xl font-medium text-[#F5F0E8]">Message Transmitted</h4>
                  <p className="text-xs text-[#F5F0E8]/80 font-light leading-relaxed">
                    Thank you {formData.name}. Our Shilp Decor consultant is opening WhatsApp to assist you immediately.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#C6A15B] text-[#11100F] text-xs font-bold uppercase tracking-wider"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[#F5F0E8]/80 font-medium mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full bg-[#1A1816] border border-[#C6A15B]/20 rounded-xl px-4 py-3.5 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:outline-none focus:border-[#C6A15B] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[#F5F0E8]/80 font-medium mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98260 XXXXX"
                      className="w-full bg-[#1A1816] border border-[#C6A15B]/20 rounded-xl px-4 py-3.5 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:outline-none focus:border-[#C6A15B] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[#F5F0E8]/80 font-medium mb-1.5">
                      What are you looking for?
                    </label>
                    <input
                      type="text"
                      value={formData.lookingFor}
                      onChange={(e) => setFormData({ ...formData, lookingFor: e.target.value })}
                      placeholder="e.g. Living room wall clock, bronze sculpture, 3D mural..."
                      className="w-full bg-[#1A1816] border border-[#C6A15B]/20 rounded-xl px-4 py-3.5 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:outline-none focus:border-[#C6A15B] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[#F5F0E8]/80 font-medium mb-1.5">
                      Message (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share dimensions, room colors, or specific codes..."
                      className="w-full bg-[#1A1816] border border-[#C6A15B]/20 rounded-xl px-4 py-3.5 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:outline-none focus:border-[#C6A15B] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#C6A15B] text-[#11100F] font-bold text-xs uppercase tracking-[0.18em] flex items-center justify-center space-x-2 hover:bg-[#F5F0E8] transition-all shadow-lg mt-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Enquiry</span>
                  </button>

                  <p className="text-[10px] text-center text-[#F5F0E8]/50 pt-1 font-light">
                    We respect your privacy. No spam or marketing lists.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
