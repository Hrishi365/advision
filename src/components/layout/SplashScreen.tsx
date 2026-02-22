"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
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
    // 3.0s: Start total overlay fade out
    const fadeOutTimer = setTimeout(() => {
      setIsVisible(false);
      // Remove from DOM after fade out transition completes (800ms)
      const removeTimer = setTimeout(() => {
        setShouldRender(false);
      }, 800);
      return () => clearTimeout(removeTimer);
    }, 3000);

    return () => clearTimeout(fadeOutTimer);
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      id="splash-overlay"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#006837] transition-opacity duration-800 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="text-center px-4">
        <h1 className="text-white text-5xl md:text-8xl font-black tracking-tighter uppercase font-headline animate-splash-logo mb-6">
          AM Communication
        </h1>
        <div className="flex items-center justify-center gap-4 md:gap-8 text-white/80 text-sm md:text-xl font-medium tracking-[0.2em] uppercase">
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
