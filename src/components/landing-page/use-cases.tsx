"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import image1 from "@/assets/Landing-page/1.agency.webp";
import image2 from "@/assets/Landing-page/2.ecommerce.webp";
import image3 from "@/assets/Landing-page/3.freelancers.webp";
import image4 from "@/assets/Landing-page/4.social-media-manager.webp";
import image5 from "@/assets/Landing-page/5.enterprise.webp";
import image6 from "@/assets/Landing-page/6.edutech.webp";

// ─── Types ──────────────────────────────────────────────────────────────────

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

// ─── Data ───────────────────────────────────────────────────────────────────

const services: ServiceItem[] = [
  {
    id: 1,
    title: "Loan Collection Automation",
    description:
      "AI Voice Agents call borrowers daily, explain dues in their language, and collect EMI confirmations — cutting field costs by 55% and boosting on-time repayments for BFSI & microfinance teams.",
    imageSrc: image1.src,
    imageAlt: "Loan Collection Automation - BFSI",
  },
  {
    id: 2,
    title: "Patient Appointment Reminder",
    description:
      "Conversational AI reaches patients 24 hours before their slot, handles rescheduling in natural language, and cuts hospital no-show rates by up to 35% — no front-desk bandwidth needed.",
    imageSrc: image2.src,
    imageAlt: "Patient Appointment Reminder - Healthcare",
  },
  {
    id: 3,
    title: "Lead Qualification Bot",
    description:
      "AI calls back every real-estate inquiry within 60 seconds, qualifies budget, location, and timeline, then hands off only hot leads to agents — tripling qualified pipeline without adding headcount.",
    imageSrc: image3.src,
    imageAlt: "Lead Qualification Bot - Real Estate",
  },
  {
    id: 4,
    title: "Customer Retention Voice AI",
    description:
      "Predictive churn models flag at-risk subscribers; AI Voice Agents proactively offer personalised retention plans — reducing telecom churn by 18% and deflecting 42% of inbound bill queries.",
    imageSrc: image4.src,
    imageAlt: "Customer Retention Voice AI - Telecom",
  },
  {
    id: 5,
    title: "EdTech Enrollment Follow-up Agent",
    description:
      "AI reaches free-trial learners at the optimal moment, answers course queries, and nudges them to enrol — lifting paid conversion by 33% and course-completion rates by 21% for EdTech platforms.",
    imageSrc: image5.src,
    imageAlt: "EdTech Enrollment Follow-up Agent",
  },
];

// ─── Service Card ────────────────────────────────────────────────────────────

function ServiceCard({ item }: { item: ServiceItem }) {
  return (
    <a
      href="#"
      className="
        group relative flex-shrink-0 overflow-hidden cursor-pointer
        [width:clamp(280px,33vw,480px)] h-screen
        text-center no-underline text-inherit
      "
    >
      {/* Background image with zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 z-10" />
      </div>

      {/* Title + description at bottom */}
      <div
        className="
          absolute bottom-0 left-0 right-0 z-20
          px-[clamp(16px,3vw,40px)] pb-[clamp(20px,4vh,60px)]
          text-center
        "
      >
        <h2 className="font-sans font-light text-[clamp(22px,2.5vw,42px)] leading-[1.2] text-white m-0 mb-3 tracking-tight">
          {item.title}
        </h2>
        <p className="font-sans text-[clamp(13px,1vw,16px)] text-white/90 leading-relaxed font-normal m-0">
          {item.description}
        </p>
      </div>

      {/* Subtle border on hover */}
      <div className="absolute inset-0 z-30 border border-transparent group-hover:border-white/30 transition-colors duration-400 pointer-events-none" />
    </a>
  );
}


// ─── Horizontal Scroll Header Panel ─────────────────────────────────────────

