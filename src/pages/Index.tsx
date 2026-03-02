import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedServices from "@/components/FeaturedServices";
import ProgramIntro from "@/components/ProgramIntro";
import ApproachSection from "@/components/ApproachSection";
import StatisticsSection from "@/components/StatisticsSection";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import teamHands from "@/assets/team-hands.jpg";
import groupYoga from "@/assets/group-yoga.jpg";
import equineTherapy from "@/assets/equine-therapy.jpg";
import fitnessTraining from "@/assets/fitness-training.jpg";

const quickLinks = [
  {
    to: "/our-team",
    title: "Our Team",
    description: "Licensed clinicians and wellness specialists",
    image: teamHands
  },
  {
    to: "/program-structure",
    title: "Program Structure",
    description: "12-week intensive outpatient treatment",
    image: groupYoga
  },
  {
    to: "/treatment-approach",
    title: "Treatment Approach",
    description: "Evidence-based clinical care",
    image: equineTherapy
  },
  {
    to: "/admissions",
    title: "Admissions",
    description: "Start your treatment today",
    image: fitnessTraining
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      <HeroSection />
      <FeaturedServices />
      <ProgramIntro />
      
      {/* Quick Links Section with Images */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Explore Our Program</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {quickLinks.map((link, index) => (
              <Link key={index} to={link.to} className="group">
                <div className="bg-card rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden">
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={link.image} 
                      alt={link.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-navy font-medium mb-2">{link.title}</h3>
                    <p className="text-foreground/70 text-sm mb-3">{link.description}</p>
                    <span className="text-accent flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                      Learn more <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <StatisticsSection />
      <ApproachSection />
      
      {/* CTA Section */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-cream font-medium mb-6">
            Ready to Begin Treatment?
          </h2>
          <p className="text-cream/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to schedule your intake assessment and learn more about our Intensive Outpatient Program.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions">
              <button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-medium rounded">
                Start Intensive Outpatient Program
              </button>
            </Link>
            <a href="tel:888-797-4268">
              <button className="bg-transparent border-2 border-cream text-cream hover:bg-cream hover:text-navy px-8 py-4 text-lg font-medium rounded transition-colors">
                Need Residential or Detox Care?
              </button>
            </a>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
