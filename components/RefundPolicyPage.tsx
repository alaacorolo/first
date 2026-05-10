
import React from 'react';

const RefundPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 animate-fade-in">
      <h1 className="text-5xl font-serif font-bold mb-10 text-white">
        Politique de <span className="text-gold">Remboursement</span>
      </h1>
      
      <div className="space-y-12 text-[#B3B3B3] leading-relaxed text-lg">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-gold pl-4">1. Notre Garantie</h2>
          <p>
            Chez <span className="text-white font-bold">Abonnement Smarter Pro</span> (<a href="/abonnement-iptv" className="text-gold hover:underline font-medium">abonnementsmarterpro.fr</a>), la satisfaction du client est notre priorité absolue. 
            Nous mettons tout en œuvre pour offrir un service IPTV stable et de haute qualité. Si un problème technique survient et ne peut être résolu, nous garantissons une solution équitable.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-gold pl-4">2. Admissibilité au remboursement</h2>
          <p>Vous avez droit à un remboursement complet si :</p>
          <ul className="list-disc pl-8 space-y-2">
            <li>Le service IPTV ne fonctionne pas correctement en raison d'un problème technique de notre côté.</li>
            <li>Notre équipe de support, malgré votre coopération, n'est pas en mesure de résoudre le problème dans un délai raisonnable.</li>
            <li>La demande de remboursement est effectuée dans les <span className="text-white font-bold">7 jours</span> suivant l'achat.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-gold pl-4">3. Exceptions</h2>
          <p>Les remboursements ne sont généralement pas accordés si :</p>
          <ul className="list-disc pl-8 space-y-2">
            <li>Plus de 7 jours se sont écoulés depuis l'achat.</li>
            <li>Le problème est dû à une connexion Internet insuffisante de la part de l'utilisateur.</li>
            <li>Le problème est causé par un matériel incompatible ou des applications tierces non recommandées par nos soins.</li>
            <li>L'utilisateur a enfreint nos conditions d'utilisation (ex: streaming simultané sur plus d'appareils que permis par l'abonnement).</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-gold pl-4">4. Procédure de remboursement</h2>
          <p>
            Pour demander un remboursement, veuillez contacter notre service client par WhatsApp ou par e-mail. Fournissez votre numéro de commande et une description détaillée de l'erreur.
          </p>
          <p>
            Après approbation, le montant sera remboursé sur le mode de paiement original dans un délai de 3 à 10 jours ouvrés.
          </p>
        </section>

        <div className="pt-10 border-t border-white/10">
          <p className="text-sm italic">Dernière mise à jour : 22 février 2026</p>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicyPage;
