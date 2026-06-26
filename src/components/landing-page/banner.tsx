"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, Sparkles, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '@/assets/logo.png';
import iconLogo from '@/assets/icon-logo.png';

const platformColumns = [
  {
    category: "AI AGENTS",
    items: [
      { name: "Vocalis", desc: "Human-like Voice Agents", href: "#" },
      { name: "Conversa", desc: "Intelligent Chat Agents", href: "#" },
      { name: "Guardian", desc: "Compliance & Audit Agents", href: "#" },
      { name: "Insight", desc: "Analytics & Intelligence Agents", href: "#" },
      { name: "Mentor", desc: "Agent Training & Coaching", href: "#" },
    ],
  },
  {
    category: "TOOLS",
    items: [
      { name: "AssistAI", desc: "Real-time Agent Assist", href: "#" },
      { name: "OutcomeX", desc: "Omnichannel CPaaS", href: "#" },
      { name: "VerticalCRM", desc: "AI-Native CRM", href: "#" },
      { name: "FieldSync", desc: "Field Operations AI", href: "#" },
    ],
  },
  {
    category: "CORE",
    items: [
      { name: "Maestro", desc: "Orchestration Brain", href: "#" },
      { name: "StackConnect", desc: "Universal Integration Layer", href: "#" },
    ],
  },
];

const industries = [
  { name: "BFSI", href: "#" },
  { name: "Healthcare", href: "#" },
  { name: "Telecom", href: "#" },
  { name: "E-commerce", href: "#" },
  { name: "Real Estate", href: "#" },
  { name: "Automotive", href: "#" },
  { name: "EdTech", href: "#" },
  { name: "BPO", href: "#" },
  { name: "Microfinance", href: "#" },
  { name: "Travel & Hospitality", href: "#" },
  { name: "Recruitment & HR", href: "#" },
];

