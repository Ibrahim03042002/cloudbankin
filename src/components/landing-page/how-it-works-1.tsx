"use client";

import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform, MotionValue, useSpring } from 'framer-motion';
import { Search, Map, Bot, BarChart2 } from 'lucide-react';

const processSteps = [
    {
        id: "design",
        title: "Design Your Strategy",
        description: "Use code or modular logic builder to define signals, indicators, and execution rules.",
        icon: <Bot className="w-8 h-8 text-accent" />,
        initX: 550,
        initY: 140,
        initRotate: -35
    },
    {
        id: "backtest",
        title: "Backtest with Precision",
        description: "Simulate against historical data to evaluate risk and performance metrics.",
        icon: <Map className="w-8 h-8 text-accent" />,
        initX: 0,
        initY: -70,
        initRotate: 20
    },
    {
        id: "deploy",
        title: "Deploy & Monitor",
        description: "Launch live with broker integrations and track results in real time.",
        icon: <BarChart2 className="w-8 h-8 text-accent" />,
        initX: -550,
        initY: 40,
        initRotate: -10
    },
];

const StepCard = ({ step, progress }: { step: typeof processSteps[0], progress: MotionValue<number> }) => {
    // Map scroll progress (0 to 1) to animation values
    // 0 = Start of animation (when element hits bottom of viewport) -> Initial messy state
    // 1 = End of animation (when element hits center of viewport) -> Final clean state (0,0,0)

    // Smooth transforms
    const rawX = useTransform(progress, [0, 1], [step.initX, 0]);
    const x = useSpring(rawX, { stiffness: 60, damping: 20 });

    const y = useTransform(progress, [0, 1], [step.initY, 0]);
    const rotate = useTransform(progress, [0, 1], [step.initRotate, 0]);

    // Scale can reach completion slightly faster or linearly
    const scale = useTransform(progress, [0, 1], [0.8, 1]);

    return (
        <motion.div
            style={{ x, y, rotate, scale }}
            className="flex flex-col items-center text-center group"
        >
            {/* Icon Container */}
            <div className="w-24 h-24 rounded-full bg-white hover:bg-accent/50 hover:text-white shadow-sm flex items-center justify-center mb-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow duration-300 border border-gray-50">
                {step.icon}
            </div>

            {/* Title */}
            <h3 className="text-black text-2xl font-medium mb-4">{step.title}</h3>

            {/* Description */}
            <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-[200px]">
                {step.description}
            </p>
        </motion.div>
    );
};

export default function HowItWorks() {
    const ref = useRef(null);
    const stepsRef = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "10%" });

    // Scroll progress for the fanning animation
    // Targeted specifically at the steps container so animation aligns with the items appearing
    const { scrollYProgress } = useScroll({
        target: stepsRef,
        offset: ["end end", "center center"]
    });

    return (
        <section ref={ref} className="bg-white py-24  overflow-hidden relative">
            <div className="max-w-7xl mx-auto relative z-10">

                {/* Section Header */}
                <div className="text-left max-w-5xl mb-20 flex flex-col items-start">

                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-8"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        How It Works
                    </motion.div>

                    {/* Heading */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-black leading-[1.2]"
                    >
                        <span className="text-primary">Measurable Outcomes.</span>
                    </motion.h2>

                </div>

                {/* Process Steps - Scroll Driven */}
                <div ref={stepsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-12 lg:gap-8 pt-8">
                    {processSteps.map((step) => (
                        <StepCard key={step.id} step={step} progress={scrollYProgress} />
                    ))}
                </div>

            </div>
        </section>
    );
}
