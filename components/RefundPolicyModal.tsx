
import React from 'react';

interface RefundPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RefundPolicyModal: React.FC<RefundPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0B0B0B] border border-gold/30 rounded-[32px] shadow-[0_0_50px_rgba(245,197,24,0.15)] overflow-hidden flex flex-col animate-fade-in">
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-3xl font-serif font-bold text-white">
            Politique de <span className="text-gold">Remboursement</span>
          </h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-8 overflow-y-auto custom-scrollbar space-y-8 text-[#B3B3B3] leading-relaxed">
          <section>
            <p>
              Chez <span className="text-white font-bold">Abonnement Smarter Pro</span>, la satisfaction du client est notre priorité absolue. 
              Nous proposons une politique de remboursement afin d'assurer l'équité si le service ne fonctionne pas correctement.
            </p>
            <p className="mt-4 italic">
              Veuillez lire attentivement les conditions suivantes.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center">
              <span className="w-8 h-8 rounded-lg bg-gold/10 text-gold flex items-center justify-center mr-3 text-sm">2</span>
              Admissibilité au remboursement
            </h3>
            <p>Vous avez droit à un remboursement complet si :</p>
            <ul className="list-disc pl-12 space-y-2">
              <li>Le service IPTV ne fonctionne pas correctement en raison d'un problème technique de notre côté.</li>
              <li>Notre équipe de support n'est pas en mesure de résoudre le problème.</li>
              <li>La demande de remboursement est effectuée dans les <span className="text-white font-bold">7 jours</span> suivant l'achat.</li>
            </ul>
            <p className="bg-white/5 p-4 rounded-xl border-l-4 border-gold text-sm">
              Si le service fonctionne correctement et que le problème est lié à la compatibilité de l'appareil, à la vitesse d'Internet, à la configuration du VPN ou à des erreurs de l'utilisateur, le remboursement peut ne pas être approuvé.
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center">
              <span className="w-8 h-8 rounded-lg bg-gold/10 text-gold flex items-center justify-center mr-3 text-sm">3</span>
              Exceptions au remboursement
            </h3>
            <p>Les remboursements ne seront pas traités si :</p>
            <ul className="list-disc pl-12 space-y-2">
              <li>Plus de 7 jours se sont écoulés depuis l'activation de l'abonnement.</li>
              <li>Le service a été utilisé activement sans signalement de problèmes techniques.</li>
              <li>Le problème est causé par une configuration côté utilisateur ou des facteurs externes (FAI, restrictions d'appareil, etc.).</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center">
              <span className="w-8 h-8 rounded-lg bg-gold/10 text-gold flex items-center justify-center mr-3 text-sm">4</span>
              Comment demander un remboursement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-gold font-bold block mb-1">Étape 1</span>
                Contactez notre équipe de support via WhatsApp.
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-gold font-bold block mb-1">Étape 2</span>
                Fournissez les détails de votre commande (e-mail ou ID de commande).
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-gold font-bold block mb-1">Étape 3</span>
                Décrivez le problème de manière claire et précise.
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center">
              <span className="w-8 h-8 rounded-lg bg-gold/10 text-gold flex items-center justify-center mr-3 text-sm">5</span>
              Traitement du remboursement
            </h3>
            <p>Si votre demande est approuvée :</p>
            <ul className="list-disc pl-12 space-y-2">
              <li>Le remboursement sera envoyé via le mode de paiement original.</li>
              <li>Le délai de traitement peut varier selon la banque ou le fournisseur de paiement (généralement <span className="text-white font-bold">3 à 10 jours ouvrés</span>).</li>
            </ul>
          </section>

          <section className="p-6 bg-gold/5 border border-gold/20 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-2">Notre Promesse</h3>
            <p className="text-sm">
              Nous nous engageons à fournir un service IPTV stable et de haute qualité. 
              Si un problème technique survient et ne peut être résolu, nous garantissons une solution équitable.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="p-6 bg-white/5 text-center">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-gold text-black font-black uppercase tracking-widest text-xs rounded-full gold-glow transition-all"
          >
            Compris
          </button>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicyModal;
