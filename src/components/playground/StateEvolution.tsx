import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import * as Quantum from '../../lib/quantum';

interface StateEvolutionProps {
  history: Quantum.QuantumState[];
  currentStep: number;
  numQubits: number;
}

const StateEvolution: React.FC<StateEvolutionProps> = ({ history, currentStep, numQubits }) => {
  // Get active state
  const activeState = history[currentStep] || [];
  
  // Calculate max number of states to show (limit to 16 for performance/space, i.e., 4 qubits)
  const maxStates = Math.min(activeState.length, 16);
  
  // Find initial state (first step in history)
  const initialState = history[0] || [];

  // Generate basis state labels
  const getBasisLabel = (i: number, n: number) => {
    return '|' + i.toString(2).padStart(n, '0') + '⟩';
  };

  return (
    <div className="w-full bg-slate-900/80 rounded-xl p-4 border border-slate-800 backdrop-blur-sm mt-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-300 flex items-center">
          <span className="w-2 h-2 rounded-full bg-purple-500 mr-2"></span>
          Hilbert Space Evolution
        </h3>
        <span className="text-[10px] font-mono text-slate-500">
           Step {currentStep}: {activeState.length} Basis States
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-48">
        {/* Left: Probability Distribution */}
        <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800/50 relative overflow-hidden flex flex-col">
           <span className="text-[10px] text-slate-500 mb-2 uppercase tracking-wider font-semibold">Probability |ψ|² (Change)</span>
           <div className="flex-1 flex items-end justify-around space-x-1">
              {Array.from({ length: maxStates }).map((_, i) => {
                 const c = activeState[i] || { re: 0, im: 0 };
                 const prob = c.re * c.re + c.im * c.im;
                 const height = Math.min(100, Math.max(2, prob * 100)); // Min 2px for visibility
                 
                 // Initial probability
                 const cInit = initialState[i] || { re: 0, im: 0 };
                 const probInit = cInit.re * cInit.re + cInit.im * cInit.im;
                 const heightInit = Math.min(100, Math.max(2, probInit * 100));

                 return (
                   <div key={i} className="flex flex-col items-center flex-1 group relative h-full justify-end">
                      <div className="relative w-full flex justify-center h-full items-end">
                        {/* Ghost bar for initial state (Background/Comparison) */}
                        {Math.abs(prob - probInit) > 0.01 && (
                            <div 
                                className="absolute bottom-0 w-full max-w-[28px] bg-white/5 rounded-t-sm pointer-events-none border-x border-t border-white/10 border-b-0 z-0"
                                style={{ height: `${heightInit}%` }}
                            />
                        )}
                        
                        {/* Current State Bar */}
                        <motion.div 
                          className="w-full max-w-[16px] bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm opacity-90 group-hover:opacity-100 transition-opacity relative z-10"
                          initial={false}
                          animate={{ height: `${height}%` }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        />
                        
                        {/* Always show value if > 0 */}
                        <div className={`absolute bottom-full mb-1 text-[10px] bg-slate-800 text-white px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap z-20 ${prob > 0.01 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity shadow-xl border border-slate-700 flex items-center gap-1`}>
                           <span className="font-mono">{(prob * 100).toFixed(1)}%</span>
                           {/* Show delta if changed */}
                           {Math.abs(prob - probInit) > 0.01 && (
                               <span className={`font-bold ${prob > probInit ? 'text-green-400' : 'text-red-400'}`}>
                                   {prob > probInit ? '↑' : '↓'}
                               </span>
                           )}
                        </div>
                      </div>
                      <span className="text-[8px] font-mono text-slate-500 mt-1">{getBasisLabel(i, numQubits)}</span>
                   </div>
                 );
              })}
           </div>
        </div>

        {/* Right: Phasor Diagram (Amplitude & Phase) */}
        <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800/50 relative overflow-hidden flex flex-col">
           <span className="text-[10px] text-slate-500 mb-2 uppercase tracking-wider font-semibold">Amplitude & Phase (Arg φ)</span>
           <div className="flex-1 grid grid-cols-4 gap-2 overflow-y-auto custom-scrollbar content-start">
              {Array.from({ length: maxStates }).map((_, i) => {
                 const c = activeState[i] || { re: 0, im: 0 };
                 const magnitude = Math.sqrt(c.re * c.re + c.im * c.im);
                 // Calculate phase angle in degrees
                 const phase = Math.atan2(c.im, c.re) * (180 / Math.PI);
                 
                 return (
                   <div key={i} className="flex flex-col items-center p-1 rounded hover:bg-slate-800/30 transition-colors">
                      <div className="w-10 h-10 rounded-full border border-slate-700 bg-slate-900 relative flex items-center justify-center">
                         {/* Magnitude Circle (filled based on mag) */}
                         <motion.div 
                           className="absolute rounded-full bg-purple-500/20"
                           animate={{ width: `${magnitude * 100}%`, height: `${magnitude * 100}%` }}
                         />
                         
                         {/* Phase Arrow */}
                         <motion.div 
                            className="w-1/2 h-0.5 bg-purple-400 origin-left absolute left-1/2 top-1/2"
                            animate={{ rotate: -phase }} // Negative because SVG Y is down, usually math Y is up. Actually CSS rotate is clockwise. Math angle is CCW. So -phase.
                            style={{ width: '45%' }}
                         />
                         <div className="w-1 h-1 bg-white rounded-full z-10"></div>
                      </div>
                      <span className="text-[8px] font-mono text-slate-500 mt-1">{getBasisLabel(i, numQubits)}</span>
                   </div>
                 );
              })}
           </div>
        </div>
      </div>
      
      {/* Wave function equation representation */}
      <div className="mt-3 px-3 py-2 bg-slate-950/30 rounded border border-slate-800/50 overflow-x-auto">
         <div className="flex items-center space-x-2 whitespace-nowrap">
            <span className="font-serif italic text-slate-400">|ψ⟩ = </span>
            {Array.from({ length: maxStates }).map((_, i) => {
                 const c = activeState[i] || { re: 0, im: 0 };
                 const magnitude = Math.sqrt(c.re * c.re + c.im * c.im);
                 if (magnitude < 0.001) return null; // Skip near-zero amplitudes
                 
                 const sign = c.re >= 0 ? (i === 0 ? '' : '+') : '-';
                 const absRe = Math.abs(c.re);
                 const imSign = c.im >= 0 ? '+' : '-';
                 const absIm = Math.abs(c.im);
                 
                 // Format complex number nicely
                 let valStr = '';
                 if (absIm < 0.001) valStr = `${Math.round(c.re * 100)/100}`;
                 else if (absRe < 0.001) valStr = `${Math.round(c.im * 100)/100}i`;
                 else valStr = `(${Math.round(c.re*100)/100}${imSign}${Math.round(c.im*100)/100}i)`;

                 return (
                    <motion.span 
                      key={i} 
                      className="font-mono text-xs text-blue-300"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                       {i > 0 && <span className="text-slate-600 mx-1">+</span>}
                       <span className="text-purple-300">{valStr}</span>
                       <span className="text-slate-500 ml-0.5">{getBasisLabel(i, numQubits)}</span>
                    </motion.span>
                 );
            })}
         </div>
      </div>
    </div>
  );
};

export default StateEvolution;
