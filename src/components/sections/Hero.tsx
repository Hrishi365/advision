"use client";

import * as React from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export default function Hero() {
  const firestore = useFirestore();
  const heroCollectionRef = useMemoFirebase(() => collection(firestore, 'heroContent'), [firestore]);
  const { data: dbHeroItems, isLoading } = useCollection(heroCollectionRef);

  // Fallback static data
  const staticHeroIds = ["hero-1", "hero-2", "hero-3", "hero-4", "hero-5", "hero-6", "hero-7", "hero-8", "hero-9"];
  const staticHeroImages = staticHeroIds
    .map((id) => PlaceHolderImages.find((img) => img.id === id))
    .filter((img): img is NonNullable<typeof img> => img !== undefined)
    .map(img => ({
      imageUrl: img.imageUrl,
      headline: "Outdoor Advertising Solutions \n in Northeast India",
      subheadline: "Reach Millions, One Media. Turning Vision into Your Landmark. \n A pioneer in Northeast India Outdoor Advertising.",
      description: img.description
    }));

  // Hybrid items: prefer DB, fallback to static if DB is empty and loading is finished
  const displayItems = (dbHeroItems && dbHeroItems.length > 0) ? dbHeroItems : staticHeroImages;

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
          {displayItems.map((item, index) => (
            <CarouselItem key={index} className="h-full">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={item.description || "Billboard Advertising in Northeast India"}
                  fill
                  className="object-cover animate-ken-burns"
                  priority={index === 0}
                />
                
                {/* Individual slide content overlay for maximum flexibility */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                  <div className="text-center space-y-6 px-4 max-w-screen-xl">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter font-headline opacity-0 animate-fade-in-down text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] whitespace-pre-line leading-[1.1]">
                      {item.headline || "Outdoor Advertising Solutions \n in Northeast India"}
                    </h1>
                    <div className="h-1.5 w-32 bg-accent mx-auto opacity-0 animate-fade-in-up shadow-lg" style={{ animationDelay: '0.5s' }} />
                    <p className="text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto opacity-0 animate-fade-in-up text-white font-medium tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] whitespace-pre-line leading-relaxed">
                      {item.subheadline || "Reach Millions, One Media. Turning Vision into Your Landmark. \n A pioneer in Northeast India Outdoor Advertising."}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-white bg-black/30 hover:bg-primary/80 border-none hidden md:flex" />
        <CarouselNext className="absolute right-6 top-1/2 -translate-y-1/2 z-10 text-white bg-black/30 hover:bg-primary/80 border-none hidden md:flex" />
      </Carousel>
    </section>
  );
}
