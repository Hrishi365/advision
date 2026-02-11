import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const clientLogoIds = [
  "client-logo-1",
  "client-logo-2",
  "client-logo-3",
  "client-logo-4",
  "client-logo-5",
  "client-logo-6",
  "client-logo-7",
  "client-logo-8",
];

export default function Clients() {
  const clientLogos = clientLogoIds.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  return (
    <section id="clients" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
            Our Esteemed Clients
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We are proud to have partnered with leading brands across various industries.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center">
          {clientLogos.map((logo) => (
            logo && (
              <div key={logo.id} className="flex justify-center">
                <Image
                  src={logo.imageUrl}
                  alt={logo.description || 'Client Logo'}
                  width={150}
                  height={75}
                  className="object-contain"
                  data-ai-hint={logo.imageHint}
                />
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
