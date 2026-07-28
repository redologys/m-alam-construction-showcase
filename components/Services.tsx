import React from 'react';
import { SERVICES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="absolute inset-0 bg-grid-slate opacity-[0.4]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-orange-600 font-bold uppercase tracking-[0.2em] text-sm">What We Do</span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-900 mt-3 mb-6">COMPREHENSIVE SERVICES</h2>
          <div className="w-20 h-1 bg-orange-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group bg-white p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded relative overflow-hidden"
            >
              {/* Hover Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              
              <div className="flex justify-between items-start mb-8">
                <div className="bg-slate-100 p-4 rounded group-hover:bg-slate-900 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-slate-700 group-hover:text-orange-500 transition-colors duration-300" />
                </div>
                <ArrowUpRight className="w-6 h-6 text-slate-300 group-hover:text-orange-600 transition-colors" />
              </div>
              
              <h3 className="font-heading font-bold text-2xl text-slate-900 mb-4 group-hover:text-orange-600 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description}
              </p>

              <a href="#contact" className="inline-block text-sm font-bold uppercase tracking-wider text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-orange-500 transition-all">
                Request Quote
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;