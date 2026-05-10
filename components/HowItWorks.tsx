
import React from 'react';

const steps = [
  {
    num: '01',
    title: '1. Choisir un forfait et payer en toute sécurité',
    desc: 'Choisissez l\'abonnement IPTV qui vous convient et finalisez votre achat en toute sécurité via nos méthodes de paiement cryptées.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    )
  },
  {
    num: '02',
    title: '2. Recevoir vos identifiants par e-mail',
    desc: 'Dès que le paiement est confirmé, nous vous envoyons immédiatement vos playlists M3U et vos codes Xtream par e-mail et WhatsApp.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    num: '03',
    title: '3. Lancer le streaming (En moins de 5 minutes)',
    desc: 'Entrez les données dans votre application et profitez de plus de 25 000 chaînes en qualité 4K UHD. L\'activation prend moins de 5 minutes.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    )
  }
];

interface HowItWorksProps {
  onNavigate: (view: any) => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, view: any) => {
    e.preventDefault();
    onNavigate(view);
  };

  return (
    <div className="py-24 bg-[#0B0B0B] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Comment notre <span className="text-gold">abonnement IPTV</span> fonctionne</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className="text-8xl font-serif font-black text-white/[0.03] absolute -top-10 -left-4 group-hover:text-gold/5 transition-colors">
                {step.num}
              </div>
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-white">{step.title}</h3>
                <p className="text-[#B3B3B3] leading-relaxed">
                  {step.desc}
                  {i === 2 && (
                    <a 
                      href="/installation" 
                      onClick={(e) => handleNav(e, 'installation')}
                      className="text-gold hover:underline block mt-2 text-sm font-bold"
                    >
                      Voir les conseils d'installation →
                    </a>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
