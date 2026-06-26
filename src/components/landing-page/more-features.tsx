"use client";

import React, { useState } from "react";
import {
    Building2, HeartPulse, Radio,
    Home, GraduationCap,
} from "lucide-react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from "@/components/ui/carousel";

const industries = [
    {
        id: "bfsi",
        label: "Loan Collection Automation",
        industry: "BFSI",
        icon: Building2,
        tagline: "Automated EMI reminders & debt recovery agents",
        image: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=600&auto=format&fit=crop",
    },
    {
        id: "healthcare",
        label: "Patient Appointment Reminder",
        industry: "Healthcare",
        icon: HeartPulse,
        tagline: "Multi-channel scheduling & no-show prevention",
        image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&auto=format&fit=crop",
    },
    {
        id: "realestate",
        label: "Lead Qualification Bot",
        industry: "Real Estate",
        icon: Home,
        tagline: "24/7 instant lead callback & qualification",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop",
    },
    {
        id: "telecom",
        label: "Customer Retention Voice AI",
        industry: "Telecom",
        icon: Radio,
        tagline: "Predictive churn prevention & plan upgrades",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop",
    },
    {
        id: "edtech",
        label: "EdTech Enrollment Follow-up",
        industry: "EdTech",
        icon: GraduationCap,
        tagline: "Nurturing leads from trial to paid enrollment",
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop",
    },
];

export default function MoreFeatures() {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);
    const [count, setCount] = useState(0);

    React.useEffect(() => {
        if (!api) return;
        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap());
        api.on("select", () => setCurrent(api.selectedScrollSnap()));
    }, [api]);

    return (
        <section className="bg-white py-20 px-4 md:px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto bg-[#F5F8FF] border border-[#EAECF0] rounded-[32px] p-6 md:p-20 relative">

                {/* Header */}
                <div className="w-full max-w-5xl mb-12 md:mb-20 px-4 md:px-0">
                    <div className="inline-flex items-center gap-2 border border-primary/20 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        USE CASE LIBRARY
                    </div>
                    <h2 className="text-black text-4xl md:text-5xl font-bold leading-tight font-sans">
                        AI in <span className="text-primary">Action.</span>
                    </h2>
                </div>

                {/* Carousel */}
                <div className="relative">
                    <Carousel
                        opts={{ align: "start", loop: true, dragFree: false }}
                        setApi={setApi}
                        className="w-full"
                    >
                        <div className="absolute -top-24 md:-top-32 right-0 flex gap-4 pr-4 md:pr-0">
                            <CarouselPrevious className="relative static translate-y-0 h-12 w-12 rounded-full border-gray-200 bg-white hover:bg-gray-50 text-gray-600" />
                            <CarouselNext className="relative static translate-y-0 h-12 w-12 rounded-full border-gray-200 bg-white hover:bg-gray-50 text-gray-600" />
                        </div>

                        <CarouselContent className="-ml-6 mb-8">
                            {industries.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <CarouselItem
                                        key={item.id}
                                        className="pl-6 basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-[30%]"
                                    >
                                        <div className="block group w-full text-left">
                                            {/* Image area */}
                                            <div className="w-full h-[200px] md:h-[246px] bg-[#F9FAFB] flex items-center justify-center rounded-2xl md:rounded-3xl overflow-hidden mb-5 border border-gray-100 relative transition-all duration-300 group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/10">
                                                <img
                                                    src={item.image}
                                                    alt={item.label}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                {/* Industry Label badge */}
                                                <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg flex items-center gap-2 shadow-sm">
                                                    <Icon className="w-3.5 h-3.5 text-primary" />
                                                    <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider">{item.industry}</span>
                                                </div>
                                            </div>

                                            {/* Text */}
                                            <div className="w-full">
                                                <h3 className="text-xl md:text-2xl font-bold font-sans mb-2 text-black group-hover:text-primary transition-colors">
                                                    {item.label}
                                                </h3>
                                                <p className="text-gray-500 text-sm md:text-base font-normal leading-relaxed line-clamp-2">
                                                    {item.tagline}
                                                </p>
                                            </div>
                                        </div>
                                    </CarouselItem>
                                );
                            })}
                        </CarouselContent>
                    </Carousel>

                    {/* Pagination dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {Array.from({ length: count }).map((_, index) => (
                            <button
                                key={index}
                                className={`h-2.5 rounded-full transition-all duration-300 ${index === current ? "w-8 bg-primary" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                                    }`}
                                onClick={() => api?.scrollTo(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
