"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useState, useEffect, useRef } from 'react';
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

const staticStates = [
  { id: "coverage-assam", name: "Assam", seoAlt: "Outdoor Advertising in Assam Coverage" },
  { id: "coverage-arunachal", name: "Arunachal Pradesh", seoAlt: "Billboard Advertising in Arunachal Pradesh" },
  { id: "coverage-manipur", name: "Manipur", seoAlt: "Hoarding Advertising in Manipur" },
  { id: "coverage-meghalaya", name: "Meghalaya", seoAlt: "OOH Media in Meghalaya" },
  { id: "coverage-mizoram", name: "Mizoram", seoAlt: "Outdoor Advertising in Mizoram" },
  { id: "coverage-nagaland", name: "Nagaland", seoAlt: "Billboard Advertising in Nagaland" },
  { id: "coverage-tripura", name: "Tripura", seoAlt: "Hoarding Advertising in Tripura" },
  { id: "coverage-sikkim", name: "Sikkim", seoAlt: "Outdoor Advertising Sikkim" },
];

/**
 * @fileOverview Hybrid Coverage section listening to coverage_regions.
 */
export default function Coverage() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const firestore = useFirestore();
  const coverageRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'coverage_regions');
  }, [firestore]);
  
  const { data: dbCoverage } = useCollection(coverageRef);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const staticImages = staticStates.map(state => {
    const found = PlaceHolderImages.find(img => img.id === state.id);
    return {
      id: state.id,
      name: state.name,
      seoAlt: state.seoAlt,
      imageUrl: found?.imageUrl || "https://picsum.photos/seed/coverage/600/400",
      cities: found?.cities || []
    };
  });

  const displayCoverage = (dbCoverage && dbCoverage.length > 0)
    ? dbCoverage.map(area => ({
        id: area.id,
        name: area.regionName,
        seoAlt: `${area.regionName} Outdoor Coverage`,
        imageUrl: PlaceHolderImages.find(img => img.id.toLowerCase().includes(area.regionName.toLowerCase()))?.imageUrl || "https://picsum.photos/seed/coverage/600/400",
        cities: area.cityNames
      }))
    : staticImages;

  return (
    <section id="coverage" ref={sectionRef} className="py-20 sm:py-24 bg-section-alternate">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn("text-center mb-12 transition-opacity duration-700", isVisible ? "opacity-100" : "opacity-0")}>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-primary">
            Outdoor Advertising Coverage in Northeast India
          </h2>
          <p className="mt-4 text-lg text-black max-w-2xl mx-auto">
            We have a strong presence across all Northeast states, offering unique advertising opportunities for your brand.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {displayCoverage.map((state: any, index: number) => (
            state.imageUrl && (
              <div
                key={state.id}
                className={cn(
                  "relative group rounded-2xl overflow-hidden shadow-lg h-[280px] transform transition-all duration-300 ease-out hover:shadow-2xl hover:-translate-y-1.5",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <img
                  src={state.imageUrl}
                  alt={state.seoAlt}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:bg-black/70 transition-colors duration-300" />
                
                <div className="absolute bottom-0 left-0 p-4 transition-opacity duration-300 group-hover:opacity-0">
                  <h3 className="font-bold text-white text-3xl">{state.name}</h3>
                </div>

                {state.cities && state.cities.length > 0 && (
                  <div className="absolute inset-0 p-4 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60">
                    <h4 className="text-xl font-bold text-white mb-2 underline">Cities We Cover</h4>
                    <ScrollArea className="h-[180px] w-full">
                      <ul className="text-white/90 text-center space-y-1 p-2">
                        {state.cities.map((city: string) => (
                          <li key={city} className="text-base">{city}</li>
                        ))}
                      </ul>
                    </ScrollArea>
                  </div>
                )}
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
