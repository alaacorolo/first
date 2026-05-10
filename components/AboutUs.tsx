
import React from 'react';
import { motion } from 'motion/react';

interface AboutUsProps {
  onNavigate?: (view: any) => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, view: any) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(view);
    }
  };

  return (
    <div className="bg-[#0B0B0B] min-h-screen pb-24">
      {/* Hero Section */}
      <div className="relative py-24 px-6 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(229,192,91,0.05)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight"
          >
            À propos de <span className="text-gold italic">nous</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[#B3B3B3] text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Votre partenaire pour un divertissement <span className="text-white font-medium">IPTV Premium</span> en France. Nous redéfinissons la télévision.
          </motion.p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-y border-white/5 py-12">
          <div className="text-center">
            <p className="text-3xl font-serif font-bold text-gold">2020</p>
            <p className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Fondé en</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-serif font-bold text-gold">25K+</p>
            <p className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Chaînes TV</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-serif font-bold text-gold">99.9%</p>
            <p className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Uptime</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-serif font-bold text-gold">24/7</p>
            <p className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Support Live</p>
          </div>
        </div>

        <div className="space-y-16 text-[#B3B3B3] leading-relaxed text-lg font-light">
          <section className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white">Notre Expertise</h2>
            <p>
              En tant que pionniers du divertissement numérique, nous comprenons les défis techniques du streaming mondial à haute vitesse. <span className="text-gold font-bold">Abonnement Smarter Pro</span> (<a href="/abonnement-iptv" className="text-gold hover:underline font-medium">abonnementsmarterpro.fr</a>) n'est pas seulement un fournisseur – nous sommes les architectes d'une infrastructure spécialement conçue pour répondre aux plus hautes exigences de qualité d'image et de stabilité en France.
            </p>
            <p>
              Notre expertise repose sur des années d'expérience dans l'optimisation des réseaux de distribution de contenu (CDN). Cela nous permet de diffuser des événements sportifs en direct en véritable 4K sans les retards habituels du secteur. Nous investissons continuellement dans notre <span className="text-white font-medium italic underline decoration-gold/30">technologie Anti-Freeze</span> pour vous offrir une expérience qui surpasse les connexions satellites ou câblées traditionnelles.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white">Pourquoi nous faire confiance ?</h2>
            <p>
              Dans un marché complexe, nous misons sur une transparence absolue. Chaque <a href="/abonnement-iptv" onClick={(e) => handleNav(e, 'landing')} className="text-white hover:text-gold underline decoration-gold/30">abonnement IPTV</a> chez nous est le résultat d'une précision technique. Nous hébergeons nos serveurs dans des centres de données européens hautement sécurisés afin de garantir la protection des données et une vitesse maximale pour les adresses IP françaises.
            </p>
            <p>
              Notre autorité sur le marché est confirmée par des milliers d'abonnés satisfaits et une communauté en constante croissance. Nous sommes fiers d'être l'adresse de référence pour les téléspectateurs exigeants qui ne veulent faire aucun compromis sur la qualité.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 space-y-4">
              <div className="w-12 h-12 bg-gold/10 text-gold rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Qualité et Stabilité</h3>
              <p className="text-sm">
                Grâce à notre technologie Anti-Freeze et nos serveurs haute vitesse en France, nous garantissons une expérience fluide en 4K UHD.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 space-y-4">
              <div className="w-12 h-12 bg-gold/10 text-gold rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Focus Client</h3>
              <p className="text-sm">
                Notre équipe de support est à votre disposition 24h/24. Nous vous aidons pour l'installation et répondons avec plaisir à vos questions.
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white">Pourquoi Abonnement Smarter Pro ?</h2>
            <p>
              Dans un marché souvent opaque, nous misons, en tant que meilleur <a href="/abonnement-iptv" onClick={(e) => handleNav(e, 'landing')} className="text-white hover:text-gold underline decoration-gold/30">fournisseur IPTV</a>, sur la transparence et la performance. Notre infrastructure est conçue pour rester stable même lors des grands événements en direct comme la Ligue des Champions ou la Formule 1. Avec plus de 90 000 chaînes et une bibliothèque VOD en expansion constante, nous offrons le <a href="/abonnement-iptv" onClick={(e) => handleNav(e, 'landing')} className="text-white hover:text-gold underline decoration-gold/30">forfait IPTV France</a> le plus complet du marché.
            </p>
          </section>

          <div className="p-12 rounded-[40px] bg-gold text-black text-center space-y-6">
            <h2 className="text-3xl font-serif font-bold">Prêt pour le futur de la télévision ?</h2>
            <p className="font-medium max-w-xl mx-auto">
              Rejoignez des milliers de clients satisfaits et vivez l'IPTV dans une nouvelle dimension.
            </p>
            <button 
              onClick={() => onNavigate?.('preise')}
              className="px-10 py-4 bg-black text-white font-black uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-all"
            >
              Tester maintenant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
