import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CatBox: React.FC = () => {
  const [state, setState] = useState<'closed' | 'alive' | 'dead'>('closed');

  const measure = () => {
    setState(Math.random() > 0.5 ? 'alive' : 'dead');
  };

  const reset = () => {
    setState('closed');
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900/50 rounded-2xl border border-slate-700 mt-8">
      <h3 className="text-2xl font-bold text-pink-400 mb-4 font-comic">Chapter 2: 盒子里的猫</h3>
      <p className="text-slate-300 mb-8 text-center max-w-md">
        在打开盒子之前，猫既是活的也是死的。这种状态叫做 <span className="text-yellow-400 font-bold">叠加态</span>。
        <br/><span className="font-mono text-xs bg-slate-800 px-2 py-1 rounded mt-2 inline-block text-emerald-400">|ψ⟩ = α|Alive⟩ + β|Dead⟩</span>
      </p>

      <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {state === 'closed' ? (
            <motion.div
              key="box"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="w-48 h-48 bg-gradient-to-b from-slate-700 to-slate-800 rounded-xl border-4 border-slate-600 shadow-2xl flex items-center justify-center relative overflow-hidden cursor-pointer"
              onClick={measure}
              whileHover={{ scale: 1.05 }}
            >
               <div className="absolute inset-0 bg-purple-500/20 animate-pulse"></div>
               <span className="text-6xl text-white/50 font-bold">?</span>
            </motion.div>
          ) : (
            <motion.div
              key="cat"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="text-center"
            >
              <img 
                src="/images/琪琪和薛定谔的猫.png" 
                alt="Quantum Cat" 
                className={`w-48 h-48 object-contain drop-shadow-2xl transition-all duration-1000 ${state === 'dead' ? 'grayscale opacity-50 blur-[1px]' : ''}`}
              />
              <div className={`mt-4 text-2xl font-bold ${state === 'alive' ? 'text-green-400' : 'text-slate-500'}`}>
                {state === 'alive' ? "It's Alive! 😺" : "It's Dead... 💀"}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex space-x-4">
        {state === 'closed' ? (
          <button
            onClick={measure}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition active:scale-95 flex items-center"
          >
            <span className="mr-2">👁️</span> 打开盒子 (Measure)
          </button>
        ) : (
          <button
            onClick={reset}
            className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition active:scale-95 flex items-center"
          >
            <span className="mr-2">🔄</span> 重置实验 (Reset)
          </button>
        )}
      </div>
    </div>
  );
};

export default CatBox;
