import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, QrCode, Sparkles, BookOpen, Terminal, CheckCircle2 } from 'lucide-react';

const BlackStar = ({ className, delay = 0 }) => (
  <motion.svg
    viewBox="0 0 24 24"
    className={`fill-black text-black pointer-events-none select-none ${className}`}
    animate={{
      scale: [1, 1.18, 1],
      rotate: [0, 8, -8, 0],
      opacity: [0.85, 1, 0.85],
    }}
    transition={{
      duration: 4.5,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  >
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </motion.svg>
);

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#FF2A2A] text-white pt-24 pb-0 overflow-hidden"
    >
      {/* Floating abstract black stars */}
      <BlackStar className="absolute top-16 left-10 w-8 h-8 opacity-80 hidden sm:block" delay={0.2} />
      <BlackStar className="absolute top-36 right-16 w-12 h-12 opacity-85" delay={0.7} />
      <BlackStar className="absolute bottom-44 left-1/3 w-7 h-7 opacity-70" delay={1.2} />
      <BlackStar className="absolute top-1/2 right-12 w-9 h-9 opacity-75 hidden md:block" delay={1.8} />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Hanging Student ID Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative pt-8 sm:pt-4">
            
            {/* Lanyard Assembly */}
            <div className="flex flex-col items-center relative z-20">
              {/* Lanyard Strap */}
              <div className="w-10 h-28 sm:h-36 bg-neutral-900 rounded-sm shadow-xl flex items-center justify-center relative overflow-hidden border-x border-neutral-800">
                <div className="w-full h-full opacity-40 bg-[repeating-linear-gradient(45deg,#000,#000_3px,#222_3px,#222_6px)]" />
                <span className="absolute text-[9px] font-mono tracking-widest text-white/50 uppercase rotate-90 whitespace-nowrap">
                  RUBA KUMAR • AI/ML
                </span>
              </div>

              {/* Metal Clasp Assembly */}
              <div className="w-12 h-9 bg-gradient-to-b from-neutral-300 via-neutral-100 to-neutral-400 rounded-md shadow-md -mt-1 flex flex-col items-center justify-center border border-neutral-400">
                <div className="w-5 h-2 bg-neutral-800 rounded-full" />
                <div className="w-6 h-2 mt-1 rounded-sm bg-neutral-400 border-t border-neutral-200" />
              </div>

              {/* Metallic Ring */}
              <div className="w-5 h-6 rounded-full border-2 border-neutral-300 -mt-1 shadow-sm" />
            </div>

            {/* Student ID Card (-3 deg tilt + hover reaction) */}
            <motion.div
              initial={{ rotate: -3 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative -mt-3 w-full max-w-[340px] sm:max-w-[360px] bg-[#161618] text-white rounded-3xl p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] border border-white/10 select-none cursor-pointer"
            >
              {/* Punch Hole */}
              <div className="w-12 h-3 mx-auto mb-4 bg-neutral-900 rounded-full border border-neutral-700/60 shadow-inner" />

              {/* Top Card Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF2A2A] animate-pulse" />
                  <span className="text-[11px] font-mono tracking-wider text-neutral-300 font-bold uppercase">
                    STUDENT IDENTITY
                  </span>
                </div>
                <span className="text-[10px] font-mono text-neutral-400 tracking-widest">
                  PASS • 2026
                </span>
              </div>

              {/* Visual Photo Area */}
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 shadow-lg mb-4 flex flex-col items-center justify-center p-5 text-center group">
                <div className="w-16 h-16 rounded-2xl bg-neutral-800 border border-white/15 flex items-center justify-center mb-2 shadow-inner">
                  <Terminal className="w-8 h-8 text-[#FF2A2A]" />
                </div>
                <h4 className="text-xl font-display font-black tracking-tight text-white uppercase">
                  RUBA KUMAR
                </h4>
                <p className="text-xs font-mono text-[#FF2A2A] font-bold tracking-widest uppercase mt-0.5">
                  AI & ML STUDENT
                </p>

                {/* Micro chip */}
                <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-neutral-950/80 border border-white/15">
                  <Cpu className="w-4 h-4 text-amber-400" />
                </div>

                {/* Status Pill */}
                <div className="absolute bottom-2.5 left-3 right-3 py-1 px-3 rounded-lg bg-black/80 border border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    STATUS: ACTIVE LEARNER
                  </span>
                  <span className="text-[9px] font-mono text-neutral-400">ID: #RK-2026</span>
                </div>
              </div>

              {/* Motto / Focus */}
              <div className="bg-neutral-900/90 rounded-xl p-3 border border-white/10 text-center">
                <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-white uppercase block">
                  LEARN • BUILD • IMPROVE
                </span>
                <span className="text-[10px] font-mono text-neutral-400 tracking-wider block mt-0.5">
                  Curiosity → Python → Machine Learning
                </span>
              </div>

              {/* Bottom Security Barcode */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-[2px] h-6 opacity-80">
                  {[3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2, 1, 4, 1].map((w, i) => (
                    <div
                      key={i}
                      className="bg-white h-full"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
                <QrCode className="w-6 h-6 text-neutral-400 opacity-80" />
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Authentic Student Story */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left pt-4 lg:pt-8">
            
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/15 w-fit mb-4">
              <span className="w-2 h-2 rounded-full bg-black" />
              <span className="text-xs font-mono tracking-widest text-black font-bold uppercase">
                Who I Am • My Story
              </span>
            </div>

            {/* Giant Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-5xl sm:text-7xl md:text-8xl font-display font-black tracking-tighter text-black leading-none mb-6 select-none"
            >
              Hello, I'm Ruba.
            </motion.h2>

            {/* Student Narrative */}
            <div className="space-y-4 text-white/95 text-base sm:text-lg font-normal leading-relaxed max-w-2xl">
              <p>
                I am an <span className="font-display font-black text-black bg-white/25 px-1.5 py-0.5 rounded">AI & Machine Learning Student</span> who believes that genuine understanding comes from curiosity, hands-on experimentation, and continuous improvement.
              </p>
              <p>
                My programming journey began with pure curiosity about how computers process logic. Soon after, <strong>Python</strong> became a cornerstone of my learning, opening doors to data manipulation, algorithms, and practical problem solving.
              </p>
              <p className="text-white/90">
                Today, I am actively experimenting with Machine Learning models, training small datasets, and building projects. Rather than corporate buzzwords, my focus is grounded in mastering the basics, learning from mistakes, and building step-by-step.
              </p>
            </div>

            {/* Authentic Identity Badges */}
            <div className="mt-8 pt-6 border-t border-black/15">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-black font-bold block mb-4">
                Core Mindset & Identity
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
                {[
                  { title: 'AI/ML Student', sub: 'Active Curriculum' },
                  { title: 'Learner', sub: 'Daily Practice' },
                  { title: 'Builder', sub: 'Hands-on Projects' },
                  { title: 'Problem Solver', sub: 'Algorithmic Thinking' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-black/10 border border-black/10 backdrop-blur-sm shadow-sm text-center"
                  >
                    <span className="text-xs font-mono font-bold text-black block">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-mono text-white/80 block mt-0.5">
                      {item.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Torn-Paper SVG Bottom Divider into Clean White Section */}
      <div className="relative w-full mt-20 select-none pointer-events-none z-20">
        <div className="w-full overflow-hidden leading-none">
          <svg
            className="w-full h-16 sm:h-24 md:h-32 block text-white"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0,60 L24,54 L48,68 L72,50 L96,62 L120,44 L144,58 L168,48 L192,64 L216,52 L240,70 L264,55 L288,62 L312,46 L336,65 L360,53 L384,59 L408,42 L432,68 L456,51 L480,63 L504,45 L528,66 L552,54 L576,61 L600,43 L624,67 L648,50 L672,62 L696,44 L720,69 L744,53 L768,60 L792,42 L816,66 L840,49 L864,63 L888,47 L912,71 L936,52 L960,64 L984,45 L1008,68 L1032,50 L1056,62 L1080,44 L1104,70 L1128,54 L1152,61 L1176,43 L1200,67 L1224,51 L1248,63 L1272,46 L1296,69 L1320,52 L1344,58 L1368,41 L1392,65 L1416,50 L1440,62 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
