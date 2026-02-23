import { Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const TopBar = () => {
  return (
    <div className="bg-navy py-2 px-4">
      <div className="container mx-auto flex items-center justify-end gap-4 md:gap-8">
        <span className="text-cream text-sm font-medium tracking-wide">
          National Suicide Hotline - DIAL 988
        </span>
        <Link
          to="/admissions"
          className="bg-transparent border border-cream text-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-wider hover:bg-cream hover:text-navy transition-all duration-300"
        >
          GET HELP NOW
        </Link>
        <div className="flex items-center gap-3">
          <a
            href="https://www.instagram.com/first_responder_psych_services?igsh=MWd1OGppaXpjdDNpeQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream hover:text-accent transition-colors"
          >
            <Instagram size={20} />
          </a>
          <a
            href="https://www.linkedin.com/company/ultimate-wellness-program/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream hover:text-accent transition-colors"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
