import React from 'react';
import { BUSINESS_INFO, NAV_LINKS } from '../constants';
import { HardHat, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <HardHat className="h-8 w-8 text-orange-600" />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white uppercase tracking-tighter leading-none">M Alam</span>
                <span className="text-xs font-bold uppercase tracking-widest">Construction</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Premier general construction services in Jamaica, Queens. Building with integrity and precision for over 15 years.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-orange-500 transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>Home Renovations</li>
              <li>Kitchen & Bathroom</li>
              <li>Commercial Build-Outs</li>
              <li>Masonry & Concrete</li>
              <li>Exterior Siding</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Legal</h4>
             <ul className="space-y-3 text-sm">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Licensed & Insured</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600 uppercase tracking-wider">
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <a href="#home" className="bg-slate-900 hover:bg-orange-600 text-white p-3 rounded transition-colors">
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;