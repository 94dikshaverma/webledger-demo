"use client";

import { motion } from "framer-motion";
import { Users, Building2, MapPin, Handshake, TrendingUp, ShieldCheck } from "lucide-react";

const stats = [
    {
        id: 1,
        label: "Active Businesses",
        value: "500+",
        icon: Building2,
        color: "bg-indigo-500",
        description: "Trusted by companies worldwide"
    },
    {
        id: 2,
        label: "Daily Users",
        value: "3,000+",
        icon: Users,
        color: "bg-purple-500",
        description: "Consistency in service delivery"
    },
    {
        id: 3,
        label: "Strategic Locations",
        value: "05+",
        icon: MapPin,
        color: "bg-cyan-500",
        description: "Growing global footprint"
    },
    {
        id: 4,
        label: "Official Partners",
        value: "20+",
        icon: Handshake,
        color: "bg-emerald-500",
        description: "Collaborating for success"
    },
];

export function Stats() {
    return (
        <section className="py-24 px-6 relative bg-slate-50/50 overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[120%] bg-gradient-to-tr from-indigo-50/50 via-white to-cyan-50/50 -z-10 blur-[100px]" />

            <div className="max-w-7xl mx-auto flex flex-col gap-16">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
                    <div className="flex flex-col gap-5 max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-100 shadow-sm w-fit"
                        >
                            <TrendingUp className="w-4 h-4 text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">Market Presence</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-6xl font-extrabold heading tracking-tighter text-slate-900 leading-[1.05]"
                        >
                            Trusted by thousands of <br />
                            <span className="gradient-text italic">ambitious brands</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-500 text-[15px] md:text-[17px] font-medium max-w-md lg:mb-2 leading-relaxed"
                    >
                        Our growth is a testament to the success of our clients. We build tools that help you focus on what matters most — scaling your business.
                    </motion.p>
                </div>

                {/* Main Stats Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 flex flex-col gap-8 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] transition-all duration-500"
                        >
                            {/* Icon & Glow */}
                            <div className="relative">
                                <div className={`w-14 h-14 rounded-2xl ${stat.color} flex items-center justify-center text-white shadow-xl shadow-current/30 group-hover:scale-110 transition-transform duration-500`}>
                                    <stat.icon className="w-7 h-7" />
                                </div>
                                <div className={`absolute -inset-4 ${stat.color} blur-3xl opacity-0 group-hover:opacity-10 transition-opacity`} />
                            </div>

                            <div className="flex flex-col gap-3">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-extrabold heading tracking-tighter text-slate-900">{stat.value}</span>
                                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <span className="text-[12px] font-black text-slate-900 uppercase tracking-widest leading-none">{stat.label}</span>
                                    <span className="text-[11px] font-bold text-slate-400 leading-relaxed uppercase tracking-wider">{stat.description}</span>
                                </div>
                            </div>


                            {/* Decorative Line */}
                            <div className="w-full h-px bg-slate-50 relative mt-2">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "100%" }}
                                    transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                                    className={`absolute inset-0 ${stat.color} opacity-20`}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Trust Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-4 flex flex-wrap items-center justify-center gap-12 py-10 border-t border-slate-100"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Compliance Verified</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-indigo-500" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Bank Level Security</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-purple-500" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">99.9% Uptime SLA</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
