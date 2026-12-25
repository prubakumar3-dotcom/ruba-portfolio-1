import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [fillFinished, setFillFinished] = useState(false);
  const [shutterExit, setShutterExit] = useState(false);

  useEffect(() => {
    // 1. Water-fill animation runs for 1.6s
    const fillTimer = setTimeout(() => {
      setFillFinished(true);
    }, 1600);

    // 2. Brief pause after fill (0.4s), then trigger upward shutter opening
    const shutterTimer = setTimeout(() => {
      setShutterExit(true);
    }, 2050);

    // 3. Shutter exit takes ~0.85s, unmount preloader
    const doneTimer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2900);

    return () => {
      clearTimeout(fillTimer);
      clearTimeout(shutterTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="preloader-overlay"
      className="fixed inset-0 z-[100000] flex items-center justify-center bg-[#FF2A2A] overflow-hidden select-none pointer-events-auto"
      initial={{ y: 0 }}
      animate={shutterExit ? { y: '-100%' } : { y: 0 }}
      transition={{
        duration: 0.85,
        ease: [0.85, 0, 0.15, 1], // cinematic shutter opening ease
      }}
    >
      {/* Main Centered Logo Container */}
      <motion.div
        className="relative flex items-center justify-center px-6"
        animate={
          shutterExit
            ? { scale: 0.92, opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }
            : { scale: 1, opacity: 1 }
        }
      >
        {/* Layer 1: Dark transparent background text */}
        <h1
          className="text-7xl sm:text-9xl md:text-[11rem] lg:text-[13rem] font-black tracking-tighter text-black/25 font-display select-none"
          aria-hidden="true"
        >
          Ruba.
        </h1>

        {/* Layer 2: White foreground text with upward water-fill clip-path */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{
            duration: 1.6,
            ease: [0.65, 0, 0.35, 1], // smooth liquid water-fill curve
          }}
        >
          <h1 className="text-7xl sm:text-9xl md:text-[11rem] lg:text-[13rem] font-black tracking-tighter text-white font-display select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.1)]">
            Ruba.
          </h1>
        </motion.div>

        {/* Liquid surface highlight bar during fill */}
        <motion.div
          className="absolute left-0 right-0 h-[2px] bg-white/70 pointer-events-none filter blur-[0.5px]"
          initial={{ bottom: '0%', opacity: 1 }}
          animate={{
            bottom: '100%',
            opacity: fillFinished ? 0 : [0.5, 0.9, 0.5],
          }}
          transition={{
            bottom: { duration: 1.6, ease: [0.65, 0, 0.35, 1] },
            opacity: { duration: 0.3, repeat: 5, repeatType: 'reverse' },
          }}
        />
      </motion.div>
    </motion.div>
  );
}
