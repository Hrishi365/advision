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
    // 0-1.2s: Fade in and scale text (handled by CSS)
    // 1.2-2.5s: Hold text
    // 2.5-3.3s: Fade out overlay
    const fadeOutTimer = setTimeout(() => {
      setIsVisible(false);
      // Remove from DOM after fade out transition completes (800ms)
      const removeTimer = setTimeout(() => {
        setShouldRender(false);
      }, 800);
      return () => clearTimeout(removeTimer);
    }, 2500);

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
      <div className="text-center animate-splash-logo px-4">
        <h1 className="text-white text-4xl md:text-7xl font-extrabold tracking-tighter uppercase font-headline">
          AM Communication
        </h1>
        <div className="h-1 w-24 bg-white/30 mx-auto mt-4 rounded-full" />
      </div>
    </div>
  );
}