function HorizontalScrollHeader() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 50 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  });

  return (
    <div
      ref={ref}
      className="
        flex-shrink-0 flex flex-col justify-between
        [width:clamp(300px,40vw,600px)] h-screen
        px-[clamp(24px,4vw,80px)] py-[clamp(24px,4vw,80px)]
        bg-white
      "
      aria-label="Services header"
    >
      {/* Top: badge */}
      <motion.div {...fadeUp(0)}>
        <div className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          USE CASE LIBRARY
        </div>
      </motion.div>

      {/* Middle: big headline */}
      <motion.div {...fadeUp(0.15)}>
        <h2 className="font-bold text-[clamp(36px,5vw,85px)] leading-[1.15] tracking-tight text-[#20211f] m-0">
          AI{" "}In{" "}
          <span className="text-primary">Action</span>
        </h2>
      </motion.div>

      {/* Bottom: subtitle */}
      <motion.div {...fadeUp(0.3)}>
        <p className="font-sans font-normal text-[clamp(14px,1.2vw,20px)] leading-relaxed text-gray-500 m-0">
          Real AI deployments across BFSI, Healthcare, Real Estate, Telecom, and EdTech - each use case battle-tested to drive measurable outcomes from day one.
        </p>
      </motion.div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

// Extra px of vertical scroll before horizontal pin activates (~2 scroll ticks)
const PRE_SCROLL_PX = 200;

export default function ServicesHorizontalScroll() {
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: ReturnType<typeof import("gsap").gsap.context>;

    const initGsap = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      const track = trackRef.current;
      const sticky = stickyRef.current;

      if (!track || !sticky) return;

      ctx = gsap.context(() => {
        // How far the track must travel horizontally
        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

        /*
         * Single ScrollTrigger approach — pin `sticky`, then drive a
         * timeline that:
         *   segment A (PRE_SCROLL_PX worth of scroll) → no horizontal movement
         *   segment B (rest)                          → full horizontal travel
         *
         * Total pinned scroll distance = PRE_SCROLL_PX + |horizontal distance|
         */
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sticky,
            pin: true,
            start: "top top",
            end: () =>
              `+=${PRE_SCROLL_PX + Math.abs(getScrollAmount())}`,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Segment A: pause — user feels 2 normal vertical scrolls
        tl.to(track, { x: 0, ease: "none", duration: PRE_SCROLL_PX });

        // Segment B: horizontal travel
        tl.to(track, {
          x: getScrollAmount,
          ease: "none",
          duration: () => Math.abs(getScrollAmount()),
        });

        const onResize = () => ScrollTrigger.refresh();
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
      });
    };

    initGsap();

    return () => ctx?.revert();
  }, []);

  return (
    <>
      {/* ══ HORIZONTAL SCROLL SECTION ══════════════════════════════ */}
      <section
        className="relative bg-white w-full overflow-hidden"
        aria-label="Our Services"
        id="services"
      >
        {/* GSAP pins this div — track starts stationary for PRE_SCROLL_PX, then scrolls horizontally */}
        <div
          ref={stickyRef}
          className="relative w-full h-screen overflow-hidden flex flex-row"
        >
          {/* Horizontally translated track */}
          <div
            ref={trackRef}
            className="flex flex-row flex-nowrap h-screen will-change-transform"
          >
            {/* Left header panel */}
            <HorizontalScrollHeader />

            {/* Service cards */}
            {services.map((item) => (
              <ServiceCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Mobile fallback: vertical stacked layout */}
        <style>{`
          @media (max-width: 768px) {
            .wert-hs-sticky {
              height: auto !important;
              overflow: visible !important;
            }
            .wert-hs-track {
              flex-direction: column !important;
              height: auto !important;
              transform: none !important;
            }
            .wert-hs-header-panel {
              width: 100% !important;
              height: auto !important;
              padding: 40px 24px !important;
            }
            .service-card {
              width: 100% !important;
              height: 60vw !important;
              min-height: 300px;
            }
          }
        `}</style>
      </section>
    </>
  );
}
