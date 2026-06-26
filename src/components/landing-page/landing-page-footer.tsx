"use client"

import Link from "next/link"
import { Facebook, Linkedin, Twitter, Instagram } from "lucide-react"
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import Image from "next/image";
import AdLogo from "@/assets/logo.png";

const LandingPageFooter = () => {

  return (
    <footer className="bg-black relative overflow-hidden text-white pt-16 pb-8 px-4 sm:px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
        {/* Brand Section */}
        <div className="lg:col-span-2 space-y-6">
          <Link href="/">
            <Image
              src={AdLogo}
              alt="CloudBankin"
              width={180}
              height={50}
              className="w-auto h-12"
            />
          </Link>
          <p className="text-gray-400 text-lg leading-relaxed max-w-sm">
            AI-Native Enterprise OS for transforming customer conversations.
          </p>
          <div className="flex gap-4">
            <Link href="#" aria-label="LinkedIn" className="bg-white/5 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link href="#" aria-label="Twitter" className="bg-white/5 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Links Column 1: Product */}
        <div className="space-y-6">
          <h3 className="font-bold text-lg text-primary">Product</h3>
          <ul className="space-y-4 text-gray-400">
            <li><Link href="/#platform" className="hover:text-white transition-colors">Platform</Link></li>
            <li><Link href="/#solutions" className="hover:text-white transition-colors">Solutions</Link></li>
            <li><Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
          </ul>
        </div>

        {/* Links Column 2: Company */}
        <div className="space-y-6">
          <h3 className="font-bold text-lg text-primary">Company</h3>
          <ul className="space-y-4 text-gray-400">
            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Links Column 3: Legal */}
        <div className="space-y-6">
          <h3 className="font-bold text-lg text-primary">Legal</h3>
          <ul className="space-y-4 text-gray-400">
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms</Link></li>
            <li><Link href="/security" className="hover:text-white transition-colors">Security</Link></li>
          </ul>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 pt-8 border-t border-white/10">
        © {new Date().getFullYear()} CloudBankin. All rights reserved.
      </div>

      {/* Large Watermark Text */}
      <div className="h-[20rem] flex items-center justify-center -mb-36">
        <TextHoverEffect text="CloudBankin" />
      </div>
    </footer>
  )
}

export default LandingPageFooter
