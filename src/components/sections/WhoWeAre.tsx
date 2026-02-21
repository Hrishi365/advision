import Image from "next/image";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/amcom/BACK1.JPG.jpeg"
          alt="Background"
          fill
          className="object-cover"
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-white/95 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
            Who We Are
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground text-justify">
            AM Communication, have established presence 15 years ago
            having dedicated team of experienced professionals, who has
            extensive experience in the field of advertising, marketing,
            outdoor, promotions, exhibitions, & retail, their advanced,
            intellectual and imaginative approach help clients to turn every
            dream into reality while working within the estimated budgetary
            constraints and stipulated time frame as well as in-house
            fabrication units offers a comprehensive solution, in order to
            make every BTL activity or an Outdoor Advertising an
            outstanding success
          </p>
        </div>
      </div>
    </section>
  );
}
