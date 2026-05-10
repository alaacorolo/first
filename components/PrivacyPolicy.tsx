
import React from 'react';
import Schema from './Schema';

const PrivacyPolicy: React.FC = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Abonnement Smarter Pro",
    "url": "https://abonnementsmarterpro.fr/abonnement-iptv",
    "logo": "https://abonnementsmarterpro.fr/logo.png"
  };

  return (
    <div className="bg-[#0B0B0B] min-h-screen pb-24">
      <Schema data={organizationSchema} />
      {/* Hero Section */}
      <div className="relative py-24 px-6 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(245,197,24,0.05)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
            Politique de <span className="text-gold italic">Confidentialité</span>
          </h1>
          <p className="text-[#B3B3B3] text-lg md:text-xl max-w-2xl mx-auto font-light">
            Votre vie privée nous tient à cœur. Voici comment nous traitons vos données chez <span className="text-white font-medium">Abonnement Smarter Pro</span>.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-20">
        <div className="space-y-16 text-[#B3B3B3] leading-relaxed text-lg font-light">
          <section className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white border-l-4 border-gold pl-6">1. La protection des données en bref</h2>
            <p>
              Les informations suivantes donnent un aperçu simple de ce qu'il advient de vos données personnelles lorsque vous visitez notre site web. Les données personnelles sont toutes les données permettant de vous identifier personnellement. Pour plus d'informations, visitez notre page d'accueil <a href="/abonnement-iptv" className="text-gold hover:underline font-medium">abonnementsmarterpro.fr</a>.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white border-l-4 border-gold pl-6">2. Collecte de données sur notre site web</h2>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Qui est responsable de la collecte des données ?</h3>
              <p>
                Le traitement des données sur ce site web est effectué par l'exploitant du site. Vous trouverez ses coordonnées dans les mentions légales de ce site.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Comment collectons-nous vos données ?</h3>
              <p>
                Vos données sont collectées, d'une part, lorsque vous nous les communiquez. Il peut s'agir, par exemple, de données que vous saisissez dans un formulaire de contact ou lors de la commande d'un abonnement IPTV.
              </p>
              <p>
                D'autres données sont collectées automatiquement par nos systèmes informatiques lors de votre visite sur le site web. Il s'agit principalement de données techniques (ex: navigateur Internet, système d'exploitation ou heure de consultation de la page).
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white border-l-4 border-gold pl-6">3. Outils d'analyse</h2>
            <p>
              Lors de votre visite sur notre site web, votre comportement de navigation peut être analysé statistiquement. Cela se fait principalement via des cookies et des programmes d'analyse. L'analyse de votre comportement de navigation est généralement anonyme ; la navigation ne peut pas être remontée jusqu'à vous.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white border-l-4 border-gold pl-6">4. Vos droits</h2>
            <p>
              Vous avez le droit de recevoir gratuitement et à tout moment des informations sur l'origine, le destinataire et le but de vos données personnelles enregistrées. Vous avez également le droit de demander la rectification, le verrouillage ou la suppression de ces données.
            </p>
          </section>

          <div className="pt-12 border-t border-white/5">
            <p className="text-sm italic opacity-50">Dernière mise à jour : 22 février 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
