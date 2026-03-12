import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import abcLogo from "@/assets/abc-logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border section-darker">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6">
          <div className="lg:col-span-2 flex flex-col">
            <div className="flex items-center gap-4 mb-5">
              <img src={abcLogo} alt="ABC Lines logo" className="h-12 sm:h-14 w-auto" />
              <div>
                <p className="text-foreground font-bold text-sm sm:text-base">ABC Lines</p>
                <p className="text-muted-foreground text-[10px] sm:text-xs">Woodridge, IL 60517</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-5">
              <a href="tel:16302965235" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors text-xs sm:text-sm" data-testid="link-footer-phone">
                <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                1-630-296-5235
              </a>
              <a href="mailto:info@abclines.com" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors text-xs sm:text-sm" data-testid="link-footer-email">
                <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                info@abclines.com
              </a>
              <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                <Clock className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                Mon–Fri 6AM–8PM MST
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                Woodridge, IL 60517
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] sm:text-xs text-muted-foreground">
              <a href="#driver-form" className="hover:text-foreground transition-colors" data-testid="link-footer-apply">Apply as Driver</a>
              <span className="text-border">·</span>
              <a href="#drivers" className="hover:text-foreground transition-colors" data-testid="link-footer-benefits">Driver Benefits</a>
              <span className="text-border">·</span>
              <a href="#apply" className="hover:text-foreground transition-colors" data-testid="link-footer-contact">Contact Us</a>
              <span className="text-border">·</span>
              <Link to="/privacy-policy" className="hover:text-foreground transition-colors" data-testid="link-footer-privacy">Privacy Policy</Link>
              <span className="text-border">·</span>
              <Link to="/terms-of-service" className="hover:text-foreground transition-colors" data-testid="link-footer-terms">Terms of Service</Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-foreground font-bold text-sm sm:text-base mb-3">Our Location</h4>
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

      <div className="border-t border-border py-3 sm:py-4">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[10px] sm:text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} ABC Lines. All rights reserved.</p>
          <p>MC# Licensed · FMCSA Registered · DOT Compliant</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
