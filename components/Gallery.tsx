import React from 'react';
import { Eye } from 'lucide-react';

const PROJECTS = [
  { 
    id: 'p1', 
    src: "https://lh3.googleusercontent.com/p/AF1QipPCNDYqXz6oJEK1ReGtXofi3GljvLU2mg_Q50Ab=s1024", 
    cat: "Kitchen", 
    title: "Modern Cabinet Installation",
    size: "large"
  },
  { 
    id: 'p2', 
    src: "https://lh3.googleusercontent.com/p/AF1QipPmYBpjodKIC6GCslSoJjr9WVKJnxhNU-vvaEAL=s1024", 
    cat: "Bathroom", 
    title: "Premium Tiling",
    size: "small"
  },
  { 
    id: 'p3', 
    src: "https://lh3.googleusercontent.com/p/AF1QipNMa-NA7BpazHHPpYmzx7uYZGeT4wX7rZ9Imf9g=s1024", 
    cat: "Exterior", 
    title: "Steps & Masonry",
    size: "small"
  },
  { 
    id: 'p4', 
    src: "https://lh3.googleusercontent.com/p/AF1QipML4lERa671orNqG7sFTaA58zPzlDXbxFRFHdvS=s1024", 
    cat: "Commercial", 
    title: "Retail Fit-Out",
    size: "large"
  },
  { 
    id: 'p5', 
    src: "https://lh3.googleusercontent.com/p/AF1QipPfFYFmnzaytE1e0V3X4dlMF_OgKwkkanYkVnXQ=s1024", 
    cat: "Bathroom", 
    title: "Custom Shower",
    size: "small"
  },
  { 
    id: 'p6', 
    src: "https://lh3.googleusercontent.com/p/AF1QipMe2Z2QWOP9t2yEtFUtNDFotYz5Ch3r0b8JpMMQ=s1024", 
    cat: "Renovation", 
    title: "Tile Craftsmanship",
    size: "small"
  },
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-orange-600 font-bold uppercase tracking-[0.2em] text-sm">Portfolio</span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-900 mt-2">FEATURED PROJECTS</h2>
          </div>
          <a href="#contact" className="hidden md:inline-block px-8 py-3 border-2 border-slate-900 text-slate-900 font-bold uppercase tracking-wider hover:bg-slate-900 hover:text-white transition-all">
            Start Your Project
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {PROJECTS.map((project, idx) => (
            <div 
              key={project.id} 
              className={`group relative rounded-lg overflow-hidden shadow-md cursor-pointer ${project.size === 'large' ? 'md:col-span-2' : 'md:col-span-1'}`}
            >
              <img
                src={project.src}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-2 block">{project.cat}</span>
                  <h3 className="text-white font-heading font-bold text-2xl mb-4">{project.title}</h3>
                  <div className="inline-flex items-center gap-2 text-white border border-white/30 px-4 py-2 rounded-full backdrop-blur-sm hover:bg-white hover:text-slate-900 transition-colors">
                    <Eye className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase">View Detail</span>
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

export default Gallery;