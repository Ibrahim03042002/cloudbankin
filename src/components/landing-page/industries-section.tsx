"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
    Building2, HeartPulse, Radio, ShoppingCart,
    Home, Car, GraduationCap, Headphones,
    Banknote, Plane, Users,
    AlertTriangle, Cpu, Lightbulb, X, ArrowRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Metric { label: string; value: string; }

interface Industry {
    id: string;
    label: string;
    icon: React.ElementType;
    tagline: string;
    color: string;
    bgColor: string;
    problems: string[];
    solutions: string[];
    useCase: string;
    metrics: Metric[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const industries: Industry[] = [
    {
        id: "bfsi", label: "BFSI", icon: Building2,
        tagline: "Collections, KYC & Fraud",
        color: "#4f46e5", bgColor: "#eef2ff",
        problems: ["High call-centre costs for collections & KYC", "Manual loan follow-ups causing delays", "Fraud detection lag & compliance gaps"],
        solutions: ["AI Voice Agent for automated EMI reminders & collections", "Conversational AI for instant KYC onboarding via WhatsApp", "AI Risk Layer for real-time fraud scoring on every transaction"],
        useCase: "A leading NBFC deployed AI Voice Agents to handle 50,000 daily EMI reminder calls, reducing delinquency rate by 22% in 90 days.",
        metrics: [{ label: "Call Centre Cost", value: "↓ 40%" }, { label: "Collection Rate", value: "↑ 22%" }, { label: "KYC Time", value: "↓ 60%" }, { label: "Fraud Detection", value: "3× faster" }],
    },
    {
        id: "healthcare", label: "Healthcare", icon: HeartPulse,
        tagline: "Appointments & Patient Support",
        color: "#dc2626", bgColor: "#fef2f2",
        problems: ["Missed appointments & patient no-shows", "Overwhelmed front-desk with repetitive queries", "Delayed lab result communication"],
        solutions: ["AI Voice Agent for appointment reminders & rescheduling", "Conversational AI chatbot for symptom triage & FAQs", "Automated lab result dispatch via WhatsApp"],
        useCase: "A multi-city hospital chain cut no-show rates by 35% using AI-powered appointment reminders across voice and WhatsApp channels.",
        metrics: [{ label: "No-Show Rate", value: "↓ 35%" }, { label: "Front-desk Load", value: "↓ 50%" }, { label: "Patient Satisfaction", value: "↑ 28%" }, { label: "Response Time", value: "<2 sec" }],
    },
    {
        id: "telecom", label: "Telecom", icon: Radio,
        tagline: "Churn, Bills & Plan Upgrades",
        color: "#0891b2", bgColor: "#ecfeff",
        problems: ["High churn due to poor support experience", "Huge inbound call volume for bill queries", "Slow SIM activation & plan upgrade flows"],
        solutions: ["AI Voice Agent for bill explanation & payment reminders", "Conversational AI for plan upgrade nudges via app & web", "Predictive churn model to flag at-risk subscribers"],
        useCase: "A tier-1 telecom operator reduced inbound call volume by 42% by deflecting bill-related queries to an AI chatbot.",
        metrics: [{ label: "Inbound Calls", value: "↓ 42%" }, { label: "Churn Rate", value: "↓ 18%" }, { label: "ARPU Lift", value: "+12%" }, { label: "Activation Time", value: "↓ 70%" }],
    },
    {
        id: "ecommerce", label: "E-commerce", icon: ShoppingCart,
        tagline: "Cart Recovery & RTO Reduction",
        color: "#d97706", bgColor: "#fffbeb",
        problems: ["Cart abandonment with no recovery mechanism", "High RTO due to unverified addresses", "Manual order status queries flooding support"],
        solutions: ["AI Voice Agent for cart recovery outreach & COD confirmation", "Conversational AI for real-time order tracking via WhatsApp", "AI Insight Engine to predict and prevent RTO"],
        useCase: "A D2C brand recovered 18% of abandoned carts through personalised AI voice callbacks within 15 minutes of drop-off.",
        metrics: [{ label: "Cart Recovery", value: "+18%" }, { label: "RTO Rate", value: "↓ 25%" }, { label: "Support Tickets", value: "↓ 60%" }, { label: "CSAT Score", value: "+31%" }],
    },
    {
        id: "realestate", label: "Real Estate", icon: Home,
        tagline: "Lead Qualification & Follow-up",
        color: "#16a34a", bgColor: "#f0fdf4",
        problems: ["Slow lead follow-up losing hot prospects", "Agent bandwidth wasted on unqualified leads", "No 24/7 inquiry handling capability"],
        solutions: ["AI Voice Agent for instant lead callback & qualification", "Conversational AI chatbot for property discovery on website", "AI Insight Engine for scoring & prioritising hot leads"],
        useCase: "A real estate developer qualified 300% more leads per month by deploying AI that called back every inquiry within 60 seconds.",
        metrics: [{ label: "Lead Response Time", value: "<60 sec" }, { label: "Qualified Leads", value: "+300%" }, { label: "Agent Productivity", value: "+2×" }, { label: "Cost per Lead", value: "↓ 45%" }],
    },
    {
        id: "automotive", label: "Automotive", icon: Car,
        tagline: "Test Drives & Service Retention",
        color: "#7c3aed", bgColor: "#f5f3ff",
        problems: ["Test drive no-shows eating into sales targets", "Service reminders going unnoticed", "Low upsell on accessories & insurance"],
        solutions: ["AI Voice Agent for test drive scheduling & service reminders", "Conversational AI for financing queries & EMI calculations", "AI Insight Engine to identify upsell opportunities"],
        useCase: "An auto dealership network increased test drive bookings by 40% using AI-driven outreach to existing inquiry leads.",
        metrics: [{ label: "Test Drive Bookings", value: "+40%" }, { label: "Service Retention", value: "+27%" }, { label: "Upsell Revenue", value: "+19%" }, { label: "No-Show Rate", value: "↓ 32%" }],
    },
    {
        id: "edtech", label: "EdTech", icon: GraduationCap,
        tagline: "Enrolment & Course Completion",
        color: "#db2777", bgColor: "#fdf2f8",
        problems: ["Low demo-to-enrolment conversion rates", "Student drop-off mid-course with no intervention", "Manual fee reminders causing revenue leakage"],
        solutions: ["AI Voice Agent for personalised enrolment follow-ups", "Conversational AI for doubt-clearing & progress nudges", "AI Insight Engine to predict & prevent drop-offs"],
        useCase: "An online learning platform increased paid enrolments by 33% after AI voice agents followed up with free-trial users at optimal touchpoints.",
        metrics: [{ label: "Enrolment Rate", value: "+33%" }, { label: "Course Completion", value: "+21%" }, { label: "Fee Collection", value: "↑ 95%" }, { label: "Support Cost", value: "↓ 50%" }],
    },
    {
        id: "bpo", label: "BPO", icon: Headphones,
        tagline: "Scale, Quality & Cost Control",
        color: "#ea580c", bgColor: "#fff7ed",
        problems: ["Agent attrition driving up training costs", "Inconsistent quality across large agent pools", "Inability to scale capacity on-demand"],
        solutions: ["AI Voice Agent as first-line handler for Tier-1 queries", "Conversational AI for multichannel support deflection", "AI Insight Engine for real-time quality scoring"],
        useCase: "A BPO firm handling 2M calls/month deployed AI as Tier-1 layer, reducing human agent dependency by 38% while improving CSAT scores.",
        metrics: [{ label: "Agent Dependency", value: "↓ 38%" }, { label: "Cost per Contact", value: "↓ 44%" }, { label: "CSAT Score", value: "+26%" }, { label: "Scale Capacity", value: "10×" }],
    },
    {
        id: "microfinance", label: "Microfinance", icon: Banknote,
        tagline: "EMI Collection & Compliance",
        color: "#0f766e", bgColor: "#f0fdfa",
        problems: ["High delinquency due to delayed collections", "Field agent costs making small loans unviable", "Regulatory compliance reporting gaps"],
        solutions: ["AI Voice Agent for daily EMI nudges in regional languages", "Conversational AI for loan status & repayment on WhatsApp", "AI Risk Layer for automated compliance audit trails"],
        useCase: "A microfinance institution reduced field collection costs by 55% by deploying AI voice agents for pre-delinquency outreach in 6 regional languages.",
        metrics: [{ label: "Collection Cost", value: "↓ 55%" }, { label: "On-time Repayment", value: "+29%" }, { label: "NPA Rate", value: "↓ 18%" }, { label: "Languages Covered", value: "6+" }],
    },
    {
        id: "travel", label: "Travel & Hospitality", icon: Plane,
        tagline: "Bookings, Upsells & Cancellations",
        color: "#2563eb", bgColor: "#eff6ff",
        problems: ["Last-minute cancellations with no rebooking mechanism", "High cost of 24/7 customer support for bookings", "Low upsell on add-ons & upgrades"],
        solutions: ["AI Voice Agent for cancellation recovery & rebooking", "Conversational AI for 24/7 booking support on web & app", "AI Insight Engine for personalised upsell at checkout"],
        useCase: "A travel platform recovered 22% of cancellations through AI-driven rebooking calls offering personalised alternatives within minutes.",
        metrics: [{ label: "Cancellation Recovery", value: "+22%" }, { label: "Support Cost", value: "↓ 48%" }, { label: "Upsell Revenue", value: "+17%" }, { label: "Booking Conversion", value: "+14%" }],
    },
    {
        id: "recruitment", label: "Recruitment & HR", icon: Users,
        tagline: "Screening, Scheduling & Onboarding",
        color: "#9333ea", bgColor: "#faf5ff",
        problems: ["Candidate drop-off between screening and interview", "Manual scheduling eating recruiter bandwidth", "Poor onboarding experience driving early attrition"],
        solutions: ["AI Voice Agent for candidate screening & interview scheduling", "Conversational AI for onboarding Q&A via WhatsApp", "AI Insight Engine for attrition risk prediction"],
        useCase: "An RPO firm reduced time-to-hire by 45% by automating first-round screening and scheduling via AI voice and chatbot.",
        metrics: [{ label: "Time-to-Hire", value: "↓ 45%" }, { label: "Recruiter Bandwidth", value: "+3×" }, { label: "Offer Acceptance", value: "+20%" }, { label: "Early Attrition", value: "↓ 15%" }],
    },
];

// ─── Industry Card ─────────────────────────────────────────────────────────────

function IndustryCard({
    industry,
    index,
    isSelected,
    onClick,
}: {
    industry: Industry;
    index: number;
    isSelected: boolean;
    onClick: () => void;
}) {
    const Icon = industry.icon;

    return (
        <motion.button
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClick}
            className="group relative flex flex-col items-start gap-3 p-5 rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition-all duration-300 cursor-pointer w-full hover:border-gray-300 hover:shadow-lg hover:-translate-y-0.5"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            {/* Icon badge */}
            <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: industry.bgColor }}
            >
                <Icon className="w-5 h-5" style={{ color: industry.color }} />
            </div>

