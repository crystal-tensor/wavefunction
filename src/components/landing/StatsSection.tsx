import React from 'react';
import { motion } from 'framer-motion';

const StatsSection: React.FC = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-space-900/50 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
             { label: "Qubits Online", value: "1,024+" },
             { label: "Daily Jobs", value: "50k" },
             { label: "Research Papers", value: "200+" },
             { label: "Partner Labs", value: "15" }
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-display">{stat.value}</div>
              <div className="text-sm text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
