import React from 'react';
import { Link } from 'react-router-dom';
import { Atom, Cpu, Globe, Zap, Box, CheckCircle2 } from 'lucide-react';

const platforms = [
  { name: 'IBM Quantum', icon: <Atom className="w-6 h-6 text-blue-500" /> },
  { name: 'Quafu (夸父)', icon: <Globe className="w-6 h-6 text-yellow-500" /> },
  { name: 'Origin Quantum', icon: <Cpu className="w-6 h-6 text-red-500" /> },
  { name: 'Google Quantum AI', icon: <Box className="w-6 h-6 text-green-500" /> },
  { name: 'NVIDIA cuQuantum', icon: <Zap className="w-6 h-6 text-emerald-500" /> },
  { name: 'SpinQ', icon: <Atom className="w-6 h-6 text-purple-500" /> }
];

const ProSection: React.FC = () => {
  return (
    <section className="py-24 bg-brand-light">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-serif font-bold text-brand-dark mb-6">Master the Quantum Stack</h2>
          <p className="text-lg text-slate-600 font-light leading-relaxed">
            From theory to real hardware execution. Our curriculum is integrated with the world's leading cloud platforms.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Content */}
          <div>
             <h3 className="text-2xl font-bold text-brand-dark mb-6">Professional Curriculum</h3>
             <ul className="space-y-4 mb-8">
               {["Qiskit & Cirq Mastery", "VQE & QAOA Algorithms", "Pulse Level Control", "Hybrid Computing"].map((item, i) => (
                 <li key={i} className="flex items-center text-slate-700">
                   <div className="w-6 h-6 rounded-full bg-brand-teal/10 flex items-center justify-center mr-3">
                      <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                   </div>
                   {item}
                 </li>
               ))}
             </ul>
             <Link to="/pro" className="inline-block px-6 py-3 bg-brand-dark text-white font-medium rounded hover:bg-slate-800 transition-colors shadow-soft">
               View Full Syllabus
             </Link>
          </div>

          {/* Right: Platform Cards */}
          <div className="grid grid-cols-2 gap-4">
            {platforms.map((p, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-soft border border-slate-100 flex flex-col items-center justify-center text-center hover:shadow-card transition-shadow duration-300">
                <div className="mb-3 p-3 bg-slate-50 rounded-full">
                  {p.icon}
                </div>
                <span className="font-medium text-slate-800 text-sm">{p.name}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProSection;
