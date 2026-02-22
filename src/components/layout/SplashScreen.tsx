
"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isZooming, setIsZooming] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Force scroll to top and lock scroll during animation to prevent jumping
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
    
    // Total duration target: ~2 seconds
    
    // 1.2s: Start "Coming forward" zoom animation
    const zoomTimer = setTimeout(() => {
      setIsZooming(true);
    }, 1200);

    // 1.8s: Start total overlay fade out
    const fadeOutTimer = setTimeout(() => {
      setIsVisible(false);
      // Remove from DOM after transition completes
      const removeTimer = setTimeout(() => {
        setShouldRender(false);
        // Restore scrolling once animation is completely finished
        document.body.style.overflow = 'unset';
      }, 600);
      return () => clearTimeout(removeTimer);
    }, 1800);

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(fadeOutTimer);
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      id="splash-overlay"
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-[#006837] transition-opacity duration-700",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className={cn(
        "text-center px-4 transition-all duration-700 ease-in",
        isZooming && "animate-splash-zoom"
      )}>
        <h1 className="text-white text-5xl md:text-8xl font-black tracking-tighter uppercase font-headline animate-splash-logo mb-6">
          AM Communication
        </h1>
        <div className={cn(
          "flex items-center justify-center gap-4 md:gap-8 text-white/80 text-sm md:text-xl font-medium tracking-[0.2em] uppercase transition-opacity duration-300",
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
