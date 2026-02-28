"use client";

import React, { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function Gallery() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);

    const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
        if (!isDragging) return;

        const container = event.currentTarget as HTMLDivElement;
        const rect = container.getBoundingClientRect();
        let clientX = 0;

        if ('touches' in event) {
            clientX = event.touches[0].clientX;
        } else {
            clientX = (event as React.MouseEvent).clientX;
        }

        const position = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        setSliderPosition(position);
    };

    return (
        <section id="gallery" className="container mx-auto px-4 py-32 relative overflow-hidden">
            {/* Background decorative element */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />

            <div className="text-center mb-24 animate-fade-up">
                <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-primary/10 text-primary text-xs font-bold mb-6 uppercase tracking-[0.2em] shadow-soft">
                    Clinical Excellence
                </span>
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground text-balance">
                    Stunning <span className="text-primary italic">Transformations</span>
                </h2>
                <p className="mt-8 text-lg md:text-xl text-muted-foreground mx-auto max-w-2xl text-balance leading-relaxed">
                    Witness the precision of our specialised dental treatments through real patient success stories.
                </p>
            </div>

            <div className="max-w-5xl mx-auto animate-fade-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
                <div className="relative p-6 md:p-10 rounded-[4rem] bg-white border border-white shadow-soft">
                    <div
                        className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-[3rem] overflow-hidden cursor-ew-resize select-none touch-pan-y shadow-soft-hover border-4 border-white group/slider"
                        onMouseMove={handleMove}
                        onTouchMove={handleMove}
                        onMouseDown={() => setIsDragging(true)}
                        onMouseUp={() => setIsDragging(false)}
                        onMouseLeave={() => setIsDragging(false)}
                        onTouchStart={() => setIsDragging(true)}
                        onTouchEnd={() => setIsDragging(false)}
                    >
                        {/* After Image Background (Full Width) */}
                        <div className="absolute inset-0 bg-secondary/10 flex items-center justify-center">
                            <div className="absolute top-8 right-8 bg-white/80 backdrop-blur-xl px-5 py-2 rounded-2xl text-sm font-extrabold text-foreground z-10 shadow-soft border border-white/50 tracking-wider uppercase">
                                Result
                            </div>
                            {/* Placeholder for After Image */}
                            <div className="w-full h-full bg-gradient-to-tr from-primary/10 to-secondary/10 flex flex-col items-center justify-center text-primary/40 relative">
                                <span className="text-3xl font-extrabold uppercase tracking-[0.3em] opacity-30">Radiant Smile</span>
                                <div className="absolute bottom-8 right-8 opacity-20 text-[10px] font-bold tracking-widest uppercase">Certified Professional Work</div>
                            </div>
                        </div>

                        {/* Before Image Foreground (Clipped) */}
                        <div
                            className="absolute inset-0 flex items-center justify-center overflow-hidden border-r-4 border-white shadow-[10px_0_30px_rgba(0,0,0,0.1)] transition-all ease-[cubic-bezier(0.16,1,0.3,1)] duration-75"
                            style={{ width: `${sliderPosition}%` }}
                        >
                            <div className="absolute top-8 left-8 bg-white/80 backdrop-blur-xl px-5 py-2 rounded-2xl text-sm font-extrabold text-foreground z-10 shadow-soft border border-white/50 tracking-wider uppercase whitespace-nowrap">
                                Initial State
                            </div>
                            {/* Placeholder for Before Image */}
                            <div className="absolute inset-0 w-[100vw] sm:w-[60rem] h-full flex flex-col items-center justify-center text-muted-foreground/30 bg-accent/40">
                                <span className="text-3xl font-extrabold uppercase tracking-[0.3em] opacity-30">Complex Case</span>
                            </div>
                        </div>

                        {/* Slider Handle */}
                        <div
                            className="absolute top-0 bottom-0 w-1 bg-white/50 z-30 pointer-events-none group-hover/slider:bg-white transition-colors"
                            style={{ left: `calc(${sliderPosition}% - 2px)` }}
                        >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 backdrop-blur-lg text-primary rounded-full flex items-center justify-center shadow-soft-hover border-4 border-white pointer-events-auto transform transition-all hover:scale-110 active:scale-95 group-hover/slider:rotate-12">
                                <MoveHorizontal size={28} strokeWidth={2.5} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 p-8 rounded-[2.5rem] bg-primary/5 border border-primary/5 text-center max-w-2xl mx-auto flex flex-col items-center gap-4 group hover:bg-primary/10 transition-colors">
                    <p className="text-foreground font-bold text-lg leading-relaxed">
                        Comprehensive Orthodontic Correction & Aesthetic Bonding
                    </p>
                    <div className="w-12 h-1 bg-primary/20 rounded-full scale-x-50 group-hover:scale-x-100 transition-transform" />
                    <p className="text-muted-foreground font-medium text-sm">
                        Total treatment timeline: 14 months • Pain-free procedure • Lifetime warranty enabled
                    </p>
                </div>
            </div>
        </section>
    );
}
