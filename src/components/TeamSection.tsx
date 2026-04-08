import gabeLaraPhoto from "@/assets/team/gabe-lara.png";
import londonMcBridePhoto from "@/assets/team/london-mcbride.png";
import jasonLoyaPhoto from "@/assets/team/jason-loya.png";
import ericHydePhoto from "@/assets/team/eric-hyde.png";
import lindaBrianSeitzPhoto from "@/assets/team/linda-brian-seitz.png";
import georgeCruzPhoto from "@/assets/team/george-cruz.png";
import braunsonLillyPhoto from "@/assets/team/braunson-lilly.png";
import jannaPaynePhoto from "@/assets/team/janna-payne.png";
import jeanineMangognaPhoto from "@/assets/team/jeanine-mangogna.png";
import jeffreyMilleganPhoto from "@/assets/team/jeffrey-millegan.png";
import jonathanChiaPhoto from "@/assets/team/jonathan-chia.png";
import ishVerveraPhoto from "@/assets/team/ish-ververa.png";

const teamMembers = [
  { name: "Gabe Lara", role: "Regional Peer Support Leader & Case Manager, Retired Police Sgt.", image: gabeLaraPhoto },
  { name: "Ish Ververa", role: "Peer Support/Case Manager, Retired Police Lt.", image: ishVerveraPhoto },
  { name: "London McBride", role: "Peer Support/Case Manager, Retired Detective", image: londonMcBridePhoto },
  { name: "Jason Loya", role: "Peer Support/Case Manager, Retired Assistant Fire Chief", image: jasonLoyaPhoto },
  { name: "Eric Hyde", role: "Peer Support/Case Manager, Retired Lt.", image: ericHydePhoto },
  { name: "Linda & Brian Seitz", role: "Retired police captain", image: lindaBrianSeitzPhoto },
  { name: "Jeffrey Millegan M.D.", role: "Former U.S. Naval and Air Force Psychiatrist", image: jeffreyMilleganPhoto },
  { name: "Jonathan Chia", role: "Army Veteran/Wellness Pioneer & Co-Founder, Reality Center", image: jonathanChiaPhoto },
  { name: "George Cruz", role: "Personal Trainer", image: georgeCruzPhoto },
  { name: "Braunson Lilly", role: "Nutritionist and Biohacker", image: braunsonLillyPhoto },
  { name: "Janna Payne", role: "Workers' Comp Specialist", image: jannaPaynePhoto },
  { name: "Jeanine Mangogna", role: "Trauma-Informed Yoga Instructor", image: jeanineMangognaPhoto },
];

const TeamSection = () => {
  return (
    <section className="py-16 md:py-24 bg-cream-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">Meet Your Wellness Coaching Team</h2>
          <p className="text-foreground/80 text-lg max-w-3xl mx-auto mb-4">
            Expert Support for Every Part of Your Healing Journey
          </p>
          <p className="text-foreground/70 text-base max-w-4xl mx-auto">
            Our Intensive Outpatient Program goes beyond traditional therapy by including a dynamic team of wellness coaches and specialists who address the full spectrum of recovery—mental, physical, emotional, financial, and spiritual.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow"
            >
              {member.image ? (
                <img 
                  src={member.image} 
                  alt={member.name} 
                  loading="lazy"
                  className="w-24 h-24 mx-auto mb-4 rounded-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 mx-auto mb-4 bg-navy/10 rounded-full flex items-center justify-center">
                  <span className="font-serif text-2xl text-navy font-medium">
                    {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
              )}
              <h3 className="font-serif text-navy font-medium text-lg mb-2">
                {member.name}
              </h3>
              <p className="text-foreground/70 text-sm">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
