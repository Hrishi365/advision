
"use client";

import * as React from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export default function Hero() {
  const heroIds = ["hero-1", "hero-2", "hero-3", "hero-4", "hero-5", "hero-6", "hero-7", "hero-8", "hero-9"];
  
  const heroImages = heroIds
    .map((id) => PlaceHolderImages.find((img) => img.id === id))
    .filter((img): img is NonNullable<typeof img> => img !== undefined);

  return (
    <section id="home" className="w-full relative overflow-hidden">
      <Carousel
        className="w-full"
        plugins={[
          Autoplay({
            delay: 6000,
            stopOnInteraction: false,
          }),
        ]}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent className="h-[75vh] md:h-[85vh]">
          {heroImages.map((image, index) => (
            <CarouselItem key={index} className="h-full">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={image.imageUrl}
                  alt={image.description || "Billboard Advertising in Northeast India"}
                  fill
                  className="object-cover animate-ken-burns"
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-white bg-black/30 hover:bg-primary/80 border-none hidden md:flex" />
        <CarouselNext className="absolute right-6 top-1/2 -translate-y-1/2 z-10 text-white bg-black/30 hover:bg-primary/80 border-none hidden md:flex" />
      </Carousel>
      
      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
        <div className="text-center space-y-6 px-4 max-w-screen-xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter font-headline opacity-0 animate-fade-in-down text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] leading-[1.1]">
            Outdoor Advertising Solutions <br className="hidden md:block" /> in Northeast India
          </h1>
          <div className="h-1.5 w-32 bg-accent mx-auto opacity-0 animate-fade-in-up shadow-lg" style={{ animationDelay: '0.5s' }} />
          <p className="text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto opacity-0 animate-fade-in-up text-white font-medium tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] leading-relaxed">
            Reach Millions, One Media. Turning Vision into Your Landmark. <br className="hidden md:block" /> A pioneer in Northeast India Outdoor Advertising.
          </p>
        </div>
      </div>
    </section>
  );
}
