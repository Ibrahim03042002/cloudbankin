"use client";

import { motion } from "framer-motion";
import { BarChart3, Cloud, LayoutDashboard, LineChart, Link as LinkIcon, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
    {
        icon: LineChart,
        title: "Institutional-Grade Backtesting",
        description: "Run historical simulations using high-resolution market data. Validate strategies with realistic execution modeling before going live.",
    },
    {
        icon: LinkIcon,
        title: "One-Click Strategy Deployment",
        description: "Deploy algorithms instantly across supported brokers with automated execution routing.",
    },
    {
        icon: BarChart3,
        title: "Real-Time Performance Analytics",
        description: "Track P&L, drawdown, Sharpe ratio, volatility, and custom KPIs from a unified dashboard.",
    },
    {
        icon: LayoutDashboard,
        title: "Multi-Asset Coverage",
        description: "Trade equities, derivatives, crypto, and forex markets from one consolidated environment.",
    },
    {
        icon: ShieldCheck,
        title: "Risk & Portfolio Controls",
        description: "Advanced position sizing, capital allocation, and automated risk management systems.",
    },
    {
        icon: Cloud,
        title: "Secure Cloud Infrastructure",
        description: "Low-latency cloud architecture built for institutional-grade performance and security.",
    }
];

export default function PartnerInGrowth() {
    return (
        <section className="text-slate-900 py-16 sm:py-20 lg:py-24">
            {/* Header Section */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">

                        {/* Left: pill + h2 */}
                        <div className="flex flex-col items-start w-full">
                            <div className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                                </span>
                                Features
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2]">
                                Complete CloudBankin Infrastructure, <br />
                                <span className="text-primary">Tailored for Financial Markets.</span>
                            </h2>
                        </div>

                    </div>
                </motion.div>
            </div>

            {/* Grid Section - Full Width */}
            <div className="w-full border-y border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`p-8 lg:p-14 border-slate-200 flex flex-col items-start group min-h-[300px] justify-center border-b
                                ${index % 3 !== 2 ? "lg:border-r" : ""}
                                ${index % 2 === 0 ? "md:border-r" : ""}
                            `}
                        >
                            <div className="mb-6">
                                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-accent transition-all duration-300 border border-slate-200">
                                    <feature.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
