"use client";

import React from "react";
import config from "../../clinic-config.json";
import { CheckCircle2, Sparkles } from "lucide-react";

export function Services() {
    const { services } = config;

    const coreServices = services.filter((s) => s.isCore);
    const additionalServices = services.filter((s) => !s.isCore);

    return (
        <section id="services" className="container mx-auto px-4 py-32 relative overflow-hidden">
            {/* Soft decorative background */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="text-center mb-20 animate-fade-up">
                <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-primary/10 text-primary text-xs font-bold mb-6 uppercase tracking-[0.2em] shadow-soft">
                    Clinic Specialties
                </span>
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground text-balance">
                    Advanced Care for <span className="text-primary italic">Every Smile</span>
                </h2>
                <p className="mt-8 text-lg md:text-xl text-muted-foreground mx-auto max-w-2xl text-balance leading-relaxed">
                    Personalized dental solutions using Coimbatore&apos;s leading-edge pediatric and prosthodontic technology.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                {coreServices.map((service, index) => (
                    <div
                        key={service.id}
                        className="group relative rounded-[2.5rem] border border-white bg-white/50 backdrop-blur-xl text-card-foreground p-10 flex flex-col gap-8 shadow-soft hover:shadow-soft-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                        style={{
                            animation: `fade-up 600ms ease-out ${index * 100}ms both`
                        }}
                    >
                        {/* Interactive Sparkle Effect */}
                        <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <Sparkles size={20} className="text-primary/40 animate-pulse" />
                        </div>

                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-soft group-hover:scale-110 transition-transform duration-500">
                            <CheckCircle2 size={32} strokeWidth={2.5} />
                        </div>

                        <div className="relative space-y-4">
                            <h3 className="font-extrabold text-2xl text-foreground tracking-tight leading-tight group-hover:text-primary transition-colors">{service.name}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed font-medium">
                                {service.description}
                            </p>
                        </div>

                        <div className="mt-auto pt-6">
                            <a href="#contact" className="text-xs font-bold text-primary flex items-center gap-2 group/link uppercase tracking-widest">
                                Learn More <span className="w-6 h-px bg-primary/30 group-hover/link:w-10 transition-all duration-300" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {additionalServices.length > 0 && (
                <div className="mt-32 max-w-6xl mx-auto animate-fade-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
                    <div className="bg-white/40 backdrop-blur-md rounded-[3rem] p-12 md:p-20 border border-white shadow-soft">
                        <div className="text-center mb-16">
                            <h3 className="text-3xl font-extrabold text-foreground tracking-tight">Specialised Orthodontic & Prosthetic Care</h3>
                            <p className="text-muted-foreground mt-4 font-medium">Expert treatments for complex maxillofacial and aesthetic restoration.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {additionalServices.map((service) => (
                                <div
                                    key={service.id}
                                    className="group p-6 rounded-2xl bg-white/60 border border-white hover:border-primary/20 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-soft"
                                >
                                    <div className="text-primary bg-primary/5 w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <CheckCircle2 size={18} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-foreground text-lg mb-2">{service.name}</h4>
                                        <p className="text-sm text-muted-foreground font-medium leading-relaxed">{service.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Pricing / Insurance Table - Enhanced */}
            <div className="mt-32 max-w-5xl mx-auto rounded-[3.5rem] bg-white border border-white p-10 md:p-16 shadow-soft relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none opacity-50"></div>

                <div className="relative z-10">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h3 className="text-3xl font-extrabold text-foreground tracking-tight">Financial Transparency</h3>
                        <p className="text-muted-foreground mt-4 font-medium text-lg leading-relaxed">Personalized care means personalized plans. We walk you through every step of insurance and treatment costs with zero surprises.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
                        {/* Insurance Column */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="w-12 h-12 rounded-2xl bg-primary text-white font-bold text-xl flex items-center justify-center shadow-soft">01</span>
                                <h4 className="font-extrabold text-2xl text-foreground">Insurance Guidance</h4>
                            </div>
                            <p className="text-base text-muted-foreground font-medium leading-relaxed">
                                Our administrative team specializes in maximizing your reimbursement. We provide all necessary clinical documentation, radiographic evidence, and detailed treatment summaries required for health insurance claims.
                            </p>
                            <ul className="space-y-4 pt-4">
                                {[
                                    'Detailed claim documentation',
                                    'Pre-authorization assistance',
                                    'Digital diagnostic records file'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-foreground font-bold text-sm">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <CheckCircle2 size={14} strokeWidth={3} />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Payment Column */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="w-12 h-12 rounded-2xl bg-secondary text-white font-bold text-xl flex items-center justify-center shadow-soft">02</span>
                                <h4 className="font-extrabold text-2xl text-foreground">Flexible Solutions</h4>
                            </div>
                            <p className="text-base text-muted-foreground font-medium leading-relaxed">
                                Investing in your smile should be stress-free. For major treatments, we offer staggered payment plans and coordinate with leading providers for accessible EMI options.
                            </p>
                            <div className="flex flex-wrap gap-3 pt-4">
                                {[
                                    'UPI / Digital Wallets',
                                    'All Major Credit Cards',
                                    'No-Cost EMI Options',
                                    'Digital Bank Transfers'
                                ].map((item, i) => (
                                    <span key={i} className="px-5 py-2.5 bg-white border border-primary/10 rounded-[1.25rem] text-sm font-bold text-primary shadow-sm hover:shadow-soft transition-all">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
