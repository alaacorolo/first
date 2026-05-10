
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Schema from './Schema';

const installationSteps = [
  {
    id: 'firestick',
    device: 'Amazon Fire TV Stick',
    category: 'Streaming Stick',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    steps: [
      'Allez dans "Paramètres" > "Ma Fire TV" > "Options pour les développeurs". Activez "Applications de sources inconnues".',
      'Recherchez et installez l\'application "Downloader" depuis l\'Amazon App Store.',
      'Ouvrez "Downloader" et entrez le lien de téléchargement de votre application IPTV préférée (ex: IPTV Smarters Pro).',
      'Après l\'installation, ouvrez l\'application et choisissez "Connexion avec l\'API Xtream Codes".',
      'Entrez vos identifiants que vous avez reçus de notre part par e-mail.'
    ]
  },
  {
    id: 'smart-tv',
    device: 'Smart TV (Samsung / LG)',
    category: 'Téléviseur',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    steps: [
      'Recherchez "IPTV Smarters", "IBO Player" ou "SET IPTV" dans l\'App Store de votre téléviseur.',
      'Installez et ouvrez l\'application choisie.',
      'Notez l\'adresse MAC ou l\'ID de l\'appareil si l\'application le demande.',
      'Pour les applications Xtream Codes : Choisissez "Ajouter un utilisateur" et entrez vos données.',
      'Pour les applications M3U : Téléchargez votre playlist via le portail web de l\'application (le lien est normalement affiché dans l\'application).'
    ]
  },
  {
    id: 'mobile',
    device: 'Appareils Android / iOS',
    category: 'Mobile',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    steps: [
      'Téléchargez "IPTV Smarters Pro" ou "GSE Smart IPTV" depuis le Google Play Store ou l\'Apple App Store.',
      'Ouvrez l\'application et acceptez les conditions.',
      'Choisissez "Connexion avec l\'API Xtream Codes" (recommandé).',
      'Entrez le nom, le nom d\'utilisateur, le mot de passe et l\'URL du serveur figurant dans votre e-mail de confirmation.',
      'Cliquez sur "Ajouter un utilisateur" et profitez de votre programme.'
    ]
  },
  {
    id: 'pc',
    device: 'Windows PC / Mac',
    category: 'Ordinateur',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    steps: [
      'Téléchargez la version bureau d\'"IPTV Smarters" ou "VLC Media Player".',
      'Pour Smarters : Entrez vos données Xtream Codes.',
      'Pour VLC : Ouvrez l\'application, allez dans "Média" > "Ouvrir un flux réseau".',
      'Collez votre lien M3U et cliquez sur "Lire".',
      'Utilisez la vue playlist (Ctrl+L) pour basculer entre les chaînes.'
    ]
  },
  {
    id: 'mag',
    device: 'MAG Box / Enigma2',
    category: 'Récepteur',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
      </svg>
    ),
    steps: [
      'Envoyez-nous votre adresse MAC (commence généralement par 00:1A:79).',
      'Nous activons votre accès sur notre serveur.',
      'Allez dans les paramètres de votre appareil sous "Portals".',
      'Entrez l\'URL du portail que nous vous avons envoyée par e-mail.',
      'Redémarrez l\'appareil pour charger la liste des chaînes.'
    ]
  }
];

