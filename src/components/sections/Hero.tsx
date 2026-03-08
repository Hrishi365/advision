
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
  const heroImages = ["hero-billboard", "hero-billboard-2", "hero-billboard-3"]
    .map((id) => PlaceHolderImages.find((img) => img.id === id))
    .filter((img): img is NonNullable<typeof img> => img !== undefined);

  // Specific alt texts for SEO
  const seoAlts = [
    "Billboard Campaign in Northeast India",
    "Outdoor Advertising in Northeast India",
    "Hoarding Advertising in Guwahati"
  ];

  return (
    <section id="home" className="w-full relative">
      <Carousel
        className="w-full"
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: true,
          }),
        ]}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent className="h-[70vh]">
          {heroImages.map((image, index) => (
            <CarouselItem key={index} className="h-full">
              <div className="relative w-full h-full">
                <Image
                  src={image.imageUrl}
                  alt={seoAlts[index] || "Billboard Advertising in Northeast India"}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white bg-black/20 hover:bg-black/50 border-none ml-12" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white bg-black/20 hover:bg-black/50 border-none mr-12" />
      </Carousel>
      <div className="absolute inset-0 bg-white/30 flex items-center justify-center pointer-events-none">
        <div className="text-center text-black space-y-4 px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-headline opacity-0 animate-fade-in-down text-black">
            Outdoor Advertising Solutions in Northeast India
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-0 animate-fade-in-up text-black">
            Reach Millions, One Media. Turning Vision into Your Landmark. A pioneer in Northeast India Outdoor Advertising.
          </p>
        </div>
      </div>
    </section>
  );
}
