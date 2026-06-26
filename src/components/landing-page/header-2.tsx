"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";


// Intro Overlay Component
function IntroOverlay({ onComplete }: { onComplete: () => void }) {
    const [animationStep, setAnimationStep] = useState(0); // 0: blink in, 1: fly out

    useEffect(() => {
        // Start exit animation after initial blink sequence
        const timer = setTimeout(() => {
            setAnimationStep(1);
        }, 1200); // Wait for blink in + hold

        const completeTimer = setTimeout(() => {
            onComplete();
        }, 2200); // 1.2s + exit animation duration (wait a bit less to start fade out)

        return () => {
            clearTimeout(timer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    const letterVariants = {
        hidden: { opacity: 0, y: 0 },
        visible: {
            opacity: [0, 1, 0, 1, 0, 1], // Flicker effect
            transition: {
                duration: 0.8,
                times: [0, 0.1, 0.2, 0.3, 0.5, 1],
                ease: "linear" as const,
            }
        },
        exit: {
            y: -100,
            opacity: 0,
            filter: "blur(10px)",
            transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1] as [number, number, number, number]
            }
        }
    };

    const containerVariants = {
        visible: {
            transition: {
                staggerChildren: 0.05
            }
        },
        exit: {
            transition: {
                staggerChildren: 0.05,
                staggerDirection: 1
            }
        }
    };

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
        >
            <motion.div
                className="text-6xl md:text-8xl font-bold tracking-widest text-black font-orbitron"
                variants={containerVariants}
                initial="hidden"
                animate={animationStep === 0 ? "visible" : "exit"}
            >
                {"VERTICAL AI".split("").map((char, i) => (
                    <motion.span
                        key={i}
                        variants={letterVariants}
                        className="inline-block relative"
                        style={{
                            textShadow: "0 0 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.4)"
                        }}
                    >
                        {char}
                    </motion.span>
                ))}
            </motion.div>
        </motion.div>
    );
}

export default function HeroBanner() {
    const [animationState, setAnimationState] = useState<'intro' | 'reveal' | 'header' | 'hero'>('intro');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (animationState === 'reveal') {
            const timer = setTimeout(() => setAnimationState('header'), 1000);
            return () => clearTimeout(timer);
        }
    }, [animationState]);

    // Header Menu Items
    // Header Menu Items
    const menuItems = [
        { label: "About Us", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Products", href: "/products" },
        { label: "Clients", href: "/clients" },
        { label: "Resources", href: "/resources" },
        { label: "Contact", href: "/contact" },
        { label: "Get a Quote", href: "/quote" }
    ];
    const navigationLinks = menuItems.filter(item => item.label !== "Get a Quote");

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
            <AnimatePresence mode="wait">
                {animationState === 'intro' && (
                    <IntroOverlay onComplete={() => setAnimationState('reveal')} />
                )}
            </AnimatePresence>

            {/* Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "-100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-100%" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className={`fixed inset-0 z-[60] bg-[var(--background)] text-[var(--foreground)] flex flex-col menu-font-override`}
                        style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
                    >
                        <div className="absolute top-6 right-8">
                            <button
                                onClick={() => setIsMenuOpen(false)}
                                className="w-12 h-12 rounded-full border border-[var(--muted)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-black transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 container mx-auto px-8 md:px-16 py-12 flex flex-col md:flex-row">
                            {/* Left Column: Contact Info */}
                            <div className="w-full md:w-1/3 flex flex-col justify-center space-y-12">
                                <div>
                                    <h3 className="text-xl font-semibold mb-4 text-[var(--muted)] font-outfit">Send a message</h3>
                                    <p className="text-lg hover:text-[var(--accent)] cursor-pointer font-outfit">info@optimus.com</p>
                                    <p className="text-lg hover:text-[var(--accent)] cursor-pointer font-outfit">support@optimus.com</p>
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold mb-4 text-[var(--muted)] font-outfit">Call Us</h3>
                                    <p className="text-lg font-outfit">+1 234 567 8910</p>
                                    <p className="text-lg font-outfit">+1 987 654 3210</p>
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold mb-4 text-[var(--muted)] font-outfit">Visit Us</h3>
                                    <p className="text-lg font-outfit">
                                        Optimus HQ<br />
                                        123 Tech Park, Innovation Way<br />
                                        Silicon Valley, CA 94025
                                    </p>
                                </div>
                            </div>

                            {/* Right Column: Navigation */}
                            <div className="w-full md:w-2/3 flex flex-col justify-center mt-12 md:mt-0">
                                <ul className="space-y-6">
                                    {navigationLinks.map((item, index) => (
                                        <motion.li
                                            key={item.label}
                                            initial={{ opacity: 0, x: 50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 + (index * 0.1) }}
                                            className="group border-b border-[var(--muted)]/20 pb-4 cursor-pointer"
                                        >
                                            <Link href={item.href} className="flex items-center justify-between w-full" onClick={() => setIsMenuOpen(false)}>
                                                <span className="text-2xl md:text-4xl font-semibold group-hover:text-[var(--accent)] transition-colors font-outfit">
                                                    {item.label}
                                                </span>
                                                <span className="opacity-0 group-hover:opacity-100 transform translate-x-[-20px] group-hover:translate-x-0 transition-all duration-300 text-[var(--accent)]">
                                                    <ArrowRight size={32} />
                                                </span>
                                            </Link>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className={`pb-8 text-center space-x-8 text-[var(--muted)]`}>
                            {['FB', 'X', 'IN', 'LN'].map((social) => (
                                <a key={social} href="#" className="hover:text-[var(--accent)] transition-colors text-sm font-semibold tracking-wider">
                                    {social}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header Section (Pills) */}
            <div className="absolute top-0 left-0 right-0 z-40 px-6 py-6 flex justify-between items-start pointer-events-none">
                {/* Left Pill: Logo + Menu */}
                <div className="pointer-events-auto">
                    {(animationState === 'header' || animationState === 'hero') && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0, 1, 0, 1] }}
                            transition={{
                                duration: 0.8,
                                times: [0, 0.1, 0.2, 0.3, 0.5, 1],
                                ease: "linear",
                                delay: 0.5
                            }}
                            onAnimationComplete={() => setAnimationState("hero")}
                            className="flex items-center gap-4 bg-black text-white rounded-full px-3 py-4 shadow-[0_0_15px_rgba(0,0,0,0.6)]"
                        >

                            {/* Menu */}
                            <button
                                onClick={() => setIsMenuOpen(true)}
                                className="flex items-center gap-3 pr-4 transition-colors hover:text-[var(--accent)]"
                            >
                                <Menu size={22} className="text-primary" />
                                <span className="text-lg font-medium tracking-wide">
                                    Menu
                                </span>
                            </button>
                        </motion.div>
                    )}
                </div>


                {/* Right Pill: Theme + CTA */}
                <div className="pointer-events-auto">
                    {(animationState === 'header' || animationState === 'hero') && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0, 1, 0, 1] }}
                            transition={{
                                duration: 0.8,
                                times: [0, 0.1, 0.2, 0.3, 0.5, 1],
                                ease: "linear",
                                delay: 0.6
                            }}
                        >
                            <button
                                className="group flex items-center gap-3 text-white pl-6 pr-2 py-2 transition-all glow-border-btn"
                                style={{ "--btn-bg": "#000000" } as React.CSSProperties}
                            >
                                <span className="text-lg font-medium relative z-10">Let&apos;s Talk</span>
                                <div className="w-10 h-10 flex items-center justify-center relative z-10">
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    );
}
