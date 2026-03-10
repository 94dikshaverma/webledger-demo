"use client";

import { motion } from "framer-motion";
import { ShoppingCart, ShoppingBag, Globe, Store, Box, Briefcase } from "lucide-react";

const integrations = [
    { name: "Amazon", icon: ShoppingCart },
    { name: "Flipkart", icon: ShoppingBag },
    { name: "Meesho", icon: Briefcase },
    { name: "Shopify", icon: Store },
    { name: "WordPress", icon: Globe },
    { name: "WooCommerce", icon: Box },
];

export function Integrations() {
    return (
        <section className="py-24 px-6 border-t border-slate-50 bg-slate-50/30">
            <div className="max-w-7xl mx-auto flex flex-col gap-14">
                <div className="text-center flex flex-col gap-3">
                    <h2 className="text-2xl md:text-3xl font-extrabold heading tracking-tight text-slate-800 leading-tight">
                        Integrations <span className="gradient-text">on Demand</span>
                    </h2>
                    <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.3em]">
                        Tailored for your business ecosystem
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-10 md:gap-20">
                    {integrations.map((item, idx) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: idx * 0.05 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center gap-3 group cursor-pointer"
                        >
                            <div className="w-14 h-14 rounded-xl bg-white border border-slate-100/80 flex items-center justify-center group-hover:scale-110 group-hover:border-primary/30 transition-all duration-500 shadow-sm group-hover:shadow-xl group-hover:shadow-primary/5">
                                <item.icon className="w-6 h-6 text-slate-300 group-hover:text-primary transition-colors" />
                            </div>
                            <span className="text-[9px] font-black text-slate-300 group-hover:text-slate-500 transition-colors uppercase tracking-[0.2em]">{item.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

        </section>
    );
}

