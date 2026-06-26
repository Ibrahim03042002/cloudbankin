
"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import logo from "@/assets/logo.png"
import { X, Menu, ArrowUpRight, ChevronDown } from "lucide-react"

// ── Platform mega-menu data (matches reference image) ──────────────────────
const platformColumns = [
    {
        category: "AI AGENTS",
        items: [
            { name: "Vocalis", desc: "Human-like Voice Agents", href: "#" },
            { name: "Conversa", desc: "Intelligent Chat Agents", href: "#" },
            { name: "Guardian", desc: "Compliance & Audit Agents", href: "#" },
            { name: "Insight", desc: "Analytics & Intelligence Agents", href: "#" },
            { name: "Mentor", desc: "Agent Training & Coaching", href: "#" },
        ],
    },
    {
        category: "TOOLS",
        items: [
            { name: "AssistAI", desc: "Real-time Agent Assist", href: "#" },
            { name: "OutcomeX", desc: "Omnichannel CPaaS", href: "#" },
            { name: "VerticalCRM", desc: "AI-Native CRM", href: "#" },
            { name: "FieldSync", desc: "Field Operations AI", href: "#" },
        ],
    },
    {
        category: "CORE",
        items: [
            { name: "Maestro", desc: "Orchestration Brain", href: "#" },
            { name: "StackConnect", desc: "Universal Integration Layer", href: "#" },
        ],
    },
]

// ── Industries list ────────────────────────────────────────────────────────
const industries = [
    { name: "BFSI", href: "#" },
    { name: "Healthcare", href: "#" },
    { name: "Telecom", href: "#" },
    { name: "E-commerce", href: "#" },
    { name: "Real Estate", href: "#" },
    { name: "Automotive", href: "#" },
    { name: "EdTech", href: "#" },
    { name: "BPO", href: "#" },
    { name: "Microfinance", href: "#" },
    { name: "Travel & Hospitality", href: "#" },
    { name: "Recruitment & HR", href: "#" },
]

