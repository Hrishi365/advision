import Image from "next/image";

const clientLogos = [
  { name: 'Honda', src: '/cleaned_logos/459-4593272_honda-logo-hd-png-download.png' },
  { name: 'Aakash', src: '/cleaned_logos/akash.png' },
  { name: 'Astral', src: '/cleaned_logos/ASTRAL.NS_BIG-a2c289e9.png' },
  { name: 'Central Bank of India', src: '/cleaned_logos/cb.png' },
  { name: 'Dainik Tribune', src: '/cleaned_logos/dt.png' },
  { name: 'Hyundai', src: '/cleaned_logos/hyundai.png' },
  { name: "Levi's", src: '/cleaned_logos/levi.png' },
  { name: 'LG', src: '/cleaned_logos/lg.jpg' },
  { name: 'LIC', src: '/cleaned_logos/lic.jpg' },
  { name: 'Mankind Pharma', src: '/cleaned_logos/Mankind_Serving_Life.png' },
  { name: 'MP Birla Cement', src: '/cleaned_logos/mp.png' },
  { name: 'Ori-Plast', src: '/cleaned_logos/oriplast.png' },
  { name: 'Punjab National Bank', src: '/cleaned_logos/pnb.png' },
  { name: 'Royal Global University', src: '/cleaned_logos/rbu.jpg' },
  { name: 'Resonance', src: '/cleaned_logos/resonance.jpg' },
  { name: 'State Bank of India', src: '/cleaned_logos/sbi.png' },
  { name: 'Tanishq', src: '/cleaned_logos/Tanishq_Logo.svg.png' },
  { name: 'Unilever', src: '/cleaned_logos/ul.png' },
  { name: 'USTM', src: '/cleaned_logos/USTM_logo.png' },
  { name: 'Videocon', src: '/cleaned_logos/Videocon_logo.jpg' },
];

export default function Clients() {
  return (
    <section id="clients" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/amcom/BACK1.JPG.jpeg"
          alt="Background"
          fill
          className="object-cover"
        />
        {/* Overlay for readability - keeping it very light to let logos shine */}
        <div className="absolute inset-0 bg-white/95 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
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
            <div key={client.src} className="flex justify-center items-center h-20">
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
        <div className="mt-16 text-center">
          <p className="text-xl font-medium text-muted-foreground animate-pulse">
            ...and many more clients across diverse industries!
          </p>
        </div>
      </div>
    </section>
  );
}
