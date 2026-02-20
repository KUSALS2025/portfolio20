"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const experience = [
    {
        type: "work",
        role: "Senior Full Stack Dev",
        org: "TechAlpha Innovations",
        period: "2024 - Present",
        desc: "Leading a team of 5 developers building scalable Fintech solutions using Next.js and AWS.",
    },
    {
        type: "work",
        role: "Frontend Engineer",
        org: "Creative Pixel Studio",
        period: "2022 - 2024",
        desc: "Developed award-winning websites with heavy 3D interactions and GSAP animations.",
    },
    {
        type: "edu",
        role: "B.Tech in ECE",
        org: "Future Tech University",
        period: "2020 - 2024",
        desc: "Specialized in Embedded Systems, IoT, and Signal Processing. 9.8 CGPA.",
    },
];

export function Experience() {
    return (
        <section id="experience" className="py-24 bg-[var(--background)] px-4 relative">
            <div className="container mx-auto max-w-4xl">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-center"
                >
                    History <span className="text-[var(--primary)]">&</span> Milestones
                </motion.h2>

                <div className="space-y-12 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-9 top-2 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] to-transparent md:left-1/2 md:-translate-x-1/2" />

                    {experience.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.2 }}
                            className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Icon */}
                            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-18 h-18 bg-[var(--background)] border border-[var(--primary)] rounded-full p-4 z-10 flex items-center justify-center shadow-[0_0_20px_rgba(112,0,223,0.3)]">
                                {item.type === "work" ? <Briefcase size={24} color="#7000df" /> : <GraduationCap size={24} color="#00f3ff" />}
                            </div>

                            {/* Content Card */}
                            <div className="ml-24 md:ml-0 md:w-1/2 p-6 glass-panel rounded-xl border border-[var(--border)] hover:border-[var(--secondary)] transition-colors">
                                <span className="text-xs font-mono text-[var(--secondary)] mb-2 block">{item.period}</span>
                                <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                                <h4 className="text-[var(--muted-foreground)] mb-4">{item.org}</h4>
                                <p className="text-sm text-gray-400">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
