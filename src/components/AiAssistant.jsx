import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, Sparkles, CornerDownLeft, RefreshCw } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  'What is Ruba learning?',
  'Tell me about his ML projects.',
  'What technologies does he use?',
  'What is his AI/ML journey?',
  'What is his goal?',
];

// Factual response knowledge base grounded strictly in Ruba's real journey
const KNOWLEDGE_RESPONSES = {
  learning:
    "Ruba is an AI & Machine Learning student actively learning Python, core Machine Learning algorithms, Artificial Intelligence concepts, Data Analysis, Pandas, NumPy, and Scikit-learn, alongside web development fundamentals and Git.",
  projects:
    "Ruba has built three key student projects: 1) 'Student Performance Prediction' using Python, Pandas, and Scikit-learn to model academic factors; 2) 'Personal AI Life Manager', an assistant using Python, Flask, and SQLite for daily notes and task prioritization; and 3) 'Laundry & Dry Cleaning Management', a college digital system for order scheduling and customer tracking.",
  technologies:
    "His technical toolkit includes Python as his primary programming language, JavaScript, HTML, and CSS for web interfaces; Pandas, NumPy, and Scikit-learn for data manipulation and ML model training; and Git, GitHub, and VS Code for daily development.",
  journey:
    "Ruba's journey began with pure curiosity about technology, which led to learning Python fundamentals. From there, he progressed into datasets and Machine Learning models, built hands-on college and personal projects, and is now actively exploring intelligent AI systems with a focus on steady learning.",
  goal:
    "Ruba's primary goal is to master AI and Machine Learning fundamentals, learn by building hands-on projects, improve his problem-solving skills consistently, and grow into a capable AI/ML professional who creates impactful, ethical technology.",
  contact:
    "You can reach out to Ruba directly via email at prubakumar3@gmail.com. He's always eager to connect with fellow learners and tech enthusiasts!",
  default:
    "I can answer questions about Ruba's real AI/ML learning journey, his student projects (Student Performance Prediction, Personal AI Life Manager, Laundry System), his toolkit (Python, Scikit-learn, Pandas), or his background. Feel free to click any of the suggested questions above!",
};

function getAnswer(input) {
  const q = input.toLowerCase();
  if (q.includes('learn') || q.includes('study') || q.includes('curriculum')) {
    return KNOWLEDGE_RESPONSES.learning;
  }
  if (q.includes('project') || q.includes('built') || q.includes('work')) {
    return KNOWLEDGE_RESPONSES.projects;
  }
  if (q.includes('technolog') || q.includes('tool') || q.includes('skill') || q.includes('python') || q.includes('stack')) {
    return KNOWLEDGE_RESPONSES.technologies;
  }
  if (q.includes('journey') || q.includes('story') || q.includes('start') || q.includes('background')) {
    return KNOWLEDGE_RESPONSES.journey;
  }
  if (q.includes('goal') || q.includes('dream') || q.includes('future') || q.includes('next')) {
    return KNOWLEDGE_RESPONSES.goal;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach')) {
    return KNOWLEDGE_RESPONSES.contact;
  }
  return KNOWLEDGE_RESPONSES.default;
}

export default function AiAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hello! I am Ruba's AI Portfolio Assistant. Feel free to ask me anything about his AI/ML learning journey, student projects, or technologies!",
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInputVal('');
    setIsTyping(true);

    // Simulate AI thinking and typing response
    setTimeout(() => {
      const reply = getAnswer(text);
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
      setIsTyping(false);
    }, 750);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    setMessages([
      {
        role: 'assistant',
        text: "Chat cleared. What else would you like to know about Ruba's learning journey or projects?",
      },
    ]);
  };

  return (
    <section
      id="ai-chat"
      className="relative w-full bg-[#0E0E10] text-white py-24 sm:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <Bot className="w-4 h-4 text-[#FF2A2A]" />
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-300 uppercase">
              Interactive Assistant
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight text-white">
            Talk to My AI
          </h2>

          <p className="mt-3 text-base sm:text-lg text-neutral-400 font-light">
            Ask about my projects, skills, learning journey, or portfolio.
          </p>
        </div>

        {/* Chat Console Card */}
        <div className="rounded-3xl bg-[#141416] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col h-[560px]">
          
          {/* Chat Window Top Bar */}
          <div className="px-6 py-4 bg-neutral-900 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FF2A2A]/20 border border-[#FF2A2A]/40 flex items-center justify-center text-[#FF2A2A]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white block">
                  Ruba AI Assistant
                </span>
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE • GROUNDED ON PORTFOLIO DATA
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              title="Reset conversation"
              className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed Area */}
          <div className="flex-grow overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 text-left ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-[#FF2A2A]/20 border border-[#FF2A2A]/40 flex-shrink-0 flex items-center justify-center text-[#FF2A2A] mt-1">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#FF2A2A] text-white shadow-md'
                      : 'bg-neutral-800/90 text-neutral-200 border border-white/10'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-white mt-1">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </motion.div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 text-left"
              >
                <div className="w-7 h-7 rounded-full bg-[#FF2A2A]/20 border border-[#FF2A2A]/40 flex items-center justify-center text-[#FF2A2A]">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-neutral-800 rounded-2xl px-4 py-3 border border-white/10 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF2A2A] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#FF2A2A] animate-bounce [animation-delay:0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-[#FF2A2A] animate-bounce [animation-delay:0.3s]" />
                </div>
              </motion.div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Quick Suggested Questions Bar */}
          <div className="px-6 py-2 bg-neutral-900/60 border-t border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-mono text-neutral-500 uppercase flex-shrink-0">
              Suggestions:
            </span>
            {SUGGESTED_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(prompt)}
                className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white border border-white/10 whitespace-nowrap transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Control Box */}
          <div className="p-4 bg-neutral-900 border-t border-white/10 flex items-center gap-3">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything about Ruba's AI/ML journey..."
              className="flex-grow bg-neutral-950 text-white text-sm rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-[#FF2A2A] transition-colors"
            />
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={!inputVal.trim() || isTyping}
              className="p-3 rounded-xl bg-[#FF2A2A] text-white hover:bg-red-600 disabled:opacity-40 disabled:hover:bg-[#FF2A2A] transition-colors"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
