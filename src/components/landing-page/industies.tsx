"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import image1 from "@/assets/Landing-page/1.agency.webp";
import image2 from "@/assets/Landing-page/2.ecommerce.webp";
import image3 from "@/assets/Landing-page/3.freelancers.webp";
import image4 from "@/assets/Landing-page/4.social-media-manager.webp";
import image5 from "@/assets/Landing-page/5.enterprise.webp";
import image6 from "@/assets/Landing-page/6.edutech.webp";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
    AlertTriangle, Cpu, Lightbulb,
    Building2, HeartPulse, Radio, ShoppingCart,
    Home, Car, GraduationCap, Headphones,
    Banknote, Plane, Users, X,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface TechItem {
    id: number;
    label: string;
    counter: string;
}

interface ArcScreen {
    src: StaticImageData;
    alt: string;
}

interface Metric { label: string; value: string; }
interface Industry {
    id: string; label: string;
    icon: React.ElementType;
    tagline: string;
    problems: string[];
    solutions: string[];
    useCase: string;
    metrics: Metric[];
}

// ─── Data ────────────────────────────────────────────────────────────────────

const industries: Industry[] = [
    {
        id: "bfsi", label: "BFSI", icon: Building2,
        tagline: "Collections, KYC & Fraud",
        problems: ["High call-centre costs for collections & KYC", "Manual loan follow-ups causing delays", "Fraud detection lag & compliance gaps"],
        solutions: ["AI Voice Agent for automated EMI reminders & collections", "Conversational AI for instant KYC onboarding via WhatsApp", "AI Risk Layer for real-time fraud scoring on every transaction"],
        useCase: "A leading NBFC deployed AI Voice Agents to handle 50,000 daily EMI reminder calls, reducing delinquency rate by 22% in 90 days.",
        metrics: [{ label: "Call Centre Cost", value: "↓ 40%" }, { label: "Collection Rate", value: "↑ 22%" }, { label: "KYC Time", value: "↓ 60%" }, { label: "Fraud Detection", value: "3× faster" }],
    },
    {
        id: "healthcare", label: "Healthcare", icon: HeartPulse,
        tagline: "Appointments & Patient Support",
        problems: ["Missed appointments & patient no-shows", "Overwhelmed front-desk with repetitive queries", "Delayed lab result communication"],
        solutions: ["AI Voice Agent for appointment reminders & rescheduling", "Conversational AI chatbot for symptom triage & FAQs", "Automated lab result dispatch via WhatsApp"],
        useCase: "A multi-city hospital chain cut no-show rates by 35% using AI-powered appointment reminders across voice and WhatsApp channels.",
        metrics: [{ label: "No-Show Rate", value: "↓ 35%" }, { label: "Front-desk Load", value: "↓ 50%" }, { label: "Patient Satisfaction", value: "↑ 28%" }, { label: "Response Time", value: "<2 sec" }],
    },
    {
        id: "telecom", label: "Telecom", icon: Radio,
        tagline: "Churn, Bills & Plan Upgrades",
        problems: ["High churn due to poor support experience", "Huge inbound call volume for bill queries", "Slow SIM activation & plan upgrade flows"],
        solutions: ["AI Voice Agent for bill explanation & payment reminders", "Conversational AI for plan upgrade nudges via app & web", "Predictive churn model to flag at-risk subscribers"],
        useCase: "A tier-1 telecom operator reduced inbound call volume by 42% by deflecting bill-related queries to an AI chatbot.",
        metrics: [{ label: "Inbound Calls", value: "↓ 42%" }, { label: "Churn Rate", value: "↓ 18%" }, { label: "ARPU Lift", value: "+12%" }, { label: "Activation Time", value: "↓ 70%" }],
    },
    {
        id: "ecommerce", label: "E-commerce", icon: ShoppingCart,
        tagline: "Cart Recovery & RTO Reduction",
        problems: ["Cart abandonment with no recovery mechanism", "High RTO due to unverified addresses", "Manual order status queries flooding support"],
        solutions: ["AI Voice Agent for cart recovery outreach & COD confirmation", "Conversational AI for real-time order tracking via WhatsApp", "AI Insight Engine to predict and prevent RTO"],
        useCase: "A D2C brand recovered 18% of abandoned carts through personalised AI voice callbacks within 15 minutes of drop-off.",
        metrics: [{ label: "Cart Recovery", value: "+18%" }, { label: "RTO Rate", value: "↓ 25%" }, { label: "Support Tickets", value: "↓ 60%" }, { label: "CSAT Score", value: "+31%" }],
    },
    {
        id: "realestate", label: "Real Estate", icon: Home,
        tagline: "Lead Qualification & Follow-up",
        problems: ["Slow lead follow-up losing hot prospects", "Agent bandwidth wasted on unqualified leads", "No 24/7 inquiry handling capability"],
        solutions: ["AI Voice Agent for instant lead callback & qualification", "Conversational AI chatbot for property discovery on website", "AI Insight Engine for scoring & prioritising hot leads"],
        useCase: "A real estate developer qualified 300% more leads per month by deploying AI that called back every inquiry within 60 seconds.",
        metrics: [{ label: "Lead Response Time", value: "<60 sec" }, { label: "Qualified Leads", value: "+300%" }, { label: "Agent Productivity", value: "+2×" }, { label: "Cost per Lead", value: "↓ 45%" }],
    },
    {
        id: "automotive", label: "Automotive", icon: Car,
        tagline: "Test Drives & Service Retention",
        problems: ["Test drive no-shows eating into sales targets", "Service reminders going unnoticed", "Low upsell on accessories & insurance"],
        solutions: ["AI Voice Agent for test drive scheduling & service reminders", "Conversational AI for financing queries & EMI calculations", "AI Insight Engine to identify upsell opportunities"],
        useCase: "An auto dealership network increased test drive bookings by 40% using AI-driven outreach to existing inquiry leads.",
        metrics: [{ label: "Test Drive Bookings", value: "+40%" }, { label: "Service Retention", value: "+27%" }, { label: "Upsell Revenue", value: "+19%" }, { label: "No-Show Rate", value: "↓ 32%" }],
    },
    {
        id: "edtech", label: "EdTech", icon: GraduationCap,
        tagline: "Enrolment & Course Completion",
        problems: ["Low demo-to-enrolment conversion rates", "Student drop-off mid-course with no intervention", "Manual fee reminders causing revenue leakage"],
        solutions: ["AI Voice Agent for personalised enrolment follow-ups", "Conversational AI for doubt-clearing & progress nudges", "AI Insight Engine to predict & prevent drop-offs"],
        useCase: "An online learning platform increased paid enrolments by 33% after AI voice agents followed up with free-trial users at optimal touchpoints.",
        metrics: [{ label: "Enrolment Rate", value: "+33%" }, { label: "Course Completion", value: "+21%" }, { label: "Fee Collection", value: "↑ 95%" }, { label: "Support Cost", value: "↓ 50%" }],
    },
    {
        id: "bpo", label: "BPO", icon: Headphones,
        tagline: "Scale, Quality & Cost Control",
        problems: ["Agent attrition driving up training costs", "Inconsistent quality across large agent pools", "Inability to scale capacity on-demand"],
        solutions: ["AI Voice Agent as first-line handler for Tier-1 queries", "Conversational AI for multichannel support deflection", "AI Insight Engine for real-time quality scoring"],
        useCase: "A BPO firm handling 2M calls/month deployed AI as Tier-1 layer, reducing human agent dependency by 38% while improving CSAT scores.",
        metrics: [{ label: "Agent Dependency", value: "↓ 38%" }, { label: "Cost per Contact", value: "↓ 44%" }, { label: "CSAT Score", value: "+26%" }, { label: "Scale Capacity", value: "10×" }],
    },
    {
        id: "microfinance", label: "Microfinance", icon: Banknote,
        tagline: "EMI Collection & Compliance",
        problems: ["High delinquency due to delayed collections", "Field agent costs making small loans unviable", "Regulatory compliance reporting gaps"],
        solutions: ["AI Voice Agent for daily EMI nudges in regional languages", "Conversational AI for loan status & repayment on WhatsApp", "AI Risk Layer for automated compliance audit trails"],
        useCase: "A microfinance institution reduced field collection costs by 55% by deploying AI voice agents for pre-delinquency outreach in 6 regional languages.",
        metrics: [{ label: "Collection Cost", value: "↓ 55%" }, { label: "On-time Repayment", value: "+29%" }, { label: "NPA Rate", value: "↓ 18%" }, { label: "Languages Covered", value: "6+" }],
    },
    {
        id: "travel", label: "Travel & Hospitality", icon: Plane,
        tagline: "Bookings, Upsells & Cancellations",
        problems: ["Last-minute cancellations with no rebooking mechanism", "High cost of 24/7 customer support for bookings", "Low upsell on add-ons & upgrades"],
        solutions: ["AI Voice Agent for cancellation recovery & rebooking", "Conversational AI for 24/7 booking support on web & app", "AI Insight Engine for personalised upsell at checkout"],
        useCase: "A travel platform recovered 22% of cancellations through AI-driven rebooking calls offering personalised alternatives within minutes.",
        metrics: [{ label: "Cancellation Recovery", value: "+22%" }, { label: "Support Cost", value: "↓ 48%" }, { label: "Upsell Revenue", value: "+17%" }, { label: "Booking Conversion", value: "+14%" }],
    },
    {
        id: "recruitment", label: "Recruitment & HR", icon: Users,
        tagline: "Screening, Scheduling & Onboarding",
        problems: ["Candidate drop-off between screening and interview", "Manual scheduling eating recruiter bandwidth", "Poor onboarding experience driving early attrition"],
        solutions: ["AI Voice Agent for candidate screening & interview scheduling", "Conversational AI for onboarding Q&A via WhatsApp", "AI Insight Engine for attrition risk prediction"],
        useCase: "An RPO firm reduced time-to-hire by 45% by automating first-round screening and scheduling via AI voice and chatbot.",
        metrics: [{ label: "Time-to-Hire", value: "↓ 45%" }, { label: "Recruiter Bandwidth", value: "+3×" }, { label: "Offer Acceptance", value: "+20%" }, { label: "Early Attrition", value: "↓ 15%" }],
    },
];

