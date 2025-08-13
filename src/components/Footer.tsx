import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[hsl(var(--foreground))] to-[hsl(var(--muted-foreground))] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[hsl(var(--ms-teal))]" />
                <div>
                  <p className="font-semibold">Customer Service</p>
                  <a href="tel:+18554703239" className="hover:text-[hsl(var(--ms-teal))] transition-colors">
                    +1 (855) 470-3239
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[hsl(var(--ms-teal))]" />
                <div>
                  <p className="font-semibold">Hours</p>
                  <p className="text-sm opacity-90">24/7 Available</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[hsl(var(--ms-teal))]" />
                <div>
                  <p className="font-semibold">Email Support</p>
                  <p className="text-sm opacity-90">support@microsoft-care.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Windows Support</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Office 365 Help</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Xbox Gaming Support</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Surface Hardware</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Account Management</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Product Training</a></li>
            </ul>
          </div>

          {/* Support Types */}
          <div>
            <h3 className="text-xl font-bold mb-6">Support Types</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Technical Support</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Account Recovery</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Installation Help</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Billing Support</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Warranty Claims</a></li>
              <li><a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Product Information</a></li>
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Company</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] rounded-lg flex items-center justify-center text-white font-bold">
                  M
                </div>
                <div>
                  <p className="font-semibold">Microsoft Customer Service</p>
                  <p className="text-sm opacity-90">Professional Care Center</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[hsl(var(--ms-teal))] mt-0.5" />
                <div>
                  <p className="font-semibold">Service Center</p>
                  <p className="text-sm opacity-90 leading-relaxed">
                    Professional Microsoft<br />
                    Customer Care Division<br />
                    United States
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm opacity-90">
                © 2024 Microsoft Customer Service Center. Professional customer care and support services.
              </p>
              <p className="text-xs opacity-75 mt-1">
                Dedicated to providing exceptional Microsoft product assistance and customer satisfaction.
              </p>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[hsl(var(--ms-teal))] transition-colors">Support</a>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="mt-8 text-center bg-gradient-to-r from-[hsl(var(--ms-blue))] to-[hsl(var(--ms-teal))] rounded-xl p-6">
            <h4 className="text-lg font-bold mb-2">Need Immediate Assistance?</h4>
            <p className="text-sm opacity-90 mb-4">Our certified Microsoft specialists are available 24/7</p>
            <a 
              href="tel:+18554703239" 
              className="inline-flex items-center gap-2 bg-white text-[hsl(var(--ms-blue))] px-6 py-3 rounded-lg font-bold hover:bg-white/90 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Now: +1 (855) 470-3239
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};