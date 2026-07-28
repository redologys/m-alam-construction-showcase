import React from 'react';
import { ArrowRight, ShieldCheck, HardHat, Hammer, HeartHandshake } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[800px] bg-slate-900 text-white overflow-hidden flex items-center">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
          alt="Premium Construction Site"
          className="w-full h-full object-cover"
        />
        {/* Premium Navy Overlay: Top-Left to Bottom-Right */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-900/40 mix-blend-multiply"></div>
        
        {/* Vignette Fade for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent"></div>
        
        {/* Architectural Grid Lines */}
        <div className="absolute inset-0 bg-grid-white opacity-[0.04]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2 rounded-full mb-10 backdrop-blur-md shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-orange-400 text-xs font-bold uppercase tracking-[0.2em]">Trusted Local Contractor • Queens, NY</span>
          </div>
          
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl mb-8 leading-[1.1] tracking-wide text-white drop-shadow-xl uppercase">
            Quality Construction <br />
            <span className="text-[#D7DCE5]">
              For Queens Homes
            </span> <br />
            <span className="text-[#F47A20]">& Businesses</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-14 leading-relaxed max-w-3xl font-light border-l-4 border-orange-600 pl-8 tracking-wide">
            M Alam General Construction is a trusted local partner for residential and commercial projects. From small repairs to full renovations, we build with skill, care, and honest service across Jamaica and NYC.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mb-20">
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex justify-center items-center gap-3 bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-lg shadow-[0_10px_40px_-10px_rgba(234,88,12,0.5)] transition-all duration-300 transform hover:-translate-y-1 group border border-orange-500"
            >
              <span className="font-heading font-bold text-lg tracking-widest uppercase">Get Your Free Quote</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#gallery"
              className="inline-flex justify-center items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 hover:border-slate-600 px-10 py-5 rounded-lg shadow-xl transition-all duration-300 font-heading font-bold text-lg tracking-widest uppercase transform hover:-translate-y-1"
            >
              View Our Work
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10">
            {[
              { icon: ShieldCheck, label: "Licensed &", sub: "Insured" },
              { icon: HardHat, label: "Skilled", sub: "Craftsmanship" },
              { icon: HeartHandshake, label: "Locally", sub: "Trusted" },
              { icon: Hammer, label: "Reliable", sub: "Service" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 group cursor-default">
                <item.icon className="w-10 h-10 text-white/80 group-hover:text-orange-500 transition-all duration-300 group-hover:scale-110" strokeWidth={1.5} />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 leading-tight group-hover:text-white transition-colors">
                  {item.label} <br/><span className="text-white">{item.sub}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;