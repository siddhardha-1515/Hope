import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Package, TrendingUp, Clock, CheckCircle } from "lucide-react";

const Donor = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-bold">Donor Dashboard</h1>
              <p className="text-xl text-muted-foreground">
                Track your donations and make a difference in people's lives
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 border-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-[hsl(20_95%_65%)] flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">24</div>
                    <div className="text-sm text-muted-foreground">Items Donated</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-[hsl(178_55%_55%)] flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">15</div>
                    <div className="text-sm text-muted-foreground">People Helped</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-[hsl(178_55%_55%)] flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">18</div>
                    <div className="text-sm text-muted-foreground">Completed</div>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-8 border-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">My Donations</h2>
                <Button className="bg-gradient-to-r from-primary to-[hsl(20_95%_65%)] hover:opacity-90">
                  Add New Donation
                </Button>
              </div>

              <div className="space-y-4">
                {[
                  { item: "Canned Food (20 units)", status: "Delivered", date: "Nov 5, 2024" },
                  { item: "Winter Clothing (15 pieces)", status: "In Transit", date: "Nov 4, 2024" },
                  { item: "Bottled Water (50 bottles)", status: "Pending Pickup", date: "Nov 3, 2024" },
                ].map((donation, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Package className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <div className="font-semibold">{donation.item}</div>
                        <div className="text-sm text-muted-foreground">{donation.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{donation.status}</span>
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

export default Donor;
