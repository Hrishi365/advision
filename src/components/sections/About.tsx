import Image from "next/image";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function About() {
  const aboutImage = PlaceHolderImages.find(
    (img) => img.id === "about-us-image"
  );

  return (
    <section id="about" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
              Your Vision, Amplified Outdoors
            </h2>
            <p className="text-lg text-muted-foreground">
              With over 15 years of experience in the out-of-home advertising industry, AM Communication has established itself as a leader in creating high-impact, memorable campaigns. We are dedicated to connecting brands with their audiences through strategic placements and innovative solutions.
            </p>
            <p className="text-lg text-muted-foreground">
              Our mission is to deliver measurable results and exceptional service, ensuring your message reaches the right people at the right time. We believe in building lasting partnerships based on trust, transparency, and a shared passion for growth.
            </p>
          </div>
          <div>
            {aboutImage && (
              <Card className="overflow-hidden rounded-lg shadow-lg">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
