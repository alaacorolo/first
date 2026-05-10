
import React, { useState } from 'react';
import Logo from './Logo';

interface HeaderProps {
  isScrolled: boolean;
  currentPage?: string;
  onNavigate: (view: any, idOrSlug?: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ isScrolled, currentPage, onNavigate, theme, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(true);

  const navItems = [
    { label: 'Accueil', view: 'landing', path: '/abonnement-iptv' },
    { label: 'Liste des Chaînes', view: 'senderliste', path: '/liste-des-chaines' },
    { label: 'Installation', view: 'installation', path: '/installation' },
    { label: 'Tarifs', view: 'preise', path: '/tarifs' },
    { label: 'Blog', view: 'blog', path: '/blog' },
    { label: 'Avis', view: 'bewertungen', path: '/avis' },
    { label: 'FAQ', view: 'faq', path: '/faq' },
  ];

  const handleNavClick = (e: React.MouseEvent, view: any, path?: string) => {
    e.preventDefault();
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-[var(--background)]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      {showNotification && (
        <div className="bg-gold/10 border-b border-gold/20 py-2 px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-[10px] md:text-xs font-bold text-white uppercase tracking-wider">
                Attention : Veuillez également vérifier votre dossier <span className="text-gold">Spam/Indésirables</span> après l'achat.
              </p>
            </div>
            <button 
              onClick={() => setShowNotification(false)}
              className="text-white/50 hover:text-white transition-colors"
              aria-label="Fermer la notification"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <div className={`transition-all duration-300 ${showNotification ? 'py-4' : 'py-6'} ${isScrolled ? 'py-4' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a 
            href="/abonnement-iptv" 
            onClick={(e) => handleNavClick(e, 'landing', 'home')}
            className="flex items-center group"
          >
            <Logo className="h-8 md:h-10" />
          </a>

          <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.view, item.path)}
                className={`text-[10px] lg:text-[11px] font-bold transition-colors uppercase tracking-widest relative group whitespace-nowrap ${
                  currentPage === item.view ? 'text-gold' : 'text-[var(--foreground)]/60 hover:text-[var(--foreground)]'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-300 ${currentPage === item.view ? 'w-full' : 'w-0 group-hover:w-1/2'}`}></span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/10 transition-colors text-gold"
              aria-label="Changer le thème"
            >
              {theme === 'light' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
              )}
            </button>
            <button
              onClick={() => window.open('https://wa.me/212764394869?text=Bonjour, je souhaite tester votre service IPTV gratuitement pendant 2 heures.', '_blank')}
              className="inline-flex items-center px-4 lg:px-6 py-2 border-2 border-gold text-gold text-[10px] lg:text-[11px] font-black rounded-lg hover:bg-gold hover:text-black transition-all gold-glow uppercase tracking-tighter whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Essai Gratuit
            </button>
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gold p-2 focus:outline-none"
            aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div 
        id="mobile-menu"
        className={`md:hidden absolute top-full left-0 right-0 bg-[var(--background)] border-t border-[var(--border)] transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100 py-8' : 'max-h-0 opacity-0 py-0'
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <nav className="flex flex-col items-center space-y-6">
          <button
            onClick={toggleTheme}
            className="flex items-center space-x-2 text-gold font-bold uppercase tracking-widest"
          >
            {theme === 'light' ? 'Mode Sombre' : 'Mode Clair'}
            {theme === 'light' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            )}
          </button>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.path}
              onClick={(e) => handleNavClick(e, item.view, item.path)}
              className={`text-lg font-bold uppercase tracking-widest ${currentPage === item.view ? 'text-gold' : 'text-white'}`}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => window.open('https://wa.me/212764394869?text=Bonjour, je souhaite tester votre service IPTV gratuitement pendant 2 heures.', '_blank')}
            className="inline-flex items-center px-10 py-3 bg-gold text-black font-black rounded-lg shadow-lg uppercase tracking-widest text-sm"
          >
            Démarrer l'essai gratuit
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
