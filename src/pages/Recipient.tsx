import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { HandHeart, AlertCircle, Clock, CheckCircle } from "lucide-react";

const Recipient = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-bold">Recipient Portal</h1>
              <p className="text-xl text-muted-foreground">
                Request essential items and track your deliveries
              </p>
            </div>

            <Card className="p-6 border-2 bg-secondary/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-[hsl(178_55%_55%)] flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Emergency Assistance Available</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    If you need immediate help during a natural disaster or emergency, click below to access emergency relief drives.
                  </p>
                  <Button className="bg-gradient-to-r from-secondary to-[hsl(178_55%_55%)] hover:opacity-90">
                    Access Emergency Relief
                  </Button>
                </div>
              </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 border-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-[hsl(20_95%_65%)] flex items-center justify-center">
                    <HandHeart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">8</div>
                    <div className="text-sm text-muted-foreground">Active Requests</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-[hsl(178_55%_55%)] flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">5</div>
                    <div className="text-sm text-muted-foreground">In Transit</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-[hsl(178_55%_55%)] flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">12</div>
                    <div className="text-sm text-muted-foreground">Received</div>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-8 border-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">My Requests</h2>
                <Button className="bg-gradient-to-r from-primary to-[hsl(20_95%_65%)] hover:opacity-90">
                  New Request
                </Button>
              </div>

              <div className="space-y-4">
                {[
                  { item: "Non-perishable Food Items", status: "Matched with Donor", date: "Nov 5, 2024" },
                  { item: "Blankets and Warm Clothing", status: "In Transit", date: "Nov 4, 2024" },
                  { item: "Clean Water Supply", status: "Pending Match", date: "Nov 3, 2024" },
                ].map((request, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <HandHeart className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <div className="font-semibold">{request.item}</div>
                        <div className="text-sm text-muted-foreground">{request.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{request.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Recipient;
