"use client";

import { motion } from "framer-motion";
import { Youtube, Instagram, Twitter } from "lucide-react";

export function Creator() {
    return (
        <section id="creator" className="py-20 bg-[var(--background)] px-4 text-center">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="glass-panel max-w-5xl mx-auto p-12 rounded-3xl border border-[var(--border)] relative overflow-hidden"
                >
                    {/* Background Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(112,0,223,0.15),transparent_70%)] pointer-events-none" />

                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Content <span className="text-[var(--primary)]">Creation</span></h2>
                    <p className="text-[var(--muted-foreground)] max-w-2xl mx-auto mb-10">
                        Sharing knowledge and documenting the journey. Follow along for tech tutorials, setup tours, and design tips.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 rounded-xl bg-[rgba(255,0,0,0.1)] border border-[rgba(255,0,0,0.2)] hover:bg-[rgba(255,0,0,0.2)] transition-all group">
                            <Youtube className="text-red-500 group-hover:scale-110 transition-transform" />
                            <div className="text-left">
                                <div className="text-sm font-bold text-white">YouTube</div>
                                <div className="text-xs text-[var(--muted-foreground)]">10K+ Subs</div>
                            </div>
                        </a>

                        <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 rounded-xl bg-[rgba(193,53,132,0.1)] border border-[rgba(193,53,132,0.2)] hover:bg-[rgba(193,53,132,0.2)] transition-all group">
                            <Instagram className="text-pink-500 group-hover:scale-110 transition-transform" />
                            <div className="text-left">
                                <div className="text-sm font-bold text-white">Instagram</div>
                                <div className="text-xs text-[var(--muted-foreground)]">50K+ Followers</div>
                            </div>
                        </a>

                        <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 rounded-xl bg-[rgba(29,161,242,0.1)] border border-[rgba(29,161,242,0.2)] hover:bg-[rgba(29,161,242,0.2)] transition-all group">
                            <Twitter className="text-blue-400 group-hover:scale-110 transition-transform" />
                            <div className="text-left">
                                <div className="text-sm font-bold text-white">Twitter / X</div>
                                <div className="text-xs text-[var(--muted-foreground)]">Tech Insights</div>
                            </div>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
