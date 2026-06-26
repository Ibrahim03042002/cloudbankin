"use client";

import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Box,
  CheckCircle2,
  ChevronRight,
  Globe2,
  Headset,
  LayoutDashboard,
  LineChart,
  Network,
  PackageCheck,
  Plane,
  Plug2,
  Server,
  ShieldCheck,
  TrendingUp,
  Truck,
  Users,
  FileText,
  BellRing,
  Database
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import Image from "next/image";
import logo from "@/assets/logo.svg";
import logowhite from "@/assets/logo_white.svg";
import BannerVariant1 from "@/components/landing-page/banner-varient1";
import WhyChoose from "@/components/landing-page/why-choose";
import PlatformFeatures from "@/components/landing-page/platform-features";


// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const menuItems = [
  {
    id: "unified-lending",
    label: "Unified Lending Operations",
    icon: Network,
    tag: "Lending Management",
    content: {
      title: "Unified Lending Operations",
      problem: "Fragmented legacy systems cause friction in managing loan origination, processing, and servicing.",
      integration: "Unify loan applications, credit assessment, documentation, and compliance into a single elegant console.",
      outcome: "Streamline your entire lending lifecycle, ensuring automated decisioning and intelligent risk management.",
      stats: [
        { label: "Decisioning", value: "Automated" },
        { label: "Processing", value: "Real-time" },
        { label: "Compliance", value: "Global" },
      ],
      link: "#products"
    }
  },
  {
    id: "cloud-first",
    label: "Cloud-First Platform",
    icon: Server,
    tag: "Low-code Architecture",
    content: {
      title: "Cloud-First Platform",
      problem: "Rigid on-premise infrastructure limits scalability and slows down product launches.",
      integration: "Our cloud-native platform scales on demand with a low-code environment for rapid configuration.",
      outcome: "Launch new lending products in weeks instead of months with a secure, resilient infrastructure.",
      stats: [
        { label: "Uptime", value: "99.99%" },
        { label: "Launch Speed", value: "10x Faster" },
        { label: "Security", value: "ISO 27001" },
      ],
      link: "#products"
    }
  },
  {
    id: "workflow-automation",
    label: "Workflow Automation",
    icon: Box,
    tag: "Intelligent LOS/LMS",
    content: {
      title: "Workflow Automation",
      problem: "Manual workflows in loan processing increase errors and operational costs.",
      integration: "Seamlessly automate data extraction, KYC verification, and disbursement workflows.",
      outcome: "Reduce manual effort by 80% while increasing accuracy and improving borrower experience.",
      stats: [
        { label: "Manual Effort", value: "-80%" },
        { label: "Accuracy", value: "Near-Perfect" },
        { label: "Disbursement", value: "Instant" },
      ],
      link: "#products"
    }
  },
  {
    id: "outsourced-excellence",
    label: "Outsourced Excellence",
    icon: Headset,
    tag: "Dedicated Support",
    content: {
      title: "Outsourced Excellence",
      problem: "Maintaining specialized teams for credit analysis and compliance is resource-intensive.",
      integration: "Leverage our expert teams to handle backend lending operations as a seamless extension.",
      outcome: "Focus on business growth while we handle the heavy lifting of credit rules and compliance.",
      stats: [
        { label: "Support", value: "24/7 Experts" },
        { label: "Compliance", value: "Zero-Risk" },
        { label: "Scalability", value: "Infinite" },
      ],
      link: "#products"
    }
  }
];

