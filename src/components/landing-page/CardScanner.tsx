"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "motion/react";
import {
    AlertCircle,
    Database,
    PhoneCall,
    Clock,
    ShieldAlert,
    FileWarning,
    TrendingDown,
    Users,
    FileText,
    Mic,
    MessageSquare,
    ShieldCheck,
    Zap,
    BarChart3,
    CheckCircle2,
    Cpu,
    ArrowRight
} from "lucide-react";
import iconLogo from "@/assets/icon-logo.png";

const ISSUES = [
    { label: "Fragmented APIs", icon: Database, desc: "Siloed data architecture", ox: -140, oy: -280 },
    { label: "Execution Lag", icon: Clock, desc: "Inconsistent engagement", ox: 140, oy: -180 },
    { label: "Disconnected Data", icon: Database, desc: "Broken trading journeys", ox: -160, oy: -80 },
    { label: "High Slippage", icon: TrendingDown, desc: "Inefficient execution", ox: 160, oy: 20 },
    { label: "Delayed Decisions", icon: Clock, desc: "Stale data insights", ox: -140, oy: 140 },
    { label: "Compliance Risk", icon: ShieldAlert, desc: "Manual audit trails", ox: 140, oy: 260 },
];

const OUTCOMES = [
    { label: "Automated Execution", icon: Zap, desc: "AI-driven trading" },
    { label: "Real-Time Analytics", icon: BarChart3, desc: "Immediate data visibility" },
    { label: "Unified Ecosystem", icon: Database, desc: "Seamless integration" },
    { label: "Optimized Performance", icon: TrendingDown, desc: "Reduced slippage" },
    { label: "Faster Decisions", icon: Clock, desc: "Agile operations" },
    { label: "Scalable Operations", icon: Zap, desc: "Infinite growth potential" },
    { label: "Compliance Ready", icon: ShieldCheck, desc: "Automated safeguards" },
    { label: "Intelligent Reports", icon: FileText, desc: "Advanced analytics" },
];

const AI_AGENTS = [
    { label: "Execution Engine", icon: Cpu },
    { label: "Backtesting Core", icon: Database },
    { label: "Risk Manager", icon: ShieldCheck },
    { label: "Analytics Hub", icon: BarChart3 },
];

const IssueCard = ({ label, icon: Icon, desc, style }: any) => (
    <motion.div
        style={style}
        className="absolute flex items-center gap-4 p-4 bg-white border border-red-100 rounded-xl shadow-sm hover:shadow-md transition-shadow group w-64"
    >
        <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-red-50 group-hover:bg-red-600 transition-colors">
            <Icon className="w-5 h-5 text-red-600 group-hover:text-white transition-colors" />
        </div>
        <div>
            <h4 className="text-sm font-semibold text-slate-800 leading-tight">{label}</h4>
            <p className="text-[10px] text-slate-500 mt-1">{desc}</p>
        </div>
    </motion.div>
);

const OutcomeCard = ({ label, icon: Icon, desc, index, progress }: any) => {
    const opacity = useTransform(progress, [0.75 + index * 0.02, 0.8 + index * 0.02], [0, 1]);
    const x = useTransform(progress, [0.75 + index * 0.02, 0.8 + index * 0.02], [20, 0]);

    return (
        <motion.div
            style={{ opacity, x }}
            className="flex items-center gap-4 p-4 bg-white border border-green-100 rounded-xl shadow-sm hover:shadow-md transition-shadow group"
        >
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-50 group-hover:bg-green-600 transition-colors">
                <Icon className="w-5 h-5 text-green-600 group-hover:text-white transition-colors" />
            </div>
            <div>
                <h4 className="text-sm font-semibold text-slate-800">{label}</h4>
                <p className="text-xs text-slate-500">{desc}</p>
            </div>
        </motion.div>
    );
};