            {/* Label & tagline */}
            <div className="flex-1 min-w-0">
                <p className="font-bold text-lg leading-tight text-[#0f172a] group-hover:text-primary transition-colors duration-200">
                    {industry.label}
                </p>
                <p className="text-sm text-gray-400 mt-0.5 leading-snug line-clamp-1">
                    {industry.tagline}
                </p>
            </div>

            {/* Arrow hint */}
            <ArrowRight
                className="absolute bottom-4 right-4 w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0 transition-all duration-200"
                style={{ color: industry.color }}
            />
        </motion.button>
    );
}

// ─── Industry Modal ────────────────────────────────────────────────────────────

// ─── Industry Modal ────────────────────────────────────────────────────────────

function IndustryModal({ industry, onClose }: { industry: Industry; onClose: () => void }) {
    const Icon = industry.icon;

    // Close on Escape key
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [onClose]);

    return (
        <motion.div
            key="industry-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-9999 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 24 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="relative w-full max-w-7xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* ── Modal Header (Sticky) ── */}
                <div className="sticky top-0 z-10 bg-white flex items-center justify-between px-7 py-5 border-b border-gray-100 rounded-t-3xl">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                            <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-xl text-black">{industry.label}</h3>
                            <p className="text-xs text-gray-400 font-medium">{industry.tagline}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        aria-label="Close"
                    >
                        <X className="w-4 h-4 text-gray-600" />
                    </button>
                </div>

                {/* ── Metrics strip ── */}
                <div className="px-7 py-5 border-b border-gray-100">
                    <div className="grid grid-cols-4 gap-3">
                        {industry.metrics.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.88 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.06 }}
                                className="flex flex-col items-center bg-[#F5F8FF] border border-primary/10 rounded-2xl px-3 py-4 text-center"
                            >
                                <span className="text-xl font-black text-primary leading-none">{m.value}</span>
                                <span className="text-[10px] text-gray-400 font-medium mt-1.5 leading-tight">{m.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ── 3-column content ── */}
                <div className="p-7 grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* Problems */}
                    <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-7 h-7 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                                <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest text-red-500">Common Problems</span>
                        </div>
                        <div className="flex flex-col gap-2.5">
                            {industry.problems.map((p, i) => (
                                <div key={i} className="flex items-start gap-2.5">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                                    <p className="text-gray-700 text-sm leading-relaxed">{p}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Solutions */}
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                                <Cpu className="w-3.5 h-3.5 text-blue-500" />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest text-blue-500">AI Solutions</span>
                        </div>
                        <div className="flex flex-col gap-2.5">
                            {industry.solutions.map((s, i) => (
                                <div key={i} className="flex items-start gap-2.5">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                                    <p className="text-gray-700 text-sm leading-relaxed">{s}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Use Case */}
                    <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/15 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                                <Lightbulb className="w-3.5 h-3.5 text-primary" />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">Real Use Case</span>
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed italic">&ldquo;{industry.useCase}&rdquo;</p>
                    </div>

                </div>
            </motion.div>
        </motion.div>
    );
}

// ─── Main Export ───────────────────────────────────────────────────────────────

export default function IndustriesSection() {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const savedScrollY = useRef<number>(0);
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

    const activeIndustry = industries.find((i) => i.id === selectedId) ?? null;

    const handleCardClick = (id: string) => {
        // Save scroll position before opening
        savedScrollY.current = window.scrollY;
        setSelectedId(id);
    };

    const handleClose = () => {
        const y = savedScrollY.current;
        setSelectedId(null);
        // Restore scroll position after React re-renders to prevent jump
        requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }));
    };

    return (
        <section
            id="industries"
            ref={sectionRef}
            className="bg-white py-20 px-4 md:px-8"
        >
            <div className="max-w-7xl mx-auto">

                {/* ── Header ── */}
                <div className="mb-12 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-2 border border-primary/20 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                        </span>
                        Industries We Serve
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 28 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f172a] leading-tight"
                    >
                        Built for Every{" "}
                        <span className="text-primary">Vertical.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-3 text-gray-500 text-base md:text-lg max-w-2xl"
                    >
                        Click on any industry to explore how our AI agents drive measurable results across {industries.length}+ sectors.
                    </motion.p>
                </div>

                {/* ── Cards Grid ── */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {industries.map((industry, index) => (
                        <IndustryCard
                            key={industry.id}
                            industry={industry}
                            index={index}
                            isSelected={selectedId === industry.id}
                            onClick={() => handleCardClick(industry.id)}
                        />
                    ))}
                </div>
            </div>

            {/* ── Industry Popup Modal ── */}
            <AnimatePresence>
                {activeIndustry && (
                    <IndustryModal industry={activeIndustry} onClose={handleClose} />
                )}
            </AnimatePresence>
        </section>
    );
}
