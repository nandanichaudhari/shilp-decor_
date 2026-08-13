import React, { useState } from 'react';
import { MapPin, Clock, Phone, Calendar, Send, CheckCircle2, Navigation, MessageCircle } from 'lucide-react';

interface ShowroomVisitProps {
  prefilledCode?: string;
}

export const ShowroomVisit: React.FC<ShowroomVisitProps> = ({ prefilledCode }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    timeSlot: 'Morning (11 AM - 2 PM)',
    interest: prefilledCode ? `Inquiring about Code: ${prefilledCode}` : 'General Decor Consultation',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Send via WhatsApp for real instant notification
    const text = encodeURIComponent(
      `Hello Shilp Decor! I would like to schedule a private showroom visit:\n\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Date: ${formData.date || 'To be decided'}\n• Time Slot: ${formData.timeSlot}\n• Topic: ${formData.interest}`
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="showroom" className="py-24 bg-[#11100F] relative border-t border-[#F5F0E8]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#C6A15B] flex items-center justify-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>INDORE FLAGSHIP SHOWROOM</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F5F0E8]">
            Experience the Collection in Person
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F0E8]/70 font-light">
            We invite you to touch, inspect, and experience the weight and texture of our curated decor objects in our serene showroom.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column Address & Showroom Info (6 Columns) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-[#C6A15B]/30">
              
              <div className="flex items-center space-x-3 pb-4 border-b border-[#F5F0E8]/10">
                <div className="w-12 h-12 rounded-2xl bg-[#C6A15B]/20 border border-[#C6A15B]/40 flex items-center justify-center text-[#C6A15B]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#F5F0E8]">Shilp Decor Indore</h3>
                  <span className="text-xs text-[#C6A15B] uppercase tracking-wider font-medium">Shree Arcade Flagship Store</span>
                </div>
              </div>

              {/* Exact Address */}
              <div className="space-y-2 text-xs sm:text-sm text-[#F5F0E8]/80 font-light">
                <p className="font-medium text-[#F5F0E8]">
                  Shop No. 101, Shilp Decor, Shree Arcade, 1-N, Kanadia Main Road, Sanchar Nagar Extension, Indore, Madhya Pradesh 452016
                </p>
                <p className="text-[#C6A15B] text-xs">Landmark: Opposite Sanchar Nagar Ext, Kanadia Main Road Corridor</p>
              </div>

              {/* Operating Hours & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="p-4 rounded-2xl bg-[#11100F] border border-[#F5F0E8]/5 space-y-1">
                  <div className="flex items-center space-x-2 text-[#C6A15B]">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold uppercase tracking-wider">Showroom Hours</span>
                  </div>
                  <p className="text-[#F5F0E8]/80 font-light pt-1">Monday – Sunday</p>
                  <p className="text-[#F5F0E8] font-medium">10:30 AM – 9:00 PM</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#11100F] border border-[#F5F0E8]/5 space-y-1">
                  <div className="flex items-center space-x-2 text-[#C6A15B]">
                    <Phone className="w-4 h-4" />
                    <span className="font-semibold uppercase tracking-wider">Direct Hotline</span>
                  </div>
                  <p className="text-[#F5F0E8] font-medium pt-1">+91 98260 12345</p>
                  <p className="text-[#F5F0E8]/70">+91 731 4001234</p>
                </div>
              </div>

              {/* Directions & WhatsApp CTA */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.google.com/?q=Shilp+Decor+Shree+Arcade+Kanadia+Main+Road+Indore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#C6A15B] text-[#11100F] text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-[#d1ad67] transition-all shadow-md"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Driving Directions</span>
                </a>

                <a
                  href="https://wa.me/919826012345?text=Hello%20Shilp%20Decor%20Indore!%20I%20would%20like%20to%20get%20directions%20and%20catalogue."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-[#25D366] hover:text-[#11100F] transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>

            </div>

            {/* Interactive Embedded Google Map Simulation View */}
            <div className="liquid-glass-card rounded-3xl overflow-hidden h-64 border border-[#C6A15B]/30 relative group">
              <iframe
                title="Shilp Decor Indore Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.370425893268!2d75.9080!3d22.7150!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e2c8a7000001%3A0x1!2sShree+Arcade%2C+Kanadia+Main+Rd%2C+Indore%2C+Madhya+Pradesh+452016!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                className="w-full h-full filter invert-[0.9] hue-rotate-180 opacity-80 group-hover:opacity-100 transition-opacity"
                style={{ border: 0 }}
                loading="lazy"
              />
              <div className="absolute top-3 left-3 bg-[#11100F]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#C6A15B]/30 text-[11px] text-[#C6A15B] font-semibold">
                Kanadia Main Road, Sanchar Nagar Ext, Indore
              </div>
            </div>

          </div>

          {/* Right Column Booking Form (6 Columns) */}
          <div className="lg:col-span-6">
            <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 border border-[#C6A15B]/30 space-y-6">
              
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C6A15B] block mb-1">COMPLIMENTARY PRIVATE VIEWING</span>
                <h3 className="font-serif text-2xl font-medium text-[#F5F0E8]">Schedule Showroom Appointment</h3>
                <p className="text-xs text-[#F5F0E8]/70 font-light mt-1">
                  Enjoy dedicated styling advice with one of our decor advisors.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 text-center space-y-4 bg-[#C6A15B]/10 rounded-2xl border border-[#C6A15B]/40">
                  <CheckCircle2 className="w-12 h-12 text-[#C6A15B] mx-auto animate-bounce" />
                  <h4 className="font-serif text-2xl font-bold text-[#F5F0E8]">Appointment Request Sent!</h4>
                  <p className="text-xs text-[#F5F0E8]/80 leading-relaxed font-light">
                    Thank you {formData.name}. Our Shilp Decor manager will reach out via WhatsApp / Call at {formData.phone} to confirm your slot at Shree Arcade, Indore.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#C6A15B] text-[#11100F] text-xs font-bold uppercase tracking-wider"
                  >
                    Schedule Another Visit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[#F5F0E8]/80 font-medium mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full bg-[#11100F] border border-[#C6A15B]/30 rounded-xl px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:outline-none focus:border-[#C6A15B]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#F5F0E8]/80 font-medium mb-1">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98260 XXXXX"
                      className="w-full bg-[#11100F] border border-[#C6A15B]/30 rounded-xl px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:outline-none focus:border-[#C6A15B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#F5F0E8]/80 font-medium mb-1">Preferred Date</label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-[#11100F] border border-[#C6A15B]/30 rounded-xl px-4 py-3 text-[#F5F0E8] focus:outline-none focus:border-[#C6A15B]"
                      />
                    </div>

                    <div>
                      <label className="block text-[#F5F0E8]/80 font-medium mb-1">Time Window</label>
                      <select
                        value={formData.timeSlot}
                        onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                        className="w-full bg-[#11100F] border border-[#C6A15B]/30 rounded-xl px-4 py-3 text-[#F5F0E8] focus:outline-none focus:border-[#C6A15B]"
                      >
                        <option>Morning (11 AM - 2 PM)</option>
                        <option>Afternoon (2 PM - 5 PM)</option>
                        <option>Evening (5 PM - 8 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#F5F0E8]/80 font-medium mb-1">Primary Decor Interest</label>
                    <input
                      type="text"
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      placeholder="e.g. Living room wall clocks, sculptures, murals..."
                      className="w-full bg-[#11100F] border border-[#C6A15B]/30 rounded-xl px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:outline-none focus:border-[#C6A15B]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#A3803C] text-[#11100F] font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 hover:opacity-95 transition-all shadow-lg shadow-[#C6A15B]/20 mt-4"
                  >
                    <Send className="w-4 h-4" />
                    <span>Confirm & Connect via WhatsApp</span>
                  </button>

                  <p className="text-[10px] text-center text-[#F5F0E8]/50 pt-1">
                    Your contact information will only be used to confirm your appointment at Shilp Decor, Indore.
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
