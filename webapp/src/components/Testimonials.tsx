"use client";

import React, { useEffect, useRef } from "react";
import config from "../../clinic-config.json";
import { Star, ShieldCheck, HeartHandshake, Quote } from "lucide-react";

export function Testimonials() {
    const { testimonials } = config;
    const widgetsLoaded = useRef(false);

    const getIcon = (index: number) => {
        switch (index % 3) {
            case 0: return <Star size={32} aria-hidden="true" />;
            case 1: return <ShieldCheck size={32} aria-hidden="true" />;
            case 2: return <HeartHandshake size={32} aria-hidden="true" />;
            default: return <Star size={32} aria-hidden="true" />;
        }
    };

    useEffect(() => {
        if (widgetsLoaded.current) return;
        widgetsLoaded.current = true;

        const widgets = config.widgets as Record<string, string>;

        const loadWidget = (provider: string, elementId: string) => {
            const widgetId = widgets[provider];
            if (!widgetId || widgetId.startsWith('YOUR_')) return;

            const container = document.getElementById(elementId);
            if (!container) return;

            const script = document.createElement('script');
            script.src = 'https://static.elfsight.com/platform/platform.js';
            script.async = true;
            script.onload = () => {
                const win = window as Window & { Elfsight?: { app: { init: (config: { el: HTMLElement | null, platformId: string }) => void } } };
                if (win.Elfsight) {
                    win.Elfsight.app.init({
                        el: container,
                        platformId: widgetId,
                    });
                }
            };
            document.body.appendChild(script);
        };

        loadWidget('googleReviews', 'google-reviews-widget');
        loadWidget('practo', 'practo-widget');
        loadWidget('lybrate', 'lybrate-widget');
    }, []);

    return (
        <section id="testimonials" className="container mx-auto px-4 py-32 relative">
            <div className="text-center mb-24 animate-fade-up">
                <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-primary/10 text-primary text-xs font-bold mb-6 uppercase tracking-[0.2em] shadow-soft">
                    Community Reviews
                </span>
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground text-balance">
                    Trusted by <span className="text-primary italic">Families</span>
                </h2>
                <p className="mt-8 text-lg md:text-xl text-muted-foreground mx-auto max-w-2xl text-balance leading-relaxed">
                    Hear from our patients why RR Dental is the preferred choice for pediatric and superspeciality dental care.
                </p>
            </div>

            {/* Highlights Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto mb-32">
                {testimonials.highlights.map((highlight, index) => (
                    <div
                        key={index}
                        className="group relative rounded-[3rem] border border-white bg-white/40 backdrop-blur-xl p-12 shadow-soft hover:shadow-soft-hover transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center overflow-hidden focus-within:ring-4 focus-within:ring-primary/20 focus-within:outline-none"
                        style={{
                            animation: `fade-up 600ms ease-out ${index * 100}ms both`
                        }}
                        tabIndex={0}
                    >
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform duration-500 shadow-sm">
                            {getIcon(index)}
                        </div>
                        <h3 className="text-4xl font-extrabold text-foreground mb-4 tracking-tight">{highlight.metric}</h3>
                        <p className="text-muted-foreground font-medium leading-relaxed">
                            {highlight.description}
                        </p>

                        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                    </div>
                ))}
            </div>

            {/* Review Widget Placeholders */}
            <div className="max-w-6xl mx-auto relative rounded-[4rem] bg-white border border-white p-12 md:p-24 overflow-hidden animate-fade-up shadow-soft" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
                <div className="absolute top-0 right-0 -m-12 text-primary/5">
                    <Quote size={300} aria-hidden="true" />
                </div>

                <div className="relative z-10">
                    <div className="text-center mb-16">
                        <h3 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Verified Patient Experiences</h3>
                        <p className="text-muted-foreground mt-4 font-medium text-lg">Direct feedback from Google, Practo, and Lybrate.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {['googleReviews', 'practo', 'lybrate'].map((provider) => (
                            <div key={provider} id={`${provider.toLowerCase()}-widget`} className="min-h-[250px] rounded-[2.5rem] border border-primary/5 bg-primary/5 backdrop-blur-sm flex flex-col items-center justify-center p-10 shadow-sm hover:shadow-soft hover:bg-white transition-all duration-500 group">
                                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                                    <Quote size={20} className="text-primary/40" />
                                </div>
                                <p className="text-foreground font-extrabold uppercase tracking-[0.15em] text-sm mb-3">
                                    {provider === 'googleReviews' ? 'Google' : provider.charAt(0).toUpperCase() + provider.slice(1)}
                                </p>
                                <p className="text-muted-foreground text-xs font-bold widget-status uppercase tracking-widest opacity-60">Initializing...</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
