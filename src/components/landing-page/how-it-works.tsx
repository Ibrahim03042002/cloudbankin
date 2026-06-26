"use client";

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, ChevronDown } from 'lucide-react';
import icon1 from "../../assets/how-it-works/01.png"
import icon2 from "../../assets/how-it-works/02.png"
import icon3 from "../../assets/how-it-works/03.png"
import icon4 from "../../assets/how-it-works/04.png"
import shape from "../../assets/how-it-works/shape.png"
import shape2 from "../../assets/how-it-works/shape-2.png"

const steps = [
    {
        id: "01",
        title: "Audit Existing Systems",
        description: "We map your current tech stack, communication workflows, and operational bottlenecks — identifying exactly where AI can eliminate waste and unlock value.",
        image: icon1,
    },
    {
        id: "02",
        title: "Map AI Intervention Points",
        description: "Our engineers design a precise intervention blueprint — pinpointing which tasks to automate, which workflows to orchestrate, and where human oversight stays.",
        image: icon2,
    },
    {
        id: "03",
        title: "Deploy AI Agents",
        description: "Purpose-built AI agents go live within 48 hours — integrated with your CRM, telephony, and compliance infrastructure without any rip-and-replace.",
        image: icon3,
    },
    {
        id: "04",
        title: "Monitor & Optimize Continuously",
        description: "Real-time dashboards track every agent interaction. Our team tunes performance, expands coverage, and ensures SLA compliance — week over week.",
        image: icon4,
    }
];

export default function HowItWorks() {
    const textRef = useRef(null);
    const isInView = useInView(textRef, { once: true });

    const titleText = "How It Works";
    const letters = titleText.split("");

    return (
        <section className="relative py-24 overflow-hidden bg-white">
            <div className="container max-w-7xl mx-auto px-4 relative z-10">
                {/* Header Section */}
                <div className="max-w-5xl mb-20 md:mb-24">
                    <div className="inline-flex items-center gap-2 border border-primary/20 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        How It Works
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-black leading-[1.1]">
                        A Proven Blueprint for <br className="hidden md:block" />
                        <span className="text-primary">AI Native Transformation.</span>
                    </h2>
                </div>

                {/* Zig-Zag Timeline */}
                <div className="relative max-w-6xl mx-auto">
                    {/* Central Line */}
                    <div className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-primary hidden md:block"></div>

                    <div className="space-y-24 md:space-y-32">
                        {steps.map((step, index) => {
                            const isEven = index % 2 === 0;

                            return (
                                <div key={step.id} className="relative flex flex-col md:flex-row items-center justify-between w-full">

                                    {/* Central Indicator Arrow */}
                                    <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center justify-center -mt-12">
                                        <div className="text-primary">
                                            <ChevronDown className="w-6 h-6" />
                                        </div>
                                    </div>

                                    {/* Left Side Block */}
                                    <div className={`w-full md:w-[45%] ${isEven ? 'md:pr-12' : 'md:pr-12'}`}>
                                        {isEven ? (
                                            /* Even Index: Left Side is IMAGE (using proper shape) */
                                            <motion.div
                                                initial={{ opacity: 0, x: -50 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true, margin: "-100px" }}
                                                transition={{ duration: 0.6 }}
                                                className="relative flex justify-center md:justify-end"
                                            >
                                                <div className="relative w-[400px] h-[400px] flex items-center justify-center">
                                                    {/* Background Shape */}
                                                    <motion.div
                                                        className="absolute inset-0"
                                                    >
                                                        <Image src={shape} alt="shape" fill className="object-contain" unoptimized />
                                                    </motion.div>

                                                    {/* Icon */}
                                                    <div className="relative w-[380px] h-[380px] z-10">
                                                        <Image src={step.image} alt="icon" fill className="object-contain" unoptimized />
                                                    </div>

                                                    {/* Badge: Top Right */}
                                                    <div className="absolute top-0 right-0 z-20">
                                                        <div className="w-16 h-16 bg-primary rounded-full border-[4px] border-white text-white flex items-center justify-center text-xl font-bold shadow-lg">
                                                            {step.id}
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ) : (
                                            /* Odd Index: Left Side is TEXT */
                                            <motion.div
                                                initial={{ opacity: 0, x: -50 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true, margin: "-100px" }}
                                                transition={{ duration: 0.6 }}
                                                className="text-center md:text-right flex flex-col items-center md:items-end justify-center h-full"
                                            >
                                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                                                    {step.title}
                                                </h3>
                                                <p className="text-gray-600 leading-relaxed text-lg">
                                                    {step.description}
                                                </p>
                                            </motion.div>
                                        )}
                                    </div>

                                    {/* Right Side Block */}
                                    <div className={`w-full md:w-[45%] ${isEven ? 'md:pl-12 mt-8 md:mt-0' : 'md:pl-12 mt-8 md:mt-0'}`}>
                                        {isEven ? (
                                            /* Even Index: Right Side is TEXT */
                                            <motion.div
                                                initial={{ opacity: 0, x: 50 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true, margin: "-100px" }}
                                                transition={{ duration: 0.6 }}
                                                className="text-center md:text-left flex flex-col items-center md:items-start justify-center h-full"
                                            >
                                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                                                    {step.title}
                                                </h3>
                                                <p className="text-gray-600 leading-relaxed text-lg">
                                                    {step.description}
                                                </p>
                                            </motion.div>
                                        ) : (
                                            /* Odd Index: Right Side is IMAGE (using shape2) */
                                            <motion.div
                                                initial={{ opacity: 0, x: 50 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true, margin: "-100px" }}
                                                transition={{ duration: 0.6 }}
                                                className="relative flex justify-center md:justify-start"
                                            >
                                                <div className="relative w-[400px] h-[400px] flex items-center justify-center">
                                                    {/* Background Shape 2 */}
                                                    <motion.div
                                                        className="absolute inset-0"
                                                    >
                                                        <Image src={shape2} alt="shape" fill className="object-contain" unoptimized />
                                                    </motion.div>

                                                    {/* Icon */}
                                                    <div className="relative w-[380px] h-[380px] z-10">
                                                        <Image src={step.image} alt="icon" fill className="object-contain" unoptimized />
                                                    </div>

                                                    {/* Badge: Top Left for Right-side images */}
                                                    <div className="absolute top-0 left-0 z-20">
                                                        <div className="w-16 h-16 bg-primary rounded-full border-[4px] border-white text-white flex items-center justify-center text-xl font-bold shadow-lg">
                                                            {step.id}
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </div>

                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}
