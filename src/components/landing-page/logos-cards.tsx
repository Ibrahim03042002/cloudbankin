"use client"

import React from "react"

const LOGO_URLS = [
    "https://cdn.prod.website-files.com/671f9e6bc06267864b5770e6/68a46be3c62d6de8dcca898a_Frame%202147224103.webp",
    "https://cdn.prod.website-files.com/671f9e6bc06267864b5770e6/68a46be63a50da324da8a1b2_Frame%202147224489.webp",
    "https://cdn.prod.website-files.com/671f9e6bc06267864b5770e6/68a46be7125ffbd64d9aa628_Frame%202147224502.webp",
]

interface LogoGroup {
    id: number
    logos: string[]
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

export default function AnimatedLogosAndCards() {
    return (
        <section className="py-20 md:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Trusted by Industry Leaders
                    </h2>
                    <p className="text-lg text-slate-600">
                        Powering operations for the world's most innovative companies with enterprise-grade security.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
                    {/* Left Column: Logos */}
                    <div className="flex flex-col h-full justify-center">
                        <div className="grid grid-cols-3 border border-slate-200 bg-white rounded-lg overflow-hidden flex-1 lg:flex-none">
                            {logoGroups.map((group, index) => (
                                <div
                                    key={group.id}
                                    className={`relative h-[80px] overflow-hidden bg-white ${(index + 1) % 3 !== 0 ? 'border-r border-slate-100' : ''
                                        } ${index < 9 ? 'border-b border-slate-100' : ''
                                        }`}
                                >
                                    <div
                                        className="flex flex-col animate-slide"
                                        style={{
                                            animationDelay: `${index * 0.1}s`,
                                        }}
                                    >
                                        {[...group.logos, ...group.logos].map((logo, logoIndex) => (
                                            <div
                                                key={logoIndex}
                                                className="flex items-center justify-center h-[80px] w-full shrink-0 p-4"
                                            >
                                                <img
                                                    src={logo}
                                                    alt="Company logo"
                                                    className="object-contain w-auto h-full max-h-12"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Trust & Security */}
                    <div className="flex flex-col h-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                            {/* Point 1: Data Encryption */}
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-100 transition-colors h-full">
                                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Data encryption</h3>
                                    <p className="text-sm text-slate-500">
                                        AES-256 (at rest) & TLS 1.3 (in transit).
                                    </p>
                                </div>
                            </div>

                            {/* Point 2: Secure APIs */}
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-emerald-100 transition-colors h-full">
                                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Secure APIs</h3>
                                    <p className="text-sm text-slate-500">
                                        Gateways with rate limiting & strong auth.
                                    </p>
                                </div>
                            </div>

                            {/* Point 3: Controlled Access */}
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors h-full">
                                <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Controlled access</h3>
                                    <p className="text-sm text-slate-500">
                                        RBAC & SSO for authorized personnel only.
                                    </p>
                                </div>
                            </div>

                            {/* Point 4: Compliance Adaptability */}
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-orange-100 transition-colors h-full">
                                <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Compliance adaptability</h3>
                                    <p className="text-sm text-slate-500">
                                        Evolving framework for global standards.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .animate-slide {
          animation: verticalSlide ease-in-out infinite; 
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