"use client";

import { motion } from "framer-motion";
import SkillScene from "@/components/3d/SkillScene";

export function Skills() {
    return (
        <section id="skills" className="relative w-full h-[80vh] flex items-center justify-center bg-[var(--background)] overflow-hidden">

            {/* 3D Scene Full Width */}
            <div className="absolute inset-0 w-full h-full z-0 cursor-move">
                <SkillScene />
            </div>

            {/* Overlay Title just to label the section */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-white tracking-widest uppercase"
                >
                    Tech <span className="text-[var(--secondary)]">Arsenal</span>
                </motion.h2>
                <p className="text-[var(--muted-foreground)] mt-2">Drag to explore</p>
            </div>

        </section>
    );
}
