
import React from 'react';
import { motion } from 'framer-motion';

interface QubieProps {
  probabilityOne: number; // 0 to 1
  phase?: number; // 0 to 2PI
  isEntangled?: boolean;
}

const Qubie: React.FC<QubieProps> = ({ probabilityOne, isEntangled }) => {
  // Interpolate color from Blue (0) to Orange (1)
  // Blue: #3b82f6 (Tailwind blue-500)
  // Orange: #f97316 (Tailwind orange-500)
  
  // Actually, let's use CSS variables or classes if possible, but for interpolation we might need inline styles or Framer Motion variants.
  
  const isSuperposition = probabilityOne > 0.01 && probabilityOne < 0.99;
  
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      {/* Halo/Aura for Superposition */}
      {isSuperposition && (
        <motion.div
          className="absolute inset-0 rounded-full bg-yellow-400 opacity-50 blur-md"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      )}
      
      {/* Main Body */}
      <motion.div
        className="w-12 h-12 rounded-full shadow-lg relative overflow-hidden border-2 border-white/20"
        animate={{
          backgroundColor: probabilityOne > 0.5 ? '#f97316' : '#3b82f6', // Simple switch for now, or use mix
          // Ideally we mix colors: `mix-blend-mode` or calculated hex
        }}
        style={{
          // Custom interpolation could go here
          background: `linear-gradient(135deg, ${probabilityOne > 0.5 ? '#fb923c' : '#60a5fa'}, ${probabilityOne > 0.5 ? '#ea580c' : '#2563eb'})`
        }}
      >
        {/* Eyes */}
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-white rounded-full">
           <motion.div 
             className="w-1 h-1 bg-black rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
             animate={{ x: isSuperposition ? [0, 1, -1, 0] : 0 }}
             transition={{ repeat: Infinity, duration: 0.2, repeatDelay: 2 }}
           />
        </div>
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-white rounded-full">
            <motion.div 
             className="w-1 h-1 bg-black rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
             animate={{ x: isSuperposition ? [0, 1, -1, 0] : 0 }}
             transition={{ repeat: Infinity, duration: 0.2, repeatDelay: 2 }}
           />
        </div>

        {/* Mouth */}
        <motion.div
          className="absolute bottom-1/4 left-1/2 w-4 h-2 border-b-2 border-white rounded-full transform -translate-x-1/2"
          animate={{ 
            scaleY: probabilityOne > 0.8 ? 1.5 : 1, // Excited mouth
            rotate: isSuperposition ? [0, 5, -5, 0] : 0 
          }}
        />
      </motion.div>
      
      {/* Entanglement Line Connector placeholder */}
      {isEntangled && (
        <div className="absolute top-1/2 -right-4 w-8 h-1 bg-pink-500/50 animate-pulse" />
      )}
    </div>
  );
};

export default Qubie;