const arcScreens: ArcScreen[] = [
    { src: image1, alt: "Agency" },
    { src: image2, alt: "E-commerce" },
    { src: image3, alt: "Freelancers" },
    { src: image4, alt: "Social Media Manager" },
    { src: image5, alt: "Enterprise" },
    { src: image6, alt: "Edutech" },
    { src: image1, alt: "Agency" },
    { src: image2, alt: "E-commerce" },
    { src: image3, alt: "Freelancers" },
    { src: image4, alt: "Social Media Manager" },
    { src: image5, alt: "Enterprise" },
];

const techItems: TechItem[] = [
    { id: 1, label: "BFSI", counter: "01" },
    { id: 2, label: "Healthcare", counter: "02" },
    { id: 3, label: "Telecom", counter: "03" },
    { id: 4, label: "E-commerce", counter: "04" },
    { id: 5, label: "Real Estate", counter: "05" },
    { id: 6, label: "Automotive", counter: "06" },
    { id: 7, label: "EdTech", counter: "07" },
    { id: 8, label: "BPO", counter: "08" },
    { id: 9, label: "Microfinance", counter: "09" },
    { id: 10, label: "Travel & Hospitality", counter: "10" },
    { id: 11, label: "Recruitment & HR", counter: "11" },
];

// ─── ARC IMAGES SECTION ──────────────────────────────────────────────────────

