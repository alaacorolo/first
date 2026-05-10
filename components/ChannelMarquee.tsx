
import React from 'react';

const logos = [
  'TF1', 'Canal+', 'M6', 'Sky Sport', 'DAZN', 'Netflix', 'Disney+', 'beIn FR', 'Eurosport', 'RMC Sport', 'Prime Video', 'Sky Cinema'
];

const ChannelMarquee: React.FC = () => {
  return (
    <div className="bg-[#0B0B0B] py-10 border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0B0B0B] to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0B0B0B] to-transparent z-10"></div>
      
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center space-x-16 mx-8">
            {logos.map((logo) => (
              <span 
                key={logo} 
                className="text-white/20 text-2xl font-serif italic font-bold tracking-widest hover:text-gold transition-colors cursor-default"
              >
                {logo}
              </span>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
};

export default ChannelMarquee;
