"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isZooming, setIsZooming] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);
  const [isRevealed, setIsRevealed] = useState(false);
  const touchStartRef = useRef<number | null>(null);

  const handleReveal = useCallback(() => {
    if (isRevealed) return;
    setIsRevealed(true);
    
    // Start "Coming forward" zoom animation
    setIsZooming(true);

    // Total duration for reveal sequence
    const fadeOutTimer = setTimeout(() => {
      setIsVisible(false);
      // Remove from DOM after transition completes
      const removeTimer = setTimeout(() => {
        setShouldRender(false);
        // Restore scrolling once animation is completely finished
        document.body.style.overflow = 'unset';
      }, 600);
      return () => clearTimeout(removeTimer);
    }, 800);

    return () => clearTimeout(fadeOutTimer);
  }, [isRevealed]);

  useEffect(() => {
    // Force scroll to top and lock scroll during animation
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) {
        handleReveal();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartRef.current !== null) {
        const deltaY = touchStartRef.current - e.touches[0].clientY;
        if (deltaY > 20) { // Small threshold for swipe
          handleReveal();
        }
      }
    };

    const overlay = document.getElementById("splash-overlay");
    if (overlay) {
      overlay.addEventListener("wheel", handleWheel, { passive: true });
      overlay.addEventListener("touchstart", handleTouchStart, { passive: true });
      overlay.addEventListener("touchmove", handleTouchMove, { passive: true });
    }

    return () => {
      if (overlay) {
        overlay.removeEventListener("wheel", handleWheel);
        overlay.removeEventListener("touchstart", handleTouchStart);
        overlay.removeEventListener("touchmove", handleTouchMove);
      }
      document.body.style.overflow = 'unset';
    };
  }, [handleReveal]);

  if (!shouldRender) return null;

  return (
    <div
      id="splash-overlay"
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-[#006837] transition-opacity duration-700 select-none",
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

      {/* Scroll Down Indicator */}
      <div className={cn(
        "absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 transition-all duration-500",
        isZooming ? "opacity-0 translate-y-10" : "animate-bounce"
      )}>
        <span className="text-xs font-semibold tracking-[0.3em] uppercase">Scroll Down</span>
        <ChevronDown className="h-6 w-6" />
      </div>
    </div>
  );
}
