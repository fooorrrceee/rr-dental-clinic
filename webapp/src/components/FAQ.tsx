"use client";

import React, { useState } from "react";
import config from "../../clinic-config.json";
import { ChevronDown } from "lucide-react";

export function FAQ() {
    const { faq } = config;
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="container mx-auto px-4 py-32 relative">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-20 animate-fade-up">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-primary/10 text-primary text-xs font-bold mb-6 uppercase tracking-[0.2em] shadow-soft">
                        Your Concerns Answered
                    </span>
                    <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-foreground text-balance">
                        Frequently Asked <span className="text-primary italic">Questions</span>
                    </h2>
                </div>

                <div className="space-y-6">
                    {faq.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className={`rounded-[2rem] border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'bg-white border-primary/20 shadow-soft-hover' : 'bg-white/50 border-white hover:border-primary/10 shadow-soft'}`}
                                style={{
                                    animation: `fade-up 600ms ease-out ${index * 100}ms both`
                                }}
                            >
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full text-left px-8 py-8 flex items-center justify-between gap-6 focus-visible:outline-none focus-visible:bg-primary/5 transition-colors group"
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${index}`}
                                    id={`faq-question-${index}`}
                                >
                                    <span className="font-bold text-foreground text-xl md:text-2xl tracking-tight leading-tight pr-4">{item.question}</span>
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 ease-out shadow-sm ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-primary/5 text-primary group-hover:bg-primary/10'}`}>
                                        <ChevronDown size={24} strokeWidth={2.5} />
                                    </div>
                                </button>

                                <div
                                    id={`faq-answer-${index}`}
                                    role="region"
                                    aria-labelledby={`faq-question-${index}`}
                                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100 p-8 pt-0' : 'grid-rows-[0fr] opacity-0'}`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="w-full h-px bg-primary/5 mb-8" />
                                        <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-20 text-center animate-fade-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
                    <div className="inline-block p-10 rounded-[3rem] bg-white border border-white shadow-soft">
                        <p className="text-muted-foreground font-medium text-lg">
                            Still exploring your options? <a href="#contact" className="text-primary font-bold hover:underline transition-all underline-offset-8 decoration-2 decoration-primary/30 hover:decoration-primary">Our coordinators</a> are ready to assist you.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
