import Image from "next/image";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const mediaSites = [
  { id: "media-site-1" },
  { id: "media-site-2" },
  { id: "media-site-3" },
  { id: "media-site-4" },
  { id: "media-site-5" },
  { id: "media-site-6" },
];

export default function Media() {
  const mediaImages = mediaSites.map(site => {
    const found = PlaceHolderImages.find(img => img.id === site.id);
    return {
      id: site.id,
      imageUrl: found?.imageUrl || "https://picsum.photos/seed/media/600/400",
      description: found?.description || "Advertising site",
      imageHint: found?.imageHint || "outdoor advertising"
    };
  });

  return (
    <section id="media" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
            Our Media Inventory
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore a selection of our premium advertising sites across major cities of northeast india.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaImages.map((media) => (
            <Card key={media.id} className="overflow-hidden group border-none shadow-lg">
              <div className="aspect-video overflow-hidden relative bg-muted rounded-lg">
                <Image
                  src={media.imageUrl}
                  alt={media.description}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  data-ai-hint={media.imageHint}
                />
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-xl font-medium text-muted-foreground animate-pulse">
            ...and many more prime locations across all north east states!
          </p>
        </div>
      </div>
    </section>
  );
}
