
import React, { useState, useEffect, useCallback } from 'react';

interface PurchaseData {
  name: string;
  location: string;
  plan: string;
  time: string;
}

const locations = ['Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Montpellier', 'Strasbourg', 'Bordeaux', 'Lille'];
const names = ['Jean', 'Pierre', 'Thomas', 'Nicolas', 'Michel', 'Julien', 'Christophe', 'Mathieu', 'Lucas', 'Benoît'];
const plans = ['Abonnement 1 Mois', 'Abonnement 6 Mois', 'Abonnement 12 Mois'];

const SocialProofPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [data, setData] = useState<PurchaseData | null>(null);

  const generateRandomPurchase = useCallback(() => {
    // Hide current before showing next to prevent glitches
    setIsVisible(false);
    
    setTimeout(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomLocation = locations[Math.floor(Math.random() * locations.length)];
      const randomPlan = plans[Math.floor(Math.random() * plans.length)];
      
      setData({
        name: randomName,
        location: randomLocation,
        plan: randomPlan,
        time: "À l'instant"
      });
      setIsVisible(true);

      // Display for 6 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 6000);
    }, 400); // Small buffer for reset
  }, []);

  useEffect(() => {
    // Initial trigger after 3 seconds for better visibility
    const firstTimeout = setTimeout(generateRandomPurchase, 3000);

    // More frequent cycle: every 15 seconds keeps the page feeling "alive"
    const interval = setInterval(generateRandomPurchase, 15000);

    return () => {
      clearTimeout(firstTimeout);
      clearInterval(interval);
    };
  }, [generateRandomPurchase]);

  if (!data) return null;

  return (
    <div 
      className={`fixed bottom-6 left-6 z-[90] transition-all duration-700 cubic-bezier(0.175, 0.885, 0.32, 1.275) transform ${
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
    >
      <div className="group relative bg-[#0D1B19]/95 border border-accent/30 p-4 pr-10 rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] flex items-center space-x-4 max-w-[320px] backdrop-blur-md">
        {/* Animated Gold Ring around the Icon */}
        <div className="relative flex-shrink-0">
          <div className="absolute inset-0 bg-gold/20 rounded-full animate-ping opacity-20"></div>
          <div className="relative w-12 h-12 bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20 rounded-full flex items-center justify-center text-gold">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#121212] shadow-sm"></div>
        </div>
        
        <div className="flex-grow">
          <div className="flex items-center justify-between mb-0.5">
             <p className="text-white text-[13px] font-bold tracking-tight">
              {data.name} <span className="text-[#B3B3B3] font-normal">de</span> <span className="text-gold">{data.location}</span>
            </p>
          </div>
          <p className="text-[#B3B3B3] text-[11px] font-medium">
            Vient d'acheter l' <span className="text-white font-bold">{data.plan}</span>
          </p>
          
          <div className="flex items-center mt-1.5 space-x-2">
            <div className="flex items-center bg-green-500/10 px-2 py-0.5 rounded-full">
              <svg className="w-2.5 h-2.5 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-[9px] text-green-500 uppercase font-black tracking-[0.1em]">Vérifié</span>
            </div>
            <span className="text-[9px] text-white/30 font-bold italic">{data.time}</span>
          </div>
        </div>

        {/* Close Button - more integrated */}
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-3 right-3 text-white/20 hover:text-gold transition-colors duration-200"
          aria-label="Fermer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Luxury underline accent */}
      <div className={`h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent transition-all duration-[6000ms] ease-linear rounded-full ${isVisible ? 'w-full' : 'w-0'}`}></div>
    </div>
  );
};

export default SocialProofPopup;
