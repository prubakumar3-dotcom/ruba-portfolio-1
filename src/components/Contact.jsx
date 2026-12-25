import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight, Copy, Check, MessageSquare } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66c0-.92-.75-1.66-1.66-1.66z" />
  </svg>
);

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'prubakumar3@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0A0A0C] text-white py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF2A2A] animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-300 uppercase">
              Get in Touch
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white mb-6">
            Let's Connect
          </h2>

          <p className="text-base sm:text-xl text-neutral-300 font-light leading-relaxed">
            I'm always interested in learning, building, and connecting with people who love technology.
          </p>
        </div>

        {/* Big Interactive Email Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 sm:p-12 rounded-3xl bg-[#141416] border border-white/10 shadow-2xl max-w-2xl mx-auto flex flex-col items-center justify-center relative group"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#FF2A2A]/15 border border-[#FF2A2A]/30 flex items-center justify-center text-[#FF2A2A] mb-6">
            <Mail className="w-7 h-7" />
          </div>

          <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2 font-semibold">
            Direct Email Address
          </span>

          <a
            href={`mailto:${email}`}
            className="text-xl sm:text-3xl font-display font-black text-white hover:text-[#FF2A2A] transition-colors underline decoration-[#FF2A2A] underline-offset-8"
          >
            {email}
          </a>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {/* Copy Button */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-mono tracking-wider flex items-center gap-2 transition-all hover:scale-105"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'EMAIL COPIED!' : 'COPY EMAIL'}</span>
            </button>

            {/* Start Conversation Mailto Button */}
            <a
              href={`mailto:${email}?subject=Hello%20Ruba%20-%20Let's%20Connect`}
              className="px-6 py-2.5 rounded-full bg-[#FF2A2A] hover:bg-red-600 text-white text-xs font-bold font-mono tracking-wider flex items-center gap-2 transition-all hover:scale-105 shadow-[0_4px_20px_rgba(255,42,42,0.4)]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>START A CONVERSATION</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 pt-8 border-t border-white/10 w-full flex items-center justify-center gap-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono text-neutral-400 hover:text-white transition-colors group/link"
            >
              <GithubIcon className="w-4 h-4 text-[#FF2A2A]" />
              <span className="underline-offset-4 group-hover/link:underline">GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover/link:opacity-100" />
            </a>

            <a
              href="https://linkedin.com/in/prubakumar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono text-neutral-400 hover:text-white transition-colors group/link"
            >
              <LinkedinIcon className="w-4 h-4 text-[#FF2A2A]" />
              <span className="underline-offset-4 group-hover/link:underline">LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover/link:opacity-100" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
