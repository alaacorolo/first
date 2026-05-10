
import React from 'react';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (view: any, idOrSlug?: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (e: React.MouseEvent, view: any, idOrSlug?: string) => {
    e.preventDefault();
    onNavigate(view, idOrSlug);
  };

  return (
    <footer id="footer" className="bg-[var(--background)] border-t border-[var(--border)] pt-20 pb-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center">
            <Logo className="h-8" />
          </div>
          <p className="text-[var(--foreground)]/60 text-sm leading-relaxed">
            Votre partenaire pour une expérience de streaming de premier ordre avec <span className="text-[var(--foreground)]">Abonnement Smarter Pro</span>. 
            Nous sommes spécialisés dans l'offre du meilleur <span className="text-[var(--foreground)]">abonnement IPTV</span> en France, avec plus de 90 000 chaînes et contenus VOD en qualité 4K UHD.
          </p>
        </div>

        <div>
          <h4 className="text-[var(--foreground)] font-bold mb-6 uppercase tracking-widest text-xs">Guide & Assistance</h4>
          <ul className="space-y-4">
            <li><a href="/installation" onClick={(e) => handleNavClick(e, 'installation')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">Installation de l'abonnement IPTV</a></li>
            <li><a href="/liste-des-chaines" onClick={(e) => handleNavClick(e, 'senderliste')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">Liste complète des chaînes</a></li>
            <li><a href="/compatibilite" onClick={(e) => handleNavClick(e, 'kompatibilitaet')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">Appareils compatibles</a></li>
            <li><a href="/faq" onClick={(e) => handleNavClick(e, 'faq')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">Questions fréquentes</a></li>
            <li><a href="/avis" onClick={(e) => handleNavClick(e, 'bewertungen')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">Avis clients</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[var(--foreground)] font-bold mb-6 uppercase tracking-widest text-xs">Entreprise</h4>
          <ul className="space-y-4">
            <li><a href="/a-propos" onClick={(e) => handleNavClick(e, 'about')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">À propos de nous</a></li>
            <li><a href="/confidentialite" onClick={(e) => handleNavClick(e, 'privacy')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">Politique de confidentialité</a></li>
            <li><a href="/remboursement" onClick={(e) => handleNavClick(e, 'refund')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">Politique de remboursement</a></li>
            <li><a href="/blog" onClick={(e) => handleNavClick(e, 'blog')} className="text-[var(--foreground)]/60 hover:text-gold transition-colors text-sm">IPTV Blog & Actualités</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[var(--foreground)] font-bold mb-6 uppercase tracking-widest text-xs">Assistance</h4>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <span className="text-[var(--foreground)]/60 text-sm">E-Mail: support@abonnementsmarterpro.fr</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="text-[var(--foreground)]/60 text-sm">WhatsApp: +212 764 394 869</span>
            </li>
            <div className="flex space-x-4 pt-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 bg-[var(--foreground)]/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-black transition-all cursor-pointer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm-1-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm5 7h-2v-6h2v6zm-1-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                  </svg>
                </div>
              ))}
            </div>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-[var(--border)] pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 text-left">
          <div className="space-y-4">
            <h5 className="text-[var(--foreground)] font-bold uppercase tracking-widest text-[10px]">Meilleur Abonnement Smarter Pro France</h5>
            <p className="text-[var(--foreground)]/60 text-[10px] leading-relaxed">
              En tant que leader des <span className="text-[var(--foreground)]">fournisseurs IPTV en France</span>, nous vous offrons une expérience de streaming inégalée. En décidant d' <span className="text-[var(--foreground)]">acheter Abonnement Smarter Pro</span>, vous accédez à plus de 25 000 chaînes mondiales, y compris Canal+, RMC Sport et DAZN en qualité HD et 4K. Notre <span className="text-[var(--foreground)]">abonnement Smarter Pro</span> est optimisé pour une stabilité et une vitesse maximales.
            </p>
          </div>
          <div className="space-y-4">
            <h5 className="text-[var(--foreground)] font-bold uppercase tracking-widest text-[10px]">Streaming Smarter Pro Premium 2026</h5>
            <p className="text-[var(--foreground)]/60 text-[10px] leading-relaxed">
              Vivez l' <span className="text-[var(--foreground)]">IPTV Premium</span> avec la technologie Anti-Freeze de pointe. Nous supportons tous les appareils courants comme Firestick, Smart TV (Samsung, LG), Android TV et Apple TV. Commencez dès aujourd'hui votre <span className="text-[var(--foreground)]">test Smarter Pro</span> et laissez-vous convaincre par la qualité du meilleur <span className="text-[var(--foreground)]">service IPTV de France</span>.
            </p>
          </div>
        </div>
        <div className="text-center">
          <p className="text-[var(--foreground)]/60 text-xs">
            &copy; {new Date().getFullYear()} <a href="/abonnement-iptv" onClick={(e) => handleNavClick(e, 'landing')} className="hover:text-gold transition-colors">abonnementsmarterpro.fr</a>. Tous droits réservés. 
            Partenaire officiel pour l'Abonnement Smarter Pro Premium.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
