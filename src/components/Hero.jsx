import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Terminal, Cpu, Database, Network } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef(null);

  // Subtle neural network simulation for AI visual
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Neural nodes
    const nodeCount = 38;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2.5 + 1.5,
        isRed: Math.random() < 0.22, // some nodes in signature red
      });
    }

    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Connect nodes within threshold
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            const alpha = (1 - dist / 110) * 0.28;
            ctx.strokeStyle = nodes[i].isRed || nodes[j].isRed
              ? `rgba(255, 42, 42, ${alpha * 1.5})`
              : `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isRed ? '#FF2A2A' : 'rgba(255, 255, 255, 0.85)';
        ctx.shadowColor = n.isRed ? '#FF2A2A' : '#ffffff';
        ctx.shadowBlur = n.isRed ? 10 : 4;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center bg-[#0B0B0C] text-white pt-24 pb-16 overflow-hidden select-none"
    >
      {/* Subtle Technical Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center relative z-10">
        
        {/* Left Content Column */}
        <div className="lg:col-span-7 text-left space-y-6">
          
          {/* Student Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF2A2A] shadow-[0_0_8px_#FF2A2A] animate-pulse" />
            <span className="text-xs font-mono tracking-widest text-neutral-300 uppercase">
              AI / ML Journey In Progress • 2026
            </span>
          </motion.div>

          {/* Main Heading & Stroked Subheading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="space-y-1 sm:space-y-2"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white leading-none">
              Hi, I'm Ruba.
            </h1>
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-tight leading-tight">
              <span className="text-stroke-white select-none">AI & Machine Learning</span>{' '}
              <span className="text-white">Student</span>
            </h2>
          </motion.div>

          {/* Supporting Text */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-3 max-w-xl text-neutral-300 text-base sm:text-lg leading-relaxed font-light"
          >
            <p className="font-normal text-white text-lg sm:text-xl">
              I'm learning to turn data, code, and ideas into intelligent solutions.
            </p>
            <p className="text-neutral-400 text-sm sm:text-base leading-normal">
              As an AI/ML student, I spend my days exploring Python, understanding core Machine Learning algorithms, analyzing datasets, and developing small, hands-on projects to solve real-world problems.
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            {/* Primary Pill Button */}
            <a
              href="#journey"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('journey');
              }}
              className="px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm sm:text-base tracking-wide 
                hover:bg-neutral-200 transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_8px_25px_rgba(255,255,255,0.2)] flex items-center gap-2 group"
            >
              <span>Explore My Journey</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Secondary Glassmorphism Pill Button */}
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="px-7 py-3.5 rounded-full text-white font-medium text-sm sm:text-base tracking-wide
                bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/40
                transition-all duration-300 hover:scale-105 active:scale-95 shadow-md flex items-center gap-2"
            >
              <span>View My Projects</span>
              <ChevronRight className="w-4 h-4 text-[#FF2A2A]" />
            </a>
          </motion.div>

        </div>

        {/* Right Abstract AI Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center min-h-[360px] sm:min-h-[440px]"
        >
          {/* Interactive Neural Canvas */}
          <div className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-[#111113] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col justify-between p-6 group">
            
            {/* Top Terminal Status */}
            <div className="flex items-center justify-between z-10 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF2A2A] animate-ping" />
                <span className="text-[11px] font-mono tracking-wider text-neutral-300 uppercase">
                  NEURAL_TOPOLOGY.PY
                </span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 uppercase">
                EPOCH: ACTIVE
              </span>
            </div>

            {/* Interactive Canvas Canvas Layer */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
            />

            {/* Floating Code & Mathematical Elements */}
            <div className="relative z-10 mt-auto space-y-2 pt-24 pointer-events-none">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 shadow-md"
              >
                <Cpu className="w-3.5 h-3.5 text-[#FF2A2A]" />
                <span className="text-xs font-mono text-neutral-200">
                  model.fit(X_train, y_train)
                </span>
              </motion.div>

              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 pt-1 border-t border-white/10">
                <span>LOSS: OPTIMIZING</span>
                <span className="text-[#FF2A2A] font-bold">PYTHON & SCIKIT-LEARN</span>
              </div>
            </div>

            {/* Subtle corner glow */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#FF2A2A]/20 rounded-full blur-3xl pointer-events-none" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
