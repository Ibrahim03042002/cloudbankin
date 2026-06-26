"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
    Building2,
    Activity,
    Smartphone,
    ShoppingCart,
    Home,
    Car,
    GraduationCap,
    Headset,
    Banknote,
    Plane,
    Users,
} from "lucide-react";
import image1 from "@/assets/Landing-page/1.agency.webp";
import image2 from "@/assets/Landing-page/2.ecommerce.webp";
import image3 from "@/assets/Landing-page/3.freelancers.webp";
import image4 from "@/assets/Landing-page/4.social-media-manager.webp";
import image5 from "@/assets/Landing-page/5.enterprise.webp";
import image6 from "@/assets/Landing-page/6.edutech.webp";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

// Cycle images for the 11 industries
const images = [image1, image2, image3, image4, image5, image6];

const industries = [
    {
        id: "bfsi",
        title: "BFSI",
        description: "Secure, compliant, and personalized banking experiences.",
        icon: Building2,
        image: images[0],
    },
    {
        id: "healthcare",
        title: "Healthcare",
        description: "Patient-centric care with automated scheduling.",
        icon: Activity,
        image: images[1],
    },
    {
        id: "telecom",
        title: "Telecom",
        description: "Seamless connectivity support and automated plan management.",
        icon: Smartphone,
        image: images[2],
    },
    {
        id: "ecommerce",
        title: "E-commerce",
        description: "Drive sales with personalized recommendations.",
        icon: ShoppingCart,
        image: images[3],
    },
    {
        id: "realestate",
        title: "Real Estate",
        description: "Automate property inquiries and schedule viewings 24/7.",
        icon: Home,
        image: images[4],
    },
    {
        id: "edtech",
        title: "EdTech",
        description: "Personalized learning support and student enrollment.",
        icon: GraduationCap,
        image: images[5],
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.8, rotateX: -15 },
    visible: (index: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transition: {
            delay: index * 0.1,
            duration: 0.6,
            ease: [0.17, 0.67, 0.83, 1] as const,
        },
    }),
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
        scale: 1,
        rotate: 0,
        transition: {
            type: "spring" as const,
            stiffness: 200,
            damping: 15,
        },
    },
};

export default function ForWhomSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const textOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);
    const textY = useTransform(scrollYProgress, [0.85, 1], [50, 0]);

    return (
        <section
            id="for-whom"
            className="relative h-auto lg:h-[450vh]" // Increased height for more scroll space
            ref={containerRef}
        >
            {/* Sticky container (desktop only) */}
            <div className="hidden lg:flex sticky top-0 h-screen items-center justify-start overflow-hidden">
                {/* Cards container */}
                <div className="flex items-center gap-8 ml-20">
                    {industries.map((industry, index) => {
                        // Adjust scroll logic for 11 items
                        const cardX = useTransform(scrollYProgress, (progress) => {
                            if (index === 0) return 0;
                            // Spread start points across 0.1 to 0.8 range
                            const step = 0.75 / (industries.length - 1);
                            const startProgress = 0.1 + (index - 1) * step;
                            const endProgress = startProgress + 0.15; // Shorter visible window per card

                            if (progress < startProgress) return 0;
                            // Adjusted exit transform to ensure they clear out or stack nicely
                            if (progress > endProgress) return -index * 320;

                            const moveProgress =
                                (progress - startProgress) / (endProgress - startProgress);
                            return -index * 320 * moveProgress;
                        });

                        const cardY = useTransform(scrollYProgress, (progress) => {
                            if (index === 0) return 0;
                            const step = 0.75 / (industries.length - 1);
                            const startProgress = 0.1 + (index - 1) * step;
                            const endProgress = startProgress + 0.15;

                            if (progress < startProgress) return 0;
                            if (progress > endProgress) return index * -10;
                            const moveProgress =
                                (progress - startProgress) / (endProgress - startProgress);
                            return index * -10 * moveProgress;
                        });

                        return (
                            <motion.div
                                key={industry.id}
                                className="flex-shrink-0 p-4"
                                style={{
                                    x: cardX,
                                    y: cardY,
                                    zIndex: industries.length - index,
                                }}
                            >
                                <div
                                    className="w-80 aspect-[5/6] rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-cover bg-center relative"
                                    style={{ backgroundImage: `url(${industry.image.src})` }}
                                >
                                    {/* Dark overlay for readability */}
                                    <div className="absolute inset-0 bg-black/70" />

                                    {/* Content */}
                                    <div className="relative p-6 flex flex-col justify-end h-full">
                                        <h3 className="text-3xl font-semibold text-white mb-2">
                                            {industry.title}
                                        </h3>
                                        <p className="text-sm text-white/80 line-clamp-3">
                                            {industry.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* "Built for Your Industry" text */}
                <motion.div
                    style={{ opacity: textOpacity, y: textY }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
                >
                    <div className="text-end">
                        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary uppercase tracking-wider">
                            Built for Your Industry
                        </h2>
                        <div className="w-32 h-1 bg-primary mx-auto mt-4"></div>
                    </div>
                </motion.div>
            </div>

            {/* Mobile View */}
            <div className="lg:hidden container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 pb-28">
                <motion.div
                    className="grid grid-cols-2 sm:grid-cols-3 gap-6"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.1 }}
                    variants={containerVariants}
                >
                    {industries.map((industry, index) => {
                        const IconComponent = industry.icon;
                        const isLast = index === industries.length - 1;

                        return (
                            <motion.div
                                key={industry.id}
                                custom={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: false, amount: 0.2 }}
                                variants={cardVariants}
                                whileHover={{
                                    scale: 1.08,
                                    y: -8,
                                    rotateY: 5,
                                    transition: {
                                        type: "spring" as const,
                                        stiffness: 300,
                                        damping: 20,
                                    },
                                }}
                                whileTap={{ scale: 0.95 }}
                                className={`text-center relative overflow-hidden group rounded-2xl py-4 px-2 bg-black border border-[#2b2b2b]
                                          ${isLast ? "col-span-full w-full" : ""}`}
                            >
                                {/* Icon */}
                                <motion.div
                                    className="flex justify-center mb-3 pt-4 relative z-10"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false }}
                                    variants={iconVariants}
                                    whileHover={{
                                        scale: 1.2,
                                        rotate: 360,
                                        transition: {
                                            type: "spring" as const,
                                            stiffness: 300,
                                            damping: 15,
                                        },
                                    }}
                                >
                                    <IconComponent className="w-10 h-10 text-primary bounce-slow" />
                                </motion.div>

                                {/* Title */}
                                <motion.h3
                                    className="text-sm font-medium text-white pb-4 relative z-10"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: false }}
                                    transition={{ delay: index * 0.1 + 0.3, duration: 0.4 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    {industry.title}
                                </motion.h3>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>

            {/* Button positioned at bottom of this section only */}
            <div className="absolute bottom-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8">
                <div className="flex justify-center mb-6 sm:mb-8 md:mb-10">
                    <motion.div
                        whileHover={{ scale: 1.08, rotate: 2 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <Button className="flex items-center cursor-pointer gap-2 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 text-white text-sm sm:text-base md:text-lg font-semibold rounded-lg transition-colors w-full sm:w-auto min-w-[140px] sm:min-w-[160px] bg-primary hover:bg-primary/90 shadow-lg">
                            Know more
                        </Button>
                    </motion.div>
                </div>
                <motion.div
                    className="max-w-screen-xl mx-auto border-t border-[#16ACAB]/40 mt-4 sm:mt-6 md:mt-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                />
            </div>
        </section>
    );
}
