"use client";

import React from "react";
import { cn } from "@/lib/utils";

const logos = [
    { name: "alphawave", id: 1 },
    { name: "PROVIEW", id: 2 },
    { name: "A4TECH", id: 3 },
    { name: "Jotform", id: 4 },
    { name: "RUST-OLEUM", id: 5 },
    { name: "JACKSON HEWITT", id: 6 },
    { name: "U BEAUTY", id: 7 },
    { name: "TECH FLOW", id: 8 },
    { name: "DataStream", id: 9 },
    { name: "CloudScale", id: 10 },
];

export default function ClientsLogo() {
    return (
        <div className="relative w-full overflow-hidden bg-white/90 py-24">

            {/* Gradient Fade Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#F8F9FF] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#F8F9FF] to-transparent z-10 pointer-events-none" />

            {/* Marquee Container */}
            <div className="flex w-full overflow-hidden">
                {/* We use a negative margin top if needed to center vertically, but py-24 handles it */}
                <div className="flex animate-scroll-left space-x-8 w-max pl-8">
                    {/* First Set of Logos */}
                    {logos.map((logo, index) => (
                        <div
                            key={`${logo.id}-${index}`}
                            className="flex h-[100px] w-[220px] items-center justify-center rounded-xl bg-white shadow-sm border border-gray-100/50 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <span className="text-xl font-bold text-gray-900/80 uppercase tracking-tight">{logo.name}</span>
                        </div>
                    ))}
                    {/* Duplicate Set for Seamless Loop */}
                    {logos.map((logo, index) => (
                        <div
                            key={`${logo.id}-dup-${index}`}
                            className="flex h-[100px] w-[220px] items-center justify-center rounded-xl bg-white shadow-sm border border-gray-100/50 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <span className="text-xl font-bold text-gray-900/80 uppercase tracking-tight">{logo.name}</span>
                        </div>
                    ))}
                    {/* Triple Set to ensure coverage on large screens */}
                    {logos.map((logo, index) => (
                        <div
                            key={`${logo.id}-tri-${index}`}
                            className="flex h-[100px] w-[220px] items-center justify-center rounded-xl bg-white shadow-sm border border-gray-100/50 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <span className="text-xl font-bold text-gray-900/80 uppercase tracking-tight">{logo.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Center Floating Card */}
            <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 h-[320px] pointer-events-none flex items-center justify-center">
                <div className=" backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.12)] h-full aspect-[3/4] flex flex-col items-center justify-center p-8 text-center pointer-events-auto rounded-none md:rounded-2xl">
                    <div className="text-gray-900 font-bold text-base md:text-lg leading-tight">
                        <div className="flex items-center justify-center gap-2 mb-1 whitespace-nowrap">
                            <span>Join Over</span>
                            <span className="bg-primary text-white px-3 py-1 rounded-full text-base font-bold shadow-md shadow-blue-500/30">
                                1500+
                            </span>
                        </div>
                        <span className="block mb-1">Companies with AMS</span>
                        <span className="block">Here</span>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes scrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); } /* Adjusted for 3 sets of items, moving 1 set width */
        }
        .animate-scroll-left {
          animation: scrollLeft 40s linear infinite;
        }
        .animate-scroll-left:hover {
            animation-play-state: paused;
        }
      `}</style>
        </div>
    );
}
