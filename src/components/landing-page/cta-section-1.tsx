"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useScroll, useMotionValueEvent, motion, AnimatePresence } from "framer-motion";
import { Cpu, RefreshCw, ArrowRightLeft, ArrowRight } from "lucide-react";

interface Strategy {
    id: string;
    name: string;
    activeColor: string;
    iconType: "chip" | "refresh" | "exchange";
}

const strategies: Strategy[] = [
    {
        id: "analyze",
        name: "Analyze",
        activeColor: "#3BB6B1",
        iconType: "chip",
    },
    {
        id: "automate",
        name: "Automate",
        activeColor: "#16ACAB",
        iconType: "refresh",
    },
    {
        id: "orchestrate",
        name: "Orchestrate",
        activeColor: "#0C96A6",
        iconType: "exchange",
    },
];




export default function CTASection1() {
    const [activeIndex, setActiveIndex] = useState(0);
    // Ref to track active index for canvas animation without re-triggering effect
    const activeIndexRef = useRef(0);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLElement>(null);
    const sectionRef = useRef<HTMLDivElement>(null);
    const angleRef = useRef<number | null>(null); // Start with null to init
    const [isInView, setIsInView] = useState(false);
    const [scale, setScale] = useState(1);

    // Sync ref with state
    useEffect(() => {
        activeIndexRef.current = activeIndex;
    }, [activeIndex]);

    // Scroll progress for the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Update active index based on scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        // Map 0-1 to 0-(length-1)
        // We want the last item to be active for the final portion of the scroll
        const count = strategies.length;
        const segmentSize = 1 / count;

        let index = Math.floor(latest / segmentSize);

        // Clamp to valid range
        if (index < 0) index = 0;
        if (index >= count) index = count - 1;

        if (activeIndexRef.current !== index) {
            setActiveIndex(index);
        }
    });

    useEffect(() => {
        const handleResize = () => {
            // Calculate scale based on window width, targeting 1000px base width
            // Subtracting some padding (40px) to ensure it fits comfortably
            const newScale = Math.min((window.innerWidth - 32) / 1000, 1);
            setScale(Math.max(newScale, 0.3)); // Minimum scale to prevent disappearing
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isInView) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { alpha: false }); // Optimize for no transparency on canvas itself if possible, but we need transparent background. changing back to standard
        if (!ctx) return;

        // Cap DPR at 2 for performance
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = 1400; // Increased from 1000
        const height = 400; // Reduced from 600

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.scale(dpr, dpr);

        /* --- Geometry --- */
        const centerX = width / 2;
        const centerY = height * 0.88; // Lower center for flatter arc

        const outerRadius = 280; // Reduced from 380
        const innerRadius = 210; // Reduced from 300

        const spreadAngle = Math.PI; // 180°
        const startAngle = Math.PI; // left → right

        const gap = 0.045;
        const segmentAngle = (spreadAngle - gap * 2) / 3;

        let animationFrameId: number;

        const render = () => {
            // Access ref directly
            const currentIndex = activeIndexRef.current;

            const targetAngle =
                startAngle + currentIndex * (segmentAngle + gap) + segmentAngle / 2;

            if (angleRef.current === null) {
                angleRef.current = targetAngle;
            }

            if (angleRef.current !== null) {
                const diff = targetAngle - angleRef.current;
                angleRef.current += diff * 0.05;
            }
            const currentNeedleAngle = angleRef.current || targetAngle;

            ctx.clearRect(0, 0, width, height);

            // Background fill for dark theme
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, width, height);

            /* --- Decorative Rings --- */
            ctx.strokeStyle = "rgba(255,255,255,0.05)";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.arc(centerX, centerY, innerRadius - 30, Math.PI, 0);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(centerX, centerY, outerRadius + 25, Math.PI, 0);
            ctx.stroke();

            /* --- Segments --- */
            strategies.forEach((strategy, index) => {
                const segStart = startAngle + index * (segmentAngle + gap);
                const segEnd = segStart + segmentAngle;
                const isActive = index === currentIndex;

                ctx.beginPath();
                ctx.arc(centerX, centerY, outerRadius, segStart, segEnd);
                ctx.arc(centerX, centerY, innerRadius, segEnd, segStart, true);
                ctx.closePath();

                if (isActive) {
                    const grad = ctx.createRadialGradient(
                        centerX,
                        centerY,
                        innerRadius,
                        centerX,
                        centerY,
                        outerRadius
                    );
                    grad.addColorStop(0, `${strategy.activeColor}30`);
                    grad.addColorStop(1, `${strategy.activeColor}70`);
                    ctx.fillStyle = grad;
                    ctx.fill();

                    // Primary Glow
                    ctx.lineWidth = 3;
                    ctx.strokeStyle = strategy.activeColor;
                    ctx.shadowColor = strategy.activeColor;
                    ctx.shadowBlur = 50;
                    ctx.stroke();

                    // Secondary (Outer) Glow Layer
                    ctx.save();
                    ctx.shadowBlur = 100;
                    ctx.globalAlpha = 0.6;
                    ctx.lineWidth = 4;
                    ctx.stroke();
                    ctx.restore();

                    ctx.shadowBlur = 0;
                } else {
                    ctx.fillStyle = "rgba(255,255,255,0.025)";
                    ctx.fill();
                    ctx.strokeStyle = "rgba(255,255,255,0.12)";
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            });

            /* --- Vertical Needle --- */
            const endX =
                centerX + Math.cos(currentNeedleAngle) * (innerRadius - 22);
            const endY =
                centerY + Math.sin(currentNeedleAngle) * (innerRadius - 22);

            ctx.beginPath();
            ctx.moveTo(centerX, centerY - 35);
            ctx.lineTo(endX, endY);
            ctx.strokeStyle = strategies[currentIndex].activeColor;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(endX, endY, 3, 0, Math.PI * 2);
            ctx.fillStyle = strategies[currentIndex].activeColor;
            ctx.fill();

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => cancelAnimationFrame(animationFrameId);
    }, [isInView]); // Dependencies: only start/stop if visibility changes. don't reset on activeIndex change

    const activeStrategy = strategies[activeIndex];

    return (
        <section ref={containerRef} className="relative h-[400vh] bg-black">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                <div
                    className="relative w-full max-w-full flex justify-center"
                    style={{ height: 400 * scale }}
                >
                    <div
                        className="relative origin-[top_center]"
                        style={{
                            width: 1400,
                            height: 400,
                            transform: `scale(${scale})`
                        }}
                    >
                        <canvas
                            ref={canvasRef}
                            className="absolute left-0 top-0"
                            style={{ width: 1400, height: 400 }}
                        />

                        {/* Lucide Icons Overlay */}
                        <div className="absolute inset-0 pointer-events-none">
                            {strategies.map((strategy, index) => {
                                const width = 1400;
                                const height = 400;
                                const centerX = width / 2;
                                const centerY = height * 0.88;
                                const outerRadius = 280;
                                const innerRadius = 210;
                                const midRadius = (innerRadius + outerRadius) / 2;

                                const spreadAngle = Math.PI;
                                const startAngle = Math.PI;
                                const gap = 0.045;
                                const segmentAngle = (spreadAngle - gap * 2) / 3;

                                const segStart = startAngle + index * (segmentAngle + gap);
                                const segEnd = segStart + segmentAngle;
                                const midAngle = (segStart + segEnd) / 2;

                                const x = centerX + Math.cos(midAngle) * midRadius;
                                const y = centerY + Math.sin(midAngle) * midRadius;

                                const isActive = index === activeIndex;

                                return (
                                    <div
                                        key={strategy.id}
                                        className="absolute flex items-center justify-center transition-all duration-300"
                                        style={{
                                            left: x,
                                            top: y,
                                            width: '40px',
                                            height: '40px',
                                            transform: `translate(-50%, -50%) rotate(${midAngle + Math.PI / 2}rad)`,
                                            color: isActive ? strategy.activeColor : 'rgba(255,255,255,0.2)',
                                            opacity: isActive ? 1 : 0.4,
                                        }}
                                    >
                                        {strategy.iconType === "chip" && <Cpu size={32} />}
                                        {strategy.iconType === "refresh" && <RefreshCw size={32} />}
                                        {strategy.iconType === "exchange" && <ArrowRightLeft size={32} />}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center z-10 mt-8 mb-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col items-center mb-4"
                        >
                            <span
                                className="text-2xl tracking-widest uppercase transition-colors duration-300 font-bold"
                                style={{
                                    color: activeStrategy.activeColor,
                                    textShadow: `0 0 20px ${activeStrategy.activeColor}80`
                                }}
                            >
                                {activeStrategy.name}
                            </span>
                        </motion.div>
                    </AnimatePresence>


                    {/* <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight text-center">
                        Ready to Automate Your Trading Strategy?
                    </h2> */}

                    <h2 className="text-xl md:text-2xl font-bold text-white mb-4 tracking-tight text-center mt-2">
                        Stop managing fragmented tools. Start deploying<br /> smarter, faster, and data-driven strategies with CloudBankin.
                    </h2>

                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: `0 0 30px -5px ${activeStrategy.activeColor}40` }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-4 bg-primary text-white rounded-full font-bold text-lg transition-all duration-300 shadow-lg shadow-black/20 flex items-center gap-3 border border-white/10"
                    >
                        <span>Start Your Free Strategy Build</span>
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                    <br />
                    <br />
                    <br />

                </div>
            </div>
        </section>
    );
}
