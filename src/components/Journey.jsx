import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Code, Brain, Hammer, Sparkles, Rocket, CheckCircle2 } from 'lucide-react';

const JOURNEY_STAGES = [
  {
    number: '01',
    title: 'Curiosity',
    stage: 'The Spark',
    desc: 'Started exploring technology and programming, wondering how software actually thinks and solves logic problems.',
    icon: Compass,
    highlight: 'Exploring computers & foundational concepts',
  },
  {
    number: '02',
    title: 'Python',
    stage: 'The Foundation',
    desc: 'Began learning Python fundamentals, data types, loops, object-oriented concepts, and programmatic problem solving.',
    icon: Code,
    highlight: 'Data structures & core Python logic',
  },
  {
    number: '03',
    title: 'Machine Learning',
    stage: 'Data & Modeling',
    desc: 'Started understanding datasets, algorithms, regression, classification, training procedures, and model predictions.',
    icon: Brain,
    highlight: 'Pandas, NumPy & Scikit-learn algorithms',
  },
  {
    number: '04',
    title: 'Building',
    stage: 'Hands-On Projects',
    desc: 'Started creating practical projects while learning — applying theoretical ML formulas into functioning software.',
    icon: Hammer,
    highlight: 'Predictive models & personal utilities',
  },
  {
    number: '05',
    title: 'Exploring AI',
    stage: 'Intelligent Systems',
    desc: 'Continuing to explore Artificial Intelligence, neural architectures, data pipelines, and modern intelligent applications.',
    icon: Sparkles,
    highlight: 'Deep concepts & emerging AI models',
  },
  {
    number: '06',
    title: "What's Next",
    stage: 'The Future Goal',
    desc: 'Keep learning, build better projects, master algorithms, and steadily grow into a skilled AI/ML professional.',
    icon: Rocket,
    highlight: 'Consistent learning & impactful solutions',
  },
];

export default function Journey() {
  const [activeStage, setActiveStage] = useState(3);

  return (
    <section
      id="journey"
      className="relative w-full bg-[#111111] text-white py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 sm:mb-28">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF2A2A]" />
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-300 uppercase">
              Growth Timeline
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white">
            My Journey
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed">
            From initial curiosity to continuous hands-on learning — tracing the key milestones of my journey in Artificial Intelligence and Machine Learning.
          </p>
        </div>

        {/* Timeline Content */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Central Connecting Line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 md:-translate-x-1/2 bg-neutral-800 border-l border-dashed border-[#FF2A2A]/40" />

          <div className="space-y-12 sm:space-y-16">
            {JOURNEY_STAGES.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              const isActive = activeStage === idx;
              const Icon = stage.icon;

              return (
                <div
                  key={stage.number}
                  className={`relative flex items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } gap-8 md:gap-12 pl-14 md:pl-0`}
                  onMouseEnter={() => setActiveStage(idx)}
                >
                  {/* Timeline Center Node */}
                  <div
                    className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 z-20 ${
                      isActive
                        ? 'bg-[#FF2A2A] text-white shadow-[0_0_20px_#FF2A2A] scale-110'
                        : 'bg-[#18181b] border-2 border-neutral-700 text-neutral-400'
                    }`}
                  >
                    <span className="text-xs font-mono font-bold">{stage.number}</span>
                  </div>

                  {/* Stage Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    whileHover={{ scale: 1.02 }}
                    className={`w-full md:w-1/2 p-6 sm:p-8 rounded-3xl transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#18181b] border-2 border-[#FF2A2A] shadow-[0_15px_40px_rgba(255,42,42,0.2)]'
                        : 'bg-[#141416] border border-white/10 hover:border-white/25'
                    }`}
                    onClick={() => setActiveStage(idx)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-xl ${isActive ? 'bg-[#FF2A2A]/20 text-[#FF2A2A]' : 'bg-white/5 text-neutral-400'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono text-[#FF2A2A] font-bold uppercase tracking-wider">
                          STAGE {stage.number} • {stage.stage}
                        </span>
                      </div>

                      {isActive && (
                        <span className="hidden sm:inline-block text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FF2A2A] text-white font-bold">
                          CURRENT
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
                      {stage.title}
                    </h3>

                    <p className="text-sm text-neutral-300 leading-relaxed mb-4 font-light">
                      {stage.desc}
                    </p>

                    <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-neutral-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF2A2A]" />
                      <span>{stage.highlight}</span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
