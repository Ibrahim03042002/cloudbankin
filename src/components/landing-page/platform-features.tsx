"use client";

import { motion } from "framer-motion";
import { FilePlus, Settings, Gauge, UserCheck } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const features = [
  {
    title: "Loan Origination System",
    description: "Digitize and automate the loan application and approval process with configurable workflows, digital onboarding, and integrated credit checks.",
    icon: FilePlus,
  },
  {
    title: "Loan Management System",
    description: "Manage loan accounts efficiently with automated repayment schedules, tracking, servicing, and customer lifecycle management.",
    icon: Settings,
  },
  {
    title: "Credit Rule Engine",
    description: "Apply customizable credit policies and risk assessment rules to enable faster and more accurate loan decisions.",
    icon: Gauge,
  },
  {
    title: "Digital Onboarding",
    description: "Enable secure and seamless onboarding with eKYC verification, document uploads, and automated compliance checks.",
    icon: UserCheck,
  }
];

export default function PlatformFeatures() {
  return (
    <div className="py-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <h2 className="text-sm font-semibold tracking-widest text-accent uppercase mb-4">
          Platform Features
        </h2>
        <h3 className="text-3xl md:text-5xl font-medium tracking-tighter text-primary mb-6 leading-tight">
          Comprehensive Digital <br /> Lending Platform
        </h3>
        <p className="text-lg text-slate-500 font-light leading-relaxed">
          Powerful modules designed to automate and optimize every stage of the lending lifecycle.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            variants={fadeUp}
            className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-500"
          >
            <div className="w-14 h-14 rounded-2xl bg-secondary/5 flex items-center justify-center mb-6">
              <feature.icon className="w-7 h-7 text-secondary" />
            </div>
            <h4 className="text-xl font-semibold text-primary mb-3">
              {feature.title}
            </h4>
            <p className="text-slate-500 text-sm leading-relaxed font-light">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
