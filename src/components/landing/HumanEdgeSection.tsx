import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Lightbulb, MessageCircle, Users2 } from 'lucide-react';

const skills = [
  {
    id: 'critical',
    icon: <BrainCircuit className="w-8 h-8 text-brand-magenta" />,
    title: "Critical Thinking",
    subtitle: "Question the Algorithm",
    desc: "In an AI-driven world, the ability to discern truth from hallucination is paramount. We train you to analyze quantum results with skepticism and rigor, challenging assumptions at every step."
  },
  {
    id: 'creativity',
    icon: <Lightbulb className="w-8 h-8 text-brand-teal" />,
    title: "Creativity",
    subtitle: "Quantum Artistry",
    desc: "True innovation comes from connecting unrelated fields. Use quantum randomness to generate art, music, and novel solutions that no classical logic (or AI) could conceive."
  },
  {
    id: 'communication',
    icon: <MessageCircle className="w-8 h-8 text-yellow-500" />,
    title: "Communication",
    subtitle: "Translate Math to Meaning",
    desc: "A brilliant solver is useless if they cannot explain the solution. Our curriculum emphasizes storytelling and clarity, turning you into a translator between machines and humans."
  },
  {
    id: 'collaboration',
    icon: <Users2 className="w-8 h-8 text-blue-500" />,
    title: "Collaboration",
    subtitle: "Entangle Minds",
    desc: "Quantum problems are too complex for lone wolves. Engage in pair programming, open-source contributions, and global hackathons. We build bridges, not silos."
  }
];

const HumanEdgeSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-teal font-bold uppercase tracking-widest text-sm mb-4 block">Beyond Computation</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-8 leading-tight">
              The <span className="text-brand-magenta italic">Human</span> Advantage
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed">
              AI can write code, but it cannot dream. We don't just teach you how to use quantum computers; 
              we cultivate the irreplaceably human qualities that will define the leaders of the next era.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-soft hover:shadow-card transition-all duration-300 group"
            >
              <div className="mb-6 p-4 bg-slate-50 rounded-full inline-block group-hover:bg-brand-light transition-colors duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-2 font-serif">{skill.title}</h3>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{skill.subtitle}</div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {skill.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Manifesto Quote */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <blockquote className="text-2xl font-serif italic text-slate-400 max-w-4xl mx-auto">
            "Technology is best when it brings people together."
          </blockquote>
          <div className="mt-4 text-sm font-bold text-brand-teal">— Matt Mullenweg</div>
        </motion.div>

      </div>
    </section>
  );
};

export default HumanEdgeSection;
