import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { value: "15+", label: "Years Experience" },
    { value: "500+", label: "Projects Completed" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "24/7", label: "Support Available" }
  ];

  return (
    <section className="bg-orange-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-orange-500/30">
          {stats.map((stat, index) => (
            <div key={index} className="text-center px-4">
              <div className="font-heading font-bold text-5xl md:text-6xl text-white mb-2 tracking-tighter">
                {stat.value}
              </div>
              <div className="text-orange-100 font-bold uppercase tracking-widest text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;