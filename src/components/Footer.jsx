import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#111111] text-[#F4F4F4] pt-20 pb-12 overflow-hidden border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col justify-between">
        
        {/* Top Information Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-14 border-b border-white/10 items-start">
          
          {/* Identity */}
          <div className="space-y-2 text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-2xl text-white tracking-tighter">
                Ruba
              </span>
              <span className="w-2 h-2 rounded-full bg-[#FF2A2A]" />
            </div>
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest block font-bold">
              AI / ML STUDENT • LEARNER
            </span>
          </div>

          {/* Quick Categories */}
          <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-300 justify-start md:justify-center">
            <a href="#learning" className="hover:text-white transition-colors">AI & Machine Learning</a>
            <span>•</span>
            <a href="#learning" className="hover:text-white transition-colors">Python</a>
            <span>•</span>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <span>•</span>
            <a href="#journey" className="hover:text-white transition-colors">Learning</a>
            <span>•</span>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Motto */}
          <div className="text-left md:text-right space-y-1">
            <p className="text-sm font-display font-bold text-white tracking-wide">
              Keep Learning. Keep Building.
            </p>
            <p className="text-xs font-mono text-neutral-400">
              Curiosity → Code → Practical Solutions
            </p>
          </div>

        </div>

        {/* Giant Center Typography: Ruba. */}
        <div className="py-12 sm:py-16 text-center overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative inline-block w-full"
          >
            <h2 className="text-[19vw] font-display font-black tracking-tighter leading-none text-[#F4F4F4] hover:text-white transition-colors cursor-default">
              Ruba.
            </h2>
          </motion.div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
          <p>© 2026 Ruba Kumar. All Rights Reserved.</p>
          <p className="text-neutral-500">Student Portfolio • Built with React & Framer Motion</p>
          <a
            href="#home"
            onClick={scrollToTop}
            className="text-neutral-300 hover:text-[#FF2A2A] transition-colors flex items-center gap-1 font-semibold"
          >
            <span>Back to top</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
