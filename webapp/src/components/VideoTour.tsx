"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";

export function VideoTour() {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <section id="tour" className="container mx-auto px-4 py-32 relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-20 animate-fade-up">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-primary/10 text-primary text-xs font-bold mb-6 uppercase tracking-[0.2em] shadow-soft">
                        Experience Our Space
                    </span>
                    <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground text-balance">
                        Step Into <span className="text-primary italic">Excellence</span>
                    </h2>
                    <p className="mt-8 text-lg md:text-xl text-muted-foreground mx-auto max-w-2xl text-balance leading-relaxed">
                        Take a cinematic high-definition tour of our clinical environment, designed for ultimate patient comfort and safety.
                    </p>
                </div>

                <div
                    className="relative p-6 md:p-10 rounded-[4rem] bg-white border border-white shadow-soft-hover overflow-hidden animate-fade-up"
                    style={{ animationDelay: '200ms', animationFillMode: 'both' }}
                >
                    <div className="relative w-full aspect-video rounded-[3rem] overflow-hidden shadow-soft-hover bg-slate-100 group">
                        {!isPlaying ? (
                            <>
                                {/* Thumbnail Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    {/* Faux Image Background */}
                                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-all duration-1000"></div>

                                    {/* Glassmorphism dimming for premium feel */}
                                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] group-hover:backdrop-blur-none transition-all duration-700"></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>

                                    {/* Play Button */}
                                    <button
                                        onClick={() => setIsPlaying(true)}
                                        className="relative z-10 w-28 h-28 rounded-full bg-white/90 text-primary flex items-center justify-center backdrop-blur-xl shadow-2xl hover:scale-110 hover:bg-white transition-all duration-500 focus-visible:outline-none focus-visible:ring-8 focus-visible:ring-white/30 group/btn active:scale-95"
                                        aria-label="Play virtual tour video"
                                    >
                                        <Play size={44} className="ml-2 group-hover/btn:scale-110 transition-transform" fill="currentColor" />

                                        {/* Premium Sonar Effect */}
                                        <span className="absolute inset-0 rounded-full border-4 border-white/50 animate-ping opacity-30 [animation-duration:3s]"></span>
                                    </button>

                                    {/* Duration badge */}
                                    <div className="absolute bottom-10 right-10 px-5 py-2.5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white text-sm font-extrabold shadow-lg z-10 uppercase tracking-widest">
                                        HD • 02:45
                                    </div>

                                    <div className="absolute bottom-10 left-10 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <div className="px-5 py-2.5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white text-[10px] font-extrabold uppercase tracking-[0.2em]">Cinematic VR</div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center text-white/50 p-12 text-center animate-fade-in">
                                <div className="w-24 h-24 rounded-full border-4 border-primary/20 flex items-center justify-center mb-8">
                                    <Play size={40} className="text-primary/40" />
                                </div>
                                <h3 className="text-2xl font-extrabold text-white mb-4 tracking-tight">HD Streaming in Progress</h3>
                                <p className="max-w-md font-medium text-lg mb-10 opacity-70 leading-relaxed">
                                    Our virtual tour video is currently being optimized for your connection.
                                </p>
                                <button
                                    onClick={() => setIsPlaying(false)}
                                    className="px-10 py-4 bg-white/10 border border-white/20 rounded-2xl hover:bg-white/20 transition-all font-bold text-white uppercase tracking-widest text-xs active:scale-95"
                                >
                                    Exit Theater Mode
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
