import { Instagram, Linkedin } from "lucide-react";
import logoImage from "@/assets/uwp-logo.png";

const Footer = () => {
  return (
    <footer className="bg-navy py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center overflow-hidden w-12 md:w-14">
            <img 
              src={logoImage} 
              alt="The Ultimate Wellness Program" 
              className="h-14 md:h-16 w-auto max-w-none"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/first_responder_psych_services?igsh=MWd1OGppaXpjdDNpeQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream hover:text-accent transition-colors"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://www.linkedin.com/company/ultimate-wellness-program/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream hover:text-accent transition-colors"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-cream/20 text-center">
          <p className="text-cream/60 text-sm">
            © 2026 The Ultimate Wellness Program. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
