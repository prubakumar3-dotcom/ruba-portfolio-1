import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  BrainCircuit,
  Cpu,
  BarChart3,
  Table,
  Binary,
  Layers,
  Globe,
  GitBranch,
  Sparkles,
} from 'lucide-react';

const LEARNING_ITEMS = [
  {
    name: 'Python',
    icon: Code,
    desc: 'Core language for algorithmic thinking, script automation, and machine learning foundation.',
    status: 'Building',
    color: 'bg-emerald-500',
    indicatorLevel: 4,
  },
  {
    name: 'Machine Learning',
    icon: BrainCircuit,
    desc: 'Studying regression, classification, decision trees, model evaluation metrics, and overfitting.',
    status: 'Learning',
    color: 'bg-[#FF2A2A]',
    indicatorLevel: 3,
  },
  {
    name: 'Artificial Intelligence',
    icon: Cpu,
    desc: 'Exploring intelligent agents, neural representations, heuristic search, and modern AI paradigms.',
    status: 'Exploring',
    color: 'bg-amber-500',
    indicatorLevel: 2,
  },
  {
    name: 'Data Analysis',
    icon: BarChart3,
    desc: 'Discovering patterns, correlations, distributions, and cleaning raw datasets for ML pipelines.',
    status: 'Practicing',
    color: 'bg-blue-500',
    indicatorLevel: 3,
  },
  {
    name: 'Pandas',
    icon: Table,
    desc: 'DataFrame manipulation, missing data imputation, grouping, filtering, and feature extraction.',
    status: 'Practicing',
    color: 'bg-indigo-500',
    indicatorLevel: 3,
  },
  {
    name: 'NumPy',
    icon: Binary,
    desc: 'Multi-dimensional arrays, vectorized computations, linear algebra, and mathematical operations.',
    status: 'Practicing',
    color: 'bg-cyan-500',
    indicatorLevel: 3,
  },
  {
    name: 'Scikit-learn',
    icon: Layers,
    desc: 'Training baseline estimators, splitting train/test splits, cross-validation, and performance scoring.',
    status: 'Learning',
    color: 'bg-[#FF2A2A]',
    indicatorLevel: 3,
  },
  {
    name: 'Web Development',
    icon: Globe,
    desc: 'Building responsive web interfaces with HTML, CSS, JavaScript, and lightweight Python backends.',
    status: 'Building',
    color: 'bg-purple-500',
    indicatorLevel: 4,
  },
  {
    name: 'Git & GitHub',
    icon: GitBranch,
    desc: 'Version control, commit branching, tracking project changes, and sharing code repositories.',
    status: 'Practicing',
    color: 'bg-neutral-800',
    indicatorLevel: 3,
  },
];

export default function Learning() {
  return (
    <section
      id="learning"
      className="relative w-full bg-white text-neutral-900 py-24 sm:py-32 bg-grid-light overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 shadow-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF2A2A]" />
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-700 uppercase">
              Curriculum & Practice
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-neutral-950">
            Currently Learning
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
            Technologies and core subjects I am actively exploring, practicing, and building projects with on my path into AI and Machine Learning.
          </p>
        </div>

        {/* 9 Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {LEARNING_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="group relative bg-white rounded-3xl p-7 border-2 border-neutral-200 hover:border-neutral-400 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Icon + Status Pill */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-100 group-hover:bg-[#FF2A2A] text-neutral-900 group-hover:text-white flex items-center justify-center transition-colors duration-300 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Authentic Status Badge */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-neutral-100 text-neutral-800 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                      <span className={`w-2 h-2 rounded-full ${item.color} animate-pulse`} />
                      {item.status}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-neutral-950 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Stepped Progress Indicator (No fake percentage bars) */}
                <div className="mt-8 pt-4 border-t border-neutral-100">
                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 uppercase mb-2">
                    <span>STAGE: {item.status}</span>
                    <span className="text-neutral-700 font-semibold">{item.indicatorLevel} / 4 BARS</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 h-2">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`rounded-full transition-colors duration-500 ${
                          step <= item.indicatorLevel
                            ? 'bg-[#FF2A2A]'
                            : 'bg-neutral-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
