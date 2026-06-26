
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Play, ArrowUpRight, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, Variants } from "framer-motion";

const BannerVariant1 = () => {
  const [isOpen, setOpen] = useState(false);

  // Staggered letter animation variants
  const container: Variants = {
    hidden: { opacity: 1 },
    visible: (i: number = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.3 * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const bannerData = [
    {
      word: "Lending",
      description: "Launch and scale lending products faster with CloudBankin's low-code digital lending platform.",
      image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=1000"
    },
    {
      word: "Banking",
      description: "CloudBankin enables banks and financial institutions to digitize their lending operations with powerful automation.",
      image: "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&q=80&w=1000"
    },
    {
      word: "Automation",
      description: "Seamlessly integrate AI decision engines and automate loan processing from onboarding to disbursement.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000"
    },
    {
      word: "Fintech",
      description: "Unleash infinite scale with our formidable institutional lending module and synchronized digital network.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
    },
    {
      word: "AI Solutions",
      description: "Deploy intelligent credit rule engines as a seamless extension of your existing core workflows.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000"
    }
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const currentFullText = bannerData[currentWordIndex].word;

      if (isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        setTypingSpeed(50);
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && displayText === currentFullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % bannerData.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section
      className="relative z-10 lg:min-h-[90vh] flex items-center justify-center pt-32 pb-20 lg:pt-48 lg:pb-32 bg-transparent"
    >

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left Content */}
          <div className="col-span-1 lg:col-span-7 relative z-20">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200/60 shadow-sm text-slate-600 text-xs font-medium tracking-wide uppercase shadow-slate-200/50">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent/80 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Introducing CloudBankin Digital Lending
              </div>
            </motion.div>

            {/* Animated subtitle */}
            <motion.h1
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tighter text-slate-900 mb-8 max-w-4xl leading-[1.05]"
              variants={container}
              initial="hidden"
              animate="visible"
              viewport={{ once: true }}
            >
              <div className="flex flex-col flex-wrap">
                <span className="inline-block">Build the Future</span>
                <div className="flex flex-wrap">
                  <span className="inline-block">of Digital</span>
                  <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent px-2 rounded-2xl min-w-[240px] relative">
                    {displayText}.
                  </span>
                </div>
              </div>
            </motion.h1>

            {/* Description */}
            <div className="h-[80px] mb-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentWordIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="text-gray-500 text-base md:text-lg leading-relaxed max-w-xl"
                >
                  {bannerData[currentWordIndex].description}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="hero-button flex flex-wrap gap-4"
            >
              <Link
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-medium text-lg transition-all duration-300 shadow-xl shadow-slate-900/20 flex items-center justify-center gap-2 group"
              >
                Book a Demo
                <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#solutions"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-full font-medium text-lg transition-all duration-300 shadow-sm flex items-center justify-center"
              >
                Explore Solutions
              </Link>
            </motion.div>
          </div>

          {/* Right Content / Image Area */}
          <div className="col-span-1 lg:col-span-5 relative flex justify-end items-center">


            {/* Main Image and Badge Container */}
            <div className="relative z-10 inline-block">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentWordIndex}
                  src={bannerData[currentWordIndex].image}
                  alt="Hero Content"
                  initial={{ opacity: 0, scale: 0.95, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 1.05, x: -20 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[3rem] object-cover h-[500px] w-[400px] shadow-2xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </AnimatePresence>

              {/* Rotating Circle Badge - Overlapping the image */}
              <div className="absolute top-[15%] -left-[50px] md:-left-[90px] z-40">
                <div className="relative w-36 h-36 md:w-44 md:h-44 bg-white/40 backdrop-blur-md rounded-full p-2 flex items-center justify-center shadow-lg">
                  <motion.img
                    animate={{ rotate: 360 }}
                    transition={{ ease: "linear", duration: 10, repeat: Infinity }}
                    src="https://ex-coders.com/html/aiera/assets/img/home-1/text-circle.png"
                    alt="Text Circle"
                    className="w-full h-full object-contain brightness-0"
                  />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <img
                      src="https://ex-coders.com/html/aiera/assets/img/home-1/txt-tumb.png"
                      alt="Icon"
                      className="w-14 h-14 object-contain brightness-0"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Video Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/cRXm1p-CNyk?autoplay=1"
              title="Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default BannerVariant1;
