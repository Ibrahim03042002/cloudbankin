"use client";

import { ArrowRight, CuboidIcon, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import oldWay from "@/assets/Landing-page/old-way.webp"
import newWay from "@/assets/Landing-page/New-way.webp"
import MobileoldWay from "@/assets/Landing-page/old-way.webp"
import MobilenewWay from "@/assets/Landing-page/New-way.webp"
import { useEffect, useRef, useState } from "react";
import { motion, Variants } from "framer-motion";
import { useRouter } from "next/navigation";

export default function OldWayNewWay() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024)
    handleResize() // initial value
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  const itemFadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.4,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="py-12 md:py-16 text-slate-900" id="old-way-new-way">
      {/* Header */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-center mb-10 px-4"
      >
        <div className="inline-block bg-[#16ACAB]/20 text-primary px-4 py-1 rounded-full text-sm font-medium mb-6">
          Orchestration
        </div>
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          From Chaos to
          <span className="ml-2 bg-gradient-to-r from-[#16ACAB] to-[#3b82f6] bg-clip-text text-transparent">
            Orchestration
          </span>
        </h2>

        <p className="text-slate-600 max-w-2xl mx-auto mt-3 text-base md:text-lg">
          Transform fragmented tools and manual processes into a single, AI-orchestrated workflow.
        </p>
      </motion.div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 md:px-10">
        {/* Old Way */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          custom={0}
          variants={fadeInUp}
          className="p-6 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <CuboidIcon className="" size={24} />
            <h3 className="text-lg md:text-xl font-bold ">Before</h3>
          </div>

          {/* Image hover */}
          <div className="relative flex-1">
            <Image
              src={isMobile ? MobileoldWay : oldWay}
              alt="Fragmented Process"
              width={600}
              height={450}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-xl shadow-md w-full h-auto object-cover"
              priority
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-4">
            {[
              { label: "Tools", value: "Siloed" },
              { label: "Cost", value: "High" },
              { label: "Scale", value: "Slow" },
              { label: "Process", value: "Manual" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemFadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index}
                whileHover={{ scale: 1.08, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="bg-[#2b2b2b] px-2 py-3 rounded-xl shadow-sm text-center hover:shadow-lg hover:shadow-blue-500/30"
              >
                <p className="text-sm text-gray-300 leading-tight">{item.label}</p>
                <p className="font-semibold text-sm sm:text-lg bg-gradient-to-r from-[#16ACAB] to-[#3b82f6] bg-clip-text text-transparent leading-tight">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* New Way */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          custom={1}
          variants={fadeInUp}
          className="p-6 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <Box className="text-primary" size={24} />
            <h3 className="text-lg md:text-xl font-bold text-primary">Now</h3>
          </div>

          {/* Image hover */}
          <div className="relative flex-1">
            <Image
              src={isMobile ? MobilenewWay : newWay}
              alt="Unified Orchestration"
              width={600}
              height={450}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-xl shadow-md w-full h-auto object-cover"
              priority
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-4">
            {[
              { label: "Platform", value: "Unified" },
              { label: "Savings", value: "30%" },
              { label: "Scale", value: "Rapid" },
              { label: "Driven", value: "AI" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemFadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index}
                whileHover={{ scale: 1.08, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="bg-primary/5 border border-primary/10 px-2 py-3 rounded-xl shadow-sm text-center hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
              >
                <p className="text-sm text-slate-600 leading-tight">{item.label}</p>
                <p className="font-semibold text-sm sm:text-lg bg-gradient-to-r from-[#16ACAB] to-[#3b82f6] bg-clip-text text-transparent leading-tight">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="flex flex-col items-center mt-8 px-4"
      >
        <motion.div whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}>
          <Button
            className="flex items-center cursor-pointer gap-2 px-8 py-8 text-white text-lg font-semibold rounded-lg transition-colors bg-primary hover:bg-primary/90 hover:shadow-lg hover:shadow-blue-500/50"
          >
            Get free Demo <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );

}
