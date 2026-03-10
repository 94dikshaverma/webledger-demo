"use client";

import { motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";


const navItems = [
    { name: "Product", hasDropdown: true },
    { name: "Solution", hasDropdown: true },
    { name: "Pricing", hasDropdown: false },
    { name: "Resources", hasDropdown: true },
    { name: "Company", hasDropdown: true },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100/60 px-6 py-4 transition-all duration-300">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2.5 group cursor-pointer">
                    <div className="relative w-8 h-8 flex flex-wrap gap-0.5 transition-transform duration-500 group-hover:rotate-[15deg]">
                        <div className="w-3.5 h-3.5 bg-[#FF4D00] rounded-[4px] transform -skew-x-12" />
                        <div className="w-3.5 h-3.5 bg-[#E60000] rounded-[4px] transform -skew-x-12" />
                        <div className="w-3.5 h-3.5 bg-primary rounded-[4px] transform -skew-x-12" />
                        <div className="w-3.5 h-3.5 bg-secondary rounded-[4px] transform -skew-x-12" />
                    </div>
                    <span className="text-xl font-black tracking-tighter heading text-slate-900">
                        WEB<span className="text-primary italic">LEDGER</span>
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-9">
                    {navItems.map((item) => (
                        <div key={item.name} className="flex items-center gap-1 cursor-pointer group">
                            <span className="text-[13px] font-bold text-slate-500 group-hover:text-primary transition-colors tracking-widest uppercase">
                                {item.name}
                            </span>
                            {item.hasDropdown && (
                                <ChevronDown className="w-3.5 h-3.5 text-slate-300 group-hover:text-primary transition-all group-hover:rotate-180" />
                            )}
                        </div>
                    ))}
                </div>

                {/* Auth Buttons */}
                <div className="hidden md:flex items-center gap-6">
                    <button className="text-[13px] font-bold text-slate-500 hover:text-slate-900 transition-colors tracking-widest uppercase">Login</button>
                    <button className="bg-slate-900 hover:bg-slate-800 text-white px-7 py-3 rounded-xl text-[12px] font-bold tracking-[0.15em] uppercase shadow-xl shadow-slate-900/10 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2">
                        Get Started <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>



                {/* Mobile Toggle */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-white/5 p-6 flex flex-col gap-6"
                >
                    {navItems.map((item) => (
                        <div key={item.name} className="flex items-center justify-between py-2 border-b border-white/5">
                            <span className="font-medium">{item.name}</span>
                            {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                        </div>
                    ))}
                    <div className="flex flex-col gap-4 mt-4">
                        <button className="w-full py-3 text-center font-medium border border-white/10 rounded-xl">Login</button>
                        <button className="w-full py-3 bg-primary text-white text-center font-medium rounded-xl">Get Started</button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
