import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

const PROCESS_STEPS = [
  {
    id: 1,
    number: '01',
    title: 'Define',
    subtitle: 'Strategic Discovery & Architecture',
    desc: 'Uncovering core business objectives, user journeys, data modeling, and performance specifications to establish a rock-solid technical blueprint.',
    position: 'right',
    rotation: 3,
    deliverables: ['Tech Stack Audit', 'System Architecture', 'User Personas & KPI Roadmap'],
  },
  {
    id: 2,
    number: '02',
    title: 'Design',
    subtitle: 'Interactive Prototyping & Motion',
    desc: 'Translating concepts into high-fidelity UI systems, fluid motion prototypes, design tokens, and tactile interactions tailored to your brand identity.',
    position: 'left',
    rotation: -2.5,
    deliverables: ['Design System & Tokens', 'Micro-Animations', 'Interactive Prototypes'],
  },
  {
    id: 3,
    number: '03',
    title: 'Build',
    subtitle: 'Full-Stack Engineering & Optimization',
    desc: 'Developing pixel-perfect React components, high-throughput APIs, database schemas, and clean, scalable code with sub-second page performance.',
    position: 'right',
    rotation: 2,
    deliverables: ['React & Node.js Codebase', 'API Integration', 'Zero-Latency Caching'],
  },
  {
    id: 4,
    number: '04',
    title: 'Launch',
    subtitle: 'Automated CI/CD & Worldwide Delivery',
    desc: 'Rigorous cross-browser stress testing, SEO tuning, automated production deployments, and global CDN delivery ensuring 99.99% uptime.',
    position: 'left',
    rotation: -3,
    deliverables: ['Production CI/CD Deploy', 'SEO & Speed Optimization', 'Analytics & Handover'],
  },
];

