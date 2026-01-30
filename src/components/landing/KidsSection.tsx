import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const KidsSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-12 border-b border-slate-100 pb-6">
           <div>
              <span className="text-brand-magenta font-bold uppercase tracking-wider text-sm mb-2 block">For Junior Explorers</span>
              <h2 className="text-3xl font-serif font-bold text-brand-dark">Interactive Learning</h2>
           </div>
           <Link to="/kids" className="hidden md:flex items-center text-brand-magenta font-medium hover:text-pink-700 transition-colors">
             View All Adventures <ArrowRight className="ml-2 w-4 h-4" />
           </Link>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: "Schrödinger's Cat", 
              desc: "Is the cat alive or dead? Explore superposition.",
              img: "/images/琪琪和薛定谔的猫.png",
              tag: "Superposition",
              link: "/kids"
            },
            { 
              title: "Alice in QuantumLand", 
              desc: "Follow Alice into the world of wave functions.",
              img: "/images/海马Alice.png",
              tag: "Wave Functions",
              link: "/kids"
            },
            { 
              title: "Bob's Entanglement", 
              desc: "Spooky action at a distance explained.",
              img: "/images/豹子Bob.png",
              tag: "Entanglement",
              link: "/kids"
            }
          ].map((item, index) => (
            <Link key={index} to={item.link} className="group block bg-white rounded-xl overflow-hidden border border-slate-100 shadow-soft hover:shadow-card transition-all duration-300 transform hover:-translate-y-1">
              <div className="h-56 bg-brand-light flex items-center justify-center p-8 relative overflow-hidden">
                <img src={item.img} alt={item.title} className="h-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <span className="inline-block px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded mb-3">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold text-brand-dark mb-2 font-serif group-hover:text-brand-teal transition-colors">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KidsSection;
