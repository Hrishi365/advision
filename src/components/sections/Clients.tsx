import Image from "next/image";

const clientLogos = [
    { name: 'AGI', src: '/cleaned_logos/AGI.png' },
    { name: 'APDCL', src: '/cleaned_logos/APDCL.png' },
    { name: 'ASTC', src: '/cleaned_logos/ASTC.png' },
    { name: 'BSNL', src: '/cleaned_logos/BSNL.png' },
    { name: 'Bodoland University', src: '/cleaned_logos/Bodoland University.png' },
    { name: 'Downtown University', src: '/cleaned_logos/Downtown University.png' },
    { name: 'Emami', src: '/cleaned_logos/Emami.png' },
    { name: 'Finolex', src: '/cleaned_logos/Finolex.png' },
    { name: 'Greenlam', src: '/cleaned_logos/Greenlam.png' },
    { name: 'Greenply', src: '/cleaned_logos/Greenply.png' },
    { name: 'Havells', src: '/cleaned_logos/Havells.png' },
    { name: 'IOCL', src: '/cleaned_logos/IOCL.png' },
    { name: 'Indian Oil', src: '/cleaned_logos/Indian Oil.png' },
    { name: 'Kaziranga University', src: '/cleaned_logos/Kaziranga University.png' },
    { name: 'LIC', src: '/cleaned_logos/LIC.png' },
    { name: 'NHM', src: '/cleaned_logos/NHM.png' },
    { name: 'NIPER', src: '/cleaned_logos/NIPER.png' },
    { name: 'Oil India', src: '/cleaned_logos/Oil India.png' },
    { name: 'Reserve Bank of India', src: '/cleaned_logos/Reserve Bank of India.png' },
    { name: 'SBI', src: '/cleaned_logos/SBI.png' },
    { name: 'SBI Life', src: '/cleaned_logos/SBI Life.png' },
    { name: 'Sarma Lakshmi', src: '/cleaned_logos/Sarma Lakshmi.png' },
    { name: 'Shemford', src: '/cleaned_logos/Shemford.png' },
    { name: 'Star Cement', src: '/cleaned_logos/Star Cement.png' },
    { name: 'Topcem', src: '/cleaned_logos/Topcem.png' },
    { name: 'USTM', src: '/cleaned_logos/USTM.png' }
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
