import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote, MessageSquare } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-slate-50 overflow-hidden relative">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-bold uppercase tracking-[0.2em] text-sm">Testimonials</span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-900 mt-2 mb-4">CLIENT ENDORSEMENTS</h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full"></div>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto mt-6">
            Real feedback from our satisfied clients in Queens and NYC.
          </p>
        </div>

        <div className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory scrollbar-hide">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className="min-w-[300px] md:min-w-[400px] bg-white p-10 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-slate-100 snap-center flex flex-col relative group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="absolute top-6 right-6 text-slate-100 group-hover:text-orange-50 transition-colors duration-300">
                <Quote className="w-12 h-12 fill-current" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              
              <p className="text-slate-700 text-lg leading-relaxed mb-8 flex-grow font-medium">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6 mt-auto">
                <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl shadow-lg ring-2 ring-orange-500/20">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 font-heading text-lg leading-none mb-1">{review.author}</h4>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-orange-600 uppercase tracking-wider">
                    <MessageSquare className="w-3 h-3" /> Verified Customer
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;