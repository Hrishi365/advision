import Image from "next/image";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function About() {
  const aboutImage = PlaceHolderImages.find(
    (img) => img.id === "about-us-image"
  );

  return (
    <section id="about" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/amcom/BACK1.JPG.jpeg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
              OOH Media Agency in Northeast India: Your Vision, Amplified
            </h2>
            <p className="text-lg text-muted-foreground text-justify">
              With over 15 years of experience in the out-of-home advertising industry, AM Communication has established itself as a leader in creating high-impact amongst its clients, vendors, suppliers, and Govts. We provide professional <strong>Outdoor Advertising in Northeast India</strong> using the latest technology to give your brand the best edge in the marketplace.
            </p>
            <p className="text-lg text-muted-foreground text-justify">
              Our mission is to deliver measurable results and exceptional service, ensuring your message reaches the right people at the right time. We are a trusted <strong>OOH media agency in Northeast India</strong>, building lasting partnerships based on trust and transparency.
            </p>
          </div>
          <div>
            {aboutImage && (
              <Card className="overflow-hidden rounded-lg shadow-2xl border-none">
                <Image
                  src={aboutImage.imageUrl}
                  alt="Outdoor Advertising Experts in Northeast India - AM Communication Team"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
