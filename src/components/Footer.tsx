import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import abcLogo from "@/assets/abc-logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border section-darker">
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="flex flex-col items-start">
            <img src={abcLogo} alt="ABC Lines logo" className="h-12 sm:h-16 w-auto mb-4" />
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4 max-w-xs">
              Top-paying lanes for CDL-A owner-operators. Modern equipment, 24/7 dispatch, and a team that picks up the phone.
            </p>
            <div className="space-y-2.5">
              <a href="tel:16302965235" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors text-xs sm:text-sm" data-testid="link-footer-phone">
                <Phone className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-primary" />
                1-630-296-5235
              </a>
              <a href="mailto:info@abclines.com" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors text-xs sm:text-sm" data-testid="link-footer-email">
                <Mail className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-primary" />
                info@abclines.com
              </a>
              <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                <Clock className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-primary" />
                Mon–Fri 6AM–8PM MST
              </div>
              <div className="flex items-start gap-2 text-muted-foreground text-xs sm:text-sm">
                <MapPin className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-primary flex-shrink-0 mt-0.5" />
                Woodridge, IL 60517
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start">
            <h4 className="text-foreground font-bold text-sm sm:text-base mb-4">Quick Links</h4>
            <nav className="space-y-2.5">
              <a href="#driver-form" className="block text-muted-foreground hover:text-foreground transition-colors text-xs sm:text-sm" data-testid="link-footer-apply">
                Apply as Driver
              </a>
              <a href="#drivers" className="block text-muted-foreground hover:text-foreground transition-colors text-xs sm:text-sm" data-testid="link-footer-benefits">
                Driver Benefits
              </a>
              <a href="#apply" className="block text-muted-foreground hover:text-foreground transition-colors text-xs sm:text-sm" data-testid="link-footer-contact">
                Contact Us
              </a>
              <Link to="/privacy-policy" className="block text-muted-foreground hover:text-foreground transition-colors text-xs sm:text-sm" data-testid="link-footer-privacy">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="block text-muted-foreground hover:text-foreground transition-colors text-xs sm:text-sm" data-testid="link-footer-terms">
                Terms of Service
              </Link>
            </nav>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="text-foreground font-bold text-sm sm:text-base mb-4">Our Location</h4>
            <div className="rounded-xl overflow-hidden border border-border h-48 sm:h-56">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23776.04073842469!2d-88.07!3d41.747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e4e7b4e4a4c3b%3A0x6a2c8e6e0a4b4c3b!2sWoodridge%2C%20IL!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ABC Lines location - Woodridge, IL"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border py-4 sm:py-5">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} ABC Lines. All rights reserved.</p>
          <p>MC# Licensed · FMCSA Registered · DOT Compliant</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
