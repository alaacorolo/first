
import React from 'react';

const features = [
  { name: 'Support 4K Ultra HD & 8K', us: true, others: false },
  { name: 'Technologie Anti-Freeze 2026', us: true, others: false },
  { name: 'VPN Intégré & Sécurisé', us: true, others: false },
  { name: 'Support WhatsApp 24/7', us: true, others: false },
  { name: 'Mises à jour régulières', us: true, others: 'Limitées' },
  { name: 'Activation Immédiate', us: true, others: 'Heures/Jours' },
];

const Comparison: React.FC = () => {
  return (
    <div className="py-24 bg-[#0F0F0F] px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold">Pourquoi <span className="text-gold">Smarter Pro</span> ?</h2>
        </div>

        <div className="rounded-[40px] border border-white/5 bg-[#0B0B0B] overflow-hidden shadow-2xl">
          <div className="grid grid-cols-3 border-b border-white/5 bg-white/[0.02]">
            <div className="p-8 text-xs font-black uppercase tracking-widest text-white/40">Fonction</div>
            <div className="p-8 text-center text-gold font-serif font-bold whitespace-nowrap">Smarter Pro</div>
            <div className="p-8 text-center text-white/40 font-bold">Autres</div>
          </div>
          
          {features.map((f, i) => (
            <div key={i} className="grid grid-cols-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
              <div className="p-6 md:p-8 text-sm text-white/80 font-medium">{f.name}</div>
              <div className="p-6 md:p-8 flex justify-center">
                <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="p-6 md:p-8 flex justify-center text-[10px] md:text-xs text-white/30 font-bold italic">
                {typeof f.others === 'string' ? f.others : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Comparison;
