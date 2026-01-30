import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MagicCoin: React.FC = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<'0' | '1' | null>(null);

  const spinCoin = () => {
    setIsSpinning(true);
    setResult(null);
    
    // Spin for 2 seconds then stop
    setTimeout(() => {
      setIsSpinning(false);
      setResult(Math.random() > 0.5 ? '1' : '0');
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900/50 rounded-2xl border border-slate-700">
      <h3 className="text-2xl font-bold text-yellow-400 mb-4 font-comic">Chapter 1: 神奇的硬币</h3>
      <p className="text-slate-300 mb-8 text-center max-w-md">
        普通硬币要么是正面，要么是反面。但在量子世界里，旋转中的硬币同时是正面也是反面！这就是 <span className="text-pink-400 font-bold">叠加态</span>。
      </p>

      <div className="relative w-40 h-40 mb-8 perspective-1000">
        <motion.div
          className="w-full h-full rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 flex items-center justify-center text-4xl font-bold text-yellow-900 shadow-xl border-4 border-yellow-200"
          animate={{
            rotateY: isSpinning ? 1080 : 0,
            scale: isSpinning ? 1.1 : 1,
          }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            type: "tween" // Ensure deterministic spinning duration
          }}
        >
          {isSpinning ? "?" : result === null ? "Q" : result}
        </motion.div>
        
        {/* Quantum Shadow/Glow */}
        {isSpinning && (
          <motion.div 
            className="absolute inset-0 rounded-full bg-blue-400 opacity-30 blur-xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
          />
        )}
      </div>

      <div className="flex space-x-4 items-center">
        <div className="text-center">
          <div className="text-sm text-slate-400 mb-1">经典比特</div>
          <div className="w-12 h-12 rounded bg-slate-700 flex items-center justify-center font-mono">
            {result ?? "-"}
          </div>
        </div>
        
        <button
          onClick={spinCoin}
          disabled={isSpinning}
          className="bg-pink-500 hover:bg-pink-400 disabled:bg-slate-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition active:scale-95"
        >
          {isSpinning ? "观测中..." : "旋转硬币 (Measurement)"}
        </button>

        <div className="text-center">
          <div className="text-sm text-slate-400 mb-1">量子比特</div>
          <div className="w-12 h-12 rounded bg-indigo-900/50 border border-indigo-500 flex items-center justify-center font-mono text-indigo-300">
            {isSpinning ? "|+⟩" : result === '0' ? "|0⟩" : result === '1' ? "|1⟩" : "|ψ⟩"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagicCoin;
