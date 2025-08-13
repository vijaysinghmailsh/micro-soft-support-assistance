import { MSButton } from "./ui/ms-button";
import { Phone } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-white shadow-[var(--shadow-soft)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] rounded-xl flex items-center justify-center text-white font-bold text-xl">
            M
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Microsoft Customer Service</h1>
            <p className="text-sm text-muted-foreground">Professional Customer Care Center</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-success font-medium">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            <span>Available Now</span>
          </div>
          <MSButton variant="call" size="lg" asChild>
            <a href="tel:+18554703239" className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              +1 (855) 470-3239
            </a>
          </MSButton>
        </div>
      </div>
    </header>
  );
};