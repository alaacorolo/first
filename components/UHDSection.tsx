
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

const UHDSection: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  return (
    <section className="py-32 bg-[var(--background)] overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Text Content */}
          <div className="space-y-8 order-2 lg:order-1">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gold">Ultra Haute Définition</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-[var(--foreground)] leading-tight">
              Le Meilleur de <br />
              <span className="text-gold italic">l'IPTV 2026</span> en 4K
            </h2>
            
            <p className="text-[var(--foreground)]/60 text-lg md:text-xl font-light leading-relaxed max-w-xl">
              Dites adieu aux images pixélisées. Qu'il s'agisse de <span className="text-[var(--foreground)] font-medium">football en direct</span>, des derniers <span className="text-[var(--foreground)] font-medium">blockbusters</span> ou de vos séries préférées – notre abonnement IPTV offre une qualité 4K native avec support HDR.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <div className="text-3xl font-serif font-bold text-[var(--foreground)]">60 FPS</div>
                <div className="text-[10px] uppercase tracking-widest text-gold font-black">Image Fluide</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-serif font-bold text-[var(--foreground)]">HDR10+</div>
                <div className="text-[10px] uppercase tracking-widest text-gold font-black">Contraste Dynamique</div>
              </div>
            </div>

            <div className="pt-8">
              <ul className="space-y-4">
                {[
                  'Aucune compression sur les chaînes Premium',
                  'Optimisé pour les grands téléviseurs OLED & QLED',
                  'Basse latence pour le sport en direct'
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-[var(--foreground)]/60">
                    <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Comparison Visual */}
          <div className="order-1 lg:order-2">
            <div 
              ref={containerRef}
              className="relative aspect-[16/9] rounded-[40px] overflow-hidden border border-[var(--border)] shadow-2xl cursor-ew-resize select-none group"
              onMouseMove={handleMove}
              onTouchMove={handleMove}
            >
              {/* 4K Image (Top Layer) */}
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80&w=1280&fm=avif" 
                  alt="Meilleure qualité 4K Ultra HD avec abonnement IPTV France - Streaming sport et foot fluide"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-6 right-6 px-4 py-2 bg-gold text-black text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                  Qualité 4K UHD
                </div>
              </div>

              {/* SD/HD Image (Bottom Layer) */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img 
                src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=10&w=1280&blur=10&fm=avif" 
                  alt="Comparaison de qualité d'image abonnement IPTV standard vs premium France"
                  className="w-full h-full object-cover grayscale-[0.5]"
                  style={{ width: `${100 / (sliderPosition / 100)}%` }}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-white/20">
                  Qualité SD
                </div>
              </div>

              {/* Slider Line */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-gold shadow-[0_0_20px_rgba(229,192,91,0.5)] z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gold rounded-full flex items-center justify-center shadow-2xl">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 7l-5 5m0 0l5 5m-5-5h18m-5-5l5 5m0 0l-5 5" />
                  </svg>
                </div>
              </div>

              {/* Hint Overlay */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/60 backdrop-blur-xl rounded-full border border-white/10 text-[10px] font-bold text-white uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30">
                Déplacez le curseur pour comparer
              </div>
            </div>
            
            {/* Technical Badges */}
            <div className="flex justify-center gap-4 mt-8">
              {['HEVC H.265', 'Dolby Vision', 'Couleurs 10-bit'].map((badge) => (
                <div key={badge} className="px-4 py-1.5 border border-white/5 bg-white/[0.02] rounded-full text-[9px] font-black text-white/40 uppercase tracking-widest">
                  {badge}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default UHDSection;
