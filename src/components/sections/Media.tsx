import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const mediaLocations = [
  { id: "media-site-1", location: "Mumbai, Maharashtra" },
  { id: "media-site-2", location: "Delhi, NCR" },
  { id: "media-site-3", location: "Bengaluru, Karnataka" },
  { id: "media-site-4", location: "Chennai, Tamil Nadu" },
  { id: "media-site-5", location: "Kolkata, West Bengal" },
  { id: "media-site-6", location: "Hyderabad, Telangana" },
];

export default function Media() {
  const mediaImages = mediaLocations.map(loc => {
    const found = PlaceHolderImages.find(img => img.id === loc.id);
    return {
      ...loc,
      imageUrl: found?.imageUrl || "https://picsum.photos/seed/media/600/400",
      description: found?.description || loc.location,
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
            Explore a selection of our premium advertising sites across major cities.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaImages.map((media) => (
            <Card key={media.id} className="overflow-hidden group">
              <div className="aspect-video overflow-hidden relative bg-muted">
                <Image
                  src={media.imageUrl}
                  alt={media.description}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  data-ai-hint={media.imageHint}
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold font-headline text-accent">{media.location}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}