import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const clientLogoIds = [
  "client-logo-tanishq",
  "client-logo-ultratech",
  "client-logo-pnb",
  "client-logo-cbi",
  "client-logo-annapurna",
  "client-logo-nesfb",
  "client-logo-lic",
  "client-logo-sin-denim",
  "client-logo-levis",
  "client-logo-sbi",
  "client-logo-mp-jewellers",
  "client-logo-mankind",
  "client-logo-rgu",
  "client-logo-hyundai",
  "client-logo-resonance",
  "client-logo-ustm",
  "client-logo-lg",
  "client-logo-globaldesi",
  "client-logo-aakash",
  "client-logo-honda",
  "client-logo-videocon",
  "client-logo-pw",
  "client-logo-dth",
  "client-logo-oriplast",
  "client-logo-astral",
  "client-logo-prince",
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
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8 items-center">
          {clientLogos.map((logo) => (
            logo && (
              <div key={logo.id} className="flex justify-center items-center">
                <div className="relative w-[150px] h-[75px]">
                  <Image
                    src={logo.imageUrl}
                    alt={logo.description || 'Client Logo'}
                    fill
                    className="object-contain"
                    data-ai-hint={logo.imageHint}
                  />
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
