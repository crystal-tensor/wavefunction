
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Headphones, Zap, Disc, Triangle, Repeat, ArrowRightLeft, MousePointer2 } from 'lucide-react';

export type GateType = 'H' | 'X' | 'Y' | 'Z' | 'S' | 'T' | 'Rx' | 'Ry' | 'Rz' | 'SWAP' | 'CNOT' | 'TOFFOLI' | 'MEASURE';

interface PropProps {
  type: GateType;
  isDragging?: boolean;
}

const Prop: React.FC<PropProps> = ({ type, isDragging }) => {
  const getVisuals = () => {
    switch (type) {
      // Basic Single Qubit Gates
      case 'H':
        return { color: 'bg-blue-500', icon: <Triangle className="w-6 h-6 text-white rotate-180" />, label: 'Prism', std: 'H' };
      case 'X':
        return { color: 'bg-red-500', icon: <Disc className="w-6 h-6 text-white" />, label: 'Flipper', std: 'X' };
      case 'Y':
        return { color: 'bg-green-500', icon: <Disc className="w-6 h-6 text-white rotate-90" />, label: 'Spinner', std: 'Y' };
      case 'Z':
        return { color: 'bg-purple-500', icon: <Headphones className="w-6 h-6 text-white" />, label: 'Tuner', std: 'Z' };
      
      // Phase Gates
      case 'S':
        return { color: 'bg-purple-400', icon: <Repeat className="w-6 h-6 text-white" />, label: 'Quater', std: 'S' };
      case 'T':
        return { color: 'bg-purple-300', icon: <Repeat className="w-5 h-5 text-white" />, label: 'Eighth', std: 'T' };
      
      // Rotation Gates (simplified visuals)
      case 'Rx':
        return { color: 'bg-red-400', icon: <Disc className="w-5 h-5 text-white" />, label: 'Rot X', std: 'Rx' };
      case 'Ry':
        return { color: 'bg-green-400', icon: <Disc className="w-5 h-5 text-white" />, label: 'Rot Y', std: 'Ry' };
      case 'Rz':
        return { color: 'bg-purple-600', icon: <Headphones className="w-5 h-5 text-white" />, label: 'Rot Z', std: 'Rz' };

      // Multi Qubit Gates
      case 'SWAP':
        return { color: 'bg-orange-500', icon: <ArrowRightLeft className="w-6 h-6 text-white" />, label: 'Swap', std: 'SWAP' };
      case 'CNOT':
        return { color: 'bg-pink-500', icon: <Zap className="w-6 h-6 text-white" />, label: 'Tether', std: 'CX' };
      case 'TOFFOLI':
        return { color: 'bg-pink-700', icon: <Zap className="w-6 h-6 text-white" />, label: 'Tri-Link', std: 'CCX' };

      // Measurement
      case 'MEASURE':
        return { color: 'bg-slate-700', icon: <Camera className="w-6 h-6 text-white" />, label: 'Camera', std: 'M' };
      
      default:
        return { color: 'bg-gray-500', icon: null, label: '?', std: '?' };
    }
  };

  const { color, icon, label, std } = getVisuals();

  return (
    <motion.div
      className={`${color} w-16 h-16 rounded-xl shadow-lg flex flex-col items-center justify-center cursor-grab active:cursor-grabbing border-2 border-white/30 relative z-50`}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      style={{ opacity: isDragging ? 0.8 : 1 }}
    >
      {icon}
      <div className="flex flex-col items-center mt-1 leading-none">
        <span className="text-[14px] text-white font-black font-mono">{std}</span>
        <span className="text-[8px] text-white/80 font-bold uppercase tracking-wider scale-75">{label}</span>
      </div>
    </motion.div>
  );
};

export default Prop;
