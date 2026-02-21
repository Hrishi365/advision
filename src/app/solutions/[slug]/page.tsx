import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowLeft, ChevronRight } from "lucide-react";

interface SolutionPageProps {
  params: Promise<{ slug: string }>;
}

const detailedSolutions: Record<string, any> = {
  "billboards": {
    title: "Billboard Advertising",
    description: "Our billboards are strategically located at the most high-traffic points across Northeast India, including major intersections, highways, and commercial hubs like MG Road and GS Road in Guwahati. We provide both traditional and premium backlit options to ensure your brand shines day and night.",
    features: [
      "Prime Urban Locations",
      "Highway Visibility",
      "High Footfall Areas",
      "Custom Fabrication",
      "Long-term and Short-term campaigns"
    ],
    imageId: "solution-hoarding",
    gallery: ["media-site-1", "media-site-3", "media-site-5"]
  },
  "unipoles": {
    title: "Unipoles & Monopoles",
    description: "Unipoles provide an elevated perspective, towering above the cityscape to offer unobstructed views of your advertisement. They are ideal for long-range visibility and making a bold architectural statement in the advertising space.",
    features: [
      "360-Degree Visibility",
      "High Elevation",
      "Interstate Highway Presence",
      "Sturdy Engineering",
      "Modern Aesthetics"
    ],
    imageId: "solution-unipole",
    gallery: ["media-site-3", "media-site-1", "media-site-6"]
  },
  "bus-shelter": {
    title: "Bus Shelter Advertising",
    description: "Engage with people during their daily routine. Our bus shelters are located in key residential and commercial neighborhoods, providing eye-level visibility to commuters, pedestrians, and motorists alike.",
    features: [
      "Hyper-local Targeting",
      "Eye-level Engagement",
      "Pedestrian Reach",
      "Repetitive Exposure",
      "Illuminated Displays"
    ],
    imageId: "solution-bus-shelter",
    gallery: ["media-site-2", "media-site-6", "media-site-5"]
  },
  "pole-kiosk": {
    title: "Pole Kiosk Advertising",
    description: "Pole kiosks offer a rhythmic presence along city streets. By utilizing existing infrastructure, we place your brand in direct sight of traffic flow, creating a cumulative impact through repetition.",
    features: [
      "Cost-Effective Visibility",
      "Sequential Brand Storytelling",
      "City Center Coverage",
      "High Frequency",
      "Low Maintenance"
    ],
    imageId: "solution-pole-kiosk",
    gallery: ["media-site-6", "media-site-5", "media-site-1"]
  },
  "transit": {
    title: "Transit Advertising",
    description: "Take your brand to every corner of the city. From bus wraps to auto-rickshaw branding, our transit media moves with the people, penetrating deep into residential areas where traditional hoardings might not reach.",
    features: [
      "Mobile Billboards",
      "Mass Audience Reach",
      "Deep Geographic Penetration",
      "Dynamic Visibility",
      "Vibrant Full-wraps"
    ],
    imageId: "solution-bus",
    gallery: ["media-site-2", "media-site-1", "media-site-4"]
  },
  "mall-promotion": {
    title: "Mall Promotion",
    description: "Reach customers at the crucial moment of purchase. Our mall promotions include everything from atrium standees to elevator branding, ensuring your message is heard in a high-intent environment.",
    features: [
      "Premium Audience Targeting",
      "Point-of-Purchase Proximity",
      "Extended Dwell Time",
      "High-end Visuals",
      "Interactive Opportunities"
    ],
    imageId: "solution-mall",
    gallery: ["media-site-4", "media-site-1", "media-site-3"]
  },
  "leds": {
    title: "Digital LED Billboards",
    description: "The future of OOH is digital. Our LED screens allow for dynamic content, real-time updates, and high-impact motion graphics that capture the modern eye far more effectively than static media.",
    features: [
      "Dynamic Content Support",
      "Real-time Updates",
      "High Brightness & Contrast",
      "Time-slot Flexibility",
      "Modern Brand Image"
    ],
    imageId: "solution-led",
    gallery: ["media-site-4", "media-site-1", "media-site-3"]
  },
  "wall-painting": {
    title: "Wall Painting Advertising",
    description: "Wall painting offers a long-lasting and cost-effective advertising medium that integrates seamlessly into the local landscape. Ideal for rural and semi-urban branding campaigns.",
    features: [
      "Permanent Visibility",
      "Local Area Impact",
      "Custom Artwork",
      "Weather Resistant",
      "Cost Efficient"
    ],
    imageId: "solution-wall-painting",
    gallery: ["media-site-1", "media-site-6", "media-site-5"]
  },
  "retail-activation": {
    title: "Retail Activation",
    description: "Bridge the gap between your brand and the consumer at the retail level. We specialize in in-shop branding, product launches, and experiential marketing inside retail hubs.",
    features: [
      "Direct Customer Engagement",
      "In-shop Branding",
      "Experiential Marketing",
      "POS Material Design",
      "Brand Awareness"
    ],
    imageId: "solution-retail",
    gallery: ["media-site-4", "media-site-6", "media-site-1"]
  }
};

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = detailedSolutions[slug];

  if (!solution) {
    return {
      title: "Deliverable Not Found | AM Communication",
    };
  }

  return {
    title: `${solution.title} in Northeast India | AM Communication`,
    description: solution.description,
  };
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = detailedSolutions[slug];

  if (!solution) {
    notFound();
  }

  const mainImage = PlaceHolderImages.find(img => img.id === solution.imageId);
  const galleryImages = solution.gallery.map((id: string) => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  return (
    <div className="flex flex-col min-h-screen">
      <TopBar />
      <Header />
      
      <main className="flex-1 bg-background">
        {/* Breadcrumbs */}
        <nav className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm text-muted-foreground gap-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/#solutions" className="hover:text-primary transition-colors">Deliverables</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{solution.title}</span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="py-12 bg-section-custom">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Button asChild variant="ghost" className="mb-4">
                  <Link href="/#solutions">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Deliverables
                  </Link>
                </Button>
                <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                  {solution.title}
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {solution.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {solution.features.map((feature: string) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-accent" />
                      <span className="text-base font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-8">
                  <Button size="lg" asChild>
                    <Link href="/#contact">Get a Quote</Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                {mainImage && (
                  <Image
                    src={mainImage.imageUrl}
                    alt={solution.title}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 sm:py-24 bg-section-alternate">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-headline text-primary mb-4">Gallery & Inventory</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our premium inventory and successful campaigns across major cities in Northeast India.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryImages.map((image: any, index: number) => (
                <Card key={index} className="overflow-hidden group cursor-pointer border-none shadow-lg">
                  <div className="aspect-video relative">
                    <Image
                      src={image.imageUrl}
                      alt={`${solution.title} Example ${index + 1}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
