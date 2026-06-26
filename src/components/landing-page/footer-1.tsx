"use client"

import Link from "next/link"
import { Facebook, Linkedin, Twitter, Instagram } from "lucide-react"
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import Image from "next/image";
import AdLogo from "@/assets/logo.png";

const Footer = () => {

    return (
        <footer className="bg-white relative overflow-hidden text-black pt-24 pb-0 border-t border-gray-100">
            {/* Newsletter Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-20">
                <div className="relative group overflow-hidden rounded-[32px] bg-[#0f172a] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -mr-32 -mt-32 rounded-full" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 blur-[100px] -ml-32 -mb-32 rounded-full" />

                    <div className="relative z-10 space-y-2 text-center md:text-left">
                        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Stay ahead of the curve</h2>
                        <p className="text-gray-400 text-sm md:text-base max-w-md">
                            Join 5,000+ enterprise leaders receiving our weekly AI insights. No spam, just value.
                        </p>
                    </div>

                    <div className="relative z-10 w-full md:w-auto">
                        <form className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your business email"
                                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all backdrop-blur-md"
                                required
                            />
                            <button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all active:scale-95 whitespace-nowrap">
                                Subscribe Now
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20 relative z-10">
                {/* Brand Section */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="space-y-6">
                        <Link href="/" className="inline-block transition-transform hover:scale-[1.02]">
                            <Image
                                src={AdLogo}
                                alt="The Vertical AI"
                                width={180}
                                height={50}
                                className="w-auto h-12"
                            />
                        </Link>
                        <p className="text-gray-500 text-lg leading-relaxed max-w-sm font-medium">
                            The enterprise-grade AI operating system designed for vertically integrated companies.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        {[
                            { icon: Linkedin, label: "LinkedIn" },
                            { icon: Twitter, label: "Twitter" },
                            { icon: Instagram, label: "Instagram" },
                            { icon: Facebook, label: "Facebook" }
                        ].map((social, i) => (
                            <Link
                                key={i}
                                href="#"
                                aria-label={social.label}
                                className="group bg-gray-50 p-3 rounded-2xl text-gray-400 hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-primary/20"
                            >
                                <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Links Column 1: Product */}
                <div className="space-y-8">
                    <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-gray-700">Platform</h3>
                    <ul className="space-y-5">
                        {['Voice Agents', 'Smart Analytics', 'Risk Manager', 'CRM Integration'].map((item) => (
                            <li key={item}>
                                <Link href="#" className="text-gray-600 hover:text-primary transition-all duration-200 font-medium flex items-center group">
                                    <span className="w-0 overflow-hidden group-hover:w-2 transition-all duration-200 h-[2px] bg-primary mr-0 group-hover:mr-2" />
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Links Column 2: Solutions */}
                <div className="space-y-8">
                    <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-gray-700">Solutions</h3>
                    <ul className="space-y-5">
                        {['BFSI', 'Healthcare', 'E-commerce', 'Real Estate'].map((item) => (
                            <li key={item}>
                                <Link href="#" className="text-gray-600 hover:text-primary transition-all duration-200 font-medium flex items-center group">
                                    <span className="w-0 overflow-hidden group-hover:w-2 transition-all duration-200 h-[2px] bg-primary mr-0 group-hover:mr-2" />
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Links Column 3: Company */}
                <div className="space-y-8">
                    <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-gray-700">Company</h3>
                    <ul className="space-y-5">
                        {['About Us', 'Careers', 'Latest News', 'Contact'].map((item) => (
                            <li key={item}>
                                <Link href="#" className="text-gray-600 hover:text-primary transition-all duration-200 font-medium flex items-center group">
                                    <span className="w-0 overflow-hidden group-hover:w-2 transition-all duration-200 h-[2px] bg-primary mr-0 group-hover:mr-2" />
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>


            <div className="relative z-10 bg-white border-t border-gray-100 pt-8 pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
                    <div className="flex items-center gap-6 text-gray-400 font-medium">
                        <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
                        <Link href="/cookies" className="hover:text-primary transition-colors">Cookie Settings</Link>
                    </div>

                    <p className="text-gray-400 font-medium order-first md:order-last">
                        © {new Date().getFullYear()} <span className="text-black font-bold">The Vertical AI</span>. Crafted with precision for the future of work.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
