import React from 'react';
import Image from 'next/image';
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function WhoWeAre() {
  const teamImage = PlaceHolderImages.find(img => img.id === 'team-work-image');

  return (
    <section id="who-we-are" className="py-16 sm:py-24 bg-section-custom">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <Card className="overflow-hidden rounded-2xl shadow-xl border-none">
              <div className="relative aspect-[4/3] md:aspect-square lg:aspect-[4/3]">
                {teamImage && (
                  <Image
                    src={teamImage.imageUrl}
                    alt="AM Communication Team and Infrastructure"
                    fill
                    className="object-cover"
                    data-ai-hint="team work"
                  />
                )}
              </div>
            </Card>
          </div>
          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-primary text-center md:text-left">
              Who We Are
            </h2>
            <p className="text-lg text-black text-justify">
              AM Communication established its presence 15 years ago with a dedicated team of experienced professionals. Our team has extensive experience in the fields of advertising, marketing, outdoor media, promotions, exhibitions, and retail. 
            </p>
            <p className="text-lg text-black text-justify">
              Our imaginative approach helps clients turn every vision into reality while working within budgetary constraints and stipulated time frames. With our in-house fabrication units, we offer comprehensive solutions to make every OOH campaign an outstanding success.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
