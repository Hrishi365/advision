"use client";

import { useEffect, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isZooming, setIsZooming] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  const startExitSequence = useCallback(() => {
    // Start zoom animation
    setIsZooming(true);
    
    // Smoothly fade the entire overlay as the zoom happens
    const fadeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 400);

    // Remove from DOM after the cinematic animation completes (1.2s duration in CSS)
    const removeTimer = setTimeout(() => {
      setShouldRender(false);
      document.body.style.overflow = 'unset';
    }, 1200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    // Lock scroll and ensure top
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    // Timer to start the exit sequence (after sub-words have appeared)
    // Words finish appearing at 1.6s (start) + 0.8s (duration) = 2.4s
    const timer = setTimeout(() => {
      startExitSequence();
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'unset';
    };
  }, [startExitSequence]);

  if (!shouldRender) return null;

  return (
    <div
      id="splash-overlay"
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-[#006837] transition-all duration-1000 ease-in-out select-none",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className={cn(
        "text-center px-4 transition-all duration-1000 ease-in",
        isZooming && "animate-splash-zoom"
      )}>
        <h1 className="text-white text-5xl md:text-8xl font-black tracking-tighter uppercase font-headline animate-splash-logo mb-6">
          AM Communication
        </h1>
        <div className={cn(
          "flex items-center justify-center gap-4 md:gap-8 text-white/80 text-sm md:text-xl font-medium tracking-[0.2em] uppercase transition-opacity duration-500",
          isZooming && "opacity-0"
        )}>
          <span className="animate-splash-word-1">Advertising</span>
          <span className="h-1.5 w-1.5 rounded-full bg-white/30 animate-splash-word-2" />
          <span className="animate-splash-word-2">Event</span>
          <span className="h-1.5 w-1.5 rounded-full bg-white/30 animate-splash-word-3" />
          <span className="animate-splash-word-3">Marketing</span>
        </div>
      </div>
    </div>
  );
}
