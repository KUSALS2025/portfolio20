"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Creator", href: "#creator" },
    { name: "Contact", href: "#contact" },
];

export function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none",
                    isScrolled ? "py-4" : "py-6"
                )}
            >
                <div className="container mx-auto px-4 flex justify-between items-center pointer-events-auto">
                    {/* Logo */}
                    <Link href="/" className="text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
                        <span className="text-[var(--primary)]">KUSAL</span>
                        <span className="text-[var(--foreground)]">.DEV</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1 p-1 bg-[var(--brand-glass)] backdrop-blur-md rounded-full border border-[var(--border)] shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)]">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="px-5 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[rgba(255,255,255,0.05)] rounded-full transition-all"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            href="#contact"
                            className="ml-2 px-5 py-2 text-sm font-semibold rounded-full bg-[var(--primary)] text-white shadow-lg shadow-[rgba(112,0,223,0.4)] hover:shadow-xl hover:scale-105 transition-all"
                        >
                            Hire Me
                        </Link>
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 rounded-full bg-[var(--brand-glass)] backdrop-blur-md border border-[var(--border)] text-[var(--foreground)]"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 z-40 bg-[var(--background)] bg-opacity-95 backdrop-blur-xl transition-transform duration-500 md:hidden flex flex-col items-center justify-center gap-8",
                    isOpen ? "translate-y-0" : "-translate-y-full"
                )}
            >
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="text-2xl font-bold text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                    >
                        {item.name}
                    </Link>
                ))}
            </div>
        </>
    );
}
