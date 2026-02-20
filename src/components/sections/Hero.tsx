"use client";

import { motion } from "framer-motion";
import HeroScene from "@/components/3d/HeroScene";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            {/* 3D Scene Background */}
            <div className="absolute inset-0 z-0 w-full h-full">
                <HeroScene />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-[rgba(112,0,223,0.1)] border border-[rgba(112,0,223,0.3)] text-[var(--primary)] text-sm font-semibold tracking-wider mb-6 backdrop-blur-md">
                        AVAILABLE FOR HIRE
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6"
                >
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-400">
                        Designing the
                    </span>
                    <span className="block text-[var(--primary)] text-glow">
                        Future.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-lg md:text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto mb-10"
                >
                    Electronics & Communication Engineer. Full Stack Developer.
                    <br className="hidden md:block" />
                    Building premium, futuristic digital experiences.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center pointer-events-auto"
                >
                    <a
                        href="#projects"
                        className="group relative px-8 py-4 bg-[var(--primary)] text-white rounded-full font-semibold overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(112,0,223,0.5)]"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            View Projects <ArrowRight size={20} />
                        </span>
                    </a>

                    <a
                        href="/resume.pdf"
                        download
                        className="px-8 py-4 bg-[var(--brand-glass)] backdrop-blur-md border border-[var(--border)] text-white rounded-full font-semibold transition-all hover:bg-[rgba(255,255,255,0.1)] hover:scale-105 flex items-center gap-2"
                    >
                        Download CV <Download size={20} />
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-[var(--muted-foreground)]"
            >
                <span className="text-sm tracking-widest uppercase">Scroll</span>
            </motion.div>
        </section>
    );
}
