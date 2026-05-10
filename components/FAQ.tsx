
import React, { useState } from 'react';
import Schema from './Schema';

const faqs = [
  {
    q: "Un VPN est-il nécessaire pour cet abonnement IPTV ?",
    a: "Non, un VPN supplémentaire n'est pas strictement nécessaire car notre service dispose déjà de fonctions de sécurité intégrées. Cependant, si vous souhaitez un anonymat maximal, vous pouvez utiliser votre propre VPN sans problème."
  },
  {
    q: "Quelle vitesse Internet est requise pour le streaming en 4K ?",
    a: "Pour un streaming 4K UHD fluide, nous recommandons une connexion Internet stable d'au moins 40-50 Mbit/s. Pour le contenu HD, 20 Mbit/s suffisent."
  },
  {
    q: "Puis-je utiliser les listes IPTV sur plusieurs appareils ?",
    a: "Oui, vous pouvez installer vos listes IPTV sur autant d'appareils que vous le souhaitez. Cependant, le nombre de flux utilisables simultanément dépend du forfait choisi (1, 2 ou 3 appareils en même temps)."
  },
  {
    q: "Quels modes de paiement acceptez-vous ?",
    a: "Nous acceptons PayPal, la carte bancaire et les crypto-monnaies. Tous les paiements sont traités via des passerelles sécurisées et cryptées."
  },
  {
    q: "En combien de temps vais-je recevoir mes identifiants ?",
    a: "En règle générale, vous recevrez vos playlists M3U et vos codes Xtream par e-mail dans les 2 à 5 minutes suivant la réception du paiement."
  },
  {
    q: "Comment installer l'abonnement IPTV sur une Firestick ?",
    a: "L'installation sur Firestick est très simple. Vous pouvez utiliser l'application 'Downloader' pour télécharger IPTV Smarters Pro ou d'autres applications compatibles. Nous vous envoyons un guide détaillé étape par étape avec vos identifiants."
  },
  {
    q: "Quel est le meilleur abonnement IPTV pour le sport en France ?",
    a: "Grâce à la technologie Anti-Freeze et aux chaînes 4K UHD, notre abonnement est considéré comme l'un des meilleurs pour le sport. Vous pouvez regarder tous les matchs de foot (Ligue 1, LDC), la F1, le MotoGP et bien plus encore sans interruption."
  },
  {
    q: "Qu'est-ce que IPTV Smarters Pro et comment ça marche ?",
    a: "IPTV Smarters Pro est l'une des applications les plus populaires pour gérer votre abonnement IPTV. Elle vous permet de regarder des chaînes en direct, des films et des séries avec une interface intuitive. Elle est compatible avec Android, iOS, Firestick et les Smart TV."
  },
  {
    q: "Proposez-vous un test gratuit pour vérifier le service ?",
    a: "Oui, nous proposons un test gratuit de 2 heures afin que vous puissiez tester la qualité de nos chaînes 4K et la stabilité de la connexion avant d'acheter un abonnement IPTV Premium."
  },
  {
    q: "Le service IPTV est-il compatible avec ma Smart TV ?",
    a: "Absolument oui. Notre abonnement IPTV est compatible avec toutes les Smart TV (Samsung, LG, Sony, etc.) via des applications comme IPTV Smarters, SET IPTV, Net IPTV ou Smart STB."
  }
];

interface FAQProps {
  onNavigate?: (view: any) => void;
  isStandalone?: boolean;
}

const FAQ: React.FC<FAQProps> = ({ onNavigate, isStandalone = false }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const handleNav = (e: React.MouseEvent, view: any) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(view);
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    })),
    "publisher": {
      "@type": "Organization",
      "name": "Abonnement Smarter Pro",
      "url": "https://abonnementsmarterpro.fr/"
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6">
      <Schema data={faqSchema} />
      <div className="text-center mb-16">
        {isStandalone ? (
          <h1 className="text-4xl font-serif font-bold mb-4 text-[var(--foreground)]">FAQ : Questions fréquemment posées sur votre achat IPTV</h1>
        ) : (
          <h2 className="text-4xl font-serif font-bold mb-4 text-[var(--foreground)]">FAQ : Questions fréquemment posées sur votre achat IPTV</h2>
        )}
        <p className="text-[var(--foreground)]/60">Tout ce que vous devez savoir sur votre <span className="text-[var(--foreground)] font-bold">abonnement IPTV</span>.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          const contentId = `faq-content-${idx}`;
          const buttonId = `faq-button-${idx}`;
          
          return (
            <div 
              key={idx} 
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                isOpen ? 'border-gold/30 bg-[var(--card)]' : 'border-[var(--border)] bg-[var(--background)]'
              }`}
            >
              <button
                id={buttonId}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={contentId}
                className="w-full min-h-[4rem] p-6 text-left flex items-center justify-between hover:bg-[var(--foreground)]/5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 group"
              >
                <span className={`font-bold text-lg transition-colors duration-300 ${isOpen ? 'text-gold' : 'text-[var(--foreground)]'}`}>
                  {faq.q}
                </span>
                <div className={`flex-shrink-0 ml-4 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  isOpen ? 'border-gold bg-gold text-black' : 'border-[var(--border)] text-gold group-hover:border-gold/50'
                }`}>
                  <svg 
                    className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              <div 
                id={contentId}
                role="region"
                aria-labelledby={buttonId}
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0">
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />
                  <p className="text-[var(--foreground)]/60 leading-relaxed text-base md:text-lg font-light">
                    {faq.a}
                    {idx === 2 && (
                      <a 
                        href="/installation" 
                        onClick={(e) => handleNav(e, 'installation')}
                        className="text-gold hover:underline block mt-2 text-sm font-bold"
                      >
                        Vers le guide d'installation →
                      </a>
                    )}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQ;
