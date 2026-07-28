import React from 'react';
import { MapPin, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -skew-x-12 transform translate-x-1/2 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
          
          {/* Image Composition */}
          <div className="relative mb-16 lg:mb-0">
            <div className="relative z-10 border-8 border-white shadow-2xl rounded overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/p/AF1QipNKbDuvDXyjJF7PQ04wmw5n66SaUfDEzFyP-Neb=s1024" 
                alt="M Alam Construction Team Working" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/10"></div>
            </div>
            {/* Secondary overlapping image */}
            <div className="absolute -bottom-10 -left-10 z-20 w-2/3 border-8 border-white shadow-xl rounded overflow-hidden hidden md:block">
               <img 
                src="https://lh3.googleusercontent.com/p/AF1QipP5sLm6klFg_pzuTYJU0N-iOcoQ7Q4TX7KHT8mW=s1024" 
                alt="Exterior Concrete Work" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Orange Accent Box */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-orange-600 rounded -z-10"></div>
          </div>

          {/* Content */}
          <div className="lg:pl-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-orange-600"></div>
              <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">Our Story</span>
            </div>
            
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-900 mb-6 leading-tight">
              QUEENS' MOST TRUSTED <br/>
              <span className="text-slate-500">CONSTRUCTION PARTNER</span>
            </h2>
            
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              M Alam General Construction is a reliable, Jamaica Queens-based company known for timely service and professional workmanship. We handle everything from residential remodels to full commercial construction projects with a focus on reasonable pricing and superior results.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-wide">Queens Based</h4>
                  <p className="text-sm text-slate-500">Deep local knowledge of NYC codes.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-wide">Licensed & Insured</h4>
                  <p className="text-sm text-slate-500">Full protection for every project.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-wide">Asian Owned</h4>
                  <p className="text-sm text-slate-500">Proudly diverse and inclusive.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-wide">Satisfaction</h4>
                  <p className="text-sm text-slate-500">100% committed to your vision.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-600" />
              <span className="font-bold text-slate-900">Serving Jamaica, Queens & NYC Metro Area</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;