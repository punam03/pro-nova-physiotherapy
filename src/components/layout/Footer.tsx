import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Logo from "@/components/Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Logo size="lg" />
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">Pro Nova</span>
                <span className="text-xs opacity-70">Physiotherapy</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Restoring Strength, Balance & Movement — Naturally. Evidence-based physiotherapy care in Pune.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "About Us", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-all"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-3">
              {[
                "Orthopaedic Rehab",
                "Sports Injuries",
                "Neurological Care",
                "Women's Health",
                "Geriatric Care",
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-sm opacity-80 hover:opacity-100 hover:text-primary transition-all"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-sm opacity-80">Shop no. 3, Khamkar Garden Society, opposite to Bhagvan Mahavir Swami Udyan Dolphin Chowk, Chaitraban, Rajiv Gandhi Nagar, Bibwewadi, Pune, Maharashtra 411037</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+919373563983" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  +91 93735 63983
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:pronovaphysio@gmail.com" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  pronovaphysio@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-sm opacity-80">Mon-Sat: 10 AM – 8 PM | Sunday: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <p className="text-center text-sm opacity-70">
            © {currentYear} Pro Nova Physiotherapy — All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