export default function ProcessTimeline() {
  const [activeCard, setActiveCard] = useState(1);

  return (
    <section
      id="process"
      className="relative w-full bg-white text-neutral-900 py-24 sm:py-32 overflow-hidden bg-grid-light"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-28 relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FF2A2A]" />
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-700 uppercase">
              How We Work
            </span>
          </div>

          {/* Headline with hand-drawn sketch arrow */}
          <div className="relative inline-block">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-neutral-950 leading-[1.15]">
              Let us show you how we drive your brand to new heights
            </h2>

            {/* Hand-drawn sketch arrow beside the heading */}
            <div className="hidden lg:block absolute -right-24 -top-8 w-24 select-none pointer-events-none text-neutral-800 rotate-12">
              <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path
                  d="M10,65 Q35,10 85,25"
                  strokeLinecap="round"
                  className="path"
                />
                <path
                  d="M72,12 L85,25 L75,38"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-xs font-handwriting text-neutral-600 block -mt-1 -rotate-6 font-bold">
                proven flow!
              </span>
            </div>
          </div>

          {/* Supporting paragraph */}
          <p className="mt-6 text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Every breakthrough project follows a systematic, stress-tested development lifecycle — engineered from initial hypothesis to enterprise-scale deployment.
          </p>
        </div>

        {/* Main Timeline & Interactive Process Cards */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Giant Curved Dashed S-Curve SVG running through the section (Desktop) */}
          <div className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none select-none z-0">
            <svg
              className="w-full h-full"
              viewBox="0 0 800 1300"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 400,40 C 650,160 680,360 400,480 C 120,600 150,820 400,940 C 650,1060 620,1220 400,1280"
                stroke="#111111"
                strokeWidth="3.5"
                strokeDasharray="10 10"
                strokeLinecap="round"
                className="opacity-75"
              />
            </svg>
          </div>

          {/* Mobile vertical line */}
          <div className="lg:hidden absolute left-6 top-10 bottom-10 w-1 bg-neutral-200 border-r-2 border-dashed border-neutral-900 pointer-events-none" />

          {/* Process Cards Grid */}
          <div className="flex flex-col gap-16 sm:gap-24 relative z-10">
            {PROCESS_STEPS.map((step) => {
              const isActive = activeCard === step.id;
              const isRight = step.position === 'right';

              return (
                <div
                  key={step.id}
                  className={`flex items-center w-full ${
                    isRight ? 'lg:justify-end' : 'lg:justify-start'
                  } pl-12 lg:pl-0`}
                >
                  <motion.div
                    onMouseEnter={() => setActiveCard(step.id)}
                    onClick={() => setActiveCard(step.id)}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    whileHover={{ scale: 1.03 }}
                    animate={{
                      rotate: step.rotation,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`relative w-full lg:w-[460px] rounded-[2rem] p-7 sm:p-9 cursor-pointer transition-all duration-500 select-none ${
                      isActive
                        ? 'bg-[#FF2A2A] text-white shadow-[0_20px_60px_-10px_rgba(255,42,42,0.55)] border-2 border-[#FF2A2A]'
                        : 'bg-white text-neutral-900 shadow-[0_15px_35px_rgba(0,0,0,0.07)] hover:shadow-2xl border-2 border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    {/* Hole Punch Detail with metal grommet at the top */}
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full bg-neutral-100 border-2 border-neutral-400 flex items-center justify-center shadow-inner">
                        <div className="w-3.5 h-3.5 rounded-full bg-white border border-neutral-300 shadow-sm" />
                      </div>
                    </div>

                    {/* Step Card Header */}
                    <div className="flex items-center justify-between border-b pb-4 mb-5 border-current/15">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-serif italic text-3xl sm:text-4xl font-bold tracking-tight ${
                            isActive ? 'text-white' : 'text-neutral-950'
                          }`}
                        >
                          {step.number}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-widest opacity-70">
                          / STAGE
                        </span>
                      </div>

                      {/* Active Status Indicator */}
                      <span
                        className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-full font-bold tracking-wider ${
                          isActive
                            ? 'bg-black text-white'
                            : 'bg-neutral-100 text-neutral-600'
                        }`}
                      >
                        {isActive ? '● ACTIVE PROCESS' : 'CLICK TO VIEW'}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-2xl sm:text-3xl font-display font-black tracking-tight mb-1">
                      {step.title}
                    </h3>
                    <p
                      className={`text-xs font-mono uppercase tracking-wider mb-3 ${
                        isActive ? 'text-white/80' : 'text-neutral-500'
                      }`}
                    >
                      {step.subtitle}
                    </p>

                    {/* Card Description */}
                    <p
                      className={`text-sm sm:text-base leading-relaxed mb-6 ${
                        isActive ? 'text-white/95' : 'text-neutral-600'
                      }`}
                    >
                      {step.desc}
                    </p>

                    {/* Deliverables Pills */}
                    <div className="space-y-2 pt-2 border-t border-current/15">
                      <span className="text-[11px] font-mono uppercase tracking-wider block font-semibold opacity-80">
                        Core Deliverables:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {step.deliverables.map((item, idx) => (
                          <span
                            key={idx}
                            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full ${
                              isActive
                                ? 'bg-black/25 text-white border border-white/20'
                                : 'bg-neutral-100 text-neutral-800 border border-neutral-200'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Bottom Handwritten Note: "Ready to be delivered!" */}
          <div className="mt-20 sm:mt-24 text-center relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block p-4 sm:p-6 bg-amber-50 border-2 border-amber-200 rounded-2xl shadow-xl -rotate-3 hover:rotate-0 transition-transform duration-300"
            >
              <p className="text-3xl sm:text-4xl md:text-5xl font-handwriting text-neutral-900 font-bold tracking-wide">
                "Ready to be delivered!" 🚀
              </p>
              <span className="text-[11px] font-mono text-neutral-500 tracking-widest uppercase block mt-1">
                Zero Friction • Rapid Turnaround • Guaranteed Precision
              </span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
