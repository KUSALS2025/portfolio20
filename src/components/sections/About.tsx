"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const timelineData = [
    {
        year: "2020",
        role: "Engineering Student",
        description: "Started journey in Electronics & Communication. Built first innovative circuits.",
    },
    {
        year: "2022",
        role: "Web Developer",
        description: "Discovered passion for coding. Mastered React & Node.js.",
    },
    {
        year: "2024",
        role: "Full Stack Engineer",
        description: "Building scalable applications and working on freelance projects.",
    },
    {
        year: "Present",
        role: "Creator & Innovator",
        description: "Merging tech and design to create futuristic digital experiences.",
    },
];

const stats = [
    { label: "Years Exp.", value: "4+" },
    { label: "Projects", value: "20+" },
    { label: "Clients", value: "10+" },
];

export function About() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section id="about" className="py-20 bg-[var(--background)] relative overflow-hidden">
            <div className="container mx-auto px-4 z-10 relative">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-center"
                >
                    <span className="text-[var(--primary)] text-glow">Evolution</span> Protocol
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Stats Column */}
                    <div className="space-y-8">
                        <div className="prose prose-invert max-w-lg mb-8">
                            <p className="text-lg text-[var(--muted-foreground)]">
                                I am a visionary engineer bridging the gap between hardware precision and software elegance.
                                My mission is to construct digital realities that function as beautifully as they look.
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2 }}
                                    className="p-4 glass-panel rounded-xl text-center hover:bg-[rgba(112,0,223,0.1)] transition-colors"
                                >
                                    <div className="text-3xl font-bold text-[var(--secondary)] text-glow-cyan mb-1">{stat.value}</div>
                                    <div className="text-sm text-[var(--muted-foreground)]">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Timeline Column */}
                    <div className="relative border-l-2 border-[var(--border)] ml-4 md:ml-0 pl-8 md:pl-12 space-y-12">
                        {timelineData.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="relative"
                            >
                                {/* Dot */}
                                <span className="absolute -left-[41px] md:-left-[58px] top-1 w-5 h-5 rounded-full bg-[var(--background)] border-4 border-[var(--primary)] shadow-[0_0_10px_var(--primary)]" />

                                <h3 className="text-2xl font-bold text-white mb-1">{item.role}</h3>
                                <span className="text-sm font-semibold text-[var(--secondary)] mb-2 block">{item.year}</span>
                                <p className="text-[var(--muted-foreground)] text-sm md:text-base leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
