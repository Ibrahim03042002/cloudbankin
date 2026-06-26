"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

import img1 from "@/assets/Landing-page/case-study/1.jpg";
import img2 from "@/assets/Landing-page/case-study/2.jpg";
import img3 from "@/assets/Landing-page/case-study/3.jpg";
import img4 from "@/assets/Landing-page/case-study/4.jpg";
import img5 from "@/assets/Landing-page/case-study/5.jpg";

const caseStudies = [
    {
        id: 1,
        category: "FinTech Automation",
        stats: [
            { value: "70%", label: " faster processing" },
            { value: "$2M+", label: "Annual Savings" },
        ],
        quote: "The Vertical AI's compliance agents revolutionized our audit process. What used to take weeks now takes days, with higher accuracy and full regulatory adherence.",
        author: "Robert Chen",
        role: "CTO, FinSafe Global",
        image: img1,
        logo: "FinSafe",
    },
    {
        id: 2,
        category: "Healthcare Operations",
        stats: [
            { value: "45%", label: "Reduction in No-Shows" },
            { value: "30%", label: "Higher Utilization" },
        ],
        quote: "Our clinic's efficiency skyrocketed. The scheduling agents interact naturally with patients, managing appointments and follow-ups autonomously.",
        author: "Dr. Amanda Lewis",
        role: "Director, CarePlus Clinics",
        image: img2,
        logo: "CarePlus",
    },
    {
        id: 3,
        category: "Supply Chain",
        stats: [
            { value: "30%", label: "Waste Reduction" },
            { value: "99.9%", label: "Delivery Accuracy" },
        ],
        quote: "Predictive inventory management has never been this precise. The Vertical AI anticipates demand shifts before they happen.",
        author: "Marcus Johnson",
        role: "COO, LogiChain",
        image: img3,
        logo: "LogiChain",
    },
    {
        id: 4,
        category: "SaaS Customer Success",
        stats: [
            { value: "24/7", label: "Instant Support" },
            { value: "60%", label: "Ticket Deflection" },
        ],
        quote: "Our CSAT scores hit an all-time high. The AI agents resolve complex technical queries instantly, delighting our global user base.",
        author: "Jennifer Wu",
        role: "VP of Success, CloudStream",
        image: img4,
        logo: "CloudStream",
    },
    {
        id: 5,
        category: "E-commerce Growth",
        stats: [
            { value: "3X", label: "Conversion Rate" },
            { value: "150%", label: "Revenue Growth" },
        ],
        quote: "The personalized shopping agents provide a concierge-like experience for every visitor. It's the future of online retail.",
        author: "David Miller",
        role: "Founder, ShopNova",
        image: img5,
        logo: "ShopNova",
    },
];

