import { MSButton } from "./ui/ms-button";
import { Phone, Clock, Shield, Zap, Heart, Star } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-[hsl(var(--ms-blue-light))] to-[hsl(var(--ms-teal-light))] py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="text-foreground">Microsoft Customer</span>
          <br />
          <span className="bg-gradient-to-r from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] bg-clip-text text-transparent">
            Service Center
          </span>
        </h1>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Get personalized customer service and expert guidance for all Microsoft products. 
          Our dedicated customer care team is here to help you succeed.
        </p>

        {/* Customer Service Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-[var(--shadow-card)] p-8 max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 text-success font-semibold mb-4">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            <span>Customer Service Representatives Online</span>
          </div>
          
          <h2 className="text-3xl font-bold mb-4">Need Customer Assistance?</h2>
          <p className="text-muted-foreground mb-6">Speak with a Microsoft customer service specialist now</p>
          
          <MSButton variant="hero" size="xl" asChild className="mb-8">
            <a href="tel:+18554703239" className="flex items-center gap-3">
              <Phone className="w-6 h-6" />
              +1 (855) 470-3239
            </a>
          </MSButton>

          {/* Feature Icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <Clock className="w-8 h-8 text-[hsl(var(--ms-blue))] mx-auto mb-2" />
              <p className="text-sm font-medium">24/7 Available</p>
            </div>
            <div className="text-center">
              <Shield className="w-8 h-8 text-[hsl(var(--ms-teal))] mx-auto mb-2" />
              <p className="text-sm font-medium">Certified Staff</p>
            </div>
            <div className="text-center">
              <Zap className="w-8 h-8 text-[hsl(var(--ms-blue))] mx-auto mb-2" />
              <p className="text-sm font-medium">Quick Response</p>
            </div>
            <div className="text-center">
              <Heart className="w-8 h-8 text-[hsl(var(--ms-teal))] mx-auto mb-2" />
              <p className="text-sm font-medium">Personal Care</p>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[hsl(var(--warning))] text-[hsl(var(--warning))]" />
            ))}
            <span className="ml-2 font-semibold">4.9/5 Customer Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
};