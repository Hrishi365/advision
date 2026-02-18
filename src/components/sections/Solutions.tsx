
"use client";

import { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Bus, PaintRoller, Monitor, ShoppingBag, Store, Columns, MapPin, Signpost, MonitorPlay } from "lucide-react";
import { Card } from "@/components/ui/card";

// Custom Icons for better visual match
const HoardingsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="18" height="10" x="3" y="3" rx="1" />
    <path d="M7 13v5" />
    <path d="M17 13v5" />
    <path d="M12 13v5" />
    <path d="M5 18h14" />
  </svg>
);

const BusShelterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 18h16" />
    <path d="M5 18v-8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8" />
    <path d="M8 12h8" />
    <path d="M2 18h2" />
    <path d="M20 18h2" />
  </svg>
);

const solutionsData = [
  {
    name: "Billboards",
    icon: <HoardingsIcon className="w-6 h-6" />,
    content: {
      title: "Billboards",
      description: "Prime locations for maximum visibility. We offer a wide range of hoardings and billboards in key urban and highway locations, ensuring your brand stands out and captures attention.",
      imageId: "solution-hoarding"
    }
  },
  {
    name: "Unipoles/Monopoles",
    icon: <Columns className="w-6 h-6" />,
    content: {
      title: "Unipoles/Monopoles",
      description: "Large-format outdoor advertising structures with high elevation. Our unipoles and monopoles provide 360-degree visibility and are strategically placed along high-traffic expressways and main arterial roads.",
      imageId: "solution-unipole"
    }
  },
  {
    name: "Bus Q shelter",
    icon: <BusShelterIcon className="w-6 h-6" />,
    content: {
      title: "Bus Q shelter",
      description: "Engage with commuters daily. Our bus shelter advertising places your brand in high-traffic urban areas, providing repeated exposure to a diverse audience as they wait for their daily commute.",
      imageId: "solution-bus-shelter"
    }
  },
  {
    name: "Pole kiosk",
    icon: <Signpost className="w-6 h-6" />,
    content: {
      title: "Pole kiosk",
      description: "Cost-effective street-level advertising. Pole kiosks are strategically mounted on electricity and street lamp poles, offering high-frequency visibility for your brand across city streets.",
      imageId: "solution-pole-kiosk"
    }
  },
  {
    name: "Bus/Auto Branding",
    icon: <Bus className="w-6 h-6" />,
    content: {
      title: "Bus/Auto Branding",
      description: "Advertise on the move. Our transit advertising solutions cover buses and auto-rickshaws to reach a dynamic audience across the city, turning every route into an advertising opportunity deep into local neighborhoods.",
      imageId: "solution-bus"
    }
  },
  {
    name: "Mall complex promotion",
    icon: <ShoppingBag className="w-6 h-6" />,
    content: {
      title: "Mall complex promotion",
      description: "Target shoppers at the point of purchase. We provide premium advertising spaces within major malls and commercial complexes, including standees, elevator branding, and floor graphics.",
      imageId: "solution-mall"
    }
  },
  {
    name: "LEDs",
    icon: <MonitorPlay className="w-6 h-6" />,
    content: {
      title: "LEDs",
      description: "High-impact digital outdoor advertising. Our LED screens deliver dynamic, vibrant, and eye-catching content that can be updated in real-time, ensuring maximum engagement in high-footfall areas.",
      imageId: "solution-led"
    }
  },
  {
    name: "Wall painting",
    icon: <PaintRoller className="w-6 h-6" />,
    content: {
      title: "Wall painting",
      description: "Make a big, artistic statement. Transform entire walls into vibrant advertisements that become local landmarks, integrating your brand into the urban landscape with a handcrafted touch.",
      imageId: "solution-wall-painting"
    }
  },
  {
    name: "Retail Activation",
    icon: <Store className="w-6 h-6" />,
    content: {
      title: "Retail Activation",
      description: "Drive brand awareness and sales through direct consumer engagement. We organize on-ground activities, product demonstrations, and interactive displays at retail outlets to create memorable brand experiences.",
      imageId: "solution-retail"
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
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-primary">
            Our Solutions
          </h2>
        </div>
        <Card className="p-4 sm:p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Left side navigation */}
            <div className="col-span-1 border-r-0 md:border-r md:pr-4">
              <div className="flex flex-col gap-1 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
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
                    <span className="text-sm font-medium">{solution.name}</span>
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
                  <p className="text-muted-foreground text-base text-justify">
                    {activeSolution.content.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
