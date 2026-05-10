
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Schema from './Schema';

interface HeroProps {
  onNavigate: (view: any, id?: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [loadVideo, setLoadVideo] = useState(false);
  const { scrollY } = useScroll();
  
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const bgOpacity = useTransform(scrollY, [0, 500], [0.7, 0.9]);
  const bgScale = useTransform(scrollY, [0, 500], [1.1, 1.2]);

  useEffect(() => {
    // Delay video loading to prioritize LCP image and text
    const timer = setTimeout(() => setLoadVideo(true), 2000);
    return () => clearTimeout(timer);
  }, []);
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Abonnement Smarter Pro France",
    "url": "https://abonnementsmarterpro.fr/",
    "logo": "https://abonnementsmarterpro.fr/logo.png",
    "description": "Le meilleur abonnement IPTV en France avec Smarter Pro. Profitez de plus de 25 000 chaînes en 4K UHD avec technologie Anti-Freeze 2026.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "FR"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+212764394869",
      "contactType": "customer service",
      "availableLanguage": ["French", "English"]
    },
    "sameAs": [
      "https://www.facebook.com/abonnementsmarterpro",
      "https://www.instagram.com/abonnementsmarterpro",
      "https://twitter.com/abonnementsmarterpro",
      "https://www.youtube.com/@abonnementsmarterpro",
      "https://www.pinterest.com/abonnementsmarterpro/"
    ]
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Abonnement Smarter Pro France 2026 : 4K & Anti-Freeze",
    "image": [
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1920",
      "https://abonnementsmarterpro.fr/logo.png"
    ],
    "description": "Obtenez le premier abonnement Smarter Pro en France. Streaming 4K UHD, technologie Anti-Freeze 2026 et plus de 25 000 chaînes TV.",
    "sku": "SMR-PRO-2026",
    "mpn": "SMR-PRO-FR-4K",
    "brand": {
      "@type": "Brand",
      "name": "Smarter Pro"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Lukas Dupont"
        },
        "reviewBody": "La qualité des chaînes sportives est incroyable. Aucun retard pendant les matchs. Smarter Pro est certainement le meilleur choix !"
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Sophie Martin"
        },
        "reviewBody": "Le meilleur abonnement IPTV que j'ai testé en France. Installation facile et 4K stable."
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "1250"
    },
    "offers": {
      "@type": "AggregateOffer",
      "url": "https://abonnementsmarterpro.fr/tarifs",
      "priceCurrency": "EUR",
      "lowPrice": "15.00",
      "highPrice": "65.00",
      "offerCount": "4",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Abonnement Smarter Pro"
      }
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Accueil",
        "item": "https://abonnementsmarterpro.fr/abonnement-iptv"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Abonnement Smarter Pro",
        "item": "https://abonnementsmarterpro.fr/tarifs"
      }
    ]
  };

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCta = (e: React.MouseEvent, view: any, id?: string) => {
    e.preventDefault();
    onNavigate(view, id);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      <Schema data={organizationSchema} />
      <Schema data={productSchema} />
      <Schema data={breadcrumbSchema} />
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* LCP Image Placeholder - Visible immediately while video loads */}
        <motion.img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1920&fm=avif"
          alt="Meilleur abonnement IPTV France 4K 2026 - Football en direct et sport en Ultra HD"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ scale: bgScale }}
          // @ts-ignore
          fetchPriority="high"
          loading="eager"
        />
        {loadVideo && (
          <motion.video
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="relative w-full h-full object-cover z-10"
            style={{ scale: bgScale }}
            poster="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1920&fm=avif"
          >
            <source 
              src="https://cdn.pixabay.com/video/2020/11/02/54005-468494916_tiny.mp4" 
              type="video/mp4" 
            />
          </motion.video>
        )}
        <motion.div 
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 bg-black z-20" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/90 via-[var(--background)]/20 to-[var(--background)] z-20 transition-colors duration-300" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] animate-pulse z-20" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] animate-pulse z-20" style={{ animationDelay: '2s' }} />
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="relative z-30 max-w-5xl w-full text-center space-y-10 animate-fade-in"
      >
        <div className="flex flex-col items-center space-y-4 mb-4">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={`https://picsum.photos/seed/${i + 50}/100/100`}
                alt={`Client satisfait de l'abonnement IPTV Premium France - Évaluation ${i}`}
                className="w-10 h-10 rounded-full border-2 border-accent/30 object-cover shadow-lg"
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
          <div className="flex flex-col items-center">
            <div className="flex space-x-1 mb-1" role="img" aria-label="Évaluation 5 étoiles sur 5">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className="w-4 h-4 text-accent fill-current drop-shadow-[0_0_8px_rgba(111,207,151,0.6)]" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-xs text-white/70 font-bold tracking-widest uppercase">
              Meilleur <span className="text-gold">Abonnement Smarter Pro</span> 4K
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.1] text-white drop-shadow-2xl">
            Meilleur abonnement <span className="text-gold italic">IPTV FRANCE</span> : Top offres 2026
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto font-light">
            Découvrez pourquoi nous sommes le <span className="text-white font-medium">meilleur fournisseur Smarter Pro</span> avec une compatibilité totale IPTV Smarters, TiviMate & Firestick.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <a 
            href="/installation" 
            onClick={(e) => handleCta(e, 'installation')}
            className="text-gold hover:underline underline-offset-4 text-sm font-medium"
          >
            Guide d'installation →
          </a>
          <span className="text-white/20">|</span>
          <a 
            href="/liste-des-chaines" 
            onClick={(e) => handleCta(e, 'senderliste')}
            className="text-gold hover:underline underline-offset-4 text-sm font-medium"
          >
            Voir la liste des chaînes →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-3xl mx-auto">
          {[
            { label: '+25k Chaînes', icon: '📺' },
            { label: '4K UHD', icon: '💎' },
            { label: 'Anti-Freeze', icon: '❄️' },
            { label: 'Support 24/7', icon: '🛠️' }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 py-2 px-3 rounded-xl backdrop-blur-sm">
              <span className="text-sm">{item.icon}</span>
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
          <a
            href="/fonctions"
            onClick={(e) => handleCta(e, 'funktionen')}
            className="w-full sm:w-auto px-12 py-5 border border-white/30 text-white text-sm font-black uppercase tracking-[0.2em] rounded-full hover:bg-white hover:text-black transition-all backdrop-blur-sm"
          >
            Fonctions IPTV Premium
          </a>
          <a
            href="/tarifs"
            onClick={(e) => {
              e.preventDefault();
              window.open('https://wa.me/212764394869?text=Bonjour, je souhaite tester votre service IPTV gratuitement pendant 2 heures.', '_blank');
            }}
            className="w-full sm:w-auto px-12 py-5 bg-gold text-black text-sm font-black uppercase tracking-[0.2em] rounded-full shadow-[0_15px_30px_rgba(111,207,151,0.4)] hover:shadow-[0_20px_40px_rgba(111,207,151,0.6)] transition-all transform hover:-translate-y-1 gold-glow"
          >
            Démarrer l'essai IPTV 4K
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
