import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-donation.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `linear-gradient(135deg, hsl(30 20% 98%) 0%, hsl(178 25% 95%) 100%)`,
        }}
      />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-sm">
              Making a Difference Together
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Connect Help
              <br />
              <span className="bg-gradient-to-r from-primary to-[hsl(20_95%_65%)] bg-clip-text text-transparent">
                Where It's Needed
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              A platform that bridges donors and recipients during emergencies. 
              Donate essentials like food and clothing, or request help when you need it most.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-[hsl(20_95%_65%)] hover:opacity-90 transition-opacity text-lg px-8"
              >
                Start Donating
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-lg px-8 transition-all"
              >
                Request Help
              </Button>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Items Donated</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">5K+</div>
                <div className="text-sm text-muted-foreground">People Helped</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">200+</div>
                <div className="text-sm text-muted-foreground">Active Drives</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
            <img
              src={heroImage}
              alt="Volunteers organizing donation boxes with essential supplies"
              className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              style={{ boxShadow: "0 20px 60px hsla(0 0% 0% / 0.15)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
