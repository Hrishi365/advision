"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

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
    // 0-1s: Fade in logo (handled by CSS)
    // 1-2.2s: Hold logo
    // 2.2-3s: Fade out overlay
    const fadeOutTimer = setTimeout(() => {
      setIsVisible(false);
      // Remove from DOM after fade out transition completes (800ms)
      const removeTimer = setTimeout(() => {
        setShouldRender(false);
      }, 800);
      return () => clearTimeout(removeTimer);
    }, 2200);

    return () => clearTimeout(fadeOutTimer);
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      id="splash-overlay"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-800 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="relative w-[280px] h-[80px] md:w-[400px] md:h-[120px] animate-splash-logo">
        <Image
          src="/amcom/LOGO_HORIZONTAL2.png"
          alt="AM Communication"
          fill
          priority
          className="object-contain"
          style={{ filter: "brightness(0) invert(1)" }}
        />
      </div>
    </div>
  );
}
