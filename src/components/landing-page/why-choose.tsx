"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Users } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const features = [
  {
    title: "Holistic Digital Lending Solution",
    description: "An end-to-end lending platform that manages the complete loan lifecycle including onboarding, underwriting, disbursement, servicing, and collections.",
    icon: ShieldCheck,
  },
  {
    title: "Seamless Loan Disbursement",
    description: "Automate the loan processing workflow and enable instant approvals and disbursements using intelligent rule engines and real-time verification.",
    icon: Zap,
  },
  {
    title: "Customizable Digital Onboarding",
    description: "Offer customers a smooth onboarding experience with digital KYC, document verification, and configurable workflows tailored to your institution.",
    icon: Users,
  }
];

export default function WhyChoose() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-20"
        >
           <h2 className="text-sm font-semibold tracking-widest text-accent uppercase mb-4 flex items-center justify-center gap-4">
            <span className="w-12 h-0.5 rounded-full bg-accent/30 block"></span>
            Why CloudBankin
            <span className="w-12 h-0.5 rounded-full bg-accent/30 block"></span>
          </h2>
          <h3 className="text-3xl md:text-5xl font-medium tracking-tighter text-primary mb-6 leading-tight">
            Why Choose CloudBankin
          </h3>
          <p className="text-lg text-slate-500 font-light leading-relaxed">
            A powerful, scalable digital lending platform designed to help financial institutions launch and manage lending products quickly and efficiently.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className="group p-8 rounded-[32px] bg-slate-50 border border-slate-100 hover:bg-white hover:border-accent/20 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-slate-500 leading-relaxed font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
