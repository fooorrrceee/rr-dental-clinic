import React from "react";
import config from "../../clinic-config.json";
import { PhoneCall } from "lucide-react";

export function Navbar() {
  const { business } = config;

  return (
    <header className="fixed top-6 left-0 right-0 z-[100] w-full px-4 animate-fade-in">
      <div className="container mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-white/20 bg-white/70 backdrop-blur-2xl shadow-soft px-6 sm:px-10 h-20 flex items-center justify-between transition-all duration-300 hover:shadow-soft-hover hover:bg-white/80">
          <div className="flex flex-col group cursor-pointer">
            <span className="font-extrabold text-xl tracking-tight text-foreground flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm shadow-soft group-hover:scale-110 transition-transform">RR</span>
              {business.name.split(' ')[0]} <span className="text-primary">{business.name.split(' ').slice(1).join(' ')}</span>
            </span>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground hidden sm:inline-block opacity-70">
              {business.tagline}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-10">
            {['Services', 'Team', 'FAQ', 'Gallery'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-bold text-foreground/80 hover:text-primary transition-all relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${business.contact.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center rounded-2xl text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 bg-primary text-primary-foreground shadow-soft hover:bg-primary/90 h-12 px-6 hover:-translate-y-0.5 active:scale-95"
            >
              <PhoneCall className="mr-2 h-4 w-4" />
              <span className="hidden lg:inline-block">Book Appointment</span>
              <span className="lg:hidden">Book Now</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
