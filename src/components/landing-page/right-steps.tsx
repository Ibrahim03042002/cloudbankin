"use client"

import { motion } from "framer-motion"
import { User, Building, Landmark } from "lucide-react"

const steps = [
    {
        stepNumber: "01",
        title: "Independent Quants",
        description: "Deploy complex models with low-latency APIs and access institutional-grade execution speed without enterprise overhead.",
        icon: User,
        color: "bg-blue-600",
    },
    {
        stepNumber: "02",
        title: "Hedge Funds",
        description: "Scale your portfolio with custom analytics, multi-asset routing, and automated compliance risk layers tailored to your capital structure.",
        icon: Building,
        color: "bg-indigo-600",
    },
    {
        stepNumber: "03",
        title: "Financial Institutions",
        description: "Integrate CloudBankin directly into your enterprise stack inside secure cloud networks, enabling large-scale algorithmic order execution.",
        icon: Landmark,
        color: "bg-purple-600",
    },
]

const RightSideSteps = () => {
    return (
        <section className="bg-white py-24 text-gray-900">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left Column: Sticky Content */}
                    <div className="lg:sticky lg:top-32 self-start">
                        <div className="inline-flex items-center gap-2 border border-accent/20 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </span>
                            Why CloudBankin
                        </div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-5xl font-bold leading-tight mb-6"
                        >
                            Custom Trading Infrastructure <br />
                            <span className="text-primary">Built Around Your Strategy.</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-gray-600 text-base leading-relaxed max-w-lg"
                        >
                            Whether you’re an independent quant, hedge fund, or financial institution, we design tailored automation systems aligned with your capital structure, execution needs, and compliance requirements. From custom APIs to enterprise-grade integrations, CloudBankin adapts to your trading model.
                        </motion.p>
                    </div>

                    {/* Right Column: Stacked Cards */}
                    <div className="flex flex-col gap-8 relative">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="sticky bg-white border border-gray-100 rounded-3xl p-8 md:p-10 relative overflow-hidden group hover:border-accent transition-colors shadow-2xl"
                                style={{
                                    top: `${130 + index * 20}px`, // Stacking offset
                                    zIndex: index + 1
                                }}
                            >
                                {/* Decorative Gradient Blob */}
                                <div className="absolute -right-20 -top-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-all duration-500 pointer-events-none" />

                                <div className="flex justify-between items-start mb-8 relative z-10">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-accent text-white shadow-lg`}>
                                        <step.icon className="w-6 h-6" />
                                    </div>
                                    <span className="bg-gray-50 text-gray-600 px-3 py-1 rounded-full text-sm font-medium border border-gray-200">
                                        {step.stepNumber}
                                    </span>
                                </div>

                                <h3 className="text-2xl font-bold mb-4 relative z-10 group-hover:text-accent transition-colors">
                                    {step.title}
                                </h3>

                                <p className="text-gray-600 leading-relaxed relative z-10">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}

export default RightSideSteps
