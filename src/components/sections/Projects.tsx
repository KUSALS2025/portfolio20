"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "@/components/ui/ProjectCard";

const projects = [
    {
        title: "EcoSmart Grid",
        category: "IoT / Engineering",
        description: "Smart energy monitoring system using ESP32 and React Dashboard. Real-time analytics for power consumption.",
        tech: ["C++", "React", "Node.js", "MQTT"],
        image: "/project1.jpg",
        color: "#00f3ff",
    },
    {
        title: "NeuroFinance",
        category: "Full Stack",
        description: "AI-powered financial forecasting platform. Visualizes stock trends using 3D graph algorithms.",
        tech: ["Next.js", "Python", "TensorFlow", "Three.js"],
        image: "/project2.jpg",
        color: "#7000df",
    },
    {
        title: "HyperSpace UI",
        category: "Design System",
        description: "A comprehensive React UI library focusing on glassmorphism and neon aesthetics for future-ready apps.",
        tech: ["React", "TypeScript", "TailwindCSS", "Storybook"],
        image: "/project3.jpg",
        color: "#e2e8f0",
    },
];

export function Projects() {
    return (
        <section id="projects" className="py-24 bg-[var(--background)] px-4">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Selected <span className="text-[var(--primary)] text-glow">Works</span>
                    </h2>
                    <p className="text-[var(--muted-foreground)] max-w-xl mx-auto">
                        A curation of my best engineering and design projects.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
