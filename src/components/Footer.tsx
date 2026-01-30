import { Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-navy py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            {/* Shield Logo - Light version */}
            <div className="relative w-10 h-12">
              <svg viewBox="0 0 48 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path
                  d="M24 2L4 10V26C4 40 24 54 24 54C24 54 44 40 44 26V10L24 2Z"
                  fill="hsl(35, 33%, 95%)"
                  stroke="hsl(35, 33%, 95%)"
                  strokeWidth="2"
                />
                <path
                  d="M19 18H29V24H35V34H29V40H19V34H13V24H19V18Z"
                  fill="#C53030"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base font-bold text-cream leading-tight tracking-wide">
                FIRST RESPONDER
              </span>
              <span className="text-[9px] text-cream/70 uppercase tracking-widest">
                Psychological Services
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/first_responder_psych_services/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream hover:text-accent transition-colors"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://www.linkedin.com/company/first-responder-psychological-services/"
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
            © {new Date().getFullYear()} First Responder Psychological Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
