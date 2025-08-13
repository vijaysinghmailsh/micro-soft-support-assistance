import { CheckCircle, Gift, Users, BookOpen, Shield, Settings } from "lucide-react";

const benefits = [
  { icon: Gift, text: "Free consultation and product information" },
  { icon: Users, text: "Personalized customer service experience" },
  { icon: BookOpen, text: "Expert guidance on Microsoft products" },
  { icon: Shield, text: "Account management assistance" },
  { icon: Settings, text: "Product registration and warranty help" },
  { icon: CheckCircle, text: "Usage tips and best practices" }
];

export const BenefitsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our Customers Receive</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our customer service team provides comprehensive assistance to help you get the most out of your Microsoft products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-[hsl(var(--ms-blue-light))] to-[hsl(var(--ms-teal-light))] hover:shadow-[var(--shadow-soft)] transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] rounded-xl flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <span className="font-medium">{benefit.text}</span>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-[hsl(var(--ms-blue-light))] to-[hsl(var(--ms-teal-light))] rounded-2xl p-12">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our customer service representatives are standing by to provide you with personalized assistance for all your Microsoft product needs.
          </p>
          <div className="space-y-4">
            <a 
              href="tel:+18554703239" 
              className="inline-block text-3xl font-bold bg-gradient-to-r from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
            >
              +1 (855) 470-3239
            </a>
            <p className="text-muted-foreground font-medium">Available 24 hours a day, 7 days a week</p>
          </div>
        </div>
      </div>
    </section>
  );
};