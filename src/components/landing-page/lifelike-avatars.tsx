"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mic, MessageSquare, ShieldCheck, BarChart3, AlertTriangle, Plug2, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const tabs = [
    {
        id: "ai-voice-agent",
        label: "AI Voice Agent",
        icon: Mic,
        tag: "Human-like Calling",
        content: {
            title: "AI Voice Agent",
            problem: "Businesses lose revenue to missed follow-ups, slow collections, and costly call-centre operations that can't scale.",
            integration: "Plugs directly into your CRM and telephony stack — no rip-and-replace — and handles outbound & inbound calls autonomously.",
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
            integration: "A single AI brain deployed across all channels simultaneously — trained on your product data, policies, and workflows.",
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
            integration: "Sits as a transparent layer over your existing systems — real-time scoring on every interaction without disrupting live flows.",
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
            problem: "Decision-makers rely on lagging dashboards that show what happened — not what's about to happen or why.",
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

export default function LifelikeAvatars() {
    const [activeTab, setActiveTab] = useState("ai-voice-agent");
    const currentTab = tabs.find(t => t.id === activeTab)!;

    return (
        <section className="bg-white flex items-center justify-center py-20 px-8 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto box-border w-full">
                <div className="flex flex-col lg:flex-row gap-20">

                    {/* Content Area */}
                    <div className="flex-1 w-full pb-20 lg:pb-0">

                        {/* Text Header */}
                        <div className="flex flex-col md:flex-row justify-between items-end gap-10">
                            <div className="flex-1">
                                <div className="flex mb-6">
                                    <div className="text-primary px-3 py-1 rounded-full text-sm flex gap-2 items-center font-medium border border-primary bg-primary/10">
                                        <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                                        WHAT WE ACTUALLY DO
                                    </div>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold text-black leading-[1.1] font-sans max-w-2xl">
                                    We Don't Sell AI Tools.{" "}
                                    <span className="text-primary">We Deploy AI Workforce.</span>
                                </h2>
                            </div>
                        </div>

                        {/* Tab Pills */}
                        <div className="mt-20">
                            <div className="flex flex-wrap items-center justify-center gap-3 -mb-15">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`
                                            flex items-center gap-2 px-5 h-12 rounded-xl text-base font-semibold border transition-all duration-200 select-none whitespace-nowrap
                                            ${activeTab === tab.id
                                                ? 'bg-primary border-primary text-white shadow-sm'
                                                : 'bg-white border-primary text-gray-800 hover:opacity-90 hover:bg-gray-50'
                                            }
                                        `}
                                    >
                                        <tab.icon className="w-4 h-4" />
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* Detail Panel */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, scale: 0.98, y: 15 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.98, y: -15 }}
                                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                    className="w-full mt-16 bg-white rounded-[48px] border border-gray-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] overflow-hidden"
                                >
                                    <div className="p-8 md:p-16">
                                        {/* Header Info */}
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                                            <div className="flex items-center gap-4">
                                                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                                                    <currentTab.icon className="w-7 h-7 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="text-2xl md:text-3xl font-bold text-black tracking-tight">{currentTab.content.title}</h3>
                                                    <p className="text-primary font-semibold text-sm flex items-center gap-2 mt-1">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                        {currentTab.tag}
                                                    </p>
                                                </div>
                                            </div>

                                            <Link href={currentTab.content.link}>
                                                <button className="group flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-7 py-3.5 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-black/10">
                                                    Find out more
                                                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                                </button>
                                            </Link>
                                        </div>

                                        {/* Main 3-Column Content */}
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                                            {[
                                                { label: "Problem it solves", icon: AlertTriangle, val: currentTab.content.problem, color: "text-amber-500", bg: "bg-amber-50" },
                                                { label: "How it integrates", icon: Plug2, val: currentTab.content.integration, color: "text-blue-500", bg: "bg-blue-50" },
                                                { label: "Outcome it delivers", icon: TrendingUp, val: currentTab.content.outcome, color: "text-green-500", bg: "bg-green-50" }
                                            ].map((item, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.1 + (idx * 0.1) }}
                                                    className="flex flex-col gap-4"
                                                >
                                                    <div className={`w-12 h-12 rounded-lg ${item.bg} flex items-center justify-center`}>
                                                        <item.icon className={`w-6 h-6 ${item.color}`} />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-[0.15em]">{item.label}</p>
                                                        <p className="text-gray-700 text-sm md:text-base leading-relaxed font-medium">
                                                            {item.val}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>

                                        {/* Bottom Stats Section */}
                                        <div className="mt-12 pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-10">
                                            <div className="flex flex-wrap gap-4 w-full md:w-auto">
                                                {currentTab.content.stats.map((stat, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ opacity: 0, scale: 0.9 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: 0.4 + (i * 0.1) }}
                                                        className="px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center md:items-start min-w-[140px]"
                                                    >
                                                        <div className="text-xl md:text-2xl font-black text-primary tracking-tight">{stat.value}</div>
                                                        <div className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mt-1">{stat.label}</div>
                                                    </motion.div>
                                                ))}
                                            </div>

                                            <div className="flex items-center gap-3 text-gray-400 text-sm font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                                Integrates with your existing telephony & CRM
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
