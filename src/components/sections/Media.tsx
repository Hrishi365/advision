"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

const staticMediaSites = [
  { id: "media-site-1", seoAlt: "Billboard Advertising in Guwahati prime location" },
  { id: "media-site-2", seoAlt: "Transit Advertising on public bus in Assam" },
  { id: "media-site-3", seoAlt: "Billboard media in commercial area Northeast India" },
  { id: "media-site-4", seoAlt: "Digital LED Billboard advertising in Assam" },
  { id: "media-site-5", seoAlt: "Outdoor Advertising media in Guwahati suburb" },
  { id: "media-site-6", seoAlt: "Street-level outdoor billboard in Assam" },
];

/**
 * @fileOverview Hybrid Media section listening to 'inventory' collection.
 */
export default function Media() {
  const firestore = useFirestore();
  const mediaColRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'inventory');
  }, [firestore]);
  
  const { data: dbMediaItems } = useCollection(mediaColRef);

  const staticMediaImages = staticMediaSites.map(site => {
    const found = PlaceHolderImages.find(img => img.id === site.id);
    return {
      id: site.id,
      imageUrl: found?.imageUrl || "https://picsum.photos/seed/media/600/400",
      description: found?.description || "Advertising media",
      locationName: found?.description || "Location",
      seoAlt: site.seoAlt
    };
  });

  const displayMedia = (dbMediaItems && dbMediaItems.length > 0) 
    ? dbMediaItems.map(item => ({
        id: item.id,
        imageUrl: item.imageUrl,
        description: item.description,
        locationName: item.locationName,
        seoAlt: item.locationName
      }))
    : staticMediaImages;

  return (
    <section id="media" className="py-16 sm:py-24 bg-section-custom">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-primary">
            Our Media Inventory in Northeast India
          </h2>
          <p className="mt-4 text-lg text-black max-w-2xl mx-auto">
            Explore a selection of our premium <strong>outdoor advertising media</strong> across major cities of Northeast India.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayMedia.map((media) => (
            <Card key={media.id} className="overflow-hidden group border-none shadow-lg rounded-xl">
              <div className="aspect-video overflow-hidden relative bg-muted">
                <img
                  src={media.imageUrl}
                  alt={media.seoAlt}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium truncate">{media.locationName}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-xl font-medium text-black animate-pulse">
            ...and many more media locations across all Northeast states!
          </p>
        </div>
      </div>
    </section>
  );
}