// ── Intro Overlay ────────────────────────────────────────────────
function IntroOverlay({ onComplete }: { onComplete: () => void }) {
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    const exit = setTimeout(() => setAnimationStep(1), 1200);
    const done = setTimeout(() => onComplete(), 2200);
    return () => { clearTimeout(exit); clearTimeout(done); };
  }, [onComplete]);

  const letterVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: [0, 1, 0, 1, 0, 1],
      transition: { duration: 0.8, times: [0, 0.1, 0.2, 0.3, 0.5, 1], ease: "linear" as const },
    },
    exit: {
      y: -100,
      opacity: 0,
      filter: "blur(10px)",
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] },
    },
  };

  const containerVariants = {
    visible: { transition: { staggerChildren: 0.05 } },
    exit: { transition: { staggerChildren: 0.05, staggerDirection: 1 } },
  };

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <motion.div
        className="text-5xl md:text-7xl font-bold tracking-widest text-black"
        variants={containerVariants}
        initial="hidden"
        animate={animationStep === 0 ? "visible" : "exit"}
      >
        {"CloudBankin".split("").map((char, i) => (
          <motion.span
            key={i}
            variants={letterVariants}
            className="inline-block"
            style={{ textShadow: "0 0 20px rgba(0,0,0,0.15)" }}
          >
            {char === " " ? "\u00a0" : char}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

// ── Main Component ───────────────────────────────────────────────
export default function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [headerVisible, setHeaderVisible] = useState(false);

  const handleIntroComplete = () => {
    setShowIntro(false);
    setTimeout(() => setHeaderVisible(true), 200);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden relative">

      {/* ── Intro Overlay ── */}
      <AnimatePresence mode="wait">
        {showIntro && <IntroOverlay onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />
      </div>

      {/* ── Mobile Menu Overlay ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-white text-gray-900 flex flex-col pt-5 px-6 pb-6 overflow-y-auto"
          >
            {/* Top bar — logo + close */}
            <div className="flex items-center justify-between pb-4 shrink-0">
              <Link href="/">
                <img src={logo.src} alt="CloudBankin" className="h-8 md:h-10 w-auto" />
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center justify-center p-2 rounded-full border border-gray-200 bg-white hover:border-black hover:bg-black hover:text-white transition-all duration-300"
              >
                <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="flex flex-col gap-6 mt-8 flex-1 px-2">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium text-black">Home</Link>
              <Link href="#platform" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium text-black">Platform</Link>
              <Link href="#solutions" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium text-black">Solutions</Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium text-black">About</Link>
              <Link href="/blogs" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium text-black">Blogs</Link>
              <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium text-black">Contact Us</Link>

              <div className="flex flex-col gap-4 mt-6">
                <Button variant="outline" className="w-full rounded-xl py-6 border-slate-300 text-slate-800 text-lg font-medium hover:bg-slate-50">
                  Login
                </Button>
                <Button className="w-full rounded-xl py-6 bg-[#002b49] text-white hover:bg-[#002b49]/90 text-lg font-medium shadow-md border-0">
                  Sign Up
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Standard Header ── */}
      <AnimatePresence>
        {headerVisible && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-gray-200/50 transition-all"
          >
            {/* Left: Logo */}
            <div className="flex items-center">
              <Link href="/">
                <img src={logo.src} alt="CloudBankin" className="h-8 md:h-10 w-auto" />
              </Link>
            </div>

            {/* Center: Navigation Links */}
            <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center">
              <nav className="flex items-center gap-8 px-8 py-3">
                <Link href="/" className="text-sm font-medium text-gray-800 hover:text-primary transition-colors">Home</Link>
                <Link href="#platform" className="text-sm font-medium text-gray-800 hover:text-primary transition-colors">Platform</Link>
                <Link href="#solutions" className="text-sm font-medium text-gray-800 hover:text-primary transition-colors">Solutions</Link>
                <Link href="/about" className="text-sm font-medium text-gray-800 hover:text-primary transition-colors">About</Link>
                <Link href="/blogs" className="text-sm font-medium text-gray-800 hover:text-primary transition-colors">Blogs</Link>
                <Link href="/contact" className="text-sm font-medium text-gray-800 hover:text-primary transition-colors">Contact Us</Link>
              </nav>
            </div>

            {/* Right: Login & Sign Up */}
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-3">
                <Button variant="outline" className="rounded-full px-6 py-2 border-slate-300 text-slate-800 hover:bg-slate-50 bg-white h-auto font-medium transition-colors shadow-sm">
                  Login
                </Button>
                <Button className="rounded-full px-6 py-2 bg-[#002b49] text-white hover:bg-[#002b49]/90 h-auto font-medium shadow-md transition-colors border-0">
                  Sign Up
                </Button>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden flex items-center justify-center p-2 hover:bg-gray-100 rounded-full transition-colors text-black"
              >
                <Menu size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for pill header */}
      <div className="h-20" />

      {/* ── Main Hero Content ── */}
      <main className="relative z-10 pt-5 pb-18 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">CloudBankin</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-gray-900">
              Automation for the Minds That Move Markets
            </h1>

            <p className="text-gray-800 text-xl max-w-xl">
              Design, backtest, and deploy algorithmic trading strategies with institutional-grade precision — all from one unified platform.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="bg-primary hover:bg-primary/90 px-8 py-3 rounded-full font-medium text-lg shadow-lg shadow-primary/30 group h-auto text-white">
                Start Building Strategies
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-8 py-3 rounded-full font-medium text-lg h-auto">
                Request a Demo
              </Button>
            </div>
          </div>

          {/* Right Content — AI Diagram */}
          <div className="relative flex items-center justify-center min-h-[600px] w-full">

            {/* SVG connection lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
                  <stop offset="0%" stopColor="#16ACAB" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#16ACAB" stopOpacity="0.2" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="1" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {/* Top */}
              <path d="M 50 42 L 50 18" stroke="#16ACAB" strokeWidth="1" fill="none" className="opacity-20" />
              <path d="M 50 42 L 50 18" stroke="#16ACAB" strokeWidth="1" fill="none" strokeDasharray="10 30" className="opacity-80 animate-flow" />
              {/* Top-left */}
              <path d="M 42 46 L 36 46 Q 32 46 32 42 L 32 34 Q 32 30 28 30" stroke="#16ACAB" strokeWidth="1" fill="none" className="opacity-20" />
              <path d="M 42 46 L 36 46 Q 32 46 32 42 L 32 34 Q 32 30 28 30" stroke="#16ACAB" strokeWidth="1" fill="none" strokeDasharray="10 30" className="opacity-80 animate-flow" />
              {/* Bottom-left */}
              <path d="M 42 54 L 36 54 Q 32 54 32 58 L 32 66 Q 32 70 28 70" stroke="#16ACAB" strokeWidth="1" fill="none" className="opacity-20" />
              <path d="M 42 54 L 36 54 Q 32 54 32 58 L 32 66 Q 32 70 28 70" stroke="#16ACAB" strokeWidth="1" fill="none" strokeDasharray="10 30" className="opacity-80 animate-flow" />
              {/* Top-right */}
              <path d="M 58 46 L 64 46 Q 68 46 68 42 L 68 34 Q 68 30 72 30" stroke="#16ACAB" strokeWidth="1" fill="none" className="opacity-20" />
              <path d="M 58 46 L 64 46 Q 68 46 68 42 L 68 34 Q 68 30 72 30" stroke="#16ACAB" strokeWidth="1" fill="none" strokeDasharray="10 30" className="opacity-80 animate-flow" />
              {/* Bottom-right */}
              <path d="M 58 54 L 64 54 Q 68 54 68 58 L 68 66 Q 68 70 72 70" stroke="#16ACAB" strokeWidth="1" fill="none" className="opacity-20" />
              <path d="M 58 54 L 64 54 Q 68 54 68 58 L 68 66 Q 68 70 72 70" stroke="#16ACAB" strokeWidth="1" fill="none" strokeDasharray="10 30" className="opacity-80 animate-flow" />
              {/* Bottom */}
              <path d="M 50 58 L 50 82" stroke="#16ACAB" strokeWidth="1" fill="none" className="opacity-20" />
              <path d="M 50 58 L 50 82" stroke="#16ACAB" strokeWidth="1" fill="none" strokeDasharray="10 30" className="opacity-80 animate-flow" />
            </svg>

            {/* Central AI Box */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 lg:w-40 lg:h-40 bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-primary/40 flex items-center justify-center shadow-[0_0_60px_-10px_rgba(0,204,255,0.3)] z-20">
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
              <img src={iconLogo.src} alt="AI Icon" className="w-32 h-32 object-contain drop-shadow-[0_0_15px_rgba(0,204,255,0.4)]" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(0,204,255,1)]" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-8 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(0,204,255,1)]" />
              <div className="absolute left-0 top-[30%] -translate-x-1/2 w-2 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(0,204,255,1)]" />
              <div className="absolute left-0 bottom-[30%] -translate-x-1/2 w-2 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(0,204,255,1)]" />
              <div className="absolute right-0 top-[30%] translate-x-1/2 w-2 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(0,204,255,1)]" />
              <div className="absolute right-0 bottom-[30%] translate-x-1/2 w-2 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(0,204,255,1)]" />
            </div>

            {/* Surrounding pill nodes */}
            {[
              { label: "No Replacement", pos: "top-[10%] left-1/2 -translate-x-1/2", dot: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2", delay: "0s" },
              { label: "Layer Integration", pos: "top-[26%] left-[13%] -translate-x-1/2", dot: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2", delay: "0.2s" },
              { label: "Legacy Modernization", pos: "bottom-[26%] left-[12%] -translate-x-1/2", dot: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2", delay: "0.4s" },
              { label: "CloudBankin Agents", pos: "top-[26%] right-[14%] translate-x-1/2", dot: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2", delay: "0.6s" },
              { label: "Measurable Impact", pos: "bottom-[26%] right-[14%] translate-x-1/2", dot: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2", delay: "0.8s" },
              { label: "Frictionless Scaling", pos: "bottom-[10%] left-1/2 -translate-x-1/2", dot: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2", delay: "1s" },
            ].map(({ label, pos, dot, delay }) => (
              <div key={label} className={`absolute ${pos} z-20`}>
                <div
                  className="px-6 py-3 rounded-full bg-white/90 border border-primary/40 backdrop-blur-md shadow-[0_0_20px_-5px_rgba(22,172,171,0.4)] hover:scale-105 transition-transform cursor-default group animate-pill-pulse relative"
                  style={{ animationDelay: delay }}
                >
                  <span className="text-sm font-semibold text-gray-900 whitespace-nowrap group-hover:text-primary transition-colors">{label}</span>
                  <div className={`absolute ${dot} w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_5px_rgba(22,172,171,1)]`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes flow {
          to { stroke-dashoffset: -40; }
        }
        .animate-flow {
          animation: flow 1.5s linear infinite;
        }
        @keyframes pill-pulse {
          0%, 100% {
            box-shadow: 0 0 20px -5px rgba(22, 172, 171, 0.4);
            border-color: rgba(22, 172, 171, 0.4);
          }
          50% {
            box-shadow: 0 0 40px -2px rgba(22, 172, 171, 0.6);
            border-color: rgba(22, 172, 171, 0.8);
          }
        }
        .animate-pill-pulse {
          animation: pill-pulse 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}