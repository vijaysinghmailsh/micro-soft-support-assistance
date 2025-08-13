import { Clock, Award, Zap, Heart } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "24/7 Customer Service",
    description: "Round-the-clock customer support available whenever you need assistance"
  },
  {
    icon: Award,
    title: "Certified Representatives",
    description: "Trained customer service representatives with Microsoft product expertise"
  },
  {
    icon: Zap,
    title: "Quick Response Time",
    description: "Fast and efficient customer service with minimal wait times"
  },
  {
    icon: Heart,
    title: "Personalized Help",
    description: "Tailored customer service solutions for your specific needs"
  }
];

export const WhyChooseSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose Our Customer Service?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience exceptional customer care with our dedicated Microsoft product specialists
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-[hsl(var(--ms-blue-light))] to-[hsl(var(--ms-teal-light))] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};