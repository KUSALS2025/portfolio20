"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";

interface ProjectCardProps {
    title: string;
    category: string;
    description: string;
    tech: string[];
    image: string; // Placeholder for now or actual URL
    color: string;
}

export function ProjectCard({ project, index }: { project: ProjectCardProps; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative rounded-2xl overflow-hidden bg-[var(--brand-glass)] border border-[var(--border)] hover:border-[var(--primary)] transition-all duration-500"
        >
            {/* Glow Effect */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${project.color}, transparent 70%)` }}
            />

            <div className="relative z-10 p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider uppercase text-[var(--muted-foreground)] mb-1 block">
                            {project.category}
                        </span>
                        <h3 className="text-2xl font-bold text-white group-hover:text-glow transition-all">
                            {project.title}
                        </h3>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 rounded-full bg-[rgba(255,255,255,0.1)] hover:bg-[var(--primary)] transition-colors">
                            <Github size={18} />
                        </button>
                        <button className="p-2 rounded-full bg-[rgba(255,255,255,0.1)] hover:bg-[var(--primary)] transition-colors">
                            <ArrowUpRight size={18} />
                        </button>
                    </div>
                </div>

                <p className="text-[var(--muted-foreground)] mb-6 flex-grow">
                    {project.description}
                </p>

                {/* Placeholder 3D/Image Area - In a real app this would be more complex */}
                <div className="w-full h-48 bg-black/50 rounded-lg mb-6 overflow-hidden relative group-hover:scale-[1.02] transition-transform duration-500">
                    {/* Simulating 3D preview placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center text-[var(--muted)]">
                        [Project Preview / 3D Model]
                    </div>
                    {/* If we had images: <Image src={project.image} fill className="object-cover" /> */}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t) => (
                        <span key={t} className="text-xs px-2 py-1 rounded-md bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]">
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
