import { MSButton } from "./ui/ms-button";
import { Monitor, Package, Gamepad2, Tablet, Settings, Info, BookOpen, HeadphonesIcon } from "lucide-react";

const products = [
  {
    icon: Monitor,
    title: "Windows Customer Care",
    description: "Dedicated customer service for Windows users with personalized assistance",
    features: ["Account Management", "Product Information", "Usage Guidance", "Customer Care"]
  },
  {
    icon: Package,
    title: "Microsoft 365 Services", 
    description: "Customer support for Office applications and productivity tools",
    features: ["Account Setup", "Subscription Help", "Product Training", "Customer Success"]
  },
  {
    icon: Gamepad2,
    title: "Xbox & Gaming Support",
    description: "Customer service for Xbox consoles, games, and gaming services",
    features: ["Account Recovery", "Purchase Support", "Gaming Guidance", "Community Help"]
  },
  {
    icon: Tablet,
    title: "Surface & Hardware Care",
    description: "Customer service for Surface devices and Microsoft hardware products", 
    features: ["Product Registration", "Warranty Information", "Usage Tips", "Customer Care"]
  }
];

export const ProductsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[hsl(var(--ms-blue-light))] to-[hsl(var(--ms-teal-light))]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Microsoft Products We Support</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive customer service for all Microsoft products and services
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] rounded-2xl flex items-center justify-center">
                  <product.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {product.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-[hsl(var(--ms-teal))] rounded-full"></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <MSButton variant="hero" className="w-full" asChild>
                <a href="tel:+18554703239" className="flex items-center justify-center gap-2">
                  <HeadphonesIcon className="w-5 h-5" />
                  Get Customer Service
                </a>
              </MSButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};