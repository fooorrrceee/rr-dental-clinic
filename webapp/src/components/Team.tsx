"use client";

import React from "react";
import config from "../../clinic-config.json";
import { User, Award } from "lucide-react";

export function Team() {
    const { team } = config;

    return (
        <section id="team" className="container mx-auto px-4 py-32 relative">
            {/* Background blur elements */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="text-center mb-24 animate-fade-up">
                <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-primary/10 text-primary text-xs font-bold mb-6 uppercase tracking-[0.2em] shadow-soft">
                    Clinical Experts
                </span>
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground text-balance">
                    Masters of <span className="text-primary italic">Gentle Care</span>
                </h2>
                <p className="mt-8 text-lg md:text-xl text-muted-foreground mx-auto max-w-2xl text-balance leading-relaxed">
                    Our specialists combine academic excellence with a human-first approach to create pain-free experiences.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-6xl mx-auto">
                {team.map((member, index) => (
                    <div
                        key={index}
                        className="group relative rounded-[3rem] border border-white bg-white/40 backdrop-blur-xl text-card-foreground p-10 md:p-14 shadow-soft hover:shadow-soft-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col focus-within:ring-4 focus-within:ring-primary/20 focus-within:outline-none"
                        style={{
                            animation: `fade-up 600ms ease-out ${index * 100}ms both`
                        }}
                        tabIndex={0}
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Award size={80} className="text-primary" />
                        </div>

                        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10 w-full mb-10">
                            <div className="w-32 h-32 rounded-[2rem] bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center shrink-0 border-4 border-white shadow-soft overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                <User size={56} className="text-primary/30" aria-hidden="true" />
                            </div>

                            <div className="flex-1 text-center md:text-left space-y-4">
                                <div>
                                    <h3 className="text-3xl font-extrabold text-foreground tracking-tight">{member.name}</h3>
                                    <div className="inline-block px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mt-2">
                                        {member.role}
                                    </div>
                                </div>
                                <p className="text-muted-foreground leading-relaxed font-medium">
                                    {member.bio}
                                </p>
                            </div>
                        </div>

                        <div className="relative z-10 w-full pt-10 border-t border-white">
                            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-6 flex items-center justify-center md:justify-start gap-3">
                                <Award size={14} className="text-primary" aria-hidden="true" />
                                Distinguished Expertise
                            </h4>
                            <ul className="flex flex-wrap gap-3 justify-center md:justify-start" aria-label={`Specialties of ${member.name}`}>
                                {member.specialties.map((specialty, i) => (
                                    <li
                                        key={i}
                                        className="px-5 py-2.5 bg-white border border-primary/5 rounded-2xl text-sm font-bold text-foreground shadow-sm hover:shadow-soft hover:text-primary transition-all cursor-default"
                                    >
                                        {specialty}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
