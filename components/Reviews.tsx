
import React, { useState, useRef } from 'react';

const testimonials = [
  {
    name: "Lucas Dupont",
    role: "Passionné de Sport",
    content: "La qualité des chaînes de sport est incroyable. Aucun décalage pendant les matchs de la Champions League. Abonnement Smarter Pro est définitivement le meilleur choix pour les fans de foot !",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=matteo"
  },
  {
    name: "Élena Petit",
    role: "Adepte de Cinéma",
    content: "La section VOD est immense. J'ai trouvé tous les derniers films en 4K. L'installation sur mon Fire Stick a été un jeu d'enfant. Je recommande vivement !",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=elena"
  },
  {
    name: "David Bernard",
    role: "Membre Premium",
    content: "Service client exceptionnel. J'avais un petit souci avec l'application, résolu en moins de 5 minutes via WhatsApp. Très professionnel.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=davide"
  },
  {
    name: "Sarah Martin",
    role: "Utilisatrice Famille",
    content: "Nous l'utilisons sur 2 TV en même temps et ça fonctionne parfaitement. Mes enfants adorent les chaînes de documentaires. Meilleur rapport qualité-prix du marché.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sofia"
  },
  {
    name: "Antoine Lefebvre",
    role: "Expert Technique",
    content: "Serveurs solides. J'ai testé beaucoup de services, mais la stabilité de Abonnement Smarter Pro est inégalée. Les liens M3U sont bien organisés et faciles à gérer.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=andrea"
  }
];

const Reviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.offsetWidth / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
      scrollRef.current.scrollTo({
        left: index * cardWidth,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const next = () => {
    const maxIndex = testimonials.length - (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    const nextIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    scrollToIndex(nextIndex);
  };

  const prev = () => {
    const maxIndex = testimonials.length - (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    const prevIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    scrollToIndex(prevIndex);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 overflow-hidden">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div className="space-y-4 text-left">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--foreground)]">
            Ce que disent nos <span className="text-gold italic">clients</span>
          </h2>
          <p className="text-[var(--foreground)]/60 max-w-xl text-lg">
            Rejoignez plus de 1 000 clients satisfaits qui ont choisi <span className="text-[var(--foreground)] font-bold">Abonnement Smarter Pro</span>.
          </p>
        </div>

        <div className="flex space-x-4">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full border border-[var(--border)] flex items-center justify-center hover:bg-gold hover:text-black transition-all group"
            aria-label="Avis précédent"
          >
            <svg className="w-6 h-6 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button 
            onClick={next}
            className="w-12 h-12 rounded-full border border-gold flex items-center justify-center bg-gold text-black hover:bg-[#E2B616] transition-all gold-glow"
            aria-label="Avis suivant"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-hidden snap-x snap-mandatory gap-6 pb-8"
      >
        {testimonials.map((testimonial, idx) => (
          <div 
            key={idx}
            className="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start"
          >
            <div className="bg-[var(--card)] p-8 rounded-3xl border border-[var(--border)] h-full flex flex-col hover:border-gold/20 transition-all duration-500 group">
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-star-gold fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-[var(--foreground)]/80 italic mb-8 flex-grow leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center space-x-4">
                <img 
                   src={testimonial.avatar} 
                   alt={`Avis d'utilisateur sur le meilleur abonnement IPTV France - ${testimonial.name}`}
                   className="w-12 h-12 rounded-full border-2 border-gold/30 object-cover"
                   loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-[var(--foreground)] group-hover:text-gold transition-colors">{testimonial.name}</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-[var(--foreground)]/60">{testimonial.role}</span>
                    <span className="flex items-center text-[10px] text-green-500 font-bold uppercase tracking-widest bg-green-500/10 px-2 py-0.5 rounded-full">
                      <svg className="w-2.5 h-2.5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Vérifié
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
