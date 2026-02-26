"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isZooming, setIsZooming] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);
  const sequenceStarted = useRef(false);

  const startExitSequence = useCallback(() => {
    if (sequenceStarted.current) return;
    sequenceStarted.current = true;

    // Start zoom animation
    setIsZooming(true);
    
    // Smoothly fade the entire overlay as the zoom happens
    const fadeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 400);

    // Remove from DOM after the cinematic animation completes
    const removeTimer = setTimeout(() => {
      setShouldRender(false);
      if (typeof window !== 'undefined') {
        document.body.style.overflow = 'unset';
      }
    }, 1200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    // Lock scroll and ensure top
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.body.style.overflow = 'hidden';
    }

    // Listen for scroll/swipe events to trigger the exit
    const handleScroll = () => {
      startExitSequence();
    };

    window.addEventListener('wheel', handleScroll, { passive: true });
    window.addEventListener('touchmove', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleScroll);
      window.removeEventListener('touchmove', handleScroll);
      if (typeof window !== 'undefined') {
        document.body.style.overflow = 'unset';
      }
    };
  }, [startExitSequence]);

  if (!shouldRender) return null;

  return (
    <div
      id="splash-overlay"
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-[#C4C4C4] transition-all duration-1000 ease-in-out select-none",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className={cn(
        "relative w-full max-w-4xl aspect-[16/9] px-4 transition-all duration-1000 ease-in flex items-center justify-center",
        isZooming && "animate-splash-zoom"
      )}>
        <div className="relative w-full h-full animate-splash-logo">
          <Image
            src="/image/Final First Page001.png"
            alt="AM Communication Branding"
            fill
            priority
            className="object-contain"
          />
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className={cn(
        "absolute bottom-12 left-1/2 -translate-x-1/2 text-[#006837]/60 flex flex-col items-center gap-2 transition-opacity duration-500",
        isZooming ? "opacity-0" : "opacity-100"
      )}>
        <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase animate-pulse">Scroll Down</span>
        <ChevronDown className="w-5 h-5 md:w-6 md:h-6 animate-bounce" />
      </div>

      {/* Bottom Right Tagline */}
      <div className={cn(
        "absolute bottom-8 right-8 text-[#006837]/70 text-right transition-opacity duration-500 hidden sm:block",
        isZooming ? "opacity-0" : "opacity-100"
      )}>
        <p className="italic text-xs md:text-sm font-medium tracking-wider">
          "Infinite Possibilities Within......Explore Outdoor With Us"
        </p>
      </div>
    </div>
  );
}