const InstallationTips: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(installationSteps[0].id);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Abonnement Smarter Pro",
    "url": "https://abonnementsmarterpro.fr/abonnement-iptv",
    "logo": "https://abonnementsmarterpro.fr/logo.png"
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
        "name": "Installation",
        "item": "https://abonnementsmarterpro.fr/installation"
      }
    ]
  };

  const filteredDevices = useMemo(() => {
    return installationSteps.filter(d => 
      d.device.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const activeDevice = useMemo(() => {
    return installationSteps.find(d => d.id === selectedId) || installationSteps[0];
  }, [selectedId]);

  return (
    <div className="bg-[#0B0B0B] min-h-screen pb-24">
      <Schema data={organizationSchema} />
      <Schema data={breadcrumbSchema} />
      {/* Hero Section */}
      <div className="relative py-24 px-6 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(229,192,91,0.05)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
            Guide d'<span className="text-gold italic">installation</span>
          </h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[#B3B3B3] text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Sélectionnez votre appareil pour obtenir les instructions étape par étape correspondantes pour votre <span className="text-white font-bold">abonnement IPTV</span>.
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto relative group"
          >
            <div className="absolute inset-0 bg-gold/20 blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <div className="relative flex items-center bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-xl focus-within:border-gold/50 transition-all">
              <svg className="w-5 h-5 text-gold mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text"
                placeholder="Rechercher un appareil (ex: Firestick, Samsung, iPhone...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-white placeholder:text-white/20 focus:outline-none text-lg"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar / Selector */}
          <div className="lg:w-1/3 space-y-4">
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6 opacity-40">Sélection de l'appareil</h3>
            <div className="grid grid-cols-1 gap-3">
              {filteredDevices.length > 0 ? (
                filteredDevices.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`flex items-center p-5 rounded-2xl border transition-all duration-300 text-left group ${
                      selectedId === item.id 
                        ? 'bg-gold border-gold text-black shadow-[0_10px_30px_rgba(229,192,91,0.2)]' 
                        : 'bg-white/5 border-white/5 text-white hover:border-white/20'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 transition-colors ${
                      selectedId === item.id ? 'bg-black/10' : 'bg-white/5 text-gold'
                    }`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-serif font-bold text-lg">{item.device}</div>
                      <div className={`text-[10px] uppercase tracking-widest font-black opacity-60 ${
                        selectedId === item.id ? 'text-black' : 'text-gold'
                      }`}>
                        {item.category}
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-8 text-center border border-dashed border-white/10 rounded-2xl text-white/40">
                  Aucun résultat pour "{searchQuery}"
                </div>
              )}
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDevice.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white/[0.02] border border-white/5 rounded-[40px] p-8 md:p-12"
              >
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-20 h-20 bg-gold/10 text-gold rounded-3xl flex items-center justify-center">
                    {activeDevice.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
                      {activeDevice.device}
                    </h2>
                    <p className="text-gold uppercase tracking-[0.3em] text-[10px] font-black mt-1">
                      Instructions étape par étape
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  {activeDevice.steps.map((step, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex gap-6 group"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-sm font-black text-gold group-hover:bg-gold group-hover:text-black transition-all">
                        {idx + 1}
                      </div>
                      <div className="pt-2">
                        <p className="text-[#B3B3B3] text-lg leading-relaxed font-light group-hover:text-white transition-colors">
                          {step}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-500">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-sm text-white/60 font-medium">
                      Compatible avec tous les <a href="/preise" className="text-white hover:text-gold underline decoration-gold/30">forfaits Smarter Pro</a>.
                    </p>
                  </div>
                  <a 
                    href="https://api.whatsapp.com/send/?phone=212764394869&text=Aide%20pour%20l'installation"
                    target="_blank"
                    className="px-8 py-4 bg-white/5 border border-white/10 text-white hover:bg-gold hover:text-black hover:border-gold transition-all rounded-full text-xs font-black uppercase tracking-widest"
                  >
                    Demander de l'aide
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pro Tips Section */}
        <div className="mt-24 p-12 rounded-[40px] border border-gold/20 bg-gold/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <svg className="w-32 h-32 text-gold" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
            </svg>
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-grow space-y-4">
              <h3 className="text-3xl font-serif font-bold text-white">
                Conseils d'experts pour la <span className="text-gold">meilleure stabilité</span>
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <li className="flex items-center gap-3 text-[#B3B3B3]">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Utilisez une connexion LAN si possible au lieu du Wi-Fi.
                </li>
                <li className="flex items-center gap-3 text-[#B3B3B3]">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Redémarrez votre routeur une fois par semaine.
                </li>
                <li className="flex items-center gap-3 text-[#B3B3B3]">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Utilisez des applications comme IPTV Smarters Pro pour Xtream Codes.
                </li>
                <li className="flex items-center gap-3 text-[#B3B3B3]">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Gardez toujours votre application IPTV à jour.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstallationTips;
