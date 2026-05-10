
import React from 'react';

const stats = [
  { label: 'Garantie Uptime', value: '99.9%' },
  { label: 'Clients Satisfaits', value: '120k+' },
  { label: 'Chaînes Premium', value: '90k+' },
  { label: 'Installation (Min.)', value: '2' },
];

const Stats: React.FC = () => {
  return (
    <div className="bg-[var(--background)] py-24 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--foreground)]">
            Votre avantage : technologie <span className="text-gold">Zéro-Buffering</span> et Anti-Freeze
          </h2>
          <p className="text-[var(--foreground)]/60 max-w-2xl mx-auto text-lg">
            Nous investissons dans l'infrastructure serveur la plus moderne pour vous offrir une expérience de streaming fluide.
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-4xl md:text-6xl font-serif font-bold text-gold mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-[var(--foreground)]/40 text-[10px] md:text-xs font-black uppercase tracking-[0.3em]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
