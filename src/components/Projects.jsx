import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Sparkles, X, CheckCircle2, Code2, Database, Brain } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    number: '01',
    title: 'Student Performance Prediction',
    type: 'Machine Learning Project',
    desc: 'A beginner Machine Learning project that uses student-related demographic and study data to explore prediction models using Python and Scikit-learn.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
    highlights: [
      'Cleaned and preprocessed structured dataset using Pandas',
      'Engineered features correlating study hours and attendance with test scores',
      'Trained and compared linear regression models against baseline metrics',
      'Visualized prediction residuals and performance graphs',
    ],
    previewTheme: 'from-neutral-900 to-neutral-950',
    icon: Brain,
  },
  {
    id: 2,
    number: '02',
    title: 'Personal AI Life Manager',
    type: 'AI Assistant Project',
    desc: 'A personal assistant project designed to help manage notes, tasks, and everyday activities while exploring AI-powered interactions and prompt handling.',
    technologies: ['Python', 'AI', 'Flask', 'Database'],
    highlights: [
      'Developed lightweight Flask backend handling local task state',
      'Integrated text processing to categorize and prioritize daily notes',
      'Implemented SQLite database storage for quick task retrieval',
      'Designed responsive UI for quick command entries and reminders',
    ],
    previewTheme: 'from-neutral-900 to-neutral-950',
    icon: Sparkles,
  },
  {
    id: 3,
    number: '03',
    title: 'Laundry & Dry Cleaning Management',
    type: 'College Systems Project',
    desc: 'A college project focused on creating a convenient digital system for managing laundry and dry-cleaning services, order status, and customer requests.',
    technologies: ['Web Development', 'Database', 'AI Concepts'],
    highlights: [
      'Built service booking and dynamic pricing calculation module',
      'Engineered order tracking dashboard with real-time status updates',
      'Structured relational database schema for customers, items, and receipts',
      'Explored automated recommendation concepts for recurring schedules',
    ],
    previewTheme: 'from-neutral-900 to-neutral-950',
    icon: Database,
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative w-full bg-[#0B0B0C] text-white py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF2A2A]" />
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-300 uppercase">
              Student Work • Hands-On Building
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white">
            Things I've Built While Learning
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed">
            Practical projects built to test Machine Learning concepts, Python logic, and database systems in real code.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {PROJECTS.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl bg-[#141416] border border-white/10 hover:border-[#FF2A2A]/60 shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Visual Preview Header Area */}
                <div className="p-7 sm:p-8 bg-neutral-900/90 border-b border-white/10 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-4xl sm:text-5xl font-serif italic font-bold text-neutral-600 group-hover:text-[#FF2A2A] transition-colors">
                      {project.number}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-[#FF2A2A] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF2A2A] font-bold block mb-1">
                    {project.type}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-white">
                    {project.title}
                  </h3>
                </div>

                {/* Body Content */}
                <div className="p-7 sm:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-light">
                      {project.desc}
                    </p>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 text-neutral-300 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-3 rounded-2xl bg-white/10 hover:bg-[#FF2A2A] text-white font-medium text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  >
                    <span>View Project Details</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#161618] border border-white/15 p-8 sm:p-10 shadow-2xl text-left"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-mono text-[#FF2A2A] font-bold uppercase mb-2">
                <span>PROJECT {selectedProject.number}</span>
                <span>•</span>
                <span>{selectedProject.type}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-black text-white mb-4">
                {selectedProject.title}
              </h3>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6">
                {selectedProject.desc}
              </p>

              <div className="space-y-3 mb-6">
                <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase font-bold block">
                  Implementation Highlights:
                </span>
                <ul className="space-y-2 text-sm text-neutral-300 font-light">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FF2A2A] mt-0.5 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 text-neutral-300 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 rounded-full bg-[#FF2A2A] text-white text-xs font-bold uppercase tracking-wider hover:bg-red-600 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
