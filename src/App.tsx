import React, { useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate, useParams, Navigate } from 'react-router-dom';
import Schema from './components/Schema';
import Header from './components/Header';
import Hero from './components/Hero';
const ChannelMarquee = lazy(() => import('./components/ChannelMarquee'));
const Stats = lazy(() => import('./components/Stats'));
const UHDSection = lazy(() => import('./components/UHDSection'));
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SocialProofPopup from './components/SocialProofPopup';
import { blogPosts } from './data/blogData';

// Lazy load non-critical components
const Features = lazy(() => import('./components/Features'));
const Pricing = lazy(() => import('./components/Pricing'));
const Reviews = lazy(() => import('./components/Reviews'));
const Compatibility = lazy(() => import('./components/Compatibility'));
const FAQ = lazy(() => import('./components/FAQ'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const RefundPolicyPage = lazy(() => import('./components/RefundPolicyPage'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const Blog = lazy(() => import('./components/Blog'));
const BlogPost = lazy(() => import('./components/BlogPost'));
const BlogPreview = lazy(() => import('./components/BlogPreview'));
const HowItWorks = lazy(() => import('./components/HowItWorks'));
const Comparison = lazy(() => import('./components/Comparison'));
const FinalCTA = lazy(() => import('./components/FinalCTA'));
const ChannelsPage = lazy(() => import('./components/ChannelsPage'));
const InstallationTips = lazy(() => import('./components/InstallationTips'));
const ValueProposition = lazy(() => import('./components/ValueProposition'));

type ViewType = 'landing' | 'preise' | 'funktionen' | 'bewertungen' | 'kompatibilitaet' | 'faq' | 'privacy' | 'refund' | 'blog' | 'blog-post' | 'senderliste' | 'installation' | 'about';

const LoadingFallback = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const titles: Record<ViewType, string> = {
  landing: 'Meilleur abonnement IPTV FRANCE : Top offres 2026',
  preise: 'Tarif Abonnement Smarter Pro 2026 : Le Meilleur Prix IPTV',
  funktionen: 'Fonctions Abonnement Smarter Pro : 4K UHD & Anti-Freeze',
  bewertungen: 'Avis Abonnement Smarter Pro : Témoignages Clients IPTV',
  kompatibilitaet: 'Compatibilité Smarter Pro : IPTV Firestick, Smart TV & M3U',
  faq: 'FAQ Smarter Pro : Questions sur le service IPTV France 2026',
  privacy: 'Confidentialité | Abonnement Smarter Pro sécurisé',
  refund: 'Garantie Remboursement | Achetez votre Smarter Pro sans risque',
  blog: 'Blog Smarter Pro : Guides et actualités IPTV France',
  'blog-post': 'Abonnement Smarter Pro | Guide & Actualités IPTV',
  senderliste: 'Chaînes Smarter Pro 2026 : +25 000 chaînes, 4K & VOD',
  installation: 'Guide d\'installation Smarter Pro : Tutoriel IPTV',
  about: 'À propos | Fournisseur n°1 Abonnement Smarter Pro'
};

const descriptions: Record<ViewType, string> = {
  landing: 'Découvrez le meilleur abonnement IPTV FRANCE avec chaînes HD, films et séries en streaming rapide. Test gratuit disponible',
  preise: 'Découvrez chaque tarif abonnement Smarter Pro pour 2026. Des offres flexibles, une qualité 4K UHD garantie et le meilleur prix en France.',
  funktionen: 'Pourquoi choisir Abonnement Smarter Pro ? 4K natif, technologie Anti-Freeze 2026 et support universel. Le streaming premium redéfini.',
  bewertungen: 'Lisez les avis sur Abonnement Smarter Pro. Plus de 1 250 clients satisfaits confirment la qualité de notre service IPTV premium en France.',
  kompatibilitaet: 'Votre Abonnement Smarter Pro partout ! Compatible avec Firestick, Smart TV, Android, iOS et MAG. Support complet playlists M3U et codes Xtream.',
  faq: 'Des questions sur l\'Abonnement Smarter Pro ? Découvrez tout sur l\'installation, les chaînes et les paiements sécurisés.',
  privacy: 'La sécurité de votre Abonnement Smarter Pro est notre priorité. Découvrez comment nous protégeons vos données.',
  refund: 'Achetez votre Abonnement Smarter Pro en toute sérénité. Garantie de remboursement complète si vous n\'êtes pas satisfait.',
  blog: 'Actualités et guides sur l\'Abonnement Smarter Pro. Optimisez votre expérience de visionnage IPTV en France.',
  'blog-post': 'Aperçus exclusifs sur l\'Abonnement Smarter Pro. Guides techniques et conseils pour votre service de streaming 4K.',
  senderliste: 'Liste des chaînes Abonnement Smarter Pro. Plus de 25 000 chaînes TV et 90 000 VOD en qualité 4K et HD.',
  installation: 'Tutoriel simple pour votre Abonnement Smarter Pro. Configurez Firestick ou Smart TV en quelques minutes.',
  about: 'À propos d\'Abonnement Smarter Pro. Le principal fournisseur IPTV en France offrant stabilité et qualité 4K.'
};

const pathMap: Record<string, ViewType> = {
  '/abonnement-iptv': 'landing',
  '/tarifs': 'preise',
  '/fonctions': 'funktionen',
  '/avis': 'bewertungen',
  '/compatibilite': 'kompatibilitaet',
  '/faq': 'faq',
  '/confidentialite': 'privacy',
  '/remboursement': 'refund',
  '/blog': 'blog',
  '/liste-des-chaines': 'senderliste',
  '/installation': 'installation',
  '/a-propos': 'about'
};

const SEOManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let view: ViewType = 'landing';
    
    if (path.startsWith('/blog/')) {
      view = 'blog-post';
    } else {
      view = pathMap[path] || 'landing';
    }

    let title = titles[view];
    let description = descriptions[view];

    if (view === 'blog-post') {
      const slug = path.replace('/blog/', '');
      const post = blogPosts.find(p => p.slug === slug);
      if (post) {
        title = `${post.title} | Abonnement Smarter Pro`;
        description = post.excerpt;
      }
    }

    document.title = title;
    
    // Update Meta Description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    // Update Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    const baseUrl = 'https://abonnementsmarterpro.fr';
    
    // Ensure all variants of the home/landing page point to the same canonical URL
    let canonicalPath = path;
    if (view === 'landing') {
      canonicalPath = '/abonnement-iptv';
    }
    
    // Handle blog posts specifically
    if (view === 'blog-post') {
      const slug = path.replace('/blog/', '');
      canonicalPath = `/blog/${slug}`;
    }

    const fullUrl = baseUrl + canonicalPath;
    canonical.setAttribute('href', fullUrl);

    // Update OG Tags
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', fullUrl);
    
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', description);

    // Update Twitter Tags
    const twitterUrl = document.querySelector('meta[property="twitter:url"]');
    if (twitterUrl) twitterUrl.setAttribute('content', fullUrl);

    const twitterTitle = document.querySelector('meta[property="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title);
    
    const twitterDescription = document.querySelector('meta[property="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute('content', description);

    window.scrollTo(0, 0);
  }, [location]);

  return null;
};

const AppContent: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const navigateTo = (view: ViewType, idOrSlug?: string) => {
    if (view === 'blog-post' && idOrSlug) {
      navigate(`/blog/${idOrSlug}`);
      return;
    }

    const path = Object.keys(pathMap).find(key => pathMap[key] === view) || '/abonnement-iptv';
    
    if (view === 'landing' && idOrSlug) {
      if (location.pathname !== '/abonnement-iptv') {
        navigate('/abonnement-iptv');
        setTimeout(() => {
          const element = document.getElementById(idOrSlug);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      } else {
        const element = document.getElementById(idOrSlug);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeView = pathMap[location.pathname] || (location.pathname.startsWith('/blog/') ? 'blog-post' : 'landing');

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden transition-colors duration-300">
      <SEOManager />
      <Header 
        isScrolled={isScrolled} 
        currentPage={activeView} 
        onNavigate={navigateTo}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <main className={activeView === 'landing' ? '' : 'pt-24 min-h-[70vh]'}>
        <Routes>
          <Route path="/" element={<Navigate to="/abonnement-iptv" replace />} />
          <Route path="/iptv-Abonnement" element={<Navigate to="/abonnement-iptv" replace />} />
          <Route path="/abonnement-iptv" element={
            <>
              <section id="home" className="min-h-screen"><Hero onNavigate={navigateTo} /></section>
              <Suspense fallback={<div className="h-24" />}>
                <ChannelMarquee />
                <Stats />
                <section id="features" className="py-24 bg-[var(--card)] content-visibility-auto"><Features onNavigate={navigateTo} /></section>
                <UHDSection />
                <ValueProposition />
                <HowItWorks onNavigate={navigateTo} />
                <section id="pricing" className="py-24 bg-[var(--background)] content-visibility-auto"><Pricing onNavigate={navigateTo} /></section>
                <Comparison />
                <section id="blog-preview" className="py-24 bg-[var(--card)] border-y border-[var(--border)] content-visibility-auto"><BlogPreview onNavigate={navigateTo} /></section>
                <section id="reviews" className="py-24 bg-[var(--background)] content-visibility-auto"><Reviews /></section>
                <section id="compatibility" className="py-24 bg-[var(--card)] content-visibility-auto"><Compatibility onNavigate={navigateTo} /></section>
                <section id="faq" className="py-24 bg-[var(--background)] content-visibility-auto"><FAQ onNavigate={navigateTo} /></section>
                <FinalCTA onNavigate={navigateTo} />
              </Suspense>
            </>
          } />
          <Route path="/tarifs" element={<div className="py-24"><Suspense fallback={<LoadingFallback />}><Pricing onNavigate={navigateTo} isStandalone={true} /></Suspense></div>} />
          <Route path="/liste-des-chaines" element={<Suspense fallback={<LoadingFallback />}><ChannelsPage onNavigate={navigateTo} /></Suspense>} />
          <Route path="/fonctions" element={<div className="py-24 bg-[var(--card)]"><Suspense fallback={<LoadingFallback />}><Features onNavigate={navigateTo} /></Suspense></div>} />
          <Route path="/avis" element={<div className="py-24 bg-[var(--card)]"><Suspense fallback={<LoadingFallback />}><Reviews /></Suspense></div>} />
          <Route path="/compatibilite" element={<div className="py-24"><Suspense fallback={<LoadingFallback />}><Compatibility onNavigate={navigateTo} isStandalone={true} /></Suspense></div>} />
          <Route path="/faq" element={<div className="py-24 bg-[var(--background)]"><Suspense fallback={<LoadingFallback />}><FAQ onNavigate={navigateTo} isStandalone={true} /></Suspense></div>} />
          <Route path="/confidentialite" element={<Suspense fallback={<LoadingFallback />}><PrivacyPolicy /></Suspense>} />
          <Route path="/remboursement" element={<Suspense fallback={<LoadingFallback />}><RefundPolicyPage /></Suspense>} />
          <Route path="/blog" element={<Suspense fallback={<LoadingFallback />}><Blog onNavigate={navigateTo} /></Suspense>} />
          <Route path="/blog/*" element={<Suspense fallback={<LoadingFallback />}><BlogRoute onNavigate={navigateTo} /></Suspense>} />
          <Route path="/installation" element={<Suspense fallback={<LoadingFallback />}><InstallationTips /></Suspense>} />
          <Route path="/a-propos" element={<Suspense fallback={<LoadingFallback />}><AboutUs onNavigate={navigateTo} /></Suspense>} />
          <Route path="*" element={<Hero onNavigate={navigateTo} />} />
        </Routes>
      </main>

      <footer id="footer">
        <Footer onNavigate={navigateTo} />
      </footer>
      
      {/* Back to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-24 right-8 z-[70] w-12 h-12 bg-white/5 border border-white/10 text-white rounded-full flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 backdrop-blur-md group ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Retour en haut"
      >
        <svg className="w-6 h-6 transform -rotate-90 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <WhatsAppButton />
      <SocialProofPopup />
    </div>
  );
};

const BlogRoute = ({ onNavigate }: { onNavigate: (view: ViewType, idOrSlug?: string) => void }) => {
  const params = useParams();
  const slug = params['*'];
  return <BlogPost slug={slug || null} onNavigate={onNavigate} />;
};

const App: React.FC = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Abonnement Smarter Pro",
    "url": "https://abonnementsmarterpro.fr/abonnement-iptv",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://abonnementsmarterpro.fr/blog?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <BrowserRouter>
      <Schema data={websiteSchema} />
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
