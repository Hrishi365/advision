import Image from "next/image";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const mediaSites = [
  { id: "media-site-1", seoAlt: "Billboard Advertising in Guwahati prime location" },
  { id: "media-site-2", seoAlt: "Transit Advertising on public bus in Assam" },
  { id: "media-site-3", seoAlt: "Billboard media in commercial area Northeast India" },
  { id: "media-site-4", seoAlt: "Digital LED Billboard advertising in Assam" },
  { id: "media-site-5", seoAlt: "Outdoor Advertising media in Guwahati suburb" },
  { id: "media-site-6", seoAlt: "Street-level outdoor billboard in Assam" },
];

export default function Media() {
  const mediaImages = mediaSites.map(site => {
    const found = PlaceHolderImages.find(img => img.id === site.id);
    return {
      id: site.id,
      imageUrl: found?.imageUrl || "https://picsum.photos/seed/media/600/400",
      description: found?.description || "Advertising media",
      seoAlt: site.seoAlt
    };
  });

  return (
    <section id="media" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/amcom/BACK1.JPG.jpeg"
          alt="Background"
          fill
          className="object-cover"
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-white/90 backdrop-blur-[1px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
            Our Media Inventory in Northeast India
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore a selection of our premium <strong>outdoor advertising</strong> media across major cities of Northeast India.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaImages.map((media) => (
            <Card key={media.id} className="overflow-hidden group border-none shadow-lg">
              <div className="aspect-video overflow-hidden relative bg-muted rounded-lg">
                <Image
                  src={media.imageUrl}
                  alt={media.seoAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-xl font-medium text-muted-foreground animate-pulse">
            ...and many more media locations across all north east states!
          </p>
        </div>
      </div>
    </section>
  );
}
