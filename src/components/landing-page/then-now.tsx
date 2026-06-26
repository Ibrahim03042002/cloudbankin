"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, ChevronsLeftRight, X } from "lucide-react";
import oldWay from "@/assets/Landing-page/old-way.webp"
import newWay from "@/assets/Landing-page/New-way.webp"
import MobileoldWay from "@/assets/Landing-page/old-way.webp"
import MobilenewWay from "@/assets/Landing-page/New-way.webp"

export default function ThenNow() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleMove = useCallback(
        (clientX: number) => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const x = clientX - rect.left;
            const percentage = (x / rect.width) * 100;
            setSliderPosition(Math.min(Math.max(percentage, 0), 100));
        },
        []
    );

    const onMouseMove = useCallback(
        (e: React.MouseEvent | MouseEvent) => {
            if (!isDragging) return;
            handleMove(e.clientX);
        },
        [isDragging, handleMove]
    );

    const onTouchMove = useCallback(
        (e: React.TouchEvent | TouchEvent) => {
            if (!isDragging) return;
            handleMove(e.touches[0].clientX);
        },
        [isDragging, handleMove]
    );

    useEffect(() => {
        if (isDragging) {
            window.addEventListener("mousemove", onMouseMove as any);
            window.addEventListener("mouseup", () => setIsDragging(false));
            window.addEventListener("touchmove", onTouchMove as any);
            window.addEventListener("touchend", () => setIsDragging(false));
        } else {
            window.removeEventListener("mousemove", onMouseMove as any);
            window.removeEventListener("mouseup", () => setIsDragging(false));
            window.removeEventListener("touchmove", onTouchMove as any);
            window.removeEventListener("touchend", () => setIsDragging(false));
        }
        return () => {
            window.removeEventListener("mousemove", onMouseMove as any);
            window.removeEventListener("mouseup", () => setIsDragging(false));
            window.removeEventListener("touchmove", onTouchMove as any);
            window.removeEventListener("touchend", () => setIsDragging(false));
        };
    }, [isDragging, onMouseMove, onTouchMove]);

    const stats = [
        {
            old: "Manual calls",
            new: "Automated voice outreach",
        },
        {
            old: "High manpower",
            new: "Real-time intelligence",
        },
        {
            old: "Delayed response",
            new: "Connected CRM insights",
        },
        {
            old: "Disconnected data",
            new: "Reduced cost per interaction",
        },
    ];

    return (
        <section className="py-20 md:py-32 bg-background relative overflow-hidden" id="why-evra">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-left mb-16 max-w-7xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        Then vs Now
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        LEGACY TO <span className="text-primary">AI</span>
                    </h2>
                </motion.div>

                {/* Comparison Slider */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="relative w-full max-w-7xl mx-auto aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-border select-none group"
                    ref={containerRef}
                    onMouseDown={() => setIsDragging(true)}
                    onTouchStart={() => setIsDragging(true)}
                >
                    {/* After Image (Background) */}
                    <div className="absolute inset-0 w-full h-full bg-slate-100">
                        <Image
                            src={isMobile ? MobilenewWay : newWay}
                            alt="Lendkraft AI Way"
                            fill
                            className="object-cover object-center"
                            priority
                        />
                        {/* Label */}
                        <div className="absolute top-6 right-6 z-20">
                            <div className="bg-black/40 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-xl">
                                AI-Enabled Business
                            </div>
                        </div>
                    </div>

                    {/* Before Image (Foreground - Clipped) */}
                    <div
                        className="absolute inset-0 w-full h-full bg-slate-900"
                        style={{
                            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                        }}
                    >
                        <Image
                            src={isMobile ? MobileoldWay : oldWay}
                            alt="Traditional Way"
                            fill
                            className="object-cover object-center"
                            priority
                        />
                        {/* Label */}
                        <div className="absolute top-6 left-6 z-20">
                            <div className="bg-black/60 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-xl">
                                Traditional Business
                            </div>
                        </div>

                        {/* Dark Overlay for contrast if needed */}
                        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                    </div>

                    {/* Slider Handle */}
                    <div
                        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-30 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                        style={{ left: `${sliderPosition}%` }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-xl transform transition-transform group-hover:scale-110">
                            <ChevronsLeftRight className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                        </div>
                    </div>

                    {/* Instruction Overlay (fades out) */}
                    <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-xs md:text-sm font-medium backdrop-blur transition-opacity duration-500 pointer-events-none ${isDragging ? 'opacity-0' : 'opacity-100'}`}>
                        Drag to compare
                    </div>
                </motion.div>

                {/* Comparison Stats Grid */}
                <div className="max-w-7xl mx-auto mt-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center group"
                            >
                                {/* THEN */}
                                <div className="mb-4">
                                    <p className="text-sm font-medium text-gray-400 line-through decoration-red-300/50 decoration-2">{stat.old}</p>
                                </div>
                                {/* NOW */}
                                <div>
                                    <p className="text-base font-bold text-gray-900">{stat.new}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
