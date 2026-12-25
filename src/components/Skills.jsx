import React from 'react';
import { motion } from 'framer-motion';
import { Code, Brain, Database, Wrench, Check } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    title: 'Programming',
    icon: Code,
    desc: 'Core languages utilized for software logic, scripting, and web interfaces.',
    skills: [
      { name: 'Python', role: 'Primary Language • Data & Algorithms' },
      { name: 'JavaScript', role: 'Interactive Web Logic' },
      { name: 'HTML', role: 'Semantic Document Structure' },
      { name: 'CSS', role: 'Responsive Styling & Layouts' },
    ],
  },
  {
    title: 'AI / ML',
    icon: Brain,
    desc: 'Machine learning fundamentals, model building, and algorithmic evaluation.',
    skills: [
      { name: 'Machine Learning', role: 'Supervised & Unsupervised Concepts' },
      { name: 'Artificial Intelligence', role: 'Intelligent Agents & Problem Solving' },
      { name: 'Scikit-learn', role: 'Model Training & Evaluation' },
      { name: 'Model Training', role: 'Fit, Predict & Hyperparameter Exploration' },
      { name: 'Data Processing', role: 'Cleaning & Feature Transformations' },
    ],
  },
  {
    title: 'Data',
    icon: Database,
    desc: 'Manipulating, inspecting, and calculating metrics across structured datasets.',
    skills: [
      { name: 'Pandas', role: 'DataFrames, Filtering & Grouping' },
      { name: 'NumPy', role: 'Array Computation & Linear Algebra' },
      { name: 'Data Analysis', role: 'Trend Identification & Distributions' },
    ],
  },
  {
    title: 'Tools',
    icon: Wrench,
    desc: 'Development environment, version control, and workflow utilities.',
    skills: [
      { name: 'Git', role: 'Local Version Control & Branching' },
      { name: 'GitHub', role: 'Repository Hosting & Collaboration' },
      { name: 'VS Code', role: 'Primary Code Editor & Debugger' },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full bg-[#0E0E10] text-white py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF2A2A]" />
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-300 uppercase">
              Competencies & Software
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white">
            My Toolkit
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed">
            The programming languages, frameworks, mathematical libraries, and daily developer tools I use in my learning and project work.
          </p>
        </div>

        {/* 4 Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-7 sm:p-9 rounded-3xl bg-[#141416] border border-white/10 hover:border-white/20 shadow-xl flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FF2A2A]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-bold text-white">
                        {cat.title}
                      </h3>
                      <span className="text-xs font-mono text-neutral-400">
                        {cat.skills.length} Technical Skills
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-neutral-400 leading-relaxed mb-6 font-light">
                    {cat.desc}
                  </p>

                  {/* Skills List (No fake percentages) */}
                  <div className="space-y-2.5">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-between transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 text-[#FF2A2A]" />
                          <span className="text-sm font-semibold text-white font-display">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-neutral-400">
                          {skill.role}
                        </span>
                      </div>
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
