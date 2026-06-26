"use client"

import React from "react"
import Image, { StaticImageData } from "next/image"
import logo1 from "@/assets/manufacturing-logo/1.png"
import logo2 from "@/assets/manufacturing-logo/2.png"
import logo3 from "@/assets/manufacturing-logo/3.png"
import logo4 from "@/assets/manufacturing-logo/4.png"
import logo5 from "@/assets/manufacturing-logo/5.png"
import logo6 from "@/assets/manufacturing-logo/3.png"
import logo7 from "@/assets/manufacturing-logo/2.png"
import logo8 from "@/assets/manufacturing-logo/1.png"


const LOGO_URLS = [
    logo1,
    logo2,
    logo3,
    logo4,
    logo5,
    logo6,
    logo7,
    logo8,
]

interface LogoGroup {
    id: number
    logos: StaticImageData[]
}

// Generate 12 groups with rotated logos for variety. 
// We apply an offset based on the row (assuming 4 logos per row) so they don't look identical vertically.
const logoGroups: LogoGroup[] = Array.from({ length: 12 }, (_, i) => {
    const rowOffset = Math.floor(i / 4);
    return {
        id: i,
        logos: [
            LOGO_URLS[(i + rowOffset) % LOGO_URLS.length],
            LOGO_URLS[(i + rowOffset + 1) % LOGO_URLS.length],
            LOGO_URLS[(i + rowOffset + 2) % LOGO_URLS.length],
        ],
    }
})

export default function AnimatedLogos() {
    return (
        <section className="py-20 md:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="max-w-5xl mb-20">
                    <div className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        Integrated With Global Market Leaders
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-black leading-[1.2]">
                        Connect seamlessly with major brokers and exchanges to <br />
                        <span className="text-primary">deploy strategies instantly and securely.</span>
                    </h2>
                </div>


                <div className="grid grid-cols-2 md:grid-cols-4 border border-slate-200">
                    {logoGroups.map((group, i) => (
                        <div
                            key={group.id}
                            className="relative h-[88px] overflow-hidden border-r border-b border-slate-200 bg-white"
                        >
                            <div
                                className="flex flex-col animate-slide"
                                style={{
                                    // Delay based on row index (4 items per row)
                                    animationDelay: `${Math.floor(i / 4) * 0.3}s`,
                                }}
                            >
                                {[...group.logos, ...group.logos].map((logo, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-center h-[88px] w-full shrink-0"
                                    >
                                        <img
                                            src={logo.src}
                                            alt="Company logo"
                                            className="object-contain w-auto h-16 transition-all duration-300"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .animate-slide {
          animation: verticalSlide ease-in-out infinite; /* changed from step-end to linear so keyframes control steps */
          animation-duration: 9s;
          will-change: transform;
        }

        @keyframes verticalSlide {
          /* 
             Total 3 blocks of movement in 1 full loop (0 to -50%).
             Block 1: Logo 0 visible. Pause. Slide to Logo 1.
             Block 2: Logo 1 visible. Pause. Slide to Logo 2.
             Block 3: Logo 2 visible. Pause. Slide to Logo 0 (-50%).
             
             Timing Breakdown (Total 100%):
             Each block is 33.33%.
             Within each block:
             - Pause: 25% (of total time)
             - Slide: 8.33% (of total time)
          */

          /* Block 1: Show Logo 0 */
          0%, 25% {
            transform: translate3d(0, 0, 0);
          }
          /* Slide 1 */
          33.33% {
            transform: translate3d(0, -16.666%, 0);
          }
          
          /* Block 2: Show Logo 1 */
          33.33%, 58.33% {
            transform: translate3d(0, -16.666%, 0);
          }
          /* Slide 2 */
          66.66% {
            transform: translate3d(0, -33.333%, 0);
          }

          /* Block 3: Show Logo 2 */
          66.66%, 91.66% {
            transform: translate3d(0, -33.333%, 0);
          }
          /* Slide 3 (Loop End) */
          100% {
            transform: translate3d(0, -50%, 0);
          }
        }
      `}</style>
        </section>
    )
}