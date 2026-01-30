import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import TeamSection from "@/components/TeamSection";
import CoachingTeam from "@/components/CoachingTeam";
import Footer from "@/components/Footer";

const teamMembers = [
  { name: "Gabe Lara", role: "Regional Peer Support Leader & Case Manager, Retired Police Sgt.", bio: "With decades of law enforcement experience, Gabe brings firsthand understanding of the challenges faced by first responders." },
  { name: "Ish Ververa", role: "Peer Support/Case Manager, Retired Police Lt.", bio: "Ish combines his extensive police background with compassionate peer support expertise." },
  { name: "London McBride", role: "Peer Support/Case Manager, Retired Detective", bio: "London's investigative background and empathetic approach make him an invaluable team member." },
  { name: "Jason Loya", role: "Peer Support/Case Manager, Retired Assistant Fire Chief", bio: "Jason understands the unique pressures of fire service and helps firefighters navigate their healing journey." },
  { name: "Eric Hyde", role: "Peer Support/Case Manager, Retired Lt.", bio: "Eric's leadership experience translates into effective support for those in crisis." },
  { name: "Linda & Brian Seitz", role: "Retired Police Captain", bio: "This dynamic duo brings combined decades of police experience and couples counseling expertise." },
  { name: "Jeffrey Millegan M.D.", role: "Former U.S. Naval and Air Force Psychiatrist", bio: "Dr. Millegan provides psychiatric expertise with deep understanding of military and first responder culture." },
  { name: "Jonathan Chia", role: "Army Veteran/Wellness Pioneer & Co-Founder, Reality Center", bio: "Jonathan brings innovative wellness technology and veteran-focused healing approaches." },
  { name: "George Cruz", role: "Personal Trainer", bio: "George specializes in trauma-informed fitness training that rebuilds physical and mental resilience." },
  { name: "Braunson Lilly", role: "Nutritionist and Biohacker", bio: "Braunson optimizes healing through cutting-edge nutrition and biohacking strategies." },
  { name: "Janna Payne", role: "Workers' Comp Specialist", bio: "Janna navigates the complex workers' compensation system to ensure you get the coverage you deserve." },
  { name: "Jeanine Mangogna", role: "Trauma-Informed Yoga Instructor", bio: "Jeanine guides gentle, body-aware yoga practices designed for trauma recovery." },
  { name: "Joe Stabler", role: "Psychiatric Physician's Assistant, Former Combat Medic & Combat Veteran", bio: "Joe combines military medical experience with psychiatric expertise for comprehensive care." },
  { name: "Rana Parker", role: "Law Enforcement/Shift Work Specialist", bio: "Rana addresses the unique health challenges of shift work and irregular schedules." },
  { name: "Dr. Douglas DiSiena", role: "Chiropractic, Brain Wellness & Nutrition", bio: "Dr. DiSiena provides holistic physical and neurological wellness support." },
  { name: "Sam Reed", role: "Lieutenant/Group Facilitator", bio: "Sam facilitates powerful group sessions that build connection and shared healing." },
  { name: "Dan Sukol", role: "Chaplain & Retired Police Officer", bio: "Dan provides spiritual support with deep understanding of law enforcement culture." },
  { name: "Raul Alarcon", role: "Retired Sgt", bio: "Raul brings sergeant-level experience and peer support expertise." },
  { name: "Sgt. Mark Wershing", role: "Retired Police Helicopter Pilot", bio: "Mark's unique aviation background provides perspective on high-stress operational roles." },
  { name: "Michelle Tascoe", role: "Financial Coaching", bio: "Michelle helps reduce financial stress through practical coaching and planning." },
];

const MeetTheTeam = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      
      {/* Hero Banner */}
      <section className="bg-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-medium mb-6">
            Meet Your Wellness Team
          </h1>
          <p className="text-cream/80 text-lg md:text-xl max-w-3xl mx-auto">
            Expert Support for Every Part of Your Healing Journey. Our team brings deep experience working with first responders and trauma survivors.
          </p>
        </div>
      </section>
      
      {/* Team Introduction */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="section-title mb-6">Who We Are</h2>
          <p className="text-foreground/80 text-lg leading-relaxed mb-4">
            Our Intensive Outpatient Program goes beyond traditional therapy by including a dynamic team of wellness coaches and specialists who address the full spectrum of recovery—mental, physical, emotional, financial, and spiritual.
          </p>
          <p className="text-foreground/80 text-lg leading-relaxed">
            Each coach brings deep experience working with first responders and trauma survivors, ensuring care is both culturally competent and tailored to your unique needs.
          </p>
        </div>
      </section>
      
      {/* Full Team Grid */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Our Team Members</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-6 shadow-md hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-navy rounded-full flex items-center justify-center">
                  <span className="font-serif text-xl text-cream font-medium">
                    {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <h3 className="font-serif text-navy font-medium text-lg mb-1 text-center">
                  {member.name}
                </h3>
                <p className="text-accent text-sm text-center mb-3">
                  {member.role}
                </p>
                <p className="text-foreground/70 text-sm text-center">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <CoachingTeam />
      <Footer />
    </div>
  );
};

export default MeetTheTeam;
