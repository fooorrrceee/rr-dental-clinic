import React from "react";
import config from "../../clinic-config.json";
import { Bot, Sparkles } from "lucide-react";

export function Hero() {
    const { hero } = config;

    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-white pt-24 md:pt-32 lg:pt-40 pb-20">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-20">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-[120px]" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16 relative z-10">
                <div className="flex-1 space-y-10 text-center lg:text-left">
                    <div className="inline-flex items-center rounded-full border border-primary/10 bg-white/50 backdrop-blur-md px-4 py-1.5 text-sm font-semibold text-primary shadow-soft animate-fade-in">
                        <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
                        {hero.eyebrow}
                    </div>

                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl text-foreground leading-[1.1] text-balance animate-fade-up">
                        {hero.title.split('&').map((part, i) => (
                            <React.Fragment key={i}>
                                {i > 0 && <span className="text-primary">&</span>}
                                {part}
                            </React.Fragment>
                        ))}
                    </h1>

                    <p className="max-w-[38rem] mx-auto lg:mx-0 leading-relaxed text-muted-foreground sm:text-lg md:text-xl md:leading-9 animate-fade-up [animation-delay:200ms]">
                        {hero.subtitle}
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-5 animate-fade-up [animation-delay:400ms]">
                        <a
                            href="#contact"
                            className="inline-flex h-14 items-center justify-center rounded-2xl bg-primary px-10 text-base font-bold text-primary-foreground shadow-soft hover:shadow-soft-hover transition-all hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
                        >
                            {hero.ctaLabel}
                        </a>
                        <a
                            href="#services"
                            className="inline-flex h-14 items-center justify-center rounded-2xl border-2 border-primary/10 bg-white/50 backdrop-blur-md px-10 text-base font-bold text-foreground shadow-soft hover:shadow-soft-hover transition-all hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10 hover:border-primary/20"
                        >
                            Explore Services
                        </a>
                    </div>
                </div>

                <div className="flex-1 w-full relative group animate-fade-up [animation-delay:300ms]">
                    <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-white p-4 shadow-soft border border-white group-hover:shadow-soft-hover transition-all duration-500">
                        <div className="w-full h-full rounded-[2rem] overflow-hidden bg-muted relative">
                            {/* Mimicking a premium photo feel */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/10" />
                            <div className="flex flex-col h-full items-center justify-center text-primary/40 p-12 text-center">
                                <Bot size={64} strokeWidth={1.5} className="mb-6 opacity-30 group-hover:scale-110 transition-transform duration-700" />
                                <span className="text-xl font-bold uppercase tracking-[0.2em] opacity-50">{config.business.name}</span>
                                <span className="text-sm mt-3 font-medium opacity-40">Modern Dental Excellence</span>
                            </div>

                            {/* Floating Card UI Element */}
                            <div className="absolute bottom-8 left-8 right-8 bg-white/80 backdrop-blur-xl border border-white/50 rounded-2xl p-6 shadow-soft transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                        <Sparkles size={24} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs font-bold text-primary uppercase tracking-wider">Top Rated Clinic</p>
                                        <p className="text-sm font-bold text-foreground">Coimbatore&apos;s choice for smile care</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
