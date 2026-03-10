import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border py-16 section-darker">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="border border-foreground/30 rounded-lg px-3 py-1.5 inline-block mb-4">
              <span className="text-foreground font-extrabold text-lg tracking-tight">ABC</span>
              <span className="block text-foreground/60 text-[10px] font-semibold tracking-[0.25em] -mt-1">LINES</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs">
              Full-service trucking support for owner operators. Miles, money, and respect — guaranteed.
            </p>
          </div>

          <div>
            <h3 className="text-foreground font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-foreground transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-foreground transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Services</a></li>
              <li><a href="#apply" className="hover:text-foreground transition-colors">Apply Now</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-bold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-highlight" />
                <a href="tel:6302965235" className="hover:text-foreground transition-colors">(630) 296-5235</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-highlight" />
                <a href="mailto:info@abclines.com" className="hover:text-foreground transition-colors">info@abclines.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-highlight" />
                Chicago, IL
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground text-xs">
          © {new Date().getFullYear()} ABC Lines. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
