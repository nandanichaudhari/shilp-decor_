import React, { useState } from 'react';
import { PRODUCTS, Product } from '../data/products';
import { Sparkles, Move, RefreshCw, Palette, MessageCircle, Check, SlidersHorizontal, Layers } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

export const RoomVisualizer: React.FC = () => {
  const [selectedRoom, setSelectedRoom] = useState<'living' | 'foyer' | 'office' | 'bedroom'>('living');
  const [activeDecorId, setActiveDecorId] = useState<string>('shilp-001');
  const [wallColor, setWallColor] = useState<string>('#1A1816');
  const [itemScale, setItemScale] = useState<number>(100);
  const [itemPosition, setItemPosition] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  const roomEnvironments = [
    {
      id: 'living',
      name: 'Formal Living Console',
      bgImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      description: 'Low teak wood console framed by acoustic wall panels'
    },
    {
      id: 'foyer',
      name: 'Grand Foyer Entryway',
      bgImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      description: 'Double-height entrance marble table'
    },
    {
      id: 'office',
      name: 'Executive Office Suite',
      bgImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
      description: 'Solid oak desk with warm ambient brass lamp'
    },
    {
      id: 'bedroom',
      name: 'Master Suite Credenza',
      bgImage: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80',
      description: 'Soft upholstered feature wall with bronze trim'
    }
  ];

  const wallColors = [
    { name: 'Obsidian Black', hex: '#11100F' },
    { name: 'Warm Ivory', hex: '#2C2723' },
    { name: 'Muted Royal Blue', hex: '#1C2C38' },
    { name: 'Deep Bronze', hex: '#261F1A' },
  ];

  const selectedDecor = PRODUCTS.find((p) => p.id === activeDecorId) || PRODUCTS[0];

  const handleConsultationWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Shilp Decor Indore! I tried your Interactive Room Studio for the "${selectedRoom.toUpperCase()}" setting featuring "${selectedDecor.title}" (${selectedDecor.code}). I would like to schedule a home consultation in Indore to see this piece in my space.`
    );
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
  };

  return (
    <section id="visualizer" className="py-20 bg-[#11100F] relative border-t border-[#F5F0E8]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 text-[#C6A15B] text-xs font-semibold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>INTERACTIVE DECOR STUDIO</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F5F0E8]">
            Visualize Art in Your Interior Space
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F0E8]/70 font-light">
            Preview scale, contrast and harmony before placing your piece in your home or office.
          </p>
        </div>

        {/* Studio Canvas & Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Canvas Preview Area (8 Columns) */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Environment Selector Tabs */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2">
              {roomEnvironments.map((env) => (
                <button
                  key={env.id}
                  onClick={() => setSelectedRoom(env.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                    selectedRoom === env.id
                      ? 'bg-[#C6A15B] text-[#11100F] border-[#C6A15B] font-semibold shadow-lg'
                      : 'bg-[#1A1816] text-[#F5F0E8]/70 border-[#C6A15B]/20 hover:text-[#C6A15B]'
                  }`}
                >
                  {env.name}
                </button>
              ))}
            </div>

            {/* Interactive Stage Canvas */}
            <div
              className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#C6A15B]/30 shadow-2xl transition-all duration-500"
              style={{ backgroundColor: wallColor }}
            >
              {/* Background Interior Image with blend mode */}
              <img
                src={roomEnvironments.find((r) => r.id === selectedRoom)?.bgImage}
                alt="Room Interior Environment"
                className="w-full h-full object-cover object-center opacity-60 mix-blend-overlay"
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />

              {/* Placed Decor Item Overlay */}
              <div
                className="absolute transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing group"
                style={{
                  left: `${itemPosition.x}%`,
                  top: `${itemPosition.y}%`,
                  transform: `translate(-50%, -50%) scale(${itemScale / 100})`,
                }}
              >
                <div className="relative">
                  <img
                    src={selectedDecor.mainImage}
                    alt={selectedDecor.title}
                    className="max-w-[200px] sm:max-w-[260px] max-h-[260px] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] filter contrast-105"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  
                  {/* Position Guide Box */}
                  <div className="absolute inset-0 border-2 border-dashed border-[#C6A15B] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="bg-[#11100F]/90 text-[#C6A15B] text-[10px] font-mono px-2 py-0.5 rounded">
                      {selectedDecor.code}
                    </span>
                  </div>
                </div>
              </div>

              {/* Drag Positioning Buttons overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-2xl bg-[#11100F]/80 backdrop-blur-md border border-[#C6A15B]/30 text-xs">
                <div className="flex items-center space-x-2 text-[#C6A15B]">
                  <Move className="w-4 h-4" />
                  <span className="hidden sm:inline font-medium">Position Preview Controls:</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setItemPosition((p) => ({ ...p, x: Math.max(20, p.x - 5) }))}
                    className="px-2 py-1 rounded bg-[#1A1816] border border-[#C6A15B]/30 text-[#F5F0E8] hover:text-[#C6A15B]"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setItemPosition((p) => ({ ...p, x: Math.min(80, p.x + 5) }))}
                    className="px-2 py-1 rounded bg-[#1A1816] border border-[#C6A15B]/30 text-[#F5F0E8] hover:text-[#C6A15B]"
                  >
                    →
                  </button>
                  <button
                    onClick={() => setItemPosition((p) => ({ ...p, y: Math.max(20, p.y - 5) }))}
                    className="px-2 py-1 rounded bg-[#1A1816] border border-[#C6A15B]/30 text-[#F5F0E8] hover:text-[#C6A15B]"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => setItemPosition((p) => ({ ...p, y: Math.min(80, p.y + 5) }))}
                    className="px-2 py-1 rounded bg-[#1A1816] border border-[#C6A15B]/30 text-[#F5F0E8] hover:text-[#C6A15B]"
                  >
                    ↓
                  </button>
                  <button
                    onClick={() => {
                      setItemScale(100);
                      setItemPosition({ x: 50, y: 50 });
                    }}
                    className="px-2.5 py-1 rounded bg-[#C6A15B]/20 text-[#C6A15B] font-medium text-[11px] flex items-center space-x-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Right Customizer Panel (4 Columns) */}
          <div className="lg:col-span-4 liquid-glass-card rounded-3xl p-6 space-y-6 border border-[#C6A15B]/30">
            <div>
              <h3 className="font-serif text-xl font-medium text-[#F5F0E8] mb-1">Select Piece to Style</h3>
              <p className="text-xs text-[#F5F0E8]/60">Pick any Shilp Decor creation to test in room scale:</p>
            </div>

            {/* Select Object Picker */}
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {PRODUCTS.map((prod) => (
                <button
                  key={prod.id}
                  onClick={() => setActiveDecorId(prod.id)}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center space-x-3 transition-all ${
                    activeDecorId === prod.id
                      ? 'bg-[#C6A15B]/20 border-[#C6A15B] text-[#F5F0E8]'
                      : 'bg-[#11100F]/60 border-[#F5F0E8]/10 text-[#F5F0E8]/70 hover:border-[#C6A15B]/40'
                  }`}
                >
                  <img
                    src={prod.mainImage}
                    alt={prod.title}
                    className="w-10 h-10 rounded-lg object-cover border border-[#C6A15B]/30"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                  <div className="flex-1 truncate">
                    <span className="text-xs font-semibold block truncate">{prod.title}</span>
                    <span className="text-[10px] text-[#C6A15B] font-mono">{prod.code} • {prod.price}</span>
                  </div>
                  {activeDecorId === prod.id && <Check className="w-4 h-4 text-[#C6A15B] shrink-0" />}
                </button>
              ))}
            </div>

            {/* Scale Adjuster */}
            <div className="space-y-2 pt-2 border-t border-[#F5F0E8]/10">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#F5F0E8]/70 font-medium flex items-center space-x-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Object Scale Ratio:</span>
                </span>
                <span className="text-[#C6A15B] font-mono font-bold">{itemScale}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="140"
                value={itemScale}
                onChange={(e) => setItemScale(Number(e.target.value))}
                className="w-full accent-[#C6A15B]"
              />
            </div>

            {/* Wall Tone Swatches */}
            <div className="space-y-2 pt-2 border-t border-[#F5F0E8]/10">
              <span className="text-xs text-[#F5F0E8]/70 font-medium flex items-center space-x-1.5">
                <Palette className="w-3.5 h-3.5 text-[#C6A15B]" />
                <span>Wall Undertone:</span>
              </span>
              <div className="grid grid-cols-4 gap-2">
                {wallColors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setWallColor(c.hex)}
                    className={`h-9 rounded-xl border flex items-center justify-center transition-all ${
                      wallColor === c.hex ? 'border-[#C6A15B] ring-2 ring-[#C6A15B]/30' : 'border-[#F5F0E8]/20'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {wallColor === c.hex && <span className="text-[#C6A15B] text-xs">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Final Styling Request Button */}
            <div className="pt-4 border-t border-[#F5F0E8]/10 space-y-2">
              <button
                onClick={handleConsultationWhatsApp}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#A3803C] text-[#11100F] font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:opacity-95 shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Home Styling Preview</span>
              </button>
              <p className="text-[10px] text-center text-[#F5F0E8]/50">
                Shilp Decor provides complimentary on-site styling trials in Indore.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
