"use client";

import { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Bus, PaintRoller, Megaphone, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";

// Custom Icons for better visual match
const HoardingsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="18" height="10" x="3" y="3" rx="1" />
    <path d="M7 13v5" />
    <path d="M17 13v5" />
    <path d="M12 13v5" />
    <path d="M5 18h14" />
  </svg>
);

const BusShelterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 18h16" />
    <path d="M5 18v-8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8" />
    <path d="M8 12h8" />
    <path d="M2 18h2" />
    <path d="M20 18h2" />
  </svg>
);

const AutoRickshawIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7" />
    <path d="M3 13h10" />
    <path d="M19 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    <path d="M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    <path d="M15 6v7h3.5a2.5 2.5 0 0 0 2.5-2.5V8a2 2 0 0 0-2-2h-1.5" />
  </svg>
);


const solutionsData = [
  {
    name: "Hoardings",
    icon: <HoardingsIcon />,
    content: {
      title: "Hoardings & Billboards",
      description: "Prime locations for maximum visibility. We offer a wide range of hoardings and billboards in key urban and highway locations, ensuring your brand stands out and captures attention.",
      imageId: "solution-hoarding"
    }
  },
  {
    name: "Bus Shelter",
    icon: <BusShelterIcon />,
    content: {
      title: "Bus Shelter Advertising",
      description: "Engage with commuters daily. Our bus shelter advertising places your brand in high-traffic urban areas, providing repeated exposure to a diverse audience.",
      imageId: "solution-bus-shelter"
    }
  },
  {
    name: "Buses",
    icon: <Bus className="w-8 h-8" />,
    content: {
      title: "Transit Advertising on Buses",
      description: "Advertise on the move. Our transit advertising solutions cover buses to reach a dynamic audience across the city, turning every route into an advertising opportunity.",
      imageId: "solution-bus"
    }
  },
  {
    name: "Wall Painting",
    icon: <PaintRoller className="w-8 h-8" />,
    content: {
      title: "Wall Painting & Murals",
      description: "Make a big, artistic statement. Transform entire walls into vibrant advertisements that become local landmarks, integrating your brand into the urban landscape.",
      imageId: "solution-wall-painting"
    }
  },
  {
    name: "Auto Rickshaw",
    icon: <AutoRickshawIcon />,
    content: {
      title: "Auto Rickshaw Branding",
      description: "Navigate through the city's busiest streets. Auto rickshaw branding offers a mobile and highly visible advertising medium that reaches deep into local neighborhoods.",
      imageId: "solution-auto-rickshaw"
    }
  },
  {
    name: "Other Media",
    icon: <Megaphone className="w-8 h-8" />,
    content: {
      title: "Other Media Solutions",
      description: "AM Communication is a premium advertising company providing any and every type of advertising solution for your business/brand in the most efficient and cost effective manner. Our experts are driven by the philosophy of satisfying our clients up to the highest of standards.",
      imageId: "solution-tram"
    }
  }
];

export default function Solutions() {
  const [activeSolution, setActiveSolution] = useState(solutionsData[0]);
  const activeImage = PlaceHolderImages.find(img => img.id === activeSolution.content.imageId);

  return (
    <section id="solutions" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
            Our Solutions
          </h2>
        </div>
        <Card className="p-4 sm:p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Left side navigation */}
            <div className="col-span-1 border-r-0 md:border-r md:pr-4">
              <div className="flex flex-col gap-1">
                {solutionsData.map((solution) => (
                  <button
                    key={solution.name}
                    onClick={() => setActiveSolution(solution)}
                    className={cn(
                      "flex items-center gap-4 p-3 text-left rounded-lg transition-colors w-full",
                      activeSolution.name === solution.name
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-muted-foreground hover:bg-gray-100 hover:text-foreground"
                    )}
                  >
                    <div className="text-primary">{solution.icon}</div>
                    <span className="text-base font-medium">{solution.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right side content */}
            <div className="col-span-1 md:col-span-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  {activeImage && (
                     <Card className="overflow-hidden rounded-lg shadow-lg">
                      <Image
                        src={activeImage.imageUrl}
                        alt={activeImage.description}
                        width={600}
                        height={400}
                        className="object-cover w-full h-auto"
                        data-ai-hint={activeImage.imageHint}
                      />
                    </Card>
                  )}
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold font-headline text-primary">
                    {activeSolution.content.title}
                  </h3>
                  <p className="text-muted-foreground text-base">
                    {activeSolution.content.description}
                  </p>
                  <button className="flex items-center font-semibold text-primary hover:underline">
                    Read More
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
