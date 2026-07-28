import React, { useState } from 'react';
import { FAQS } from '../constants';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('f1');

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-bold uppercase tracking-[0.2em] text-sm">Expert Answers</span>
          <h2 className="font-heading font-bold text-4xl text-slate-900 mt-2">COMMON QUESTIONS</h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="space-y-4">
          {FAQS.map((item) => (
            <div 
              key={item.id} 
              className={`border rounded-lg overflow-hidden transition-all duration-300 ${openId === item.id ? 'border-orange-200 shadow-lg' : 'border-slate-200 hover:border-slate-300'}`}
            >
              <button
                onClick={() => toggle(item.id)}
                className={`w-full flex items-center justify-between p-6 text-left focus:outline-none transition-colors duration-300 ${openId === item.id ? 'bg-orange-50/30' : 'bg-white hover:bg-slate-50'}`}
              >
                <div className="flex items-center gap-4">
                  <HelpCircle className={`w-5 h-5 flex-shrink-0 ${openId === item.id ? 'text-orange-600' : 'text-slate-400'}`} />
                  <span className={`font-heading font-bold text-lg ${openId === item.id ? 'text-slate-900' : 'text-slate-700'}`}>
                    {item.question}
                  </span>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${openId === item.id ? 'rotate-180 text-orange-600' : ''}`} 
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openId === item.id ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 pl-[3.75rem] text-slate-600 leading-relaxed bg-orange-50/30">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;