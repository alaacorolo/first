
import React from 'react';

interface FinalCTAProps {
  onNavigate: (view: any, id?: string) => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onNavigate }) => {
  return (
    <div className="py-24 bg-gradient-to-b from-[var(--background)] to-[var(--card)] relative overflow-hidden transition-colors duration-300">
      {/* Cinematic Background Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-10">
        <h2 className="text-4xl md:text-6xl font-serif font-bold italic text-[var(--foreground)]">
          Aucun risque. <span className="text-gold">7 jours</span> de garantie satisfait ou remboursé.
        </h2>
        <p className="text-[var(--foreground)]/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Si nous ne répondons pas à vos attentes, nous vous remboursons intégralement. 
          Sans conditions.
        </p>
        <div className="pt-6">
          <button 
            onClick={() => window.open('https://wa.me/212764394869?text=Bonjour, je souhaite acheter un abonnement IPTV Premium.', '_blank')}
            className="px-16 py-6 bg-gold text-black text-sm font-black uppercase tracking-[0.3em] rounded-full shadow-[0_20px_50px_rgba(229,192,91,0.4)] hover:shadow-[0_25px_60px_rgba(229,192,91,0.6)] transform hover:-translate-y-1 transition-all gold-glow"
          >
            Obtenir Premium maintenant
          </button>
        </div>
        <div className="flex items-center justify-center space-x-8 pt-4">
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal - Moyen de paiement sécurisé pour votre abonnement IPTV France" className="h-6 opacity-30 hover:opacity-100 transition-opacity grayscale" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa - Acheter un abonnement IPTV Premium en toute sécurité" className="h-4 opacity-30 hover:opacity-100 transition-opacity grayscale" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard - Paiement garanti pour le meilleur service IPTV France 2026" className="h-8 opacity-30 hover:opacity-100 transition-opacity grayscale" />
        </div>
      </div>
    </div>
  );
};

export default FinalCTA;
