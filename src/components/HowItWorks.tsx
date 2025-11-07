import { Package, Users, Truck, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Package,
    title: "List Your Donation",
    description: "Donors can list items like food, clothing, and essentials they want to donate.",
    color: "from-primary to-[hsl(20_95%_65%)]",
  },
  {
    icon: Users,
    title: "Connect with Recipients",
    description: "Recipients in need request specific items through our platform during emergencies.",
    color: "from-secondary to-[hsl(178_55%_55%)]",
  },
  {
    icon: Truck,
    title: "Coordinate Delivery",
    description: "Logistics coordinators organize transportation and ensure timely delivery.",
    color: "from-accent to-[hsl(178_55%_55%)]",
  },
  {
    icon: Heart,
    title: "Track & Feedback",
    description: "Monitor your donations, track deliveries, and receive feedback on the impact made.",
    color: "from-primary to-secondary",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A simple, transparent process that connects generosity with those in need
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="p-8 border-2 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
