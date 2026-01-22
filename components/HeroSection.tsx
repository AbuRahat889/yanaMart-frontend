"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero1.png";
import hero2 from "@/assets/hero2.png";
import hero3 from "@/assets/hero3.png";
import { StaticImageData } from "next/image";

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  bgColor: string;
  bgImage: StaticImageData;
}

const HERO_SLIDES: Slide[] = [
  {
    id: 1,
    title: "Summer Collection 2024",
    subtitle: "Discover amazing deals on trending products",
    cta: "Shop Now",
    ctaLink: "/products",
    bgColor: "from-blue-500 to-blue-600",
    bgImage: hero1,
  },
  {
    id: 2,
    title: "Limited Time Offer",
    subtitle: "Up to 50% off on selected items",
    cta: "Explore Deals",
    ctaLink: "/products?sort=discount",
    bgColor: "from-purple-500 to-purple-600",
    bgImage: hero2,
  },
  {
    id: 3,
    title: "New Arrivals",
    subtitle: "Fresh products added daily to our store",
    cta: "View New",
    ctaLink: "/products?sort=newest",
    bgColor: "from-orange-500 to-red-600",
    bgImage: hero3,
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoPlay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
    setAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setAutoPlay(false);
  };

  return (
    <div className="relative w-full h-44 md:h-150 overflow-hidden rounded-lg">
      {/* Slides */}
      <div className="relative w-full h-full">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              style={{ backgroundImage: `url(${slide.bgImage.src})` }}
              className={`w-full h-full bg-contain md:bg-cover bg-no-repeat bg-center object-fill flex flex-col items-center justify-center text-center text-white px-4`}
            >
              {/* <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
                {slide.subtitle}
              </p>
              <Link href={slide.ctaLink}>
                <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  {slide.cta}
                </button>
              </Link> */}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#dd9933]/30 hover:bg-white/50 transition-colors rounded-full p-2 text-white z-10"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#dd9933]/30 hover:bg-white/50 transition-colors rounded-full p-2 text-white z-10"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentSlide
                ? "w-8 bg-white"
                : "w-3 bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>

      {/* Auto-play indicator */}
      <div className="absolute top-4 right-4 bg-black/40 text-white px-3 py-1 rounded-full text-sm z-10">
        {currentSlide + 1} / {HERO_SLIDES.length}
      </div>
    </div>
  );
}