const AnimatedCounter = ({ value, suffix = "", prefix = "" }: { value: number, suffix?: string, prefix?: string }) => {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let startTimestamp: number | null = null;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, inView]);

  return (
    <motion.span
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true }}
    >
      {prefix}{new Intl.NumberFormat().format(count)}{suffix}
    </motion.span>
  );
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFeatureId, setActiveFeatureId] = useState("unified-lending");

  const activeFeature = menuItems.find(i => i.id === activeFeatureId)!;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 font-sans selection:bg-accent/20 selection:text-slate-900 overflow-hidden">

      {/* Gradient Top Ribbon */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent z-50" />

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-secondary/10 to-transparent blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tl from-accent/10 to-transparent blur-[120px]" />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm py-4"
          : "bg-transparent py-6"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 group relative z-10">
              <Image src={logo} alt="Logo" width={150} height={150} />
            </Link>

            <div className="hidden md:flex space-x-10 text-sm font-medium text-slate-600">
              {['Home', 'Products', 'Solutions', 'AI Services', 'Company', 'Resources', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="relative hover:text-slate-900 transition-colors overflow-hidden group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-slate-900 transform translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-5 relative z-10">
              <Link
                href="#contact"
                className="bg-slate-900 hover:bg-accent text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 shadow-lg shadow-slate-900/20 hover:shadow-accent/30 ring-1 ring-slate-900/5"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      <main className="relative z-10">

        {/* Banner Hero component replacing static hero */}
        <BannerVariant1 />

        {/* Global Enterprises Strip */}
        <section className="relative z-10 pb-20 bg-transparent flex flex-col items-center justify-center">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="pt-10 border-t border-slate-200/60"
            >
              <p className="text-xs font-semibold text-slate-400 mb-8 uppercase tracking-widest">Trusted by Leading Financial Institutions</p>
              <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight"><ShieldCheck className="h-6 w-6 text-accent" /> Federal Bank</div>
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight"><TrendingUp className="h-6 w-6 text-accent" /> Equitas</div>
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight"><BarChart3 className="h-6 w-6 text-accent" /> Northern Arc</div>
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight"><Users className="h-6 w-6 text-accent" /> Vivriti Capital</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section with Divider */}
        <section className="py-16 bg-white/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
            >
              {[
                { prefix: "", value: 400, suffix: "+", label: "Global Partners" },
                { prefix: "", value: 20, suffix: " Yrs", label: "Industry Expertise" },
                { prefix: "", value: 30, suffix: "+", label: "Countries Served" },
                { prefix: "", value: 2, suffix: "M+", label: "Loan Transactions" }
              ].map((stat, i) => (
                <motion.div key={i} variants={fadeUp} className="bg-accent/10 border border-accent rounded-3xl p-8 flex flex-col justify-center text-center">
                  <div className="text-[40px] font-extrabold tracking-tight text-black mb-1">
                    <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <div className="text-accent text-sm font-bold tracking-widest uppercase">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* NEW: Why Choose CloudBankin Section */}
        <WhyChoose />


        {/* Core Solutions Bento Grid */}
        <section id="products" className="bg-white flex items-center justify-center py-32 overflow-hidden relative border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 box-border w-full">
            <div className="flex w-full items-center justify-center gap-20">
              <div className="flex-1 w-full max-w-full">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  className="max-w-2xl mb-20"
                >
                  <h2 className="text-sm font-semibold tracking-widest text-accent uppercase mb-4 flex items-center gap-4">
                    <span className="w-16 h-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent block"></span>
                    Architecture
                  </h2>
                  <h3 className="text-4xl md:text-5xl font-medium tracking-tighter text-primary mb-6 leading-tight">
                    A Complete Digital <br /> Lending Ecosystem.
                  </h3>
                  <p className="text-lg text-slate-500 font-light leading-relaxed">
                    CloudBankin's platform integrates loan origination, onboarding, credit decisioning, and loan servicing into a single powerful ecosystem for financial institutions.
                  </p>
                </motion.div>

                <div className="hidden lg:flex w-full gap-12">
                  {/* Left Side: Accordion Menu */}
                  <div className="w-[320px] shrink-0">
                    <div className="flex flex-col w-full gap-4">
                      {menuItems.map((item) => (
                        <div key={item.id} className="w-full">
                          <button
                            onClick={() => setActiveFeatureId(item.id)}
                            className={`w-full text-left transition-all duration-300 ${activeFeatureId === item.id
                              ? "bg-primary rounded-2xl p-8 shadow-lg scale-105"
                              : "bg-slate-50 border border-slate-100 hover:bg-slate-100 rounded-xl p-5"
                              }`}
                          >
                            {activeFeatureId === item.id ? (
                              <div className="flex flex-col w-full">
                                <h3 className="text-white font-bold text-xl mb-1">{item.label}</h3>
                                <span className="text-white/80 text-xs font-medium mb-4">{item.tag}</span>
                                <p className="text-white/90 text-sm font-light leading-relaxed mb-6">
                                  {item.content.title} Platform Architecture
                                </p>
                                <Link href={item.content.link} className="flex items-center text-accent font-semibold text-sm hover:opacity-90 transition-opacity">
                                  Explore Platform
                                  <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                              </div>
                            ) : (
                              <span className="text-slate-600 text-[15px] font-medium flex items-center gap-3">
                                <item.icon className="w-4 h-4 text-slate-400" />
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
                        key={activeFeatureId}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full rounded-[40px] overflow-hidden bg-white border border-slate-100 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] p-8 md:p-14 flex flex-col justify-between min-h-[520px] relative group/panel"
                      >
                        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#00c8ff]/5 to-transparent pointer-events-none" />

                        <div className="relative z-10">
                          <div className="flex items-center gap-5 mb-12">
                            <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center shadow-xl shadow-accent/20">
                              <activeFeature.icon className="w-8 h-8 text-white" />
                            </div>
                            <div>
                              <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-primary">{activeFeature.content.title}</h3>
                              <p className="text-secondary font-semibold text-sm flex items-center gap-2 mt-2">
                                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                {activeFeature.tag}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-8 md:gap-10">
                            {[
                              { label: "Challenge", icon: AlertTriangle, val: activeFeature.content.problem, color: "text-primary", bg: "bg-slate-50" },
                              { label: "Integration", icon: Plug2, val: activeFeature.content.integration, color: "text-accent", bg: "bg-accent/10" },
                              { label: "Outcome", icon: TrendingUp, val: activeFeature.content.outcome, color: "text-secondary", bg: "bg-secondary/10" }
                            ].map((item, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + (idx * 0.1) }}
                                className="flex gap-6"
                              >
                                <div className={`w-12 h-12 shrink-0 rounded-xl ${item.bg} flex items-center justify-center shadow-sm border border-black/5`}>
                                  <item.icon className={`w-6 h-6 ${item.color}`} />
                                </div>
                                <div className="space-y-1.5 pt-0.5">
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{item.label}</p>
                                  <p className="text-slate-600 text-base leading-relaxed font-medium">
                                    {item.val}
                                  </p>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-4">
                          {activeFeature.content.stats.map((stat, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.4 + (i * 0.1) }}
                              className="flex-1 min-w-[140px] px-6 py-4 rounded-2xl bg-accent/5 border border-accent/20 flex flex-col items-start hover:bg-white hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
                            >
                              <div className="text-2xl font-bold text-primary tracking-tight">{stat.value}</div>
                              <div className="text-accent text-[10px] font-bold uppercase tracking-[0.1em] mt-1.5">{stat.label}</div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Mobile View */}
                <div className="lg:hidden mt-10 space-y-8">
                  <div className="flex gap-2 overflow-x-auto py-2 no-scrollbar">
                    {menuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveFeatureId(item.id)}
                        className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-semibold transition-all flex items-center gap-2 border shadow-sm ${activeFeatureId === item.id
                          ? "bg-primary border-primary text-white"
                          : "bg-white border-slate-200 text-slate-600"
                          }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <motion.div
                    key={activeFeatureId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[32px] border border-slate-100 shadow-xl p-6 md:p-8 space-y-8"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center shadow-lg shadow-accent/20">
                        <activeFeature.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium tracking-tight text-primary">{activeFeature.label}</h3>
                        <p className="text-secondary font-semibold text-xs mt-1">{activeFeature.tag}</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {[
                        { label: "Challenge", icon: AlertTriangle, val: activeFeature.content.problem, color: "text-primary", bg: "bg-slate-50" },
                        { label: "Integration", icon: Plug2, val: activeFeature.content.integration, color: "text-accent", bg: "bg-accent/10" },
                        { label: "Outcome", icon: TrendingUp, val: activeFeature.content.outcome, color: "text-secondary", bg: "bg-secondary/10" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex gap-4">
                          <div className={`w-10 h-10 shrink-0 rounded-xl ${item.bg} flex items-center justify-center border border-black/5`}>
                            <item.icon className={`w-5 h-5 ${item.color}`} />
                          </div>
                          <div className="space-y-1">
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</p>
                            <p className="text-slate-600 text-sm leading-relaxed font-medium">{item.val}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-100">
                      {activeFeature.content.stats.slice(0, 2).map((stat, i) => (
                        <div key={i} className="bg-accent/5 rounded-2xl p-4 border border-accent/20">
                          <div className="text-primary font-bold text-lg leading-none mb-1">{stat.value}</div>
                          <div className="text-accent text-[9px] font-bold uppercase tracking-wider mt-2">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <Link href={activeFeature.content.link}>
                      <button className="w-full py-4 rounded-2xl bg-primary text-white font-medium flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:bg-[#1a2935] transition-colors">
                        Explore More
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Automation Section */}
        <section id="solutions" className="py-32 bg-slate-50 border-t border-slate-200/50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-40">

            {/* Feature 1 */}
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full lg:w-1/2"
              >
                <h3 className="text-3xl md:text-5xl font-medium tracking-tighter text-slate-900 mb-6 leading-tight">
                  Automation for <br /> <span className="text-slate-400">Modern Lending.</span>
                </h3>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
                  Automate loan processing workflows, reduce manual effort, and accelerate approvals with CloudBankin’s intelligent lending automation tools.
                </p>
                <div className="space-y-6">
                  {[
                    { title: "Smart Loan Processing", desc: "Automate loan movement from application to approval." },
                    { title: "Real-Time Risk Assessment", desc: "Evaluate creditworthiness instantly with integrated data sources." },
                    { title: "AI Decision Engines", desc: "Use intelligent rules to make faster, more accurate lending decisions." }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start">
                      <CheckCircle2 className="h-6 w-6 text-accent mr-4 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-semibold text-slate-900">{item.title}</h5>
                        <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-full lg:w-1/2 perspective-[2000px]"
              >
                <div className="relative rounded-3xl bg-[#0f172a] shadow-2xl shadow-slate-300/50 overflow-hidden aspect-square lg:aspect-[4/3] group transform-gpu transition-all duration-700 hover:rotate-y-[2deg] hover:rotate-x-[2deg] border border-[#1e293b]">
                  {/* Subtle inner glow and grid */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-60 z-0 pointer-events-none" />
                  <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

                  <div className="relative z-10 h-full p-6 sm:p-10 flex flex-col justify-center">
                    <div className="w-full space-y-6 relative">
                      {/* Connecting Line */}
                      <div className="absolute left-[1.35rem] top-8 bottom-8 w-[2px] bg-gradient-to-b from-primary via-secondary to-accent opacity-30 hidden sm:block rounded-full" />

                      {[
                        { status: "KYC Verified", time: "0.2s", color: "bg-primary", textColor: "text-primary", icon: FileText, desc: "Identity documents verified securely.", glow: "shadow-primary" },
                        { status: "Credit Approved", time: "0.4s", color: "bg-secondary", textColor: "text-secondary", icon: BellRing, desc: "AI engine approved the application.", glow: "shadow-secondary" },
                        { status: "Funds Disbursed", time: "0.5s", color: "bg-accent", textColor: "text-accent", icon: Database, desc: "Loan amount credited to the account.", glow: "shadow-accent" }
                      ].map((mock, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 40, y: 20 }}
                          whileInView={{ opacity: 1, x: 0, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + (i * 0.15), duration: 0.7, type: "spring", stiffness: 100 }}
                          className="relative pl-0 sm:pl-14 group/card cursor-default"
                        >
                          {/* Node Point */}
                          <div className="absolute left-[-0.65rem] top-1/2 -translate-y-1/2 hidden sm:flex items-center justify-center z-10">
                            <div className={`w-3 h-3 rounded-full ${mock.color} shadow-[0_0_15px_currentColor] border-2 border-[#0f172a] group-hover/card:scale-150 transition-transform duration-300 relative`}>
                              {/* Ping animation effect */}
                              <span className={`absolute inline-flex h-full w-full rounded-full ${mock.color} opacity-40 animate-ping`} style={{ animationDuration: '2s' }}></span>
                            </div>
                          </div>

                          <div className="bg-[#1e293b]/60 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-[#334155]/60 hover:bg-[#1e293b]/90 hover:border-slate-500/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 overflow-hidden relative group-hover/card:shadow-black">
                            {/* Edge accent light */}
                            <div className={`absolute top-0 left-0 w-1 h-full ${mock.color} opacity-70`} />

                            <div className="flex sm:items-center sm:justify-between flex-col sm:flex-row gap-4">
                              <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl bg-[#0f172a] flex items-center justify-center border border-[#334155]/50 shadow-inner overflow-hidden relative transition-colors`}>
                                  <div className={`absolute inset-0 ${mock.color} opacity-10 group-hover/card:opacity-20 transition-opacity`} />
                                  <mock.icon className={`w-5 h-5 ${mock.textColor} z-10`} />
                                </div>
                                <div>
                                  <h4 className="text-white font-semibold text-base sm:text-lg tracking-tight mb-1 group-hover/card:text-transparent group-hover/card:bg-clip-text group-hover/card:bg-gradient-to-r group-hover/card:from-white group-hover/card:to-gray-400 transition-all">{mock.status}</h4>
                                  <p className="text-slate-400 text-xs sm:text-sm font-light leading-snug">{mock.desc}</p>
                                </div>
                              </div>
                              <span className="text-[10px] uppercase font-mono tracking-widest text-[#94a3b8] bg-[#0f172a]/80 border border-[#334155]/50 px-3 py-1.5 rounded-full whitespace-nowrap self-start sm:self-auto shadow-inner">
                                {mock.time}
                              </span>
                            </div>

                            {/* Progress bar line */}
                            <div className="w-full h-0.5 bg-[#0f172a] rounded-full mt-5 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6 + (i * 0.2), duration: 1.2, ease: "easeOut" }}
                                className={`h-full ${mock.color} opacity-80`}
                              />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* NEW: Platform Features Section */}
            <PlatformFeatures />

            {/* Feature 2 - AI Services */}

            <div id="ai-services" className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full lg:w-1/2"
              >
                <h3 className="text-3xl md:text-5xl font-medium tracking-tighter text-slate-900 mb-6 leading-tight">
                  Real-Time <br /> <span className="text-slate-400">Lending Insights.</span>
                </h3>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
                  Monitor lending operations with advanced analytics and dashboards that provide real-time insights into loan performance and risk management.
                </p>
                <Link href="#" className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent/90 transition-colors group">
                  Explore Analytics Dashboards
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-full lg:w-1/2"
              >
                <div className="relative rounded-3xl bg-slate-900 shadow-2xl overflow-hidden aspect-square lg:aspect-[4/3] p-8 border border-slate-800">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                  <div className="relative z-10 h-full flex flex-col pt-4">
                    <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-secondary shadow-[0_0_10px_var(--color-secondary)] animate-pulse" />
                        <span className="text-white font-medium text-sm tracking-wide">Live Loan Performance</span>
                      </div>
                      <span className="text-slate-500 text-xs font-mono">NODE: HQ-REGION-1</span>
                    </div>

                    <div className="flex-1 relative">
                      {/* Animated Route Line */}
                      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <defs>
                          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#06213B" />
                            <stop offset="50%" stopColor="#4169E2" />
                            <stop offset="100%" stopColor="#4169E2" />
                          </linearGradient>
                        </defs>
                        <motion.path
                          d="M 10 50 Q 50 10 90 50"
                          fill="none"
                          stroke="#4169E2"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                        <motion.path
                          d="M 10 50 Q 50 10 90 50"
                          fill="none"
                          stroke="url(#routeGradient)"
                          strokeWidth="2"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 0.65 }}
                          viewport={{ once: true }}
                          transition={{ duration: 2, ease: "easeInOut" }}
                        />
                      </svg>
                      <motion.div
                        initial={{ left: "10%", top: "48%" }}
                        whileInView={{ left: "60%", top: "18%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2"
                      >
                        <Plane className="h-6 w-6 text-white rotate-45 transform origin-center drop-shadow-md" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </section>

        {/* Testimonials - Company */}
        <section id="company" className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center max-w-3xl mx-auto mb-20"
            >
              <h2 className="text-sm font-semibold tracking-widest text-accent uppercase mb-4">
                Testimonials
              </h2>
              <h3 className="text-3xl md:text-5xl font-medium tracking-tighter text-slate-900">
                Words from the Vanguard.
              </h3>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8"
            >
              {[
                {
                  quote: "Since migrating to CloudBankin, we've reduced loan processing time by 90%. The elegance of the architecture means our onboarding time for new branches was cut in half.",
                  name: "Sarah Jenkins",
                  title: "VP Operations, Federal Bank",
                  initial: "S"
                },
                {
                  quote: "Their API-first approach is formidable. Connecting our localized credit bureaus with their rule engine happened gracefully and securely within days.",
                  name: "Marcus Thorne",
                  title: "CTO, Equitas Tech",
                  initial: "M"
                },
                {
                  quote: "We utilized their workflow automation while launching our new SME loan product. It allowed our core team to scale without distraction. Exceptional quality.",
                  name: "Elena Rodriguez",
                  title: "Managing Partner, Northern Arc",
                  initial: "E"
                }
              ].map((test, i) => (
                <motion.div key={i} variants={scaleIn} className="flex flex-col bg-slate-50 rounded-3xl p-10 border border-slate-100/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-500">
                  <div className="mb-6">
                    <svg className="w-8 h-8 text-accent/50" fill="currentColor" viewBox="0 0 32 32">
                      <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H6c0-2.2 1.8-4 4-4V8zm18 0c-3.3 0-6 2.7-6 6v10h10V14h-8c0-2.2 1.8-4 4-4V8z" />
                    </svg>
                  </div>
                  <blockquote className="text-slate-600 font-serif italic text-lg mb-8 flex-grow leading-relaxed">
                    "{test.quote}"
                  </blockquote>
                  <div className="flex items-center gap-4 mt-auto pt-6 border-t border-slate-200">
                    <div className="h-10 w-10 rounded-full bg-slate-900 flex items-center justify-center font-medium text-white text-sm">
                      {test.initial}
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900 text-sm tracking-tight">{test.name}</h5>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">{test.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Elevated CTA */}
        <section id="demo" className="py-24 bg-white relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={scaleIn}
              className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-[120px] opacity-30 translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full blur-[120px] opacity-20 -translate-x-1/2 translate-y-1/2"></div>

              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-medium tracking-tighter mb-6 leading-tight">
                  Transform Your Lending Operations.
                </h2>
                <p className="text-lg md:text-xl text-slate-300 font-light mb-12 leading-relaxed">
                  Join leading banks and NBFCs that trust CloudBankin to power their digital lending platforms.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-5">
                  <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-white text-slate-900 font-medium py-4 px-10 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-white/20 text-lg">
                    Request a Demo
                  </button>
                  <button className="bg-transparent border border-white/20 text-white font-medium py-4 px-10 rounded-full transition-all duration-300 hover:bg-white/10 text-lg">
                    Consult an Expert
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Awards & Certifications - Resources */}
        <section id="resources" className="py-24 bg-slate-50 border-t border-slate-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-slate-900 mb-12">
              Secured. Certified. Trusted.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
                <ShieldCheck className="h-12 w-12 text-accent mb-4" />
                <h4 className="font-bold text-xl mb-2">ISO 27001 Certified</h4>
                <p className="text-slate-500 text-sm">Adhering to the highest global standards for information security management.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
                <CheckCircle2 className="h-12 w-12 text-secondary mb-4" />
                <h4 className="font-bold text-xl mb-2">GDPR Compliant</h4>
                <p className="text-slate-500 text-sm">Ensuring data privacy and protection for all our global users and partners.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <h4 className="font-bold text-xl mb-2">Lending Innovation Award</h4>
                <p className="text-slate-500 text-sm">Recognized as the most innovative digital lending platform provider.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="py-32 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-medium tracking-tighter mb-4 text-center">Ask for a Solution</h2>
                <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">Get in touch with our experts to discover how CloudBankin can transform your lending business.</p>
                
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-accent transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Email Address</label>
                    <input type="email" placeholder="john@company.com" className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-accent transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Company Name</label>
                    <input type="text" placeholder="Financial Institution" className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-accent transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Phone Number</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-accent transition-colors" />
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Product Interest</label>
                    <select className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                      <option>Loan Origination System (LOS)</option>
                      <option>Loan Management System (LMS)</option>
                      <option>Credit Rule Engine</option>
                      <option>Digital Onboarding</option>
                      <option>KYC & Compliance Automation</option>
                    </select>
                  </div>
                  <div className="col-span-1 md:col-span-2 pt-4">
                    <button className="w-full py-5 rounded-2xl bg-accent text-white font-bold text-lg hover:bg-accent/90 transition-all shadow-lg shadow-accent/20">
                      Submit Request
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Classic structured footer */}
      <footer className="bg-black pt-24 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-12 lg:gap-8 mb-20">
            <div className="col-span-2 md:col-span-12 lg:col-span-4">
              <Link href="/" className="flex items-center gap-3 group relative z-10">
                <Image src={logowhite} alt="Logo" width={150} height={150} />
              </Link>

              <p className="mb-8 mt-5 max-w-sm text-slate-400 font-light leading-relaxed text-sm">
                Architecting the future of digital lending. We deliver low-code software that transforms how banks and NBFCs manage, automate, and scale their lending operations.
              </p>
              <div className="flex gap-4">
                <div className="h-9 w-9 rounded-full bg-slate-900 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 cursor-pointer text-slate-400 border border-slate-800"><Users className="h-4 w-4" /></div>
                <div className="h-9 w-9 rounded-full bg-slate-900 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 cursor-pointer text-slate-400 border border-slate-800"><Globe2 className="h-4 w-4" /></div>
              </div>
            </div>

            <div className="col-span-1 md:col-span-3 lg:col-span-2 lg:col-start-6">
              <h4 className="text-white font-semibold mb-6 tracking-wide text-xs uppercase">Products</h4>
              <ul className="space-y-4 text-sm font-light">
                <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Loan Origination (LOS)</Link></li>
                <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Loan Management (LMS)</Link></li>
                <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Credit Rule Engine</Link></li>
                <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Digital Onboarding</Link></li>
              </ul>
            </div>

            <div className="col-span-1 md:col-span-3 lg:col-span-2">
              <h4 className="text-white font-semibold mb-6 tracking-wide text-xs uppercase">Company</h4>
              <ul className="space-y-4 text-sm font-light">
                <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">AI Services</Link></li>
                <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Resources</Link></li>
                <li><Link href="#" className="text-slate-400 hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-6 lg:col-span-2">
              <h4 className="text-white font-semibold mb-6 tracking-wide text-xs uppercase">Headquarters</h4>
              <ul className="space-y-4 text-sm font-light text-slate-400">
                <li>Chennai, Tamil Nadu</li>
                <li>India</li>
                <li className="pt-2"><a href="mailto:hello@cloudbankin.com" className="hover:text-white transition-colors">hello@cloudbankin.com</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-slate-500">
            <p>© {new Date().getFullYear()} CloudBankin. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
        <div className="h-[20rem] flex items-center justify-center -mb-22">
          <TextHoverEffect text="CloudBankin" />
        </div>
      </footer>
    </div>
  );
}
