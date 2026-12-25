import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Hammer, TrendingUp, Compass, CheckCircle2 } from 'lucide-react';

const PILLARS = [
  {
    title: 'Learn',
    subtitle: 'Daily Knowledge Absorption',
    icon: BookOpen,
    color: 'text-blue-400',
    items: [
      'Exploring new technologies & architectures',
      'Practicing programming algorithms daily',
      'Understanding foundational AI research & math',
    ],
  },
  {
    title: 'Build',
    subtitle: 'Hands-on Experimentation',
    icon: Hammer,
    color: 'text-[#FF2A2A]',
    items: [
      'College coursework & group projects',
      'Machine learning model experiments',
      'Personal utilities to solve practical problems',
    ],
  },
  {
    title: 'Grow',
    subtitle: 'Character & Habit Building',
    icon: TrendingUp,
    color: 'text-emerald-400',
    items: [
      'Improving algorithmic problem-solving',
      'Learning constructively from debugging mistakes',
      'Developing daily programming consistency',
    ],
  },
  {
    title: 'Dream',
    subtitle: 'Future Aspiration',
    icon: Compass,
    color: 'text-amber-400',
    items: [
      'Become deeply skilled in applied AI/ML',
      'Build useful, ethical software that helps people',
      'Create technology with meaningful real-world impact',
    ],
  },
];

export default function BeyondCode() {
  return (
    <section
      id="beyond-code"
      className="relative w-full bg-[#111111] text-white py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF2A2A]" />
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-300 uppercase">
              Student Perspective
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white">
            Beyond Code
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed font-light">
            My daily life as a college student and learner revolves around four simple principles: absorbing knowledge, building experiments, cultivating steady habits, and working toward an AI/ML future.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="p-7 rounded-3xl bg-[#161618] border border-white/10 hover:border-[#FF2A2A]/40 shadow-xl flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                    <Icon className={`w-6 h-6 ${pillar.color}`} />
                  </div>

                  <h3 className="text-2xl font-display font-black text-white mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-6">
                    {pillar.subtitle}
                  </p>

                  <ul className="space-y-3 text-sm text-neutral-300 font-light">
                    {pillar.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#FF2A2A] mt-0.5 flex-shrink-0" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
