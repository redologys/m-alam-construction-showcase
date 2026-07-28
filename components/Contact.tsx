import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 bg-slate-900 text-white relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.03]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* Info Side */}
          <div className="pt-4">
            <span className="text-[#F47A20] font-bold uppercase tracking-[0.2em] text-sm mb-4 block">
              Contact Us
            </span>
            <h2 className="font-heading font-bold text-5xl md:text-6xl text-white mb-8 tracking-wider leading-tight uppercase">
              Let's Build <br/> Together
            </h2>
            <p className="text-[#C8CED8] text-lg mb-16 leading-relaxed font-sans max-w-lg">
              Ready to start your project? Contact M Alam General Construction for a consultation. We provide honest estimates, expert advice, and premium craftsmanship.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-8 group">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 group-hover:border-[#F47A20]/50 transition-colors duration-300">
                  <MapPin className="w-6 h-6 text-[#F47A20]" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xl text-white mb-2">Visit Us</h4>
                  <p className="text-[#C8CED8] text-lg font-sans">{BUSINESS_INFO.address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-8 group">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 group-hover:border-[#F47A20]/50 transition-colors duration-300">
                  <Phone className="w-6 h-6 text-[#F47A20]" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xl text-white mb-2">Call Us</h4>
                  <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="text-2xl font-bold text-white hover:text-[#F47A20] transition-colors font-heading tracking-wide">
                    {BUSINESS_INFO.phone}
                  </a>
                  <p className="text-[#C8CED8] text-sm mt-1 font-sans">{BUSINESS_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 group-hover:border-[#F47A20]/50 transition-colors duration-300">
                  <Mail className="w-6 h-6 text-[#F47A20]" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xl text-white mb-2">Email</h4>
                  <p className="text-[#C8CED8] text-lg font-sans">{BUSINESS_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="mt-16 h-64 w-full rounded-xl overflow-hidden border border-slate-700 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500">
                <iframe
                 title="M Alam General Construction Map"
                 width="100%"
                 height="100%"
                 frameBorder="0"
                 style={{ border: 0, filter: 'invert(90%) contrast(80%)' }}
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.642938837267!2d-73.80467408459463!3d40.69324597933391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c261e8c7c251d1%3A0x8caa308cdf9d1af7!2s146-20%20107th%20Ave%2C%20Jamaica%2C%20NY%2011435!5e0!3m2!1sen!2sus!4v1647895024164!5m2!1sen!2sus"
                 loading="lazy"
                 referrerPolicy="no-referrer-when-downgrade"
               ></iframe>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-slate-800 p-10 md:p-14 rounded-3xl border border-slate-700 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden">
            {/* Top decorative line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F47A20] to-orange-900"></div>

            <h3 className="font-heading font-semibold text-3xl md:text-4xl mb-10 text-white tracking-widest uppercase">
              Request Estimate
            </h3>
            
            {formState === 'success' ? (
              <div className="bg-green-900/20 border border-green-900 p-10 rounded-xl text-center">
                <h4 className="text-green-500 font-bold text-2xl mb-4 font-heading uppercase tracking-wider">Request Sent!</h4>
                <p className="text-[#C8CED8] text-lg font-sans">We'll be in touch shortly to discuss your project.</p>
                <button onClick={() => setFormState('idle')} className="mt-8 text-sm font-bold uppercase tracking-widest text-white hover:text-[#F47A20] transition-colors">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#C8CED8] mb-3 ml-1">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0D1D2E] border border-slate-700 rounded-lg px-6 py-5 text-white placeholder-[#AEB4C0] focus:border-[#F47A20] focus:ring-1 focus:ring-[#F47A20] outline-none transition-all shadow-inner font-sans text-base" 
                    placeholder="Your Full Name" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#C8CED8] mb-3 ml-1">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full bg-[#0D1D2E] border border-slate-700 rounded-lg px-6 py-5 text-white placeholder-[#AEB4C0] focus:border-[#F47A20] focus:ring-1 focus:ring-[#F47A20] outline-none transition-all shadow-inner font-sans text-base" 
                    placeholder="(555) 000-0000" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#C8CED8] mb-3 ml-1">Service</label>
                  <select className="w-full bg-[#0D1D2E] border border-slate-700 rounded-lg px-6 py-5 text-white focus:border-[#F47A20] focus:ring-1 focus:ring-[#F47A20] outline-none transition-all shadow-inner font-sans text-base appearance-none cursor-pointer">
                    <option>General Renovation</option>
                    <option>Kitchen Remodel</option>
                    <option>Bathroom Remodel</option>
                    <option>Commercial Work</option>
                    <option>Masonry / Concrete</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#C8CED8] mb-3 ml-1">Details</label>
                  <textarea 
                    rows={4} 
                    className="w-full bg-[#0D1D2E] border border-slate-700 rounded-lg px-6 py-5 text-white placeholder-[#AEB4C0] focus:border-[#F47A20] focus:ring-1 focus:ring-[#F47A20] outline-none transition-all shadow-inner font-sans text-base resize-none" 
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-[#F47A20] hover:bg-orange-600 text-white font-heading font-bold py-6 rounded-lg uppercase tracking-[0.2em] text-lg transition-all shadow-lg hover:shadow-[#F47A20]/30 transform hover:-translate-y-1"
                >
                  {formState === 'submitting' ? 'Sending...' : 'Submit Request'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;