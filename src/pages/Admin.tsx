import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Users, Package, TrendingUp, Activity, AlertCircle } from "lucide-react";

const Admin = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-[hsl(178_45%_45%)] flex items-center justify-center">
                  <Shield className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-5xl font-bold">Admin Dashboard</h1>
              <p className="text-xl text-muted-foreground">
                Oversee platform operations and manage donation drives
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 border-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Users className="w-8 h-8 text-primary" />
                    <Activity className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">1,248</div>
                    <div className="text-sm text-muted-foreground">Total Users</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Package className="w-8 h-8 text-secondary" />
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">10,524</div>
                    <div className="text-sm text-muted-foreground">Items Donated</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <TrendingUp className="w-8 h-8 text-accent" />
                    <Activity className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">218</div>
                    <div className="text-sm text-muted-foreground">Active Drives</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <AlertCircle className="w-8 h-8 text-primary" />
                    <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 font-semibold">12</span>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">45</div>
                    <div className="text-sm text-muted-foreground">Pending Reviews</div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="p-8 border-2">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Active Donation Drives</h2>
                  <Button className="bg-gradient-to-r from-primary to-[hsl(20_95%_65%)] hover:opacity-90">
                    Create New
                  </Button>
                </div>
                <div className="space-y-4">
                  {[
                    { name: "Flood Relief - Kerala", items: 245, status: "Active" },
                    { name: "Winter Clothing Drive", items: 189, status: "Active" },
                    { name: "Food Security Initiative", items: 312, status: "Active" },
                  ].map((drive, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-semibold">{drive.name}</div>
                        <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
                          {drive.status}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {drive.items} items donated
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-8 border-2">
                <h2 className="text-2xl font-bold mb-6">Recent Activities</h2>
                <div className="space-y-4">
                  {[
                    { action: "New donor registration", time: "5 min ago" },
                    { action: "Donation drive completed", time: "1 hour ago" },
                    { action: "Emergency request received", time: "2 hours ago" },
                    { action: "Delivery confirmed", time: "3 hours ago" },
                    { action: "New logistics coordinator added", time: "5 hours ago" },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border"
                    >
                      <div className="text-sm">{activity.action}</div>
                      <div className="text-xs text-muted-foreground">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="p-8 border-2">
              <h2 className="text-2xl font-bold mb-6">Platform Transparency</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 rounded-lg bg-muted/30">
                  <div className="text-4xl font-bold text-primary mb-2">98.5%</div>
                  <div className="text-sm text-muted-foreground">Successful Deliveries</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-muted/30">
                  <div className="text-4xl font-bold text-secondary mb-2">4.8/5</div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </div>
                <div className="text-center p-6 rounded-lg bg-muted/30">
                  <div className="text-4xl font-bold text-accent mb-2">2.5 days</div>
                  <div className="text-sm text-muted-foreground">Avg Delivery Time</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Admin;
