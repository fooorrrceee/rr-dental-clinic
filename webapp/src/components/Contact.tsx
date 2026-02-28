"use client";

import React, { useState } from "react";
import config from "../../clinic-config.json";
import { Copy, MapPin, Phone, Clock, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

export function Contact() {
    const { business, form } = config;
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [copiedPhone, setCopiedPhone] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate network request for Formspree endpoint
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSuccess(true);
    };

    const copyPhone = () => {
        navigator.clipboard.writeText(business.contact.phone);
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
    };

    return (
        <section id="contact" className="container mx-auto px-4 py-32 relative">
            {/* Background floating elements */}
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="text-center mb-24 animate-fade-up">
                <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-primary/10 text-primary text-xs font-bold mb-6 uppercase tracking-[0.2em] shadow-soft">
                    Plan Your Visit
                </span>
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground text-balance">
                    Let&apos;s Start Your <span className="text-primary italic">Smile Journey</span>
                </h2>
                <p className="mt-8 text-lg md:text-xl text-muted-foreground mx-auto max-w-2xl text-balance leading-relaxed">
                    Our concierge team is ready to assist you with scheduling, insurance queries, or emergency care requirements.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-7xl mx-auto items-start">
                {/* Contact Information & Map */}
                <div className="space-y-10 animate-fade-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
                    <div className="grid sm:grid-cols-2 gap-8">
                        <div className="p-10 rounded-[2.5rem] border border-white bg-white/50 backdrop-blur-xl shadow-soft group hover:shadow-soft-hover transition-all duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <Phone size={28} />
                            </div>
                            <h3 className="font-extrabold text-xl mb-3">Instant Support</h3>
                            <button
                                onClick={copyPhone}
                                className="text-2xl font-extrabold hover:text-primary transition-all flex items-center gap-3 group/btn focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 rounded-xl"
                                aria-label={`Copy phone number ${business.contact.phone}`}
                            >
                                {business.contact.phone}
                                {copiedPhone ? <CheckCircle2 size={20} className="text-green-500" /> : <Copy size={20} className="text-muted-foreground opacity-0 group-hover/btn:opacity-100 transition-opacity" />}
                            </button>
                            <p className="text-muted-foreground text-sm font-medium mt-3">24/7 emergency coordination.</p>
                        </div>

                        <div className="p-10 rounded-[2.5rem] border border-white bg-white/50 backdrop-blur-xl shadow-soft group hover:shadow-soft-hover transition-all duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
                                <Clock size={28} />
                            </div>
                            <h3 className="font-extrabold text-xl mb-3">Clinic Hours</h3>
                            <div className="space-y-2 text-muted-foreground font-bold text-sm">
                                <p className="flex justify-between items-center"><span>Morning:</span> <span className="text-foreground">10AM - 1PM</span></p>
                                <p className="flex justify-between items-center"><span>Evening:</span> <span className="text-foreground">4:30PM - 9PM</span></p>
                            </div>
                        </div>
                    </div>

                    <div className="p-10 rounded-[3rem] border border-white bg-white shadow-soft group hover:shadow-soft-hover transition-all duration-500">
                        <div className="flex items-start gap-6 mb-10">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-accent/10 flex items-center justify-center text-accent shrink-0 group-hover:rotate-12 transition-transform">
                                <MapPin size={32} />
                            </div>
                            <div>
                                <h3 className="font-extrabold text-2xl mb-2 items-center flex gap-2">Visit Coimbatore&apos;s Finest <Sparkles size={20} className="text-primary opacity-50" /></h3>
                                <p className="text-muted-foreground font-medium text-lg leading-relaxed">Kathir Avenue, 562, Lokmanya Street (West), {business.location.area}, {business.location.city}</p>
                            </div>
                        </div>

                        <div className="w-full h-80 bg-primary/5 rounded-[2rem] overflow-hidden relative group/map">
                            <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-md z-10 transition-all duration-500 group-hover/map:bg-white/40">
                                <a
                                    href={business.location.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-10 py-5 bg-primary text-white font-extrabold text-lg rounded-[1.5rem] hover:scale-105 transition-all shadow-soft flex items-center gap-3 active:scale-95"
                                >
                                    Get Smart Directions <ArrowRight size={22} />
                                </a>
                            </div>
                            {/* Realistic map abstract pattern */}
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#3f7cae_1px,_transparent_1px)] [background-size:20px_20px]" />
                        </div>
                    </div>
                </div>

                {/* Booking Form */}
                <div
                    className="p-10 md:p-16 rounded-[4rem] border border-white bg-white shadow-soft-hover relative overflow-hidden"
                    style={{ animation: 'fade-up 600ms ease-out 200ms both' }}
                >
                    <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none" />

                    {isSuccess ? (
                        <div className="flex flex-col items-center justify-center text-center h-full min-h-[500px] animate-fade-in">
                            <div className="w-24 h-24 rounded-[2rem] bg-green-50 text-green-500 flex items-center justify-center mb-10 shadow-sm">
                                <CheckCircle2 size={48} strokeWidth={2.5} />
                            </div>
                            <h3 className="text-4xl font-extrabold mb-6 text-foreground tracking-tight">Booking Secured!</h3>
                            <p className="text-xl text-muted-foreground mb-12 font-medium max-w-sm">
                                {form.successMessage}
                            </p>
                            <button
                                onClick={() => setIsSuccess(false)}
                                className="px-10 py-5 bg-background border border-primary/10 text-primary font-extrabold rounded-[1.5rem] hover:bg-primary/5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10"
                            >
                                Schedule Another Visit
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-8 flex flex-col h-full" aria-label="Book an Appointment Form">
                            <div>
                                <h3 className="text-3xl font-extrabold mb-3 tracking-tight">Request Priority Consult</h3>
                                <p className="text-muted-foreground font-medium text-lg mb-10">We&apos;ll reach out within 30 minutes during clinic hours.</p>

                                <div className="space-y-6">
                                    <div className="space-y-3">
                                        <label htmlFor="name" className="text-sm font-bold text-muted-foreground uppercase tracking-widest px-1">Full Identity <span className="text-primary">*</span></label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            required
                                            className="w-full px-6 py-5 rounded-2xl border border-primary/5 bg-primary/5 text-foreground font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all text-lg"
                                            placeholder="Your full name"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-3">
                                            <label htmlFor="phone" className="text-sm font-bold text-muted-foreground uppercase tracking-widest px-1">Mobile Contact <span className="text-primary">*</span></label>
                                            <input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                required
                                                className="w-full px-6 py-5 rounded-2xl border border-primary/5 bg-primary/5 text-foreground font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all text-lg"
                                                placeholder="+91 ..."
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label htmlFor="email" className="text-sm font-bold text-muted-foreground uppercase tracking-widest px-1">Email (Optional)</label>
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                className="w-full px-6 py-5 rounded-2xl border border-primary/5 bg-primary/5 text-foreground font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all text-lg"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label htmlFor="reason" className="text-sm font-bold text-muted-foreground uppercase tracking-widest px-1">Primary Concern</label>
                                        <div className="relative">
                                            <select
                                                id="reason"
                                                name="reason"
                                                className="w-full px-6 py-5 rounded-2xl border border-primary/5 bg-primary/5 text-foreground font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all text-lg appearance-none cursor-pointer"
                                            >
                                                <option value="">Choose concern...</option>
                                                <option value="checkup">Essential Check-up & Polish</option>
                                                <option value="pain">Acute Pain / Dental Emergency</option>
                                                <option value="braces">Orthodontics & Aligners</option>
                                                <option value="kids">Pediatric (Child) Dentistry</option>
                                                <option value="prosthetics">Dental Implants & Prosthetics</option>
                                                <option value="other">Other Inquiry</option>
                                            </select>
                                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-30">
                                                <ArrowRight size={20} className="rotate-90" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                aria-live="polite"
                                className={`w-full py-6 mt-6 rounded-[1.5rem] font-extrabold text-xl transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 shadow-soft ${isSubmitting
                                    ? 'bg-primary/70 text-white cursor-wait'
                                    : 'bg-primary text-white hover:bg-primary/90 hover:shadow-soft-hover hover:-translate-y-1'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></span>
                                        Locking Slot...
                                    </>
                                ) : (
                                    <>Confirm Appointment <ArrowRight size={22} /></>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
