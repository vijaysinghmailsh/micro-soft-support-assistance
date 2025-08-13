import { MSButton } from "./ui/ms-button";
import { Phone, Clock, Users, Award } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Get Microsoft Customer Service Now</h2>
        <p className="text-xl opacity-90 mb-12 max-w-3xl mx-auto">
          Don't wait - our Microsoft customer service specialists are ready to help you with personalized assistance and expert guidance.
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Call Our Customer Service Line</h3>
          <p className="text-lg opacity-90 mb-8">Speak directly with a Microsoft customer service representative</p>
          
          <MSButton 
            variant="hero" 
            size="xl" 
            className="bg-white text-[hsl(var(--ms-blue))] hover:bg-white/90 mb-8 text-2xl h-16 px-12"
            asChild
          >
            <a href="tel:+18554703239" className="flex items-center gap-3">
              <Phone className="w-8 h-8" />
              +1 (855) 470-3239
            </a>
          </MSButton>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Users className="w-8 h-8 mx-auto mb-2 opacity-90" />
              <h4 className="font-semibold mb-1">Expert Representatives</h4>
              <p className="text-sm opacity-80">Trained Microsoft product specialists</p>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 opacity-90" />
              <h4 className="font-semibold mb-1">24/7 Availability</h4>
              <p className="text-sm opacity-80">Customer service around the clock</p>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 mx-auto mb-2 opacity-90" />
              <h4 className="font-semibold mb-1">Customer Satisfaction</h4>
              <p className="text-sm opacity-80">Dedicated to your success</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};