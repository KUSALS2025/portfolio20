"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
    const [formState, setFormState] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);

        // Ensure access key is present
        formData.append("access_key", "430056e6-39e3-4ad5-8e1b-6ac054471dad");
        formData.append("subject", `New Portfolio Message from ${formState.name}`);
        formData.append("from_name", "Kusal Portfolio");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                alert("Message Sent! Please check your email for a confirmation if this is the first time.");
                setFormState({ name: "", email: "", message: "" });
            } else {
                console.error("Web3Forms Response:", data);
                // If it's a verification issue, the data.message will say so
                alert(`Form Status: ${data.message || "Something went wrong."}`);
            }
        } catch (error) {
            console.error("Submission Error:", error);
            alert("Network Error: Could not reach the email server. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-[var(--background)]">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(112,0,223,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(112,0,223,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Start a <span className="text-[var(--primary)] text-glow">Conversation</span>
                    </h2>
                    <p className="text-[var(--muted-foreground)]">
                        Ready to build the future? Let's connect.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="glass-panel p-8 rounded-2xl border border-[var(--border)]">
                            <h3 className="text-2xl font-bold mb-6">Contact Info</h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4 text-[var(--muted-foreground)] hover:text-white transition-colors">
                                    <div className="p-3 bg-[rgba(112,0,223,0.1)] rounded-lg text-[var(--primary)]">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold">Email</div>
                                        <div>hello@futureos.dev</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 text-[var(--muted-foreground)] hover:text-white transition-colors">
                                    <div className="p-3 bg-[rgba(112,0,223,0.1)] rounded-lg text-[var(--primary)]">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold">Phone</div>
                                        <div>+1 (555) 123-4567</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 text-[var(--muted-foreground)] hover:text-white transition-colors">
                                    <div className="p-3 bg-[rgba(112,0,223,0.1)] rounded-lg text-[var(--primary)]">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold">Location</div>
                                        <div>Silicon Valley, CA (Remote Friendly)</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-panel p-8 rounded-2xl border border-[var(--border)]"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Honeypot Spam Protection */}
                            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold ml-1">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                        className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--primary)] transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold ml-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formState.email}
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                        className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--primary)] transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold ml-1">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    value={formState.message}
                                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                    rows={5}
                                    className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border)] rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--primary)] transition-colors resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-[var(--primary)] text-white font-bold rounded-lg hover:bg-[var(--secondary)] hover:text-black transition-all flex items-center justify-center gap-2 group"
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                                {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 transition-transform" />}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
