"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { HERO_SLIDES } from "@/data/mockData";

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-4 pt-5">
      <div
        className={`relative rounded-3xl overflow-hidden bg-gradient-to-r ${current.bgGradient} text-white shadow-xl transition-all duration-500`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-6 py-10 sm:px-12 sm:py-14">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold tracking-wide uppercase text-emerald-100">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{current.badge}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight">
              {current.title}
            </h1>

            <p className="text-sm sm:text-base text-emerald-50/90 max-w-xl leading-relaxed">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={current.ctaHref}
                className="px-6 py-3.5 rounded-xl bg-[#E65100] hover:bg-[#F57C00] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <span>{current.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={current.secondaryHref}
                className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-semibold text-sm sm:text-base transition-colors"
              >
                {current.secondaryText}
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-5 flex justify-center z-10">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/25 bg-white">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#E65100] text-white text-xs font-extrabold shadow-md">
                {current.promoTag}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Slide trước"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 text-white items-center justify-center transition-colors z-20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Slide tiếp theo"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 text-white items-center justify-center transition-colors z-20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Chuyển đến banner ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? "w-7 bg-white" : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
