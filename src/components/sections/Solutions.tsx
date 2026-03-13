"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Bus, Columns, ShoppingBag, Store, Signpost, MonitorPlay, ArrowRight, Paintbrush } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

const BillboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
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

const staticSolutions = [
  {
    name: "Billboards",
    slug: "billboards",
    icon: <BillboardIcon className="w-6 h-6" />,
    content: {
      title: "Billboard Advertising in Northeast India",
      description: "Prime locations for maximum visibility. We offer a wide range of outdoor media and billboards in key urban and highway locations, ensuring your brand stands out and captures attention in Northeast India.",
      imageId: "solution-hoarding",
      seoAlt: "Billboard Advertising in Guwahati MG Road"
    }
  },
  {
    name: "Unipoles/Monopoles",
    slug: "unipoles",
    icon: <Columns className="w-6 h-6" />,
    content: {
      title: "Unipoles/Monopoles",
      description: "Large-format outdoor advertising structures with high elevation. Our unipoles and monopoles provide 360-degree visibility along high-traffic expressways and main arterial roads in Northeast India.",
      imageId: "solution-unipole",
      seoAlt: "Unipole Billboard Campaign in Northeast India"
    }
  },
  {
    name: "Bus Q shelter",
    slug: "bus-shelter",
    icon: <BusShelterIcon className="w-6 h-6" />,
    content: {
      title: "Bus Shelter Advertising",
      description: "Engage with commuters daily. Our bus shelter advertising places your brand in high-traffic urban areas, providing repeated exposure as they wait for their daily commute.",
      imageId: "solution-bus-shelter",
      seoAlt: "Bus Shelter Advertising in Guwahati"
    }
  },
  {
    name: "Pole kiosk",
    slug: "pole-kiosk",
    icon: <Signpost className="w-6 h-6" />,
    content: {
      title: "Pole Kiosk Advertising",
      description: "Cost-effective street-level advertising. Pole kiosks are strategically mounted on electricity and street lamp poles, offering high-frequency visibility across city streets.",
      imageId: "solution-pole-kiosk",
      seoAlt: "Pole Kiosk Advertising in Northeast India"
    }
  },
  {
    name: "Bus/Auto Branding",
    slug: "transit",
    icon: <Bus className="w-6 h-6" />,
    content: {
      title: "Transit Advertising Guwahati",
      description: "Advertise on the move. Our transit advertising solutions cover buses and auto-rickshaws to reach a dynamic audience across Guwahati and deeper into local neighborhoods.",
      imageId: "solution-bus",
      seoAlt: "Transit Advertising in Northeast India"
    }
  },
  {
    name: "Mall promotion",
    slug: "mall-promotion",
    icon: <ShoppingBag className="w-6 h-6" />,
    content: {
      title: "Mall complex promotion",
      description: "Target shoppers at the point of purchase. We provide premium advertising spaces within major malls including standees, elevator branding, and floor graphics.",
      imageId: "solution-mall",
      seoAlt: "Mall Advertising in Guwahati"
    }
  },
  {
    name: "LEDs",
    slug: "leds",
    icon: <MonitorPlay className="w-6 h-6" />,
    content: {
      title: "Digital LED Billboards",
      description: "High-impact digital outdoor advertising. Our LED screens deliver dynamic, vibrant, and eye-catching content that can be updated in real-time in high-footfall areas.",
      imageId: "solution-led",
      seoAlt: "Digital LED Screen Advertising in Northeast India"
    }
  },
  {
    name: "Wall Painting",
    slug: "wall-painting",
    icon: <Paintbrush className="w-6 h-6" />,
    content: {
      title: "Wall Painting Advertising",
      description: "Large-scale hand-painted advertisements on strategic building walls. This traditional medium offers permanent visibility and a raw, artistic appeal that resonates deeply in local communities.",
      imageId: "solution-wall-painting",
      seoAlt: "Wall Painting Advertising in Northeast India"
    }
  },
  {
    name: "Retail activation",
    slug: "retail-activation",
    icon: <Store className="w-6 h-6" />,
    content: {
      title: "Retail Activation & In-shop Branding",
      description: "Transform the shopping experience. We handle everything from in-shop branding and point-of-sale displays to comprehensive retail activation campaigns that drive sales.",
      imageId: "solution-retail",
      seoAlt: "Retail Activation in Northeast India"
    }
  }
];

/**
 * @fileOverview Hybrid Solutions section listening to Firestore solutions collection.
 */
export default function Solutions() {
  const firestore = useFirestore();
  const solutionsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'solutions');
  }, [firestore]);
  
  const { data: dbServices } = useCollection(solutionsRef);

  const [activeSolution, setActiveSolution] = useState<any>(null);

  // Map DB services to component format
  const mappedDbServices = dbServices?.map(s => ({
    name: s.title,
    slug: s.id,
    icon: <Store className="w-6 h-6" />, // Default icon for dynamic
    content: {
      title: s.title,
      description: s.description,
      imageUrl: s.iconUrl,
      seoAlt: s.title
    }
  }));

  const solutionsData = (mappedDbServices && mappedDbServices.length > 0) ? mappedDbServices : staticSolutions;

  useEffect(() => {
    if (!activeSolution && solutionsData.length > 0) {
      setActiveSolution(solutionsData[0]);
    }
    if (activeSolution && solutionsData.length > 0 && !solutionsData.find((s: any) => s.slug === activeSolution.slug)) {
      setActiveSolution(solutionsData[0]);
    }
  }, [solutionsData, activeSolution]);

  if (!activeSolution) return null;

  const activeImage = activeSolution.content.imageUrl || PlaceHolderImages.find(img => img.id === activeSolution.content.imageId)?.imageUrl;

  return (
    <section id="solutions" className="py-16 sm:py-24 bg-section-custom">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-primary">
            Outdoor Advertising Deliverables in Northeast India
          </h2>
        </div>
        <Card className="p-4 sm:p-6 md:p-8 bg-card/80 backdrop-blur-sm border-none shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 border-r-0 md:border-r md:pr-4">
              <div className="flex flex-col gap-1 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {solutionsData.map((solution: any) => (
                  <button
                    key={solution.slug}
                    onClick={() => setActiveSolution(solution)}
                    className={cn(
                      "flex items-center gap-4 p-3 text-left rounded-lg transition-colors w-full",
                      activeSolution.slug === solution.slug
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-black hover:bg-gray-100 hover:text-foreground"
                    )}
                  >
                    <div className="text-primary">{solution.icon}</div>
                    <span className="text-sm font-medium">{solution.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-1 md:col-span-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  {activeImage && (
                     <Card className="overflow-hidden rounded-lg shadow-lg">
                      <img
                        src={activeImage}
                        alt={activeSolution.content.seoAlt}
                        className="object-cover w-full h-auto aspect-[4/3]"
                      />
                    </Card>
                  )}
                </div>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold font-headline text-primary">
                      {activeSolution.content.title}
                    </h3>
                    <p className="text-black text-base text-justify leading-relaxed">
                      {activeSolution.content.description}
                    </p>
                  </div>
                  <div>
                    <Button asChild variant="outline" className="group">
                      <Link href={activeSolution.slug.startsWith('http') || activeSolution.slug.length > 20 ? '#' : `/solutions/${activeSolution.slug}`}>
                        Explore More
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
