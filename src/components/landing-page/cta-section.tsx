"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Zap, Shield, TrendingUp } from "lucide-react";

// Floating particle
function Particle({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) {
    return (
        <motion.div
            className="absolute rounded-full bg-[#16ACAB]/20 pointer-events-none"
            style={{ left: x, top: y, width: size, height: size }}
            animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.2, 1],
            }}
            transition={{
                duration: 4 + delay,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
            }}
        />
    );
}

const particles = [
    { delay: 0, x: "8%", y: "20%", size: 6 },
    { delay: 0.5, x: "15%", y: "70%", size: 10 },
    { delay: 1, x: "25%", y: "40%", size: 4 },
    { delay: 1.5, x: "75%", y: "25%", size: 8 },
    { delay: 0.8, x: "85%", y: "65%", size: 5 },
    { delay: 2, x: "90%", y: "15%", size: 12 },
    { delay: 1.2, x: "60%", y: "80%", size: 6 },
    { delay: 0.3, x: "45%", y: "10%", size: 9 },
    { delay: 1.8, x: "35%", y: "85%", size: 5 },
    { delay: 2.5, x: "70%", y: "50%", size: 4 },
];

const stats = [
    { icon: Zap, label: "10x", sublabel: "Faster Deployments" },
    { icon: TrendingUp, label: "300%", sublabel: "Revenue Growth" },
    { icon: Shield, label: "99.9%", sublabel: "Uptime Guaranteed" },
];

export default function CTASection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
    const prefersReducedMotion = useReducedMotion();

    return (
        <section
            ref={sectionRef}
            className="relative bg-black overflow-hidden py-14"
            aria-label="Call to Action"
        >
            {/* Animated grid background */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(0,204,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,204,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Large glowing orbs */}
            <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#16ACAB]/5 blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-[#16ACAB]/8 blur-[80px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#16ACAB]/3 blur-[120px] pointer-events-none" />

            {/* Floating particles */}
            {!prefersReducedMotion && particles.map((p, i) => (
                <Particle key={i} {...p} />
            ))}

            {/* Content */}
            <div className="relative z-10 container mx-auto max-w-7xl">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="flex justify-center mb-8"
                >
                    <span className="inline-flex items-center gap-2 border border-accent/30 bg-accent/10 text-accent text-sm font-medium px-4 py-1.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        Enterprise AI — Live & Ready
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-center text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-4"
                >
                    Stop Losing Revenue{" "}
                    <br className="hidden md:block" />
                    to{" "}
                    <span
                        className="relative inline-block"
                        style={{
                            backgroundImage: "linear-gradient(90deg, #16ACAB 0%, #a78bfa 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        Slow Conversations
                    </span>
                </motion.h2>

                {/* Sub-copy */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-center text-gray-400 text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed"
                >
                    The Vertical AI Enterprise OS turns every customer touchpoint into a
                    high-converting conversation — automatically, at scale, in real time.
                </motion.p>


                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    {/* Primary */}
                    <Link
                        href="/"
                        className="group relative overflow-hidden rounded-xl px-8 py-4 font-semibold text-black text-base flex items-center gap-2 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,204,255,0.5)]"
                        style={{ background: "linear-gradient(135deg, #16ACAB 0%, #6ee7ff 100%)" }}
                    >
                        {/* Shine sweep on hover */}
                        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 pointer-events-none" />
                        Get Started Free
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    {/* Secondary */}
                    <Link
                        href="/"
                        className="group relative rounded-xl px-8 py-4 font-semibold text-white text-base flex items-center gap-2 border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#16ACAB]/50 transition-all duration-300"
                    >
                        Book a Live Demo
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#16ACAB]" />
                    </Link>
                </motion.div>

                {/* Fine print */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.55 }}
                    className="text-center text-gray-600 text-sm mt-6"
                >
                    No credit card required &nbsp;·&nbsp; Setup in under 24 hours &nbsp;·&nbsp; SOC 2 Compliant
                </motion.p>
            </div>
        </section>
    );
}