export default function CardScanner() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const headlineA = useTransform(smoothProgress, [0, 0.2], [1, 0]);
    const headlineB = useTransform(smoothProgress, [0.2, 0.25, 0.45, 0.5], [0, 1, 1, 0]);
    const headlineC = useTransform(smoothProgress, [0.5, 0.55, 0.75, 0.8], [0, 1, 1, 0]);
    const headlineD = useTransform(smoothProgress, [0.8, 0.85], [0, 1]);

    // Center Layer animations
    const aiLayerScale = useTransform(smoothProgress, [0.45, 0.55, 0.7, 0.8], [0.8, 1, 1, 0.9]);
    const aiLayerOpacity = useTransform(smoothProgress, [0.45, 0.55, 0.9, 1], [0, 1, 1, 0.8]);
    const aiLayerGlow = useTransform(smoothProgress, [0.55, 0.65, 0.75], [0, 1, 0.5]);

    return (
        <section ref={containerRef} className="relative h-[600vh] bg-white">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col">
                {/* Headlines */}
                <div className="absolute top-5 left-0 w-full px-10 text-center z-50">
                    <div className="relative h-24 max-w-4xl mx-auto">
                        <motion.div style={{ opacity: headlineA }} className="absolute inset-0 flex flex-col items-center">
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                                To Build, Backtest & Execute
                            </h2>
                            <p className="mt-2 text-xl text-primary font-medium">Strategies Across Markets</p>
                        </motion.div>

                        <motion.div style={{ opacity: headlineB }} className="absolute inset-0 flex flex-col items-start">
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                                Fragmented Tools Create Friction.
                            </h2>
                            <p className="mt-2 text-lg text-slate-500 max-w-2xl">
                                Manual processes. Isolated data. Reactive decision-making.
                            </p>
                        </motion.div>

                        <motion.div style={{ opacity: headlineC }} className="absolute inset-0 flex flex-col items-start">
                            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-900">
                                We Provide Complete Infrastructure.
                            </h2>
                        </motion.div>

                        <motion.div style={{ opacity: headlineD }} className="absolute inset-0 flex flex-col items-start">
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                                From Strategy Creation to Execution.
                            </h2>
                        </motion.div>
                    </div>
                </div>

                {/* Main Animation Area */}
                <div className="flex-1 relative w-full flex items-center justify-between px-12 md:px-24">
                    {/* Left Column: Issues */}
                    <div className="relative w-1/3 h-full flex flex-col justify-center gap-4">
                        {ISSUES.map((issue, i) => {
                            // Use stable offsets from the array instead of Math.random() in render
                            const x = useTransform(smoothProgress, [0, 0.35, 0.55], [issue.ox, 0, 450]);
                            const y = useTransform(smoothProgress, [0, 0.35, 0.55], [issue.oy, 0, 0]);
                            const opacity = useTransform(smoothProgress, [0, 0.1, 0.45, 0.55], [0, 1, 1, 0]);
                            const scale = useTransform(smoothProgress, [0, 0.45, 0.55], [0.8, 1, 0.2]);

                            return (
                                <IssueCard
                                    key={i}
                                    {...issue}
                                    style={{ x, y, opacity, scale }}
                                />
                            );
                        })}
                    </div>

                    <div className="relative w-1/3 h-full flex flex-col items-center justify-center gap-8">
                        <motion.div
                            style={{ scale: aiLayerScale, opacity: aiLayerOpacity }}
                            className="relative w-72 h-[30rem] rounded-[3rem] bg-white/40 border border-blue-200/50 backdrop-blur-2xl flex flex-col items-center p-8 shadow-2xl overflow-hidden"
                        >
                            {/* Inner Glow */}
                            <motion.div
                                style={{ opacity: aiLayerGlow }}
                                className="absolute inset-0 bg-blue-400/10 blur-[60px]"
                            />

                            <div className="relative z-10 w-full h-full flex flex-col items-center justify-between">
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                                        <div className="relative">
                                            <img
                                                src={iconLogo.src}
                                                alt="CloudBankin"
                                                className="w-16 h-16 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                                            />
                                            <motion.div
                                                animate={{ opacity: [0.3, 0.7, 0.3] }}
                                                transition={{ duration: 3, repeat: Infinity }}
                                                className="absolute inset-0 blur-xl rounded-full -z-10"
                                            />
                                        </div>
                                    </div>
                                    <h3 className="mt-6 font-bold text-slate-900 text-center text-lg tracking-tight">
                                        CloudBankin <br /> LAYER
                                    </h3>
                                </div>

                                <div className="flex flex-col gap-3 w-full">
                                    {AI_AGENTS.map((agent, i) => (
                                        <motion.div
                                            key={i}
                                            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.9)" }}
                                            className="flex items-center gap-3 px-4 py-3 bg-white/80 rounded-xl border border-white shadow-sm cursor-default transition-colors"
                                        >
                                            <agent.icon className="w-5 h-5 text-primary" />
                                            <span className="text-xs font-bold text-slate-700">{agent.label}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                    </div>

                    {/* Right Column: Outcomes */}
                    <div className="relative w-[40%] h-full flex items-center justify-center">
                        <div className="grid grid-cols-2 gap-4 w-full">
                            {OUTCOMES.slice(0, 4).map((outcome, i) => (
                                <OutcomeCard
                                    key={i}
                                    index={i}
                                    {...outcome}
                                    progress={smoothProgress}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Connecting Lines (Background) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 1200 800" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="line-gradient-l" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#fe772c" stopOpacity="0" />
                                <stop offset="50%" stopColor="#fe772c" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="#16ACAB" stopOpacity="1" />
                            </linearGradient>
                            <linearGradient id="line-gradient-r" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#16ACAB" stopOpacity="1" />
                                <stop offset="100%" stopColor="#16ACAB" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        {/* Left to Center Funnel Lines */}
                        {[...Array(15)].map((_, i) => {
                            const startY = 100 + i * 42;
                            const controlX1 = 300 + (i % 3) * 50;
                            return (
                                <motion.path
                                    key={`line-l-${i}`}
                                    d={`M 150 ${startY} C ${controlX1} ${startY}, 450 400, 600 400`}
                                    fill="none"
                                    stroke="url(#line-gradient-l)"
                                    strokeWidth="1.5"
                                    style={{
                                        pathLength: useTransform(smoothProgress, [0.35, 0.55], [0, 1]),
                                        opacity: useTransform(smoothProgress, [0.35, 0.45, 0.6], [0, 0.8, 0])
                                    }}
                                />
                            );
                        })}
                        {/* Center to Right Lines */}
                        {OUTCOMES.slice(0, 4).map((_, i) => {
                            const row = Math.floor(i / 2);
                            const col = i % 2;
                            const targetY = 300 + row * 150;
                            const targetX = 850 + col * 150;

                            return (
                                <motion.path
                                    key={`line-r-${i}`}
                                    d={`M 600 400 C 700 400, 800 ${targetY}, ${targetX} ${targetY}`}
                                    fill="none"
                                    stroke="url(#line-gradient-r)"
                                    strokeWidth="2"
                                    style={{
                                        pathLength: useTransform(smoothProgress, [0.65, 0.85], [0, 1]),
                                        opacity: useTransform(smoothProgress, [0.65, 0.8, 0.9], [0, 0.9, 0])
                                    }}
                                />
                            );
                        })}
                    </svg>
                </div>
            </div>


        </section>
    );
}
