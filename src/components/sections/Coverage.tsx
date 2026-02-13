import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const northEastStates = [
  { id: "coverage-assam", name: "Assam" },
  { id: "coverage-arunachal", name: "Arunachal Pradesh" },
  { id: "coverage-manipur", name: "Manipur" },
  { id: "coverage-meghalaya", name: "Meghalaya" },
  { id: "coverage-mizoram", name: "Mizoram" },
  { id: "coverage-nagaland", name: "Nagaland" },
  { id: "coverage-tripura", name: "Tripura" },
];

export default function Coverage() {
  const stateImages = northEastStates.map(state => ({
    ...state,
    ...PlaceHolderImages.find(img => img.id === state.id)
  }));

  return (
    <section id="coverage" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
            Our Coverage in North East India
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We have a strong presence across the beautiful seven sister states of North East India, offering unique advertising opportunities.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
          {stateImages.map((state) => (
            state.imageUrl && (
              <Card key={state.id} className="overflow-hidden group transition-shadow hover:shadow-lg">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src={state.imageUrl}
                    alt={state.description || state.name}
                    width={400}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    data-ai-hint={state.imageHint}
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-center text-lg">{state.name}</h3>
                </CardContent>
              </Card>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