export default function Header1() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [scroll, setScroll] = useState(false)
    const [mobileDropdowns, setMobileDropdowns] = useState<Record<string, boolean>>({})

    useEffect(() => {
        const handleScroll = () => setScroll(window.scrollY > 50)
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const toggleMobileDropdown = (key: string) =>
        setMobileDropdowns((prev) => ({ ...prev, [key]: !prev[key] }))

    return (
        <>
            <header
                id="header-sticky"
                className={`w-full z-[999] transition-all duration-300 ${scroll
                    ? "fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm"
                    : "absolute top-0 left-0 right-0 bg-transparent"
                    }`}
            >
                <div className="container mx-auto px-4 lg:px-8 max-w-[1440px]">
                    <div className="flex items-center justify-between py-3">

                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-black shrink-0">
                            <img src={logo.src} alt="Vertical AI" className="h-12 w-auto" />
                            <span className="sr-only">Vertical AI</span>
                        </Link>

                        {/* Desktop nav */}
                        <nav className="hidden xl:flex items-center gap-8">

                            {/* Platform — mega menu */}
                            <div className="group relative">
                                <button className="flex items-center gap-1 py-6 text-base font-medium text-[#111111] hover:text-primary transition-colors">
                                    Platform <ChevronDown className="w-3.5 h-3.5 mt-0.5 transition-transform group-hover:rotate-180" />
                                </button>

                                {/* White mega dropdown */}
                                <div className="absolute left-1/2 -translate-x-1/2 top-full w-[780px] bg-white shadow-2xl rounded-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-3 group-hover:translate-y-0 z-50 p-8 border border-gray-100">
                                    {/* Product suite label */}
                                    <div className="text-center mb-6">
                                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">PRODUCT SUITE</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-8">
                                        {platformColumns.map((col) => (
                                            <div key={col.category}>
                                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">{col.category}</p>
                                                <ul className="space-y-4">
                                                    {col.items.map((item) => (
                                                        <li key={item.name}>
                                                            <Link href={item.href} className="group/item block">
                                                                <span className="font-semibold text-gray-900 group-hover/item:text-primary transition-colors">{item.name}</span>
                                                                <span className="block text-sm text-gray-400 mt-0.5">{item.desc}</span>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Industries — simple dropdown */}
                            <div className="group relative">
                                <button className="flex items-center gap-1 py-6 text-base font-medium text-[#111111] hover:text-primary transition-colors">
                                    Industries <ChevronDown className="w-3.5 h-3.5 mt-0.5 transition-transform group-hover:rotate-180" />
                                </button>
                                <ul className="absolute top-full left-0 w-[220px] bg-white shadow-xl rounded-xl py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-3 group-hover:translate-y-0 z-50 border border-gray-100">
                                    {industries.map((ind) => (
                                        <li key={ind.name}>
                                            <Link href={ind.href} className="block px-5 py-2 text-sm text-[#111111] hover:text-primary hover:pl-6 transition-all">
                                                {ind.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Pricing */}
                            <Link href="/pricing" className="py-6 text-base font-medium text-[#111111] hover:text-primary transition-colors">
                                Pricing
                            </Link>

                        </nav>

                        {/* Right side */}
                        <div className="flex items-center gap-4">
                            <Link
                                href="/contact"
                                className="hidden sm:inline-flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-black transition-all duration-300 shadow-md text-sm"
                            >
                                Get a Demo <ArrowUpRight className="w-4 h-4" />
                            </Link>

                            {/* Hamburger */}
                            <button className="xl:hidden p-2" onClick={() => setIsMobileMenuOpen(true)}>
                                <Menu className="w-6 h-6 text-[#111111]" />
                            </button>
                        </div>

                    </div>
                </div>
            </header>

            {/* ── Mobile overlay ── */}
            <div
                className={`fixed inset-0 bg-black/50 z-[1001] transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
                onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* ── Mobile sidebar ── */}
            <div className={`fixed top-0 right-0 w-[300px] h-full bg-white z-[1002] shadow-2xl transition-transform duration-300 transform ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"} overflow-y-auto`}>
                <div className="p-6">
                    <div className="flex items-center justify-between mb-8">
                        <Link href="/" className="font-bold text-xl text-black" onClick={() => setIsMobileMenuOpen(false)}>
                            Vertical AI
                        </Link>
                        <button onClick={() => setIsMobileMenuOpen(false)} className="bg-gray-100 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <nav>
                        <ul className="space-y-2">

                            {/* Platform mobile */}
                            <li>
                                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                                    <span className="text-[#111111] font-medium">Platform</span>
                                    <button onClick={() => toggleMobileDropdown('platform')} className={`p-2 transition-transform ${mobileDropdowns['platform'] ? 'rotate-180' : ''}`}>
                                        <ChevronDown className="w-4 h-4" />
                                    </button>
                                </div>
                                {mobileDropdowns['platform'] && (
                                    <div className="pl-4 mt-2 space-y-4">
                                        {platformColumns.map((col) => (
                                            <div key={col.category}>
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">{col.category}</p>
                                                <ul className="space-y-2">
                                                    {col.items.map((item) => (
                                                        <li key={item.name}>
                                                            <Link href={item.href} className="block text-sm text-gray-700 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                                                                {item.name} <span className="text-gray-400 text-xs">— {item.desc}</span>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </li>

                            {/* Industries mobile */}
                            <li>
                                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                                    <span className="text-[#111111] font-medium">Industries</span>
                                    <button onClick={() => toggleMobileDropdown('industries')} className={`p-2 transition-transform ${mobileDropdowns['industries'] ? 'rotate-180' : ''}`}>
                                        <ChevronDown className="w-4 h-4" />
                                    </button>
                                </div>
                                {mobileDropdowns['industries'] && (
                                    <ul className="pl-4 mt-2 space-y-2">
                                        {industries.map((ind) => (
                                            <li key={ind.name}>
                                                <Link href={ind.href} className="block text-sm text-gray-700 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                                                    {ind.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>

                            {/* Pricing mobile */}
                            <li>
                                <Link href="/pricing" className="block border-b border-gray-100 pb-2 text-[#111111] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                                    Pricing
                                </Link>
                            </li>

                        </ul>
                    </nav>

                    <div className="mt-8">
                        <Link
                            href="/contact"
                            className="w-full text-center block bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-black transition-all duration-300 shadow-md"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Get a Demo
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}
