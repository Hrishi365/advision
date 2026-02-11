import {
  Presentation,
  BusFront,
  Building2,
  ClipboardList,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: <Presentation className="w-10 h-10 text-primary" />,
    title: "Hoardings & Billboards",
    description:
      "Prime locations for maximum visibility. We offer a wide range of hoardings and billboards in key urban and highway locations.",
  },
  {
    icon: <BusFront className="w-10 h-10 text-primary" />,
    title: "Transit Advertising",
    description:
      "Advertise on the move. Our transit advertising solutions cover buses, trains, and other public transport to reach a dynamic audience.",
  },
  {
    icon: <Building2 className="w-10 h-10 text-primary" />,
    title: "Outdoor Branding",
    description:
      "Make a statement with building wraps, kiosks, and other innovative outdoor branding opportunities that create lasting impressions.",
  },
  {
    icon: <ClipboardList className="w-10 h-10 text-primary" />,
    title: "Campaign Planning & Execution",
    description:
      "From strategy to execution, we provide end-to-end campaign management to ensure your advertising goals are met effectively.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-accent">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer a comprehensive suite of outdoor advertising services tailored to your brand's unique needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                  {service.icon}
                </div>
                <CardTitle className="pt-4 font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
