import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedServices from "@/components/FeaturedServices";
import ProgramIntro from "@/components/ProgramIntro";
import ApproachSection from "@/components/ApproachSection";
import StatisticsSection from "@/components/StatisticsSection";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      <HeroSection />
      <FeaturedServices />
      <ProgramIntro />
      
      {/* Quick Links Section */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Explore Our Program</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Link to="/meet-the-team" className="group">
              <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                <h3 className="font-serif text-xl text-navy font-medium mb-2">Meet the Team</h3>
                <p className="text-foreground/70 text-sm mb-4">Our expert wellness coaches and clinicians</p>
                <span className="text-accent flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                  Learn more <ArrowRight size={16} />
                </span>
              </div>
            </Link>
            <Link to="/program-structure" className="group">
              <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                <h3 className="font-serif text-xl text-navy font-medium mb-2">Program Structure</h3>
                <p className="text-foreground/70 text-sm mb-4">12-week personalized healing journey</p>
                <span className="text-accent flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                  Learn more <ArrowRight size={16} />
                </span>
              </div>
            </Link>
            <Link to="/therapies" className="group">
              <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                <h3 className="font-serif text-xl text-navy font-medium mb-2">Therapies</h3>
                <p className="text-foreground/70 text-sm mb-4">Evidence-based trauma therapy & wellness</p>
                <span className="text-accent flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                  Learn more <ArrowRight size={16} />
                </span>
              </div>
            </Link>
            <Link to="/admissions" className="group">
              <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                <h3 className="font-serif text-xl text-navy font-medium mb-2">Admissions</h3>
                <p className="text-foreground/70 text-sm mb-4">Start your healing journey today</p>
                <span className="text-accent flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                  Learn more <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
      
      <StatisticsSection />
      <ApproachSection />
      
      {/* CTA Section */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-cream font-medium mb-6">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-cream/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to schedule your intake and learn more about our Intensive Outpatient Program.
          </p>
          <Link to="/admissions">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-medium">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
