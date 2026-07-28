import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, HardHat, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-[#0D1D2E]/95 backdrop-blur-md border-[#1e2f45] shadow-lg py-0' 
          : 'bg-transparent border-transparent py-4'
      }`}
    >
      {/* 
        Container with global 24px padding (px-6) as requested 
        Max width increased to allow the center nav to breathe
      */}
      <div className="w-full px-6 mx-auto max-w-[1800px]">
        <div className="flex items-center h-20 md:h-24">
          
          {/* SECTION 1: LEFT - Logo & Company Name */}
          {/* Flex-1 ensures it balances the right side, but we justify start */}
          <div className="flex-1 flex justify-start items-center">
            <a href="#home" className="flex items-center gap-3 group">
              <div className={`p-2.5 rounded transition-all duration-300 ${scrolled ? 'bg-orange-600' : 'bg-white/10 backdrop-blur-md border border-white/20'}`}>
                <HardHat className={`h-6 w-6 ${scrolled ? 'text-white' : 'text-orange-500'}`} strokeWidth={2} />
              </div>
              <div className="flex flex-col justify-center">
                <span className={`font-heading font-bold text-2xl uppercase tracking-tighter leading-none transition-colors duration-300 ${scrolled ? 'text-white' : 'text-white'}`}>
                  M Alam
                </span>
                <span className={`text-[0.65rem] font-bold uppercase tracking-[0.3em] transition-colors duration-300 ${scrolled ? 'text-slate-400' : 'text-slate-300'}`}>
                  Construction
                </span>
              </div>
            </a>
          </div>

          {/* SECTION 2: CENTER - Navigation Menu Only */}
          {/* Hidden on small screens. Flex-shrink-0 prevents crushing. */}
          <nav className="hidden xl:flex flex-shrink-0 items-center justify-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-bold uppercase tracking-widest hover:text-[#F47A20] transition-colors duration-300 relative group py-2 ${scrolled ? 'text-slate-300' : 'text-white'}`}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F47A20] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* SECTION 3: RIGHT - Phone + CTA */}
          {/* Flex-1 balances left side. Justify end pushes everything right. */}
          <div className="flex-1 hidden lg:flex items-center justify-end">
            
            {/* Phone Group: Icon + Number */}
            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className={`flex items-center gap-2 group transition-colors duration-300 whitespace-nowrap mr-6 ${scrolled ? 'text-white' : 'text-white'}`}
            >
              <div className={`p-1.5 rounded-full transition-colors ${scrolled ? 'bg-slate-800 group-hover:bg-slate-700' : 'bg-white/10 group-hover:bg-white/20'}`}>
                <Phone className="w-4 h-4 text-[#F47A20] fill-current" />
              </div>
              <span className="font-sans font-bold text-sm tracking-wide group-hover:text-[#F47A20] transition-colors">
                {BUSINESS_INFO.phone}
              </span>
            </a>

            {/* CTA Button */}
            <a
              href="#contact"
              className="bg-[#F47A20] hover:bg-orange-700 text-white px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 font-bold uppercase tracking-widest text-xs flex items-center gap-2"
            >
              Free Estimate
            </a>
          </div>

          {/* Mobile Menu Toggle (Visible on lg and below) */}
          <div className="flex xl:hidden ml-auto items-center gap-4">
             <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="lg:hidden flex items-center gap-2 text-white font-bold text-sm mr-2"
            >
              <Phone className="w-4 h-4 text-[#F47A20] fill-current" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            
            <button
              onClick={toggleMenu}
              className={`focus:outline-none p-1 transition-colors ${scrolled ? 'text-white' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-[#0D1D2E] border-t border-slate-800 shadow-2xl animate-in slide-in-from-top-5">
          <div className="flex flex-col p-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xl font-heading font-bold text-white hover:text-[#F47A20] transition-colors border-b border-slate-800 pb-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-4">
              <a
                href="#contact"
                className="bg-[#F47A20] text-center text-white py-4 rounded font-bold uppercase tracking-widest hover:bg-orange-700 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Request Free Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;