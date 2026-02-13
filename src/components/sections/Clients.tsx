import Image from "next/image";

const clientLogos: { name: string, src: string }[] = [
    // Logos will be added here as provided.
];

export default function Clients() {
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
          {clientLogos.map((client) => (
            <div key={client.name} className="flex justify-center items-center h-20">
              <div className="relative w-full h-full">
                <Image
                  src={client.src}
                  alt={client.name}
                  fill
                  sizes="150px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
