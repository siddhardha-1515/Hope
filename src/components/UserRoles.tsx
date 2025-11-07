import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Gift, HandHeart, Truck } from "lucide-react";
import { Link } from "react-router-dom";

const roles = [
  {
    icon: Gift,
    title: "Donor",
    description: "List items for donation, track your contributions, and participate in emergency relief drives.",
    features: [
      "List donation items",
      "Track donation status",
      "Join emergency drives",
      "View impact reports",
    ],
    link: "/donor",
    gradient: "from-primary to-[hsl(20_95%_65%)]",
  },
  {
    icon: HandHeart,
    title: "Recipient",
    description: "Request necessary items during emergencies, track deliveries, and provide feedback.",
    features: [
      "Request essential items",
      "Track delivery status",
      "Provide feedback",
      "Emergency assistance",
    ],
    link: "/recipient",
    gradient: "from-secondary to-[hsl(178_55%_55%)]",
  },
  {
    icon: Shield,
    title: "Admin",
    description: "Oversee platform operations, manage donation drives, and ensure transparency.",
    features: [
      "Manage donation drives",
      "Monitor operations",
      "Generate reports",
      "Ensure transparency",
    ],
    link: "/admin",
    gradient: "from-accent to-[hsl(178_45%_45%)]",
  },
  {
    icon: Truck,
    title: "Logistics Coordinator",
    description: "Organize transportation, manage inventory, and ensure timely delivery of donations.",
    features: [
      "Coordinate transport",
      "Manage inventory",
      "Schedule deliveries",
      "Track logistics",
    ],
    link: "/logistics",
    gradient: "from-primary to-secondary",
  },
];

const UserRoles = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Choose Your Role</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you want to give, receive, or facilitate help - there's a place for you
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {roles.map((role, index) => (
            <Card
              key={index}
              className="p-8 border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="space-y-6">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <role.icon className="w-8 h-8 text-white" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-3">{role.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {role.description}
                  </p>
                </div>

                <ul className="space-y-2 mb-6">
                  {role.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to={role.link}>
                  <Button
                    className={`w-full bg-gradient-to-r ${role.gradient} hover:opacity-90 transition-opacity`}
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserRoles;
