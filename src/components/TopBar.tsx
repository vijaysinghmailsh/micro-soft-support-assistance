import { Phone, Clock, Users } from "lucide-react";

export const TopBar = () => {
  return (
    <div className="bg-gradient-to-r from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>24/7 Customer Service Available</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>Microsoft Product Specialists</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          <a href="tel:+18554703239" className="font-semibold hover:underline">
            +1 (855) 470-3239
          </a>
        </div>
      </div>
    </div>
  );
};