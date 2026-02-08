import heroImage from "@/assets/hero-sunset-silhouette.jpg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[600px] md:min-h-[700px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-cream/90 via-cream/60 to-transparent" />
      
      <div className="relative container mx-auto h-full flex items-center px-4 py-16">
        <div className="max-w-2xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-tight mb-6">
            <span className="block">Healing the Mind.</span>
            <span className="block">Rebuilding the Body.</span>
            <span className="block">Restoring the Spirit.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/80 mb-4">
            <strong>The Ultimate Wellness Program</strong> is a licensed Intensive Outpatient Program (IOP) designed specifically for police, fire, EMS, dispatch, corrections, and other public safety professionals. This is a hybrid program and can be done entirely online.
          </p>
          
          <p className="text-foreground/70 mb-8">
            Evidence-based trauma treatment including EMDR, CBT, individual therapy, and group therapy led by police and public safety psychologists—combined with nutritional support, personal training, equine therapy, yoga, and meditation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/admissions">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-medium w-full sm:w-auto">
                Start Intensive Outpatient Program
              </Button>
            </Link>
            <a href="tel:888-797-4268">
              <Button variant="outline" className="border-navy text-navy hover:bg-navy hover:text-cream px-8 py-6 text-lg font-medium w-full sm:w-auto">
                Need Residential or Detox Care?
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
