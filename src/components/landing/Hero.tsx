import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Copy, Terminal } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-white border-b border-slate-100 overflow-hidden">
      <div className="container mx-auto px-6 py-20 lg:py-32">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Content */}
          <div className="lg:w-1/2">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl lg:text-7xl font-serif font-bold text-brand-dark mb-8 leading-tight"
            >
              Quantum machine learning, <span className="text-brand-teal">made simple.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg font-light"
            >
              WaveFunction is a cross-platform Python library for differentiable programming of quantum computers. Train a quantum computer the same way as a neural network.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/pro" className="px-8 py-4 bg-brand-magenta hover:bg-pink-700 text-white font-bold rounded shadow-lg shadow-pink-200 transition-all flex items-center">
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/kids" className="px-8 py-4 bg-white text-brand-dark border border-slate-200 hover:border-brand-teal hover:text-brand-teal font-medium rounded transition-colors">
                Interactive Demos
              </Link>
            </motion.div>

            <div className="mt-12 flex items-center text-sm text-slate-500 font-mono bg-slate-50 inline-block px-4 py-2 rounded border border-slate-200">
              <span className="text-brand-teal mr-2">$</span> pip install wavefunction
              <button className="ml-4 hover:text-brand-dark" title="Copy to clipboard">
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Content: Code Block */}
          <div className="lg:w-1/2 w-full">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              {/* Abstract Decor */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-teal/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-magenta/10 rounded-full blur-3xl"></div>

              {/* Code Window */}
              <div className="relative bg-white rounded-xl shadow-card border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="text-xs text-slate-400 font-mono">quantum_neural_net.py</div>
                </div>
                <div className="p-6 overflow-x-auto">
                  <pre className="font-mono text-sm leading-relaxed text-slate-800">
                    <code>
<span className="text-purple-600">import</span> wavefunction <span className="text-purple-600">as</span> wf<br/>
<span className="text-purple-600">from</span> wavefunction <span className="text-purple-600">import</span> numpy <span className="text-purple-600">as</span> np<br/>
<br/>
<span className="text-slate-500"># 1. Define a quantum device</span><br/>
dev = wf.device(<span className="text-blue-600">'default.qubit'</span>, wires=2)<br/>
<br/>
<span className="text-slate-500"># 2. Create a quantum node</span><br/>
<span className="text-yellow-600">@wf.qnode</span>(dev)<br/>
<span className="text-purple-600">def</span> <span className="text-blue-600">circuit</span>(params):<br/>
    wf.RX(params[0], wires=0)<br/>
    wf.RY(params[1], wires=1)<br/>
    wf.CNOT(wires=[0, 1])<br/>
    <span className="text-purple-600">return</span> wf.expval(wf.PauliZ(0))<br/>
<br/>
<span className="text-slate-500"># 3. Optimize!</span><br/>
<span className="text-blue-600">print</span>(circuit([0.54, 0.12]))
                    </code>
                  </pre>
                </div>
                {/* Run Button Overlay */}
                <div className="absolute bottom-6 right-6">
                  <button className="flex items-center space-x-2 bg-brand-dark text-white px-4 py-2 rounded-full shadow-lg hover:bg-black transition-transform hover:scale-105 active:scale-95">
                    <Terminal className="w-4 h-4" />
                    <span className="text-sm font-bold">Run Code</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
