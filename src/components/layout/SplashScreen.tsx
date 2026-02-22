"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Check if splash has been shown in this session
    const hasSeenSplash = sessionStorage.getItem("amcom-splash-seen");

    if (!hasSeenSplash) {
      setShouldRender(true);
      setIsVisible(true);
      
      // Set the flag so it doesn't show again this session
      sessionStorage.setItem("amcom-splash-seen", "true");

      // Total duration for animations (fade in + hold + fade out)
      const timer = setTimeout(() => {
        setIsVisible(false);
        // Remove from DOM after fade out animation completes
        setTimeout(() => {
          setShouldRender(false);
        }, 800);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-800 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      } animate-splash-overlay`}
    >
      <div className="relative w-[280px] h-[80px] md:w-[400px] md:h-[120px] animate-splash-logo">
        <Image
          src="/amcom/LOGO_HORIZONTAL2.png"
          alt="AM Communication"
          fill
          priority
          className="object-contain invert brightness-0"
          style={{ filter: "brightness(0) invert(1)" }}
        />
      </div>
    </div>
  );
}