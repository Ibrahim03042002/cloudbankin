import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Button } from '../ui/button';

interface FAQItem {
  faq_id: number;
  question: string;
  answer: string;
  category: string;
  status: number;
  created_date: string;
}

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      faq_id: 1,
      question: "What markets does CloudBankin support?",
      answer: "We support equities, forex, derivatives, and crypto markets through integrated broker APIs.",
      category: "General",
      status: 1,
      created_date: new Date().toISOString()
    },
    {
      faq_id: 2,
      question: "Do I need coding experience?",
      answer: "Advanced users can deploy coded strategies, while modular tools simplify development for non-programmers.",
      category: "Product",
      status: 1,
      created_date: new Date().toISOString()
    },
    {
      faq_id: 3,
      question: "How secure is the platform?",
      answer: "We use encrypted cloud infrastructure with secure broker integrations and role-based access control.",
      category: "Security",
      status: 1,
      created_date: new Date().toISOString()
    },
    {
      faq_id: 4,
      question: "Can institutions customize the system?",
      answer: "Yes, enterprise-grade customization and white-label solutions are available.",
      category: "General",
      status: 1,
      created_date: new Date().toISOString()
    }
  ]);
  const [isMounted, setIsMounted] = useState(false);
  const accordionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Set mounted state after hydration to prevent hydration mismatches
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Intersection Observer for scroll animations (both directions)
  useEffect(() => {
    if (!isMounted || faqs.length === 0) return;

    const observers: IntersectionObserver[] = [];

    // Reset current refs array to match faq length if needed, though usually stable
    accordionRefs.current = accordionRefs.current.slice(0, faqs.length);

    faqs.forEach((_, index) => {
      const ref = accordionRefs.current[index];
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                // Add to visible items with stagger delay
                setTimeout(() => {
                  setVisibleItems((prev) => {
                    if (!prev.includes(index)) {
                      return [...prev, index];
                    }
                    return prev;
                  });
                }, index * 100);
              } else {
                // Remove from visible items when scrolling out of view
                setVisibleItems((prev) => prev.filter((i) => i !== index));
              }
            });
          },
          {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
          }
        );

        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [faqs, isMounted]);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const getAnimationStyle = (index: number) => {
    // During SSR and initial render, use default styles to prevent hydration mismatch
    if (!isMounted) {
      return {
        opacity: 0.1,
        transform: 'scale(0.75)',
        transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      };
    }

    const isVisible = visibleItems.includes(index);

    let opacity = 0.1;
    let scale = 0.75;

    if (isVisible) {
      opacity = 1;
      scale = 1;
    } else if (index === 0) {
      opacity = 0.98893;
      scale = 1.0957;
    } else if (index === 1) {
      opacity = 0.640918;
      scale = 0.960357;
    } else if (index === 2) {
      opacity = 0.251794;
      scale = 0.809031;
    }

    return {
      opacity,
      transform: `scale(${scale})`,
      transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
    };
  };

  return (
    <section className="relative px-[8%] py-20 block ">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="flex flex-col">
            <div className="mb-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary bg-white mb-4">
                <HelpCircle className="w-4 h-4 text-primary" />
                <span className="text-primary uppercase text-sm font-medium">questions</span>
              </div>

              {/* Title */}
              <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
                Frequently Asked Questions
              </h2>

              {/* CTA Button */}
              <Button
                className="inline-flex items-center gap-2 text-lg text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Get a Demo
              </Button>
            </div>
          </div>

          {/* Right Column - Accordion */}
          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.faq_id}
                ref={(el) => { accordionRefs.current[index] = el; }}
                style={getAnimationStyle(index)}
                className="rounded-lg bg-gray-100 border border-gray-200 shadow-sm transition-all duration-300 hover:bg-[#16ACAB]/20 origin-top"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-start justify-between p-6 text-left"
                >
                  <h5
                    className={`text-lg font-semibold pr-4 transition-colors duration-200 ${openIndex === index ? "text-primary" : "text-black/80"
                      }`}
                  >
                    {index + 1}. {faq.question}
                  </h5>
                  <ChevronDown
                    className={`w-6 h-6 flex-shrink-0 transition-transform duration-300 ${openIndex === index
                      ? "rotate-180 text-primary"
                      : "text-black/80"
                      }`}
                  />
                </button>
                {openIndex === index && (
                  <p className="px-6 pb-6 text-black/80 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;