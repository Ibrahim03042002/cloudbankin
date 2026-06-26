"use client";

import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// ── Animated counter ────────────────────────────────────────────
function AnimatedNumber({ value, className }: { value: string; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: false, margin: "-50px" });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { stiffness: 60, damping: 15 });
    const [displayValue, setDisplayValue] = useState("0");
    const numericPart = parseFloat(value.replace(/[^0-9.]/g, ""));
    const suffix = value.replace(/[0-9.]/g, "");

    useEffect(() => {
        motionValue.set(isInView ? numericPart : 0);
    }, [isInView, numericPart, motionValue]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            setDisplayValue(
                value.includes(".")
                    ? latest.toFixed(1) + suffix
                    : Math.round(latest).toString() + suffix
            );
        });
    }, [springValue, suffix, value]);

    return <span ref={ref} className={className}>{displayValue}</span>;
}

// ── Testimonial data ────────────────────────────────────────────
const groupA = [
    {
        quote: "CloudBankin transformed how we execute quantitative strategies. The backtesting engine is incredibly accurate and the deployment process is seamless.",
        name: "Head of Trading",
        role: "Asset Management Firm",
        tag: "Hedge Fund",
        img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&auto=format&fit=crop",
    },
    {
        quote: "The infrastructure stability and analytics depth helped us optimize portfolio performance significantly.",
        name: "Lead Quant Trader",
        role: "Proprietary Trading",
        tag: "Prop Firm",
        img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&auto=format&fit=crop",
    },
];

const groupB = [
    {
        quote: "We scaled our trading operations without worrying about latency or server limits. CloudBankin handles millions of data points flawlessly.",
        name: "Director of Algo Trading",
        role: "Global Bank",
        tag: "Banking",
        img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&auto=format&fit=crop",
    },
    {
        quote: "Deploying multi-asset strategies across 5 exchanges used to take weeks. Now it takes a single click from the dashboard.",
        name: "Portfolio Manager",
        role: "Multi-Strategy Fund",
        tag: "Execution",
        img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop",
    },
];

// ── Reusable auto-slider ─────────────────────────────────────────
function TestimonialSlider({ items, intervalMs }: { items: typeof groupA; intervalMs: number }) {
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setIdx((p) => (p + 1) % items.length), intervalMs);
        return () => clearInterval(t);
    }, [items.length, intervalMs]);

    const current = items[idx];

    return (
        <div className="md:col-span-2 bg-gray-100 border border-gray-100 rounded-3xl p-6 relative min-h-[280px] flex flex-col overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="flex gap-5 flex-1"
                >
                    <img
                        src={current.img}
                        alt={current.name}
                        className="w-24 lg:w-36 rounded-2xl object-cover hidden sm:block flex-shrink-0 self-stretch"
                    />
                    <div className="flex flex-col justify-between flex-1">
                        <p className="text-lg lg:text-xl text-gray-800 font-medium leading-relaxed mb-4">
                            &ldquo;{current.quote}&rdquo;
                        </p>
                        <div className="flex items-end justify-between">
                            <div>
                                <h4 className="font-bold text-gray-900 text-lg">{current.name}</h4>
                                <div className="text-gray-500 text-sm">{current.role}</div>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 bg-white px-3 py-1.5 rounded-full border border-gray-200">
                                {current.tag}
                            </span>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Dot indicators */}
            <div className="flex gap-2 mt-5">
                {items.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIdx(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-primary" : "w-1.5 bg-gray-300"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}

// ── Main section ─────────────────────────────────────────────────
export default function CounterTestimonials() {
    return (
        <section className="py-20 bg-white overflow-hidden text-black">
            <div className="container mx-auto px-4 max-w-7xl">

                {/* Header */}
                <div className="flex flex-col items-start mb-16 text-left max-w-5xl">
                    <div className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        Built for Speed, Scale & Reliability
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold leading-[1.2]">
                        Our Customers Love the Results, <br />
                        <span className="text-primary">Trusted by Leading Firms Worldwide.</span>
                    </h2>
                </div>

                {/* Bento grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    {/* ── Row 1 ─────────────────────────────────── */}
                    {/* Stat: 100K+ */}
                    <div className="group bg-primary/10 rounded-3xl p-8 transition-transform hover:-translate-y-1 hover:shadow-lg min-h-[280px] flex flex-col justify-between">
                        <div>
                            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                                <AnimatedNumber value="10M+" />
                            </div>
                            <div className="text-lg font-bold text-primary">Data Points/Day</div>
                        </div>
                        <p className="text-sm text-primary/70 leading-snug mt-8">
                            High-resolution market data processed flawlessly in record time.
                        </p>
                    </div>

                    {/* Stat: 48h */}
                    <div className="group bg-accent/10 rounded-3xl p-8 transition-transform hover:-translate-y-1 hover:shadow-lg min-h-[280px] flex flex-col justify-between">
                        <div>
                            <div className="text-4xl lg:text-5xl font-bold text-accent mb-2">
                                <AnimatedNumber value="<1s" />
                            </div>
                            <div className="text-lg font-bold text-accent">Execution Speed</div>
                        </div>
                        <p className="text-sm text-accent/70 leading-snug mt-8">
                            Sub-second execution speeds prioritizing zero slippage and latency.
                        </p>
                    </div>

                    {/* Testimonial slider A — BFSI & Telecom */}
                    <TestimonialSlider items={groupA} intervalMs={4000} />

                    {/* ── Row 2 ─────────────────────────────────── */}
                    {/* Testimonial slider B — Healthcare & E-commerce */}
                    <TestimonialSlider items={groupB} intervalMs={5200} />

                    {/* Stat: 30% */}
                    <div className="group bg-primary/10 rounded-3xl p-8 transition-transform hover:-translate-y-1 hover:shadow-lg min-h-[280px] flex flex-col justify-between">
                        <div>
                            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                                <AnimatedNumber value="50+" />
                            </div>
                            <div className="text-lg font-bold text-primary">Global Markets</div>
                        </div>
                        <p className="text-sm text-primary/70 leading-snug mt-8">
                            Consistent multi-market connectivity across all integrated exchanges.
                        </p>
                    </div>

                    {/* Stat: 99.9% */}
                    <div className="group bg-accent/10 rounded-3xl p-8 transition-transform hover:-translate-y-1 hover:shadow-lg min-h-[280px] flex flex-col justify-between">
                        <div>
                            <div className="text-4xl lg:text-5xl font-bold text-accent mb-2">
                                <AnimatedNumber value="SOC2" />
                            </div>
                            <div className="text-lg font-bold text-accent">Security Standard</div>
                        </div>
                        <p className="text-sm text-accent/70 leading-snug mt-8">
                            Enterprise-level encrypted architecture out of the box.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
