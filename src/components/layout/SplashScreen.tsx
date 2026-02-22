"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isZooming, setIsZooming] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Check if splash has been shown in this session
    const hasSeenSplash = sessionStorage.getItem("amcom-splash-seen");

    if (hasSeenSplash) {
      setShouldRender(false);
      setIsVisible(false);
      return;
    }

    // Set the flag so it doesn't show again this session
    sessionStorage.setItem("amcom-splash-seen", "true");

    // Animation timing:
    // 0-0.8s: AM COMMUNICATION fades in
    // 0.8-1.3s: ADVERTISING fades in
    // 1.2-1.7s: EVENT fades in
    // 1.6-2.1s: MARKETING fades in
    
    // 2.2s: Start "Coming forward" zoom animation
    const zoomTimer = setTimeout(() => {
      setIsZooming(true);
    }, 2200);

    // 3.0s: Start total overlay fade out
    const fadeOutTimer = setTimeout(() => {
      setIsVisible(false);
      // Remove from DOM after transition completes
      const removeTimer = setTimeout(() => {
        setShouldRender(false);
      }, 1000);
      return () => clearTimeout(removeTimer);
    }, 3200);

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(fadeOutTimer);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      id="splash-overlay"
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-[#006837] transition-opacity duration-1000",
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