function ArcImagesSection() {
    const titleRef = useRef<HTMLDivElement>(null);
    const laneRef = useRef<HTMLElement>(null);   // scroll trigger
    const trackRef = useRef<HTMLDivElement>(null); // translated element
    const isInView = useInView(titleRef, { once: true, margin: "-15%" });

    useEffect(() => {
        let st: { kill: () => void } | undefined;

        const init = async () => {
            const { gsap } = await import("gsap");
            const { ScrollTrigger } = await import("gsap/ScrollTrigger");
            gsap.registerPlugin(ScrollTrigger);

            const lane = laneRef.current;
            const track = trackRef.current;
            if (!lane || !track) return;

            const items = Array.from(
                track.querySelectorAll<HTMLElement>(".arc-item")
            );

            // ── Arc constants ─────────────────────────────────────────────────
            const ARC_ROTATE = 16;  // max degrees at screen edge
            const ARC_DROP = 55;  // max px drop at screen edge (quadratic)

            // ── Live arc update ───────────────────────────────────────────────
            // Reads each item's REAL screen position so the arc shape is
            // always correct regardless of where the track currently is.
            const updateArc = () => {
                const cx = window.innerWidth / 2;
                items.forEach((el) => {
                    const r = el.getBoundingClientRect();
                    const elCx = r.left + r.width / 2;
                    const norm = (elCx - cx) / (cx * 0.75);
                    const c = Math.max(-2.5, Math.min(2.5, norm));
                    el.style.transform = `rotate(${c * ARC_ROTATE}deg) translateY(${c * c * ARC_DROP}px)`;
                    el.style.transformOrigin = "bottom center";
                });
            };

            // ── Total horizontal travel ───────────────────────────────────────
            const getTotalTravel = () =>
                Math.max(0, track.scrollWidth - window.innerWidth);

            // Arc on first paint (before any scroll)
            updateArc();

            // ── Scroll-driven X — NO pin, matches reference ArcImages pattern ─
            // start: section top is 10 % above viewport bottom (section enters)
            // end:   section bottom is 20 % of vh below viewport top (leaving)
            // scrub: 1 → silky lag; onUpdate drives both X and arc every frame.
            st = ScrollTrigger.create({
                trigger: lane,
                start: "top+=10% bottom",
                end: "bottom+=20% top",
                scrub: 1,
                invalidateOnRefresh: true,
                onUpdate: ({ progress }) => {
                    // Down → left  |  Up → right
                    gsap.set(track, {
                        x: -getTotalTravel() * progress,
                        force3D: true,          // GPU layer = no jank
                    });
                    updateArc();
                },
                onRefresh: () => {
                    updateArc();
                },
            });

            const onResize = () => { ScrollTrigger.refresh(); };
            window.addEventListener("resize", onResize);
            // Return cleanup for context — wrapped in a closure GSAP context
            // isn't used here so we store st directly.
            return () => window.removeEventListener("resize", onResize);
        };

        init();
        return () => st?.kill();
    }, []);

    // Badge goes at index 6 — 6 images LEFT, badge CENTRE, 5 images RIGHT
    const leftScreens = arcScreens.slice(0, 6);
    const rightScreens = arcScreens.slice(6);     // 5 items

    return (
        <>
            {/* ── Title — scrolls normally, never pinned */}
            <section
                id="tech-stack"
                aria-label="Technology Stack"
                className="bg-white max-w-7xl mx-auto pt-[clamp(40px,6vw,120px)] pb-[clamp(28px,4vw,72px)]"
            >
                <div ref={titleRef} className="max-w-5xl text-left mb-20">
                    <div className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        Industries We Serve
                    </div>

                    <motion.h3
                        initial={{ opacity: 0, y: 48 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2]"
                    >
                        Empowering Industries With Vertical AI Agents, <br />
                        <span className="text-primary">Driving Innovation And Measurable Growth.</span>
                    </motion.h3>
                </div>
            </section>

            {/* ── Arc image lane — scroll-driven, no pin */}
            <section
                ref={laneRef}
                aria-hidden="true"
                className="bg-white w-full overflow-hidden mb-20"
            >
                <div
                    ref={trackRef}
                    className="flex flex-nowrap will-change-transform pt-4 pb-[clamp(28px,3.5vw,56px)]"
                >
                    {/* ─ LEFT: 6 images ─ */}
                    {leftScreens.map((s, i) => (
                        <div
                            key={`l-${i}`}
                            className="arc-item flex-shrink-0 w-[clamp(140px,14vw,220px)] mx-[clamp(8px,1vw,20px)]"
                        >
                            <div className="rounded-full overflow-hidden bg-slate-100 flex items-center justify-center aspect-[0.72/1]">
                                <Image src={s.src} alt={s.alt} width={200} height={240} className="w-full h-auto object-contain" />
                            </div>
                        </div>
                    ))}

                    {/* ─ CENTRE: badge ─ */}
                    <div className="arc-item flex-shrink-0 w-[clamp(140px,14vw,220px)] mx-[clamp(8px,1vw,20px)]">
                        <div className="rounded-full overflow-hidden flex flex-col items-center justify-center gap-1 text-center px-3 py-4 aspect-[0.72/1] border border-primary bg-gradient-to-br from-primary/10 to-primary/20">
                            <span className="font-sans font-bold text-[clamp(28px,3vw,52px)] leading-none text-primary">
                                11+
                            </span>
                            <span className="font-sans font-semibold text-[clamp(14px,1.4vw,22px)] leading-snug text-primary">
                                Industries
                            </span>
                        </div>
                    </div>

                    {/* ─ RIGHT: 5 images ─ */}
                    {rightScreens.map((s, i) => (
                        <div
                            key={`r-${i}`}
                            className="arc-item flex-shrink-0 w-[clamp(140px,14vw,220px)] mx-[clamp(8px,1vw,20px)]"
                        >
                            <div className="rounded-full overflow-hidden bg-slate-100 flex items-center justify-center aspect-[0.72/1]">
                                <Image src={s.src} alt={s.alt} width={200} height={240} className="w-full h-auto object-contain" />
                            </div>
                        </div>
                    ))}
                </div>

            </section>
        </>
    );
}


// ─── TECH STACK LIST SECTION ─────────────────────────────────────────────────

function TechHeadingItem({
    item,
    isHovered,
    isAnyHovered,
    onEnter,
    onLeave,
    onClickLabel,
    visible,
    idx,
}: {
    item: TechItem;
    isHovered: boolean;
    isAnyHovered: boolean;
    onEnter: () => void;
    onLeave: () => void;
    onClickLabel: () => void;
    visible: boolean;
    idx: number;
}) {
    const opacity = isAnyHovered ? (isHovered ? 1 : 0.07) : 1;

    return (
        <div className="relative overflow-hidden">

            <motion.div
                initial={{ opacity: 0, y: 56 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{
                    duration: 0.85,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                }}
            >
                <div
                    aria-label={item.label}
                    className="flex items-center justify-center no-underline py-[clamp(12px,1.5vw,24px)]"
                >
                    <h2
                        className="relative inline-flex items-baseline font-sans font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.2] m-0 cursor-pointer will-change-[opacity] transition-[opacity] duration-[350ms] ease-out text-center"
                        style={{ opacity, color: "#0f172a" }}
                        onMouseEnter={onEnter}
                        onMouseLeave={onLeave}
                        onClick={onClickLabel}
                    >
                        {/* Label — turns cyan on hover */}
                        <span className="relative transition-colors duration-[250ms] ease-out hover:text-primary">
                            {item.label}
                        </span>

                        {/* Superscript counter */}
                        <span
                            className="absolute font-sans font-bold tracking-[0.15em] text-[#94a3b8] whitespace-nowrap leading-none"
                            style={{
                                fontSize: "clamp(10px, 0.9vw, 13px)",
                                bottom: "calc(100% - 1.8em)",
                                left: "calc(100% + 0.4em)",
                            }}
                        >
                            {item.counter}
                        </span>
                    </h2>
                </div>
            </motion.div>
        </div>
    );
}

function TechHeadingsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Match techItem label → industry by normalising label text
    const activeIndustry = selectedId
        ? industries.find((ind) => ind.id === selectedId)
        : null;

    const handleLabelClick = (item: TechItem) => {
        // Normalise label to id: lowercase, strip non-alpha
        const normalised = item.label.toLowerCase().replace(/[^a-z]/g, "");
        const match = industries.find((ind) => ind.id === normalised ||
            ind.label.toLowerCase().replace(/[^a-z]/g, "") === normalised
        );
        if (!match) return;
        // Save scroll position BEFORE opening modal so we can restore on close
        const savedY = window.scrollY;
        setSelectedId((prev) => {
            if (prev === match.id) {
                // closing — restore scroll after React re-renders
                requestAnimationFrame(() => window.scrollTo({ top: savedY, behavior: "instant" }));
                return null;
            }
            return match.id;
        });
    };

    const closeModal = () => {
        const savedY = window.scrollY;
        setSelectedId(null);
        requestAnimationFrame(() => window.scrollTo({ top: savedY, behavior: "instant" }));
    };

    return (
        <>
            <section
                ref={sectionRef}
                aria-label="Technology stack list"
                className="bg-white -mt-[60px] pb-[clamp(40px,6vw,120px)] sm:mt-0"
            >
                <div className="max-w-[1320px] mx-auto px-[clamp(20px,5vw,120px)]">
                    {techItems.map((item, idx) => (
                        <TechHeadingItem
                            key={item.id}
                            item={item}
                            idx={idx}
                            visible={isInView}
                            isHovered={hoveredId === item.id}
                            isAnyHovered={hoveredId !== null}
                            onEnter={() => setHoveredId(item.id)}
                            onLeave={() => setHoveredId(null)}
                            onClickLabel={() => handleLabelClick(item)}
                        />
                    ))}
                    {/* Bottom divider */}
                    <div className="w-full h-px bg-[#0f172a]/10" />
                </div>
            </section>

            {/* ── Industry detail modal ── */}
            <AnimatePresence>
                {activeIndustry && (
                    <motion.div
                        key="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={closeModal}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.94, y: 24 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 24 }}
                            transition={{ duration: 0.28, ease: "easeOut" }}
                            className="relative w-full max-w-7xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal header */}
                            <div className="sticky top-0 z-10 bg-white flex items-center justify-between px-7 py-5 border-b border-gray-100 rounded-t-3xl">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                                        <activeIndustry.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-xl text-black">{activeIndustry.label}</h3>
                                        <p className="text-xs text-gray-400 font-medium">{activeIndustry.tagline}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={closeModal}
                                    className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                                >
                                    <X className="w-4 h-4 text-gray-600" />
                                </button>
                            </div>

                            {/* Metrics strip */}
                            <div className="px-7 py-5 border-b border-gray-100">
                                <div className="grid grid-cols-4 gap-3">
                                    {activeIndustry.metrics.map((m, i) => (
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

                            {/* 3-column content */}
                            <div className="p-7 grid grid-cols-1 md:grid-cols-3 gap-4">

                                {/* Problems */}
                                <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-7 h-7 rounded-lg bg-red-100 flex items-center justify-center">
                                            <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-widest text-red-500">Common Problems</span>
                                    </div>
                                    <div className="flex flex-col gap-2.5">
                                        {activeIndustry.problems.map((p, i) => (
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
                                        <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
                                            <Cpu className="w-3.5 h-3.5 text-blue-500" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-widest text-blue-500">AI Solutions</span>
                                    </div>
                                    <div className="flex flex-col gap-2.5">
                                        {activeIndustry.solutions.map((s, i) => (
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
                                        <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center">
                                            <Lightbulb className="w-3.5 h-3.5 text-primary" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-widest text-primary">Real Use Case</span>
                                    </div>
                                    <p className="text-gray-700 text-sm leading-relaxed italic">&ldquo;{activeIndustry.useCase}&rdquo;</p>
                                </div>

                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

// ─── ROOT EXPORT ─────────────────────────────────────────────────────────────

export default function TechStackSection() {
    return (
        <>
            <ArcImagesSection />
            <TechHeadingsSection />
        </>
    );
}
