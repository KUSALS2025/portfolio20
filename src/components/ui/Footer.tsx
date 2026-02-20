"use client";

import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="py-8 bg-[#02000d] border-t border-[var(--border)] text-center relative z-10">
            <div className="container mx-auto px-4 flex flex-col items-center justify-center gap-6">

                <div className="flex items-center gap-6">
                    <a href="#" target="_blank" rel="noopener noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"><Github size={20} /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"><Linkedin size={20} /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"><Twitter size={20} /></a>
                </div>

                <p className="text-sm text-[var(--muted-foreground)]">
                    © {new Date().getFullYear()} Future.OS. Built with Next.js, Three.js & Tailwind.
                </p>

            </div>
        </footer>
    );
}
