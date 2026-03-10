"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Play, CheckCircle2 } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
    {
        image: "https://webledger.in/wp-content/uploads/2025/07/book-product-1.png",
        title: "Cloud Accounting",
        subtitle: "One Product, Countless Solutions",
        description: "Explore WebLedger — The ultimate solution for all your business needs. Automate your accounting, manage workflows, and scale faster.",
        stat: "+92% Efficiency"
    },
    {
        image: "https://webledger.in/wp-content/uploads/2025/07/office-product-2.png",
        title: "Office Management",
        subtitle: "Streamline Your Workspace",
        description: "Manage your office operations with precision. From attendance to payroll, everything in one powerful dashboard.",
        stat: "100% Automated"
    },
    {
        image: "https://webledger.in/wp-content/uploads/2025/07/task-product-3.png",
        title: "Task Automation",
        subtitle: "Focus on Growth, Not Busywork",
        description: "Automate repetitive tasks and focus on what truly matters. Intelligent workflows designed for modern businesses.",
        stat: "24/7 Monitoring"
    },
];

export function Hero() {
    const [current, setCurrent] = useState(0);

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
    }, []);

    const prev = useCallback(() => {
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(next, 7000);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <section className="relative pt-44 pb-32 px-6 overflow-hidden bg-white selection:bg-primary/10 selection:text-primary">
            {/* Soft Background Elements */}
            <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-indigo-50/40 blur-[130px] rounded-full -z-10" />
            <div className="absolute bottom-0 left-0 w-[30%] h-[40%] bg-cyan-50/20 blur-[110px] rounded-full -z-10" />

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
                {/* Left Side: Text Content */}
                <div className="flex flex-col gap-9 order-2 lg:order-1">
                    <motion.div
                        key={`badge-${current}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-100 shadow-sm w-fit"
                    >
                        <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">
                            {slides[current].title}
                        </span>
                    </motion.div>

                    <div className="flex flex-col gap-6">
                        <motion.h1
                            key={`title-${current}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-7xl font-extrabold leading-[1.08] heading tracking-tighter text-slate-900"
                        >
                            {slides[current].subtitle.split(' ').map((word, i) =>
                                ["Countless", "Streamline", "Automation", "Focus"].includes(word.replace(/,/g, '')) ? (
                                    <span key={i} className="gradient-text italic px-1">{word} </span>
                                ) : (
                                    word + " "
                                )
                            )}
                        </motion.h1>

                        <motion.p
                            key={`desc-${current}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-[15px] md:text-[17px] text-slate-500 max-w-xl leading-relaxed font-medium"
                        >
                            {slides[current].description}
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-wrap items-center gap-5 mt-2"
                    >
                        <button className="bg-primary hover:bg-primary-dark text-white px-9 py-4 rounded-xl text-[13px] font-bold uppercase tracking-wider shadow-xl shadow-primary/20 transition-all hover:scale-[1.03] active:scale-[0.97] flex items-center gap-2.5">
                            Get Started Free <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="group flex items-center gap-3 bg-white border border-slate-200 px-9 py-4 rounded-xl text-[13px] font-bold hover:bg-slate-50 transition-all text-slate-700 tracking-wider uppercase">
                            <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                            </div>
                            Watch Demo
                        </button>
                    </motion.div>


                    {/* Mini Features Checklist */}
                    <div className="grid grid-cols-2 gap-4 mt-4">
                        {["Real-time Insights", "Cloud Security", "Auto Compliance", "24/7 Support"].map((item) => (
                            <div key={item} className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side: Image Slider */}
                <div className="relative order-1 lg:order-2">
                    <div className="relative group p-4 lg:p-10">
                        {/* Background Decorative Circles */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-100 rounded-full -z-10" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-slate-50 rounded-full -z-10" />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current}
                                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                                className="relative rounded-[2.5rem] overflow-hidden bg-white shadow-2xl shadow-indigo-500/10 border border-white"
                            >
                                <div className="aspect-[4/3] relative">
                                    <Image
                                        src={slides[current].image}
                                        alt={slides[current].title}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                    {/* Glass Overlay Card inside Slider */}
                                    <div className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-xl p-4 rounded-2xl border border-white shadow-xl z-20">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{slides[current].stat}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Slider Navigation (Bottom Right of Image) */}
                        <div className="absolute -bottom-2 right-12 flex items-center gap-3">
                            <button
                                onClick={prev}
                                className="w-10 h-10 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary transition-all"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={next}
                                className="w-10 h-10 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary transition-all"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Progress Dots */}
                    <div className="flex gap-2 justify-center mt-12">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className={`h-1 rounded-full transition-all duration-500 ${current === i ? "bg-primary w-8" : "bg-slate-100 w-4 hover:bg-slate-200"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Progress Bar */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-50 z-20">
                <motion.div
                    key={current}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 7, ease: "linear" }}
                    className="h-full bg-primary/20"
                />
            </div>
        </section>
    );
}