export default function CaseStudySlider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
    };

    const getSlideIndex = (offset: number) => {
        return (currentIndex + offset + caseStudies.length) % caseStudies.length;
    };

    const renderCardContent = (study: typeof caseStudies[0], isActive: boolean) => (
        <div className={`w-full h-full bg-gray-100 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-full md:h-[450px] transition-all duration-500 relative ${isActive ? "" : "blur-[3px]"}`}>
            {/* Overlay for inactive cards */}
            {!isActive && (
                <div className="absolute inset-0 bg-black/60 z-20 transition-all duration-300 pointer-events-none" />
            )}

            {/* Image Section */}
            <div className="w-full md:w-5/12 relative h-64 md:h-full">
                <Image
                    src={study.image}
                    alt={study.author}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Content Section */}
            <div className="w-full md:w-7/12 p-6 md:p-8 lg:p-10 text-black flex flex-col justify-between relative z-10">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">{study.category}</h3>

                    {/* Stats */}
                    <div className="flex items-center gap-4 mb-6 bg-purple-50 p-4 rounded-lg border border-purple-100">
                        <div className="flex items-center gap-3 pr-4 border-r border-gray-200">
                            <ArrowUpRight className="text-[#4353FF] w-5 h-5" />
                            <div>
                                <span className="block text-xl font-bold text-[#4353FF] leading-none">{study.stats[0].value}</span>
                                <span className="text-[10px] text-gray-500 font-medium uppercase">{study.stats[0].label}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <ArrowUpRight className="text-[#4353FF] w-5 h-5" />
                            <div>
                                <span className="block text-xl font-bold text-[#4353FF] leading-none">{study.stats[1].value}</span>
                                <span className="text-[10px] text-gray-500 font-medium uppercase">{study.stats[1].label}</span>
                            </div>
                        </div>
                    </div>

                    {/* Quote */}
                    <p className="text-gray-600 mb-6 leading-relaxed italic line-clamp-3">
                        "{study.quote}"
                    </p>
                </div>

                {/* Footer: Author & Button */}
                <div className="flex items-end justify-between">
                    <div>
                        <h4 className="font-bold text-gray-900">{study.author}</h4>
                        <p className="text-xs text-gray-500 mb-1">{study.role}</p>
                        <div className="font-black text-gray-800 tracking-tighter text-lg">{study.logo}</div>
                    </div>

                    <Button className="bg-[#4353FF] hover:bg-[#3341CC] text-white rounded-full h-10 px-4 text-xs">
                        View Case Study <ArrowRight className="w-3 h-3 ml-2" />
                    </Button>
                </div>
            </div>
        </div>
    );

    return (
        <section className="text-slate-900 py-16 sm:py-20 overflow-hidden w-full">
            <div className="container px-4 sm:px-6 mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-6">
                        {/* Label */}
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#5C6BFF]"></span>
                            <span className="text-xs font-bold tracking-widest uppercase text-slate-500">OUR CASE STUDIES</span>
                        </div>
                        {/* Title */}
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                            Real Results with Vertical AI
                        </h2>
                    </div>

                    <Button
                        className="hidden md:flex bg-[#4353FF] hover:bg-[#3341CC] text-white rounded-full px-6 py-5 text-sm font-medium items-center gap-2"
                    >
                        View All Case Studies
                        <div className="bg-white/20 rounded-full p-1 ml-1">
                            <ArrowUpRight className="w-4 h-4 text-white" />
                        </div>
                    </Button>
                </div>
            </div>

            {/* Slider Area - Full Width Carousel */}
            <div className="relative w-full h-[600px] md:h-[500px] flex items-center justify-center mt-8">

                {/* Previous Slide - Pushed to Left Edge */}
                <div className="absolute left-0 w-[50%] md:w-[45%] lg:w-[40%] max-w-4xl h-full z-10 scale-90 -translate-x-[20%] transition-transform duration-500 hidden md:block">
                    {renderCardContent(caseStudies[getSlideIndex(-1)], false)}
                </div>

                {/* Next Slide - Pushed to Right Edge */}
                <div className="absolute right-0 w-[50%] md:w-[45%] lg:w-[40%] max-w-4xl h-full z-10 scale-90 translate-x-[20%] transition-transform duration-500 hidden md:block">
                    {renderCardContent(caseStudies[getSlideIndex(1)], false)}
                </div>

                {/* Active Slide - Centered */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.5 }}
                        className="relative z-30 w-[95%] md:w-[60%] lg:w-[50%] max-w-5xl h-full"
                    >
                        {renderCardContent(caseStudies[currentIndex], true)}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom Navigation */}
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex justify-center items-center mt-12 gap-12">
                    <button
                        onClick={handlePrev}
                        className="w-10 h-10 rounded-md bg-slate-100 hover:bg-[#4353FF] flex items-center justify-center transition-colors group border border-slate-200"
                    >
                        <ChevronLeft className="w-5 h-5 text-slate-500 group-hover:text-white" />
                    </button>

                    <div className="bg-white px-8 py-2 rounded-lg border border-slate-200 shadow-sm">
                        <span className="text-slate-900 font-bold text-sm">
                            {String(currentIndex + 1).padStart(2, '0')}
                            <span className="text-slate-400 mx-2">/</span>
                            {String(caseStudies.length).padStart(2, '0')}
                        </span>
                    </div>

                    <button
                        onClick={handleNext}
                        className="w-10 h-10 rounded-md bg-slate-100 hover:bg-[#4353FF] flex items-center justify-center transition-colors group border border-slate-200"
                    >
                        <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-white" />
                    </button>
                </div>
            </div>
        </section>
    );
}
