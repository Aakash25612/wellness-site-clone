import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedServices from "@/components/FeaturedServices";
import ProgramIntro from "@/components/ProgramIntro";
import WellnessCards from "@/components/WellnessCards";
import StatisticsSection from "@/components/StatisticsSection";
import ApproachSection from "@/components/ApproachSection";
import TeamSection from "@/components/TeamSection";
import CoachingTeam from "@/components/CoachingTeam";
import ProgramTimeline from "@/components/ProgramTimeline";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      <HeroSection />
      <FeaturedServices />
      <ProgramIntro />
      <WellnessCards />
      <StatisticsSection />
      <ApproachSection />
      <TeamSection />
      <CoachingTeam />
      <ProgramTimeline />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
