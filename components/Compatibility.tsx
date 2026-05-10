
import React from 'react';

const devices = [
  {
    title: 'Meilleur Lecteur IPTV : Compatibilité Totale',
    desc: 'Notre abonnement est optimisé pour les meilleures applications : IPTV Smarters Pro, TiviMate, GSE Smart IPTV, IPTVX et OTT Navigator. Une fluidité exceptionnelle sur chaque interface.',
    badges: ['amazon', 'apple', 'android'],
    icon: (
      <div className="flex items-center justify-center space-x-4 mt-6">
        <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center">
          <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="text-left">
          <p className="text-[10px] font-bold text-gold uppercase tracking-tighter">Compatible avec</p>
          <p className="text-sm font-bold text-white">Toutes les Apps</p>
        </div>
      </div>
    )
  },
  {
    title: 'Firestick, Smart TV & MAG',
    desc: 'Que ce soit Amazon Fire TV, Smart TV Samsung/LG ou les boîtiers MAG classiques – nos configurations sont parfaitement adaptées.',
    badges: ['amazon', 'android'],
    icon: (
      <div className="relative w-44 h-28 mx-auto mt-2">
        <div className="absolute inset-0 border-2 border-white/20 rounded-lg bg-black/40 flex items-center justify-center">
            <span className="text-xs text-white/20 font-bold uppercase tracking-widest">MATÉRIEL</span>
        </div>
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-4 border-l-2 border-r-2 border-white/20"></div>
      </div>
    )
  },
  {
    title: 'Streaming Mobile (iOS/Android)',
    desc: 'Emmenez votre forfait Premium partout. Support complet pour smartphones et tablettes pour ne plus manquer aucun événement en direct.',
    badges: ['apple', 'android'],
    icon: (
      <div className="relative w-24 h-32 mx-auto">
        <div className="absolute inset-0 border-2 border-white/20 rounded-xl bg-black/40"></div>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-white/20 rounded-full"></div>
      </div>
    )
  }
];

const BadgeIcon: React.FC<{ type: string }> = ({ type }) => {
  const commonClasses = "w-5 h-5 bg-gold rounded-full flex items-center justify-center p-1 text-black shadow-lg shadow-gold/20";
  
  if (type === 'apple') return (
    <div className={commonClasses}>
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .76-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.22-1.99 1.08-3.15-1 .04-2.21.67-2.93 1.51-.64.75-1.2 1.91-1.06 3.06 1.11.09 2.21-.6 2.91-1.42z"/></svg>
    </div>
  );
  if (type === 'android') return (
    <div className={commonClasses}>
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M17.523 15.3414C17.0609 15.3414 16.6912 14.9718 16.6912 14.5097C16.6912 14.0475 17.0609 13.6779 17.523 13.6779C17.9851 13.6779 18.3547 14.0475 18.3547 14.5097C18.3547 14.9718 17.9851 15.3414 17.523 15.3414ZM7.10357 15.3414C6.64144 15.3414 6.27183 14.9718 6.27183 14.5097C6.27183 14.0475 6.64144 13.6779 7.10357 13.6779C7.56571 13.6779 7.93532 14.0475 7.93532 14.5097C7.93532 14.9718 7.56571 15.3414 7.10357 15.3414ZM17.9404 11.2319L19.5746 8.39719C19.7029 8.17482 19.6268 7.89204 19.4045 7.76378C19.1821 7.63553 18.8993 7.71158 18.7711 7.93395L17.111 10.8123C15.7003 10.1691 14.129 9.80877 12.4646 9.80877C10.7999 9.80877 9.22858 10.1691 7.81792 10.8123L6.15781 7.93395C6.02955 7.71158 5.74678 7.63553 5.52441 7.76378C5.30203 7.89204 5.22599 8.17482 5.35424 8.39719L6.9884 11.2319C3.96167 12.839 1.95679 15.9084 1.95679 19.4795H22.972C22.972 15.9084 20.9671 12.839 17.9404 11.2319Z"/></svg>
    </div>
  );
  if (type === 'windows') return (
    <div className={commonClasses}>
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M0 3.449L9.75 2.1v9.451H0V3.449zM0 12.45h9.75V21.9L0 20.551V12.45zm10.549-10.463L24 0v11.551H10.549V1.987zM24 12.45V24l-13.451-1.987V12.45H24z"/></svg>
    </div>
  );
  if (type === 'amazon') return (
    <div className={commonClasses}>
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M15.93 17.13c-1.47.81-2.8 1.06-4.5 1.06-2.52 0-4.63-.64-6.39-1.73l.63-1.39c1.61.94 3.41 1.43 5.39 1.43 1.34 0 2.5-.23 3.44-.66l.43 1.29zm2.46-3.8c-1.57-.86-3.89-1.29-6.95-1.29-2.03 0-3.68.21-4.96.61l-.43-1.43c1.47-.48 3.51-.73 6.13-.73 3.63 0 6.17.61 7.63 1.83l-1.42 1.01zM11.43 4.5c4.13 0 7.43 2.5 7.43 5.5s-3.3 5.5-7.43 5.5-7.43-2.5-7.43-5.5 3.3-5.5 7.43-5.5zm0 1c-3.41 0-6.18 2.01-6.18 4.5s2.77 4.5 6.18 4.5 6.18-2.01 6.18-4.5-2.77-4.5-6.18-4.5z"/></svg>
    </div>
  );
  return null;
}

interface CompatibilityProps {
  onNavigate?: (view: any) => void;
  isStandalone?: boolean;
}

const Compatibility: React.FC<CompatibilityProps> = ({ onNavigate, isStandalone = false }) => {
  const handleNav = (e: React.MouseEvent, view: any) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(view);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-24 space-y-4">
        {isStandalone ? (
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[var(--foreground)]">
            Totale Compatibilité : <br /> Regardez l'IPTV sur n'importe quel appareil
          </h1>
        ) : (
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--foreground)]">
            Meilleur Abonnement IPTV 2026 :  <br /> Compatible avec tous vos appareils
          </h2>
        )}
        <div className="w-24 h-1 bg-gold mx-auto rounded-full opacity-50"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {devices.map((device, idx) => (
          <div key={idx} className="text-center group transition-all duration-300">
            {/* Device Silhouette Wrapper */}
            <div className="relative mb-10 h-32 flex items-center justify-center">
              {/* Floating Badges */}
              <div className="absolute top-0 right-1/4 translate-x-1/2 -translate-y-1/2 flex space-x-1.5 z-10">
                {device.badges.map((b) => <BadgeIcon key={b} type={b} />)}
              </div>
              
              {/* Silhouette Illustration */}
              <div className="group-hover:scale-105 group-hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-transform duration-500">
                {device.icon}
              </div>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-serif font-bold mb-4 text-[var(--foreground)] group-hover:text-gold transition-colors">
              {device.title}
            </h3>
            <p className="text-[var(--foreground)]/60 text-sm leading-relaxed max-w-xs mx-auto">
              {device.desc}
            </p>
            <a 
              href="/installation"
              onClick={(e) => handleNav(e, 'installation')}
              className="inline-block mt-4 text-gold text-xs font-bold uppercase tracking-widest hover:underline"
            >
              Voir le guide →
            </a>
          </div>
        ))}
      </div>

      {/* Aesthetic Border Divider */}
      <div className="mt-24 pt-8 border-b-8 border-dashed border-[var(--border)] opacity-50 w-full"></div>
    </div>
  );
};

export default Compatibility;
