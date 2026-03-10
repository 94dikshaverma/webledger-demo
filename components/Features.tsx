"use client";

import { motion } from "framer-motion";
import {
    Cloud,
    Layout,
    FileCheck,
    Brain,
    LineChart,
    Wallet,
    ArrowUpRight,
    Sparkles,
    Shield
} from "lucide-react";

/**
 * Product Data for the Features section
 */
const features = [
    {
        title: "Cloud Accounting",
        desc: "The nerve center of your business. Real-time ledger tracking with millisecond sync across all devices.",
        icon: Cloud,
        color: "text-indigo-600",
        bg: "bg-indigo-50",
        span: "col-span-12 md:col-span-8",
        image: "https://webledger.in/wp-content/uploads/2025/07/book-product-1.png"
    },
    {
        title: "Practice Management",
        desc: "Orchestrate your entire team. Intelligent task routing and automated workflow management.",
        icon: Layout,
        color: "text-purple-600",
        bg: "bg-purple-50",
        span: "col-span-12 md:col-span-4",
    },
    {
        title: "Audit AI",
        desc: "A neural engine for compliance. Detecting anomalies before they become problems.",
        icon: Brain,
        color: "text-cyan-600",
        bg: "bg-cyan-50",
        span: "col-span-12 md:col-span-4",
        status: "Beta"
    },
    {
        title: "CMA Report AI",
        desc: "High-precision financial intelligence. Generate investor-ready reports in seconds, not hours.",
        icon: LineChart,
        color: "text-rose-600",
        bg: "bg-rose-50",
        span: "col-span-12 md:col-span-8",
        image: "https://webledger.in/wp-content/uploads/2025/07/task-product-3.png"
    },
    {
        title: "GST Filing",
        desc: "Zero-error tax automation. Smart reconciliation with government portals.",
        icon: FileCheck,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        span: "col-span-12 md:col-span-6",
    },
    {
        title: "Retail Loans",
        desc: "Unlock liquidity. Integrated loan lifecycle management for modern retailers.",
        icon: Wallet,
        color: "text-amber-600",
        bg: "bg-amber-50",
        span: "col-span-12 md:col-span-6",
    },
];

export function Features() {
    return (
        <section className="py-24 px-6 relative bg-white overflow-hidden" id="products">
            {/* Dynamic Background */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-30">
                <div className="absolute top-24 left-1/4 w-[500px] h-[500px] bg-indigo-200/40 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-24 right-1/4 w-[400px] h-[400px] bg-cyan-200/30 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto flex flex-col gap-12">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-4">
                    <div className="flex flex-col gap-5">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-100 w-fit"
                        >
                            <Sparkles className="w-4 h-4 text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">Our Ecosystem</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-6xl font-extrabold heading tracking-tighter text-slate-900 leading-[1.1]"
                        >
                            Products Built <br />
                            for <span className="gradient-text italic">Hyper Growth</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-500 text-[15px] md:text-[17px] font-medium max-w-md leading-relaxed"
                    >
                        We’ve re-engineered business essential tools with AI at the core.
                        A unified stack designed to propel your business into the future.
                    </motion.p>
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-12 gap-8 mt-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className={`${feature.span} group relative overflow-hidden bg-white rounded-[2rem] border border-slate-100 p-10 flex flex-col gap-10 hover:border-primary/30 hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] transition-all duration-500`}
                        >
                            <div className="flex flex-col gap-6 relative z-10 h-full">
                                <div className="flex items-center justify-between">
                                    <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center ${feature.color} shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                                        <feature.icon className="w-7 h-7" />
                                    </div>
                                    <div className="flex items-center gap-4">
                                        {feature.status && (
                                            <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full">
                                                {feature.status}
                                            </span>
                                        )}
                                        <div className="w-9 h-9 rounded-full border border-slate-100 flex items-center justify-center translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                            <ArrowUpRight className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <h3 className="text-2xl font-extrabold heading text-slate-900 group-hover:text-primary transition-colors tracking-tight">{feature.title}</h3>
                                    <p className="text-[14px] md:text-[15px] text-slate-500 font-medium leading-relaxed max-w-xs">{feature.desc}</p>
                                </div>

                                {feature.image ? (
                                    <div className="mt-auto -mb-10 -mr-10 ml-12 relative rounded-tl-[2rem] overflow-hidden border-t border-l border-slate-100 shadow-2xl transition-transform duration-700 group-hover:scale-[1.05]">
                                        <img
                                            src={feature.image}
                                            alt={feature.title}
                                            className="w-full h-auto"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent" />
                                    </div>
                                ) : (
                                    <div className="mt-auto flex items-center gap-5 py-2">
                                        <div className="flex -space-x-3">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="w-8 h-8 rounded-full bg-slate-50 border-2 border-white flex items-center justify-center shadow-sm">
                                                    <Shield className="w-3.5 h-3.5 text-slate-400" />
                                                </div>
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Enterprise Standard</span>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>


                {/* Bottom Stats Insight */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="flex flex-wrap items-center justify-center gap-12 mt-8 text-slate-400"
                >
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-2xl font-black text-slate-900 heading tracking-tighter">99.9%</span>
                        <span className="text-[9px] font-black uppercase tracking-[0.2em]">Efficiency gain</span>
                    </div>
                    <div className="w-px h-8 bg-slate-100 hidden md:block" />
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-2xl font-black text-slate-900 heading tracking-tighter">0.01%</span>
                        <span className="text-[9px] font-black uppercase tracking-[0.2em]">Error margin</span>
                    </div>
                    <div className="w-px h-8 bg-slate-100 hidden md:block" />
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-2xl font-black text-slate-900 heading tracking-tighter">24/7</span>
                        <span className="text-[9px] font-black uppercase tracking-[0.2em]">Infrastructure</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
