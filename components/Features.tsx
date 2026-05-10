
import React from 'react';

const featureList = [
  {
    title: 'Serveurs Premium France',
    subtitle: 'Streaming sans compromis',
    desc: 'Nos réseaux de serveurs optimisés pour la France garantissent des temps de zapping ultra-rapides et une 4K UHD fluide. La technologie Anti-Freeze 2026 élimine presque totalement le buffering.',
    highlight: 'Optimisé pour la France',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: '25 000+ Chaînes Premium',
    subtitle: 'Foot, Films & Direct TV',
    desc: 'Toutes les chaînes françaises importantes, Canal+, RMC Sport, DAZN et des chaînes Cinéma exclusives. Inclut une immense bibliothèque VOD avec les derniers blockbusters.',
    highlight: 'Véritable 4K Ultra HD',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Totale Compatibilité',
    subtitle: 'M3U & Codes Xtream',
    desc: 'Nous supportons tous les lecteurs IPTV courants comme TiviMate, IPTV Smarters Pro et OTT Navigator. L\'installation se fait en quelques minutes grâce à nos guides détaillés.',
    highlight: 'Installation Plug & Play',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
  },
];

interface FeaturesProps {
  onNavigate: (view: any, slug?: string) => void;
}

const Features: React.FC<FeaturesProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[var(--foreground)] leading-tight">
            Pourquoi notre <span className="text-gold italic">Abonnement IPTV</span> <br /> est le meilleur choix
          </h2>
          <p className="text-[var(--foreground)]/60 text-lg md:text-xl font-light">
            Qualité, stabilité et diversité : Nous fixons de nouveaux standards pour <span className="text-[var(--foreground)] font-medium">l'IPTV en France</span>.
          </p>
        </div>
        <div className="hidden md:block">
          <button 
            onClick={() => onNavigate('preise')}
            className="px-8 py-4 bg-[var(--foreground)]/5 border border-[var(--border)] text-[var(--foreground)] text-xs font-black uppercase tracking-widest rounded-full hover:bg-gold hover:text-black hover:border-gold transition-all duration-300"
          >
            Voir toutes les fonctions
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featureList.map((feature, idx) => (
          <div 
            key={idx} 
            className="group relative p-10 rounded-[32px] border border-[var(--border)] bg-gradient-to-b from-[var(--foreground)]/[0.03] to-transparent hover:border-gold/30 transition-all duration-500 overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-all duration-500" />
            
            <div className="relative z-10 space-y-8">
              <div className="w-14 h-14 bg-gold/10 text-gold rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-gold group-hover:text-black transition-all duration-500">
                {feature.icon}
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[var(--foreground)] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gold text-xs font-black uppercase tracking-widest opacity-70">
                    {feature.subtitle}
                  </p>
                </div>
                
                <p className="text-[var(--foreground)]/60 leading-relaxed text-sm md:text-base font-light">
                  {feature.desc}
                  {idx === 1 && (
                    <a 
                      href="/liste-des-chaines" 
                      onClick={(e) => { e.preventDefault(); onNavigate('senderliste'); }}
                      className="text-gold hover:underline block mt-2 text-xs font-bold"
                    >
                      Parcourir la liste des chaînes →
                    </a>
                  )}
                  {idx === 2 && (
                    <a 
                      href="/installation" 
                      onClick={(e) => { e.preventDefault(); onNavigate('installation'); }}
                      className="text-gold hover:underline block mt-2 text-xs font-bold"
                    >
                      Guide d'installation →
                    </a>
                  )}
                </p>
              </div>

              <div className="pt-6 border-t border-[var(--border)] flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--foreground)]/40">
                  {feature.highlight}
                </span>
                <svg className="w-5 h-5 text-gold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
