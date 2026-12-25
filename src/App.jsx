import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Learning from './components/Learning';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Skills from './components/Skills';
import BeyondCode from './components/BeyondCode';
import AiAssistant from './components/AiAssistant';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setLoading(false);
  };

  const handleReplayIntro = () => {
    setLoading(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#111111] text-white flex flex-col selection:bg-[#FF2A2A] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Fullscreen Framer Motion Preloader (Ruba.) */}
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader
            key="preloader"
            onComplete={handlePreloaderComplete}
          />
        )}
      </AnimatePresence>

      {/* Floating Responsive Navbar */}
      <Navbar onReplayIntro={handleReplayIntro} />

      {/* Main Content Sections */}
      <main className="flex-grow w-full">
        {/* 1. Hero: My AI Journey */}
        <Hero />

        {/* 2. About Me: Who I Am */}
        <About />

        {/* 3. Learning: What I'm Learning */}
        <Learning />

        {/* 4. Projects: Things I've Built While Learning */}
        <Projects />

        {/* 5. Journey: My Growth Timeline */}
        <Journey />

        {/* 6. Skills: My Toolkit */}
        <Skills />

        {/* 7. Life + Learning: Beyond Code */}
        <BeyondCode />

        {/* 8. Interactive AI: Talk to My AI */}
        <AiAssistant />

        {/* 9. Contact: Let's Connect */}
        <Contact />
      </main>

      {/* Premium Dark Footer */}
      <Footer />
    </div>
  );
}
