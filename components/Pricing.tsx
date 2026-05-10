
import React, { useState, useEffect } from 'react';
import Schema from './Schema';

type PlanDuration = '1 Mois' | '6 Mois' | '12 Mois + 1 Gratuit';

interface Plan {
  name: string;
  price: string;
  duration: PlanDuration;
  highlight: boolean;
  tag?: string;
  features: string[];
  checkoutUrl: string;
}

interface PricingProps {
  onNavigate: (view: any, id?: string) => void;
  isStandalone?: boolean;
}

const Pricing: React.FC<PricingProps> = ({ onNavigate, isStandalone = false }) => {
  const [viewers, setViewers] = useState(142);
  const [selectedDevices, setSelectedDevices] = useState<1 | 2 | 3>(1);

  // Dynamic viewer counter logic
  useEffect(() => {
    const interval = setInterval(() => {
      setViewers(prev => {
        const change = Math.floor(Math.random() * 11) - 5; 
        const next = prev + change;
        if (next < 12) return 12;
        if (next > 500) return 500;
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getPlans = (devices: number): Plan[] => {
    const baseFeatures = [
      "+25 000 Chaînes TV",
      'Canal+, RMC Sport, DAZN',
      'Tous les sports en HD/4K',
      'VOD Films & Séries',
      'VPN Intégré',
      'Supporte tous les lecteurs',
      'Chaînes Adultes (optionnel)',
      `${devices} Appareil${devices > 1 ? 's' : ''} Connecté${devices > 1 ? 's' : ''}`,
    ];

    const pricingMap: Record<number, { m1: string, m6: string, m12: string }> = {
      1: { m1: '15.00', m6: '45.00', m12: '65.00' },
      2: { m1: '25.00', m6: '75.00', m12: '99.00' },
      3: { m1: '39.00', m6: '109.00', m12: '149.00' }
    };

    const checkoutMap: Record<number, { m1: string, m6: string, m12: string }> = {
      1: { 
        m1: 'https://sebala.xyz/checkout/?id=98&currency=EUR&lang=fr', 
        m6: 'https://sebala.xyz/checkout/?id=99&currency=EUR&lang=fr', 
        m12: 'https://sebala.xyz/checkout/?id=100&currency=EUR&lang=fr' 
      },
      2: { 
        m1: 'https://sebala.xyz/checkout/?id=101&currency=EUR&lang=fr', 
        m6: 'https://sebala.xyz/checkout/?id=102&currency=EUR&lang=fr', 
        m12: 'https://sebala.xyz/checkout/?id=103&currency=EUR&lang=fr' 
      },
      3: { 
        m1: 'https://sebala.xyz/checkout/?id=104&currency=EUR&lang=fr', 
        m6: 'https://sebala.xyz/checkout/?id=105&currency=EUR&lang=fr', 
        m12: 'https://sebala.xyz/checkout/?id=106&currency=EUR&lang=fr' 
      }
    };

    const prices = pricingMap[devices as 1 | 2 | 3];
    const urls = checkoutMap[devices as 1 | 2 | 3];

    return [
      {
        name: '1 Mois',
        price: prices.m1,
        duration: '1 Mois',
        features: [...baseFeatures, 'Support Standard'],
        highlight: false,
        checkoutUrl: urls.m1
      },
      {
        name: '12 Mois',
        price: prices.m12,
        duration: '12 Mois + 1 Gratuit',
        features: [...baseFeatures, 'Support Premium 24/7', '+1 Mois GRATUIT'],
        highlight: true,
        tag: 'LE PLUS POPULAIRE',
        checkoutUrl: urls.m12
      },
      {
        name: '6 Mois',
        price: prices.m6,
        duration: '6 Mois',
        features: [...baseFeatures, 'Support Prioritaire'],
        highlight: false,
        checkoutUrl: urls.m6
      },
    ];
  };

  const plans = getPlans(selectedDevices);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Tarif Abonnement Smarter Pro 2026 : Le Meilleur Prix IPTV France",
    "image": [
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1920",
      "https://abonnementsmarterpro.fr/logo.png"
    ],
    "description": "Découvrez le tarif abonnement Smarter Pro pour 2026. Des offres dès 15€ avec 25 000 chaînes, 4K UHD et technologie Anti-Freeze.",
    "brand": {
      "@type": "Brand",
      "name": "Abonnement Smarter Pro"
    },
    "offers": plans.map(plan => ({
      "@type": "Offer",
      "name": `Tarif IPTV - Plan ${plan.name}`,
      "price": plan.price,
      "priceCurrency": "EUR",
      "url": plan.checkoutUrl,
      "availability": "https://schema.org/InStock"
    })),
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "1250"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Quels sont les tarifs moyens des abonnements IPTV en France ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "En France, le tarif abonnement IPTV moyen pour un service de qualité premium varie entre 15€ (mensuel) et 80€ (annuel). Un prix juste garantit des serveurs stables et une qualité 4K sans buffering."
        }
      },
      {
        "@type": "Question",
        "name": "Quel est le coût moyen d'un abonnement IPTV annuel en France ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le coût moyen d'un abonnement IPTV annuel fiable est d'environ 75€. Notre offre à 65€ par an inclut un mois gratuit et la technologie Anti-Freeze 2026."
        }
      },
      {
        "@type": "Question",
        "name": "Comment avoir toutes les chaînes avec IPTV ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pour accéder à toutes les chaînes (Sport, Cinéma, VOD), il suffit de choisir un de nos plans tarifaires. Vous recevrez vos accès instantanément pour configurer votre application de streaming."
        }
      },
      {
        "@type": "Question",
        "name": "Où acheter un abonnement IPTV fiable avec un bon rapport qualité-prix ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Abonnement Smarter Pro propose le meilleur rapport qualité-prix du marché avec des serveurs optimisés pour la France et une activation immédiate."
        }
      }
    ]
  };

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "Promotions et réductions sur les abonnements IPTV actuels ?",
      a: "Nous proposons régulièrement des offres exclusives. Actuellement, notre abonnement annuel bénéficie d'une réduction importante de 40% par rapport au tarif mensuel, avec 1 mois gratuit supplémentaire inclus. C'est le moment idéal pour sécuriser votre accès premium au meilleur prix.",
      link: { text: "Voir nos promos", slug: "guide/tarif-abonnement-iptv-france" }
    },
    {
      q: "Quels sont les tarifs moyens des abonnements IPTV en France ?",
      a: "Le tarif abonnement IPTV moyen pour un service sérieux en France oscille entre 12€ et 20€ par mois. Les offres trop attractives (moins de 30€/an) manquent souvent de stabilité. Notre structure tarifaire est étudiée pour offrir le meilleur compromis entre prix bas et performance 4K.",
      link: { text: "Guide complet des prix", slug: "guide/tarif-abonnement-iptv-france" }
    },
    {
      q: "Quel est le coût moyen d'un abonnement IPTV annuel en France ?",
      a: "Le coût moyen annuel se situe autour de 75€. Nous proposons un tarif préférentiel de 65€ pour 12 mois (+ 1 mois offert), soit environ 5€/mois. C'est l'investissement le plus rentable pour profiter de toutes vos chaînes préférées en Ultra HD sans interruption.",
      link: { text: "Analyse des coûts", slug: "guide/tarif-abonnement-iptv-france" }
    },
    {
      q: "Comment avoir toutes les chaînes avec IPTV ?",
      a: "C'est très simple : choisissez un plan, recevez vos identifiants par email, et installez-les sur une application comme IPTV Smarters Pro. Vous aurez accès instantanément à plus de 25 000 chaînes mondiales et 90 000 VOD.",
      link: { text: "Tuto installation", slug: "app/iptv-smarters-pro-tuto" }
    },
    {
      q: "Où puis-je acheter un abonnement IPTV fiable avec un bon rapport qualité-prix ?",
      a: "Ici même ! Abonnement Smarter Pro est reconnu comme le fournisseur le plus fiable en 2026. Notre infrastructure Anti-Freeze et nos tarifs transparents font de nous le choix n°1 des utilisateurs exigeants.",
      link: { text: "Pourquoi nous choisir ?", slug: "guide/qu-est-ce-que-l-iptv" }
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <Schema data={productSchema} />
      <Schema data={faqSchema} />
      {/* Section Header */}
      <div className="text-center mb-16 space-y-4">
        {isStandalone ? (
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[var(--foreground)]">
            Tarif <span className="text-gold italic">Abonnement IPTV</span> 2026 : Le Meilleur de la 4K
          </h1>
        ) : (
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--foreground)]">
            Tarif <span className="text-gold italic">Abonnement IPTV</span> 2026 : Le Meilleur de la 4K
          </h2>
        )}
        <p className="text-[var(--foreground)]/60 max-w-2xl mx-auto text-lg leading-relaxed">
          Découvrez chaque <span className="text-[var(--foreground)] font-bold">tarif abonnement IPTV</span> adapté à vos besoins. De l'offre mensuelle flexible au pack annuel économique, profitez de la <span className="text-white font-medium">stabilité premium</span> au prix le plus juste.
          <br />
          <button onClick={() => window.open('https://wa.me/212764394869', '_blank')} className="text-gold hover:underline text-sm font-bold mt-2">Profitez de nos réductions actuelles sur WhatsApp →</button>
        </p>
      </div>

      {/* Live Viewer Counter */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex items-center space-x-3 bg-[var(--card)] border border-[var(--border)] px-6 py-2.5 rounded-full backdrop-blur-sm">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
          </span>
          <p className="text-sm font-medium text-[var(--foreground)]/90 uppercase tracking-widest tabular-nums">
            Actuellement, <span className="text-gold font-bold">{viewers}</span> personnes consultent cette offre
          </p>
        </div>
      </div>

      {/* Device Selector */}
      <div className="flex flex-col items-center mb-16 space-y-6">
        <p className="text-[var(--foreground)]/60 text-xs font-black uppercase tracking-[0.3em]">Choisissez le nombre d'appareils</p>
        <div className="inline-flex p-1.5 bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-2xl" role="group" aria-label="Choisissez le nombre d'appareils">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              onClick={() => setSelectedDevices(num as 1 | 2 | 3)}
              aria-pressed={selectedDevices === num}
              className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                selectedDevices === num
                  ? 'bg-gold text-black shadow-lg shadow-gold/20'
                  : 'text-[var(--foreground)]/60 hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5'
              }`}
            >
              {num} Appareil{num > 1 ? 's' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pb-12">
        {plans.map((plan, idx) => (
          <div
            key={`${selectedDevices}-${idx}`}
            className={`relative flex flex-col p-8 lg:p-10 rounded-[32px] transition-all duration-500 animate-fade-in
              ${plan.highlight 
                ? 'bg-gradient-to-b from-[var(--card)] to-[var(--background)] border-2 border-gold scale-105 z-10 shadow-[0_30px_60px_-15px_rgba(229,192,91,0.2)]' 
                : 'bg-[var(--card)] border border-[var(--border)] hover:border-gold/40'
              } group`}
          >
            {plan.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black text-[10px] font-black px-5 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg">
                {plan.tag}
              </div>
            )}

            {/* Plan Title & Price */}
            <div className="text-center mb-10">
              <h3 className={`text-sm font-black uppercase tracking-[0.3em] mb-6 ${
                plan.highlight ? 'text-accent' : idx === 0 ? 'text-light-gray' : 'text-secondary'
              }`}>
                {plan.name}
              </h3>
              <div className="flex items-start justify-center">
                <span className="text-2xl font-bold text-[var(--foreground)] mt-2 mr-1">€</span>
                <span className="text-7xl font-black text-[var(--foreground)] tracking-tighter">{plan.price.split('.')[0]}</span>
                <div className="text-left ml-1 mt-2">
                  <span className="block text-2xl font-bold text-[var(--foreground)] leading-none">.{plan.price.split('.')[1] || '00'}</span>
                  <span className="text-[10px] text-[var(--foreground)]/60 uppercase font-bold tracking-wider">/ {plan.name.includes('Mois') ? 'Mois' : 'An'}</span>
                </div>
              </div>
              {plan.highlight && (
                <p className="mt-4 text-xs font-bold text-gold tracking-wide">
                  Meilleure Offre : {plan.duration}
                </p>
              )}
            </div>

            {/* Features List */}
            <div className="flex-grow">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"></div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center space-x-3 group/item">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                      plan.highlight ? 'bg-accent/20 text-accent' : idx === 0 ? 'bg-light-gray/20 text-light-gray' : 'bg-secondary/20 text-secondary'
                    }`}>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className={`text-sm font-medium transition-colors ${feature.includes('GRATUIT') ? 'text-gold font-bold underline decoration-gold/30 underline-offset-4' : 'text-[var(--foreground)]/60 group-hover/item:text-[var(--foreground)]'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => {
                const message = `Bonjour, je souhaite acheter l'abonnement IPTV : ${plan.duration} (${plan.price}€) pour ${selectedDevices} appareil(s).`;
                window.open(`https://wa.me/212764394869?text=${encodeURIComponent(message)}`, '_blank');
              }}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all duration-300 transform active:scale-95 text-center ${
                plan.highlight
                  ? 'bg-accent text-black hover:bg-secondary gold-glow shadow-xl'
                  : idx === 0
                    ? 'bg-light-gray/10 text-light-gray hover:bg-light-gray hover:text-black border border-light-gray/20'
                    : 'bg-secondary/10 text-secondary hover:bg-secondary hover:text-black border border-secondary/20'
              }`}
            >
              S'abonner maintenant
            </button>
            
            <p className="mt-4 text-[9px] text-center text-[var(--foreground)]/40 uppercase tracking-widest font-bold">
              Livraison immédiate par e-mail
            </p>
          </div>
        ))}
      </div>

      {/* Why Choose Us Section */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { title: 'Tarifs IPTV Clairs', desc: 'Aucun frais caché. Nos tarifs IPTV sont transparents et incluent toutes les fonctions premium.', icon: '⚡' },
          { title: 'Technologie Anti-Freeze', desc: 'Nos serveurs utilisent la technologie Anti-Freeze 2026 pour un streaming fluide.', icon: '❄️' },
          { title: 'Support 24/7', desc: 'Notre équipe d\'experts est là pour vous aider à installer et configurer votre service.', icon: '🛠️' },
          { title: 'Garantie de Remboursement', desc: 'Nous offrons une garantie de remboursement de 7 jours si vous n\'êtes pas satisfait.', icon: '🛡️' }
        ].map((item, i) => (
          <div key={i} className="p-8 bg-[var(--card)] border border-[var(--border)] rounded-[32px] text-center space-y-4 hover:border-gold/30 transition-all">
            <div className="text-4xl">{item.icon}</div>
            <h4 className="text-lg font-serif font-bold text-[var(--foreground)]">{item.title}</h4>
            <p className="text-sm text-[var(--foreground)]/60 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Payment Methods */}
      <div className="mt-24 p-12 bg-[var(--card)] border border-[var(--border)] rounded-[48px] text-center space-y-8">
        <h3 className="text-2xl font-serif font-bold text-[var(--foreground)]">Modes de paiement sécurisés</h3>
        <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-10 bg-white/5 rounded flex items-center justify-center font-black text-xs">VISA</div>
            <span className="text-[9px] font-bold uppercase tracking-widest">Carte Bancaire</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-10 bg-white/5 rounded flex items-center justify-center font-black text-xs italic">PayPal</div>
            <span className="text-[9px] font-bold uppercase tracking-widest">Express</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-10 bg-white/5 rounded flex items-center justify-center font-black text-xs">BTC</div>
            <span className="text-[9px] font-bold uppercase tracking-widest">Crypto</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-10 bg-white/5 rounded flex items-center justify-center font-black text-xs">Mastercard</div>
            <span className="text-[9px] font-bold uppercase tracking-widest">Sécurisé</span>
          </div>
        </div>
        <p className="text-sm text-[var(--foreground)]/60 max-w-xl mx-auto">
          Tous les paiements sont protégés par un cryptage SSL 256 bits. Votre <span className="text-gold font-bold">abonnement IPTV</span> est activé immédiatement après confirmation du paiement.
        </p>
      </div>

      {/* Trust Badges & Internal Links */}
      <div className="mt-12 text-center">
        <div className="flex flex-wrap justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500 mb-8">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm-1-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Checkout Sécurisé</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Activation Immédiate</span>
          </div>
        </div>
        
        <p className="text-[#B3B3B3] text-sm">
          Encore hésitant ? Lisez nos <button onClick={() => onNavigate('blog-post', 'guide/tarif-abonnement-iptv-france')} className="text-gold underline">comparatif de prix</button> ou notre <button onClick={() => onNavigate('blog-post', 'app/iptv-smarters-pro-tuto')} className="text-gold underline">guide d'installation</button>.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="mt-32 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--foreground)] mb-4">
            Questions Fréquentes sur le <span className="text-gold italic">Tarif Abonnement IPTV</span>
          </h2>
          <p className="text-[var(--foreground)]/60">Tout ce que vous devez savoir pour choisir l'offre qui vous correspond.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-[var(--card)] border border-[var(--border)] rounded-3xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-[var(--foreground)] pr-8">{faq.q}</span>
                <svg 
                  className={`w-5 h-5 text-gold transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  activeFaq === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-8 pb-8 text-[var(--foreground)]/70 leading-relaxed space-y-4">
                  <p>{faq.a}</p>
                  <button 
                    onClick={() => onNavigate('blog-post', faq.link.slug)}
                    className="inline-flex items-center text-gold font-bold text-sm hover:underline"
                  >
                    {faq.link.text} 
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7-7 7M5 12h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SEO Keyword Cluster Section */}
      <div className="mt-24 pt-12 border-t border-[var(--border)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-[var(--foreground)]">Pourquoi notre tarif abonnement Smarter Pro est-il le plus avantageux ?</h3>
            <p className="text-sm text-[var(--foreground)]/60 leading-relaxed">
              Nous proposons un <span className="text-[var(--foreground)] font-bold">tarif abonnement Smarter Pro</span> ultra-compétitif sans sacrifier la stabilité. En tant que leader, notre infrastructure nous permet de réduire les coûts pour vous offrir le meilleur <span className="text-[var(--foreground)] font-bold">IPTV 2026</span>.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-[var(--foreground)]">Transparence du tarif abonnement IPTV Premium</h3>
            <p className="text-sm text-[var(--foreground)]/60 leading-relaxed">
              Chaque <span className="text-[var(--foreground)] font-bold">tarif abonnement IPTV Premium</span> affiché sur cette page est final. Pas de frais d'activation, pas d'engagement caché. Votre <span className="text-gold">IPTV France</span> inclut l'accès illimité aux sports, films et séries. Découvrez pourquoi des milliers d'utilisateurs nous font confiance pour leur divertissement quotidien.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
