
import React from 'react';

const ValueProposition: React.FC = () => {
  return (
    <section id="seo-details" className="py-24 bg-[var(--background)] px-6 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
            L'ultime <span className="text-gold italic">Abonnement IPTV</span> : <br className="hidden md:block" /> Pourquoi nous sommes le numéro 1 en France
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {/* What we offer */}
          <div className="space-y-6 group">
            <div className="text-gold font-black text-xs uppercase tracking-widest mb-2 opacity-50 group-hover:opacity-100 transition-opacity">Offre</div>
            <h3 className="text-2xl font-serif font-bold text-white">Ce que nous offrons</h3>
            <p className="text-[#B3B3B3] leading-relaxed font-light">
              Avec notre <strong>abonnement IPTV</strong>, vous accédez à plus de <strong>25 000 chaînes internationales</strong> et une immense bibliothèque VOD. Vivez le sport, les films et les séries en véritable 4K UHD – optimisé pour les foyers français.
            </p>
          </div>

          {/* Different */}
          <div className="space-y-6 group">
            <div className="text-gold font-black text-xs uppercase tracking-widest mb-2 opacity-50 group-hover:opacity-100 transition-opacity">Avantage</div>
            <h3 className="text-2xl font-serif font-bold text-white">Ce qui nous différencie</h3>
            <p className="text-[#B3B3B3] leading-relaxed font-light">
              Nous utilisons une <strong>technologie exclusive Anti-Freeze 2026</strong> sur des serveurs haute vitesse. Alors que d'autres subissent des ralentissements lors des matchs, profitez d'une expérience d'<strong>abonnement IPTV</strong> fluide et sans interruption.
            </p>
          </div>

          {/* Best */}
          <div className="space-y-6 group">
            <div className="text-gold font-black text-xs uppercase tracking-widest mb-2 opacity-50 group-hover:opacity-100 transition-opacity">Garantie</div>
            <h3 className="text-2xl font-serif font-bold text-white">Pourquoi nous sommes les meilleurs</h3>
            <p className="text-[#B3B3B3] leading-relaxed font-light">
              Des <strong>prix IPTV</strong> transparents, un support WhatsApp 24/7 et une activation immédiate. Nous proposons des <strong>codes Xtream</strong> et des playlists M3U pour Firestick, Smart TV et Android. Faites confiance au leader du marché.
            </p>
          </div>
        </div>

        {/* SEO Keyword Clustering Grid */}
        <div className="mt-20 pt-16 border-t border-white/5">
          <p className="text-center text-xs font-black uppercase tracking-[0.3em] text-white/20 mb-10">Expérience Smarter Pro 2026</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              'IPTV France 4K',
              'Acheter abonnement IPTV',
              'Playlist M3U 2026',
              'API Xtream Codes',
              'IPTV Smarters Pro',
              'Setup IPTV Firestick',
              'TiviMate Premium',
              'Meilleur fournisseur IPTV'
            ].map((keyword, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-gold/20 transition-all group">
                <span className="text-[10px] md:text-xs text-[#B3B3B3]/40 group-hover:text-gold transition-colors font-medium">{keyword}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
