
import React from 'react';
import Schema from './Schema';
import { blogPosts } from '../src/data/blogData';

interface BlogProps {
  onNavigate: (view: any, slug?: string) => void;
}

const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Blog IPTV France - Abonnement IPTV 4K",
    "description": "Guides, actualités et aperçus du monde de l'IPTV Premium en France.",
    "url": "https://abonnementsmarterpro.fr/blog",
    "publisher": {
      "@type": "Organization",
      "name": "Abonnement Smarter Pro",
      "logo": {
        "@type": "ImageObject",
        "url": "https://abonnementsmarterpro.fr/logo.png"
      }
    },
    "blogPost": blogPosts.map(post => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "image": post.image,
      "datePublished": "2026-04-12",
      "url": `https://abonnementsmarterpro.fr/blog/${post.slug}`
    }))
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Schema data={blogSchema} />
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-white">
          Notre <span className="text-gold">Blog IPTV</span>
        </h1>
        <p className="text-[#B3B3B3] max-w-2xl mx-auto text-lg">
          Conseils, guides d'experts et actualités du monde du streaming premium et de la technologie IPTV.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, idx) => (
          <article 
            key={idx} 
            className="group cursor-pointer bg-[#0F0F0F] border border-white/5 rounded-3xl overflow-hidden hover:border-gold/30 transition-all duration-500"
            onClick={() => onNavigate('blog-post', post.slug)}
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={post.image} 
                alt={`${post.title} - Guide IPTV France 2026 - Meilleur fournisseur IPTV - Conseils d'achat IPTV`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute top-4 left-4 bg-gold text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                {post.category}
              </div>
            </div>
            <div className="p-8 space-y-4">
              <span className="text-white/40 text-xs font-bold">{post.date}</span>
              <h2 className="text-2xl font-serif font-bold text-white group-hover:text-gold transition-colors leading-tight">
                {post.title}
              </h2>
              <p className="text-[#B3B3B3] text-sm leading-relaxed">
                {post.excerpt}
              </p>
              <div className="pt-4 flex items-center text-gold text-xs font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                Lire la suite
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
