
import React from 'react';
import { blogPosts } from '../src/data/blogData';

const recentPosts = blogPosts.slice(0, 2);

interface BlogPreviewProps {
  onNavigate: (view: any, slug?: string) => void;
}

const BlogPreview: React.FC<BlogPreviewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <div className="text-left">
          <h2 className="text-3xl font-serif font-bold mb-2">Guides & <span className="text-gold">Actualités IPTV</span></h2>
          <p className="text-[#B3B3B3] text-sm">Conseils, astuces et tutoriels du meilleur <span className="text-white font-bold">fournisseur IPTV en France</span>.</p>
        </div>
        <button 
          onClick={() => onNavigate('blog')}
          className="text-gold font-black uppercase tracking-widest text-xs flex items-center hover:translate-x-2 transition-transform"
        >
          Voir tous les articles
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {recentPosts.map((post, idx) => (
          <div 
            key={idx}
            onClick={() => onNavigate('blog-post', post.slug)}
            className="group cursor-pointer bg-[var(--card)] border border-white/5 rounded-2xl overflow-hidden hover:border-accent/20 transition-all"
          >
            <div className="h-40 overflow-hidden">
              <img 
                src={post.image} 
                alt={`${post.title} - Guide IPTV France 2026 - Meilleur fournisseur IPTV - Conseils d'achat IPTV`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="p-5 space-y-2">
              <span className="text-gold text-[9px] font-black uppercase tracking-[0.2em]">{post.category}</span>
              <h4 className="text-white font-bold group-hover:text-gold transition-colors">{post.title}</h4>
            </div>
          </div>
        ))}
        
        {/* Call to Action Card */}
        <div 
          onClick={() => onNavigate('faq')}
          className="lg:col-span-2 bg-gradient-to-br from-gold/20 to-transparent border border-gold/30 rounded-2xl p-8 flex flex-col justify-center space-y-4 cursor-pointer hover:scale-[1.02] transition-transform"
        >
          <h4 className="text-2xl font-serif font-bold">Vous avez encore des questions ?</h4>
          <p className="text-white/70 text-sm">Visitez notre section d'aide pour des réponses instantanées sur l'installation et l'utilisation.</p>
          <span className="text-gold font-black uppercase tracking-widest text-[10px]">Questions Fréquemment Posées →</span>
        </div>
      </div>
    </div>
  );
};

export default BlogPreview;
