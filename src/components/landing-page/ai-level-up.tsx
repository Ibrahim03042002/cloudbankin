"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mic, MessageSquare, ShieldCheck, BarChart3, AlertTriangle, Plug2, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
    {
        id: "ai-voice-agent",
        label: "AI Voice Agent",
        icon: Mic,
        tag: "Human-like Calling",
        content: {
            title: "AI Voice Agent",
            problem: "Businesses lose revenue to missed follow-ups, slow collections, and costly call-centre operations that can't scale.",
            integration: "Plugs directly into your CRM and telephony stack - no rip-and-replace - and handles outbound & inbound calls autonomously.",
            outcome: "Cut collection cycles by 40%, automate onboarding reminders, and scale to thousands of simultaneous calls with zero extra headcount.",
            stats: [
                { label: "Call Capacity", value: "10,000+/day" },
                { label: "Cost Reduction", value: "~60%" },
                { label: "Resolution Rate", value: "85%" },
            ],
            link: "/"
        }
    },
    {
        id: "conversational-ai",
        label: "Conversational AI",
        icon: MessageSquare,
        tag: "WhatsApp · Web · App",
        content: {
            title: "Conversational AI",
            problem: "Customers drop off when they can't get instant, accurate answers across WhatsApp, your website, or mobile app.",
            integration: "A single AI brain deployed across all channels simultaneously - trained on your product data, policies, and workflows.",
            outcome: "Reduce support tickets by 70%, capture leads 24/7, and deliver personalised responses in under 2 seconds across every touchpoint.",
            stats: [
                { label: "Response Time", value: "<2 sec" },
                { label: "Ticket Deflection", value: "70%" },
                { label: "Channels Covered", value: "3+" },
            ],
            link: "/"
        }
    },
    {
        id: "ai-risk-security",
        label: "AI Risk & Security",
        icon: ShieldCheck,
        tag: "Real-time Protection",
        content: {
            title: "AI Risk & Security Layer",
            problem: "Traditional rule-based fraud detection misses sophisticated threats and blocks legitimate transactions, costing revenue and trust.",
            integration: "Sits as a transparent layer over your existing systems - real-time scoring on every interaction without disrupting live flows.",
            outcome: "Detect fraud 3× faster, reduce false positives by 50%, and generate audit-ready compliance reports automatically.",
            stats: [
                { label: "Fraud Detection", value: "3× faster" },
                { label: "False Positives", value: "↓ 50%" },
                { label: "Compliance", value: "Auto-report" },
            ],
            link: "/"
        }
    },
    {
        id: "ai-insight-engine",
        label: "AI Insight Engine",
        icon: BarChart3,
        tag: "Predictive & Behavioral",
        content: {
            title: "AI Insight Engine",
            problem: "Decision-makers rely on lagging dashboards that show what happened - not what's about to happen or why.",
            integration: "Ingests data from your CRM, product, and ops systems to build real-time behavioural models without a data science team.",
            outcome: "Predict churn 30 days out, identify upsell moments automatically, and surface actionable nudges inside your team's workflow.",
            stats: [
                { label: "Churn Prediction", value: "30 days out" },
                { label: "Upsell Lift", value: "+28%" },
                { label: "Setup Time", value: "<1 week" },
            ],
            link: "/"
        }
    },
];

