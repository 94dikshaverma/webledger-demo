"use client";

import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowRight, Compass } from "lucide-react";

const footerLinks = [
    {
        title: "Product",
        links: ["Books", "Office Management", "Practice Management", "CRM", "Inventory"]
    },
    {
        title: "Books",
        links: ["GST", "Multi Branch", "E-way Bill", "E-Invoicing", "Ecommerce"]
    },
    {
        title: "Office",
        links: ["GST", "Audit"]
    },
    {
        title: "WorkBoard",
        links: ["DSC", "Book Demo"]
    },
    {
        title: "Company",
        links: ["About Us", "Contact Us", "Partner with Us", "Blogs", "Career"]
    },
    {
        title: "Legal",
        links: ["Privacy Policy", "Refund Policy", "Terms and Conditions"]
    }
];

export function Footer() {
    return (
        <footer className="relative pt-32 pb-16 px-6 bg-white overflow-hidden">
            {/* CTA Section */}
            <div className="max-w-7xl mx-auto mb-32 relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative bg-slate-900 p-16 md:p-24 rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col items-center gap-12 text-center"
                >
                    {/* Decorative gradients */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-30 -z-10" />
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 blur-[120px] rounded-full -mr-32 -mt-32 -z-10" />

                    <div className="flex flex-col gap-6 max-w-xl relative z-10">
                        <h2 className="text-3xl md:text-6xl font-extrabold heading tracking-tighter leading-[1.05] text-white">
                            Streamline Your <br />
                            <span className="gradient-text italic">Business Today!</span>
                        </h2>
                        <p className="text-white/60 text-[15px] md:text-[17px] font-medium leading-relaxed">
                            Discover the all-in-one solution for Accounting, Office Management, and CRM. Simplify tasks, boost efficiency, and grow smarter.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 relative z-10">
                        <button className="bg-primary hover:bg-white hover:text-primary text-white px-9 py-4 rounded-xl text-[13px] font-bold uppercase tracking-widest shadow-2xl shadow-primary/40 transition-all hover:scale-[1.03] active:scale-[0.97] flex items-center gap-2.5">
                            Get Started for Free <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="flex items-center gap-3 px-9 py-4 rounded-xl border border-white/10 text-white/80 hover:bg-white/5 hover:text-white transition-all font-bold text-[13px] uppercase tracking-widest">
                            Book a Demo
                        </button>
                    </div>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto">
                {/* Footer Top */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 mb-20">
                    {footerLinks.map((section) => (
                        <div key={section.title} className="flex flex-col gap-7">
                            <h4 className="text-[10px] font-black heading uppercase tracking-[0.3em] text-primary/80">
                                {section.title}
                            </h4>
                            <ul className="flex flex-col gap-4">
                                {section.links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-[12px] text-slate-500 hover:text-primary transition-colors font-bold uppercase tracking-widest">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Footer Bottom */}
                <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-12">
                    {/* Logo */}
                    <div className="flex flex-col gap-6 items-center md:items-start text-left">
                        <div className="flex items-center gap-2.5">
                            <div className="relative w-8 h-8 flex flex-wrap gap-0.5">
                                <div className="w-3.5 h-3.5 bg-[#FF4D00] rounded-[4px] transform -skew-x-12" />
                                <div className="w-3.5 h-3.5 bg-[#E60000] rounded-[4px] transform -skew-x-12" />
                                <div className="w-3.5 h-3.5 bg-primary rounded-[4px] transform -skew-x-12" />
                                <div className="w-3.5 h-3.5 bg-secondary rounded-[4px] transform -skew-x-12" />
                            </div>
                            <span className="text-xl font-black heading uppercase tracking-tight text-slate-900">
                                Web<span className="text-primary italic">Ledger</span>
                            </span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.25em] max-w-[280px] text-center md:text-left">
                            Copyright © 2025 Webledger Solutions | All Rights Reserved
                        </p>
                    </div>



                    {/* Socials */}
                    <div className="flex items-center gap-6">
                        {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, idx) => (
                            <a
                                key={idx}
                                href="#"
                                className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-primary/5 hover:border-primary/20 transition-all hover:scale-110 group"
                            >
                                <Icon className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-8">
                        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 hover:text-primary whitespace-nowrap transition-colors">
                            <Compass className="w-4 h-4" /> Discover more
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}