export default function AILevelUp() {
    const [activeId, setActiveId] = useState("ai-voice-agent");
    const activeItem = menuItems.find(i => i.id === activeId)!;

    return (
        <section className="bg-white flex items-center justify-center py-20 px-8 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto box-border">
                <div className="flex w-full items-center justify-center gap-20">
                    {/* Content Area */}
                    <div className="flex-1 w-full max-w-full">

                        <div className="max-w-5xl mb-20">
                            <div className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                                </span>
                                What We Actually Do
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-black leading-[1.2]">
                                We Do Not Sell AI Tools, <br />
                                <span className="text-primary">We Deploy Your AI Workforce.</span>
                            </h2>
                        </div>

                        {/* Interactive Section */}
                        <div className="hidden lg:flex w-full gap-12">

                            {/* Left Side: Accordion Menu */}
                            <div className="w-[320px] shrink-0">
                                <div className="flex flex-col w-full gap-4">
                                    {menuItems.map((item) => (
                                        <div key={item.id} className="w-full">
                                            <button
                                                onClick={() => setActiveId(item.id)}
                                                className={`w-full text-left transition-all duration-300 ${activeId === item.id
                                                    ? "bg-primary rounded-2xl p-8 shadow-lg scale-105"
                                                    : "bg-gray-100 hover:bg-gray-200 rounded-xl p-5"
                                                    }`}
                                            >
                                                {/* Active State Content */}
                                                {activeId === item.id ? (
                                                    <div className="flex flex-col w-full">
                                                        <h3 className="text-white font-bold text-xl mb-1">{item.label}</h3>
                                                        <span className="text-white/80 text-xs font-medium mb-4">{item.tag}</span>
                                                        <p className="text-white/90 text-base font-normal leading-relaxed mb-6">
                                                            {item.content.title}
                                                        </p>
                                                        <Link href={item.content.link} className="flex items-center text-white font-semibold text-lg hover:opacity-90 transition-opacity">
                                                            Explore
                                                            <ArrowRight className="w-5 h-5 ml-2" />
                                                        </Link>
                                                    </div>
                                                ) : (
                                                    /* Inactive State Content */
                                                    <span className="text-gray-700 text-lg font-medium flex items-center gap-2">
                                                        <item.icon className="w-4 h-4" />
                                                        {item.label}
                                                    </span>
                                                )}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Detail Panel */}
                            <div className="flex-1 max-w-[850px]">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeId}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                        className="w-full rounded-[40px] overflow-hidden bg-white border border-gray-100 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] p-8 md:p-14 flex flex-col justify-between min-h-[520px] relative group/panel"
                                    >

                                        <div className="relative z-10">
                                            {/* Header Info */}
                                            <div className="flex items-center gap-5 mb-12">
                                                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                                                    <activeItem.icon className="w-8 h-8 text-primary" />
                                                </div>
                                                <div>
                                                    <h3 className="text-2xl md:text-3xl font-black text-black tracking-tight">{activeItem.content.title}</h3>
                                                    <p className="text-primary font-bold text-sm flex items-center gap-2 mt-1.5">
                                                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                                        {activeItem.tag}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Content Grid */}
                                            <div className="grid grid-cols-1 gap-8 md:gap-10">
                                                {[
                                                    { label: "Problem it solves", icon: AlertTriangle, val: activeItem.content.problem, color: "text-primary", bg: "bg-white" },
                                                    { label: "How it integrates", icon: Plug2, val: activeItem.content.integration, color: "text-primary", bg: "bg-white" },
                                                    { label: "Outcome it delivers", icon: TrendingUp, val: activeItem.content.outcome, color: "text-primary", bg: "bg-white" }
                                                ].map((item, idx) => (
                                                    <motion.div
                                                        key={idx}
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: 0.1 + (idx * 0.1) }}
                                                        className="flex gap-6"
                                                    >
                                                        <div className={`w-12 h-12 shrink-0 rounded-xl ${item.bg} flex items-center justify-center shadow-sm`}>
                                                            <item.icon className={`w-6 h-6 ${item.color}`} />
                                                        </div>
                                                        <div className="space-y-1.5">
                                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">{item.label}</p>
                                                            <p className="text-gray-700 text-base md:text-lg leading-relaxed font-semibold">
                                                                {item.val}
                                                            </p>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Bottom Stats Section */}
                                        <div className="mt-12 pt-10 border-t border-gray-100 flex flex-wrap gap-4">
                                            {activeItem.content.stats.map((stat, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                                    className="flex-1 min-w-[140px] px-6 py-4 rounded-2xl bg-accent/10 border border-accent flex flex-col items-start hover:bg-white hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-300"
                                                >
                                                    <div className="text-2xl text-accent font-bold tracking-tight">{stat.value}</div>
                                                    <div className="text-accent text-[10px] font-bold uppercase tracking-[0.15em] mt-1.5">{stat.label}</div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Mobile View */}
                        <div className="lg:hidden mt-10 space-y-8">
                            {/* Mobile Tab Pills */}
                            <div className="flex gap-2 overflow-x-auto py-2 no-scrollbar">
                                {menuItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveId(item.id)}
                                        className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-bold transition-all flex items-center gap-2 border ${activeId === item.id
                                            ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105"
                                            : "bg-white border-gray-200 text-gray-600"
                                            }`}
                                    >
                                        <item.icon className="w-4 h-4" />
                                        {item.label}
                                    </button>
                                ))}
                            </div>

                            <motion.div
                                key={activeId}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-[32px] border border-gray-100 shadow-xl p-6 md:p-8 space-y-8"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
                                        <activeItem.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-black tracking-tight">{activeItem.label}</h3>
                                        <p className="text-primary font-bold text-xs mt-1">{activeItem.tag}</p>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    {[
                                        { label: "Problem", icon: AlertTriangle, val: activeItem.content.problem, color: "text-accent", bg: "bg-white" },
                                        { label: "Integration", icon: Plug2, val: activeItem.content.integration, color: "text-accent", bg: "bg-white" },
                                        { label: "Outcome", icon: TrendingUp, val: activeItem.content.outcome, color: "text-accent", bg: "bg-white" }
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex gap-4">
                                            <div className={`w-10 h-10 shrink-0 rounded-xl ${item.bg} flex items-center justify-center`}>
                                                <item.icon className={`w-5 h-5 ${item.color}`} />
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{item.label}</p>
                                                <p className="text-gray-700 text-sm leading-relaxed font-semibold">{item.val}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-2 gap-3 pt-6 border-t border-gray-100">
                                    {activeItem.content.stats.slice(0, 2).map((stat, i) => (
                                        <div key={i} className="bg-primary/10 rounded-2xl p-4 border border-primary">
                                            <div className="text-primary text-xl leading-none">{stat.value}</div>
                                            <div className="text-gray-500 text-[9px] font-bold uppercase tracking-wider mt-2">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>

                                <Link href={activeItem.content.link}>
                                    <button className="w-full py-4 rounded-2xl bg-primary text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                                        Deploy Now
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </Link>
                            </motion.div>
                        </div>

                        {/* CTA Footer */}
                        <div className="flex flex-col items-center justify-center mt-20">
                            <Link href="/">
                                <div className="flex items-center justify-center py-4 px-10 rounded-2xl bg-primary text-white font-medium text-lg hover:opacity-80 transition-opacity cursor-pointer">
                                    <span className="flex items-center gap-3">
                                        Deploy Your AI Workforce
                                        <ArrowRight className="w-6 h-6" />
                                    </span>
                                </div>
                            </Link>
                            <span className="text-[#667085] text-sm text-center mt-4">
                                * Integrates with your existing stack — no rip-and-replace
                            </span>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
