import { Brain, Dumbbell, Heart, Smartphone, Moon, Users, Apple, BookOpen } from "lucide-react";

const pillars = [
  { icon: Brain, title: "Mental Health", subtitle: "Support" },
  { icon: Dumbbell, title: "Fitness and", subtitle: "Functional Movement" },
  { icon: Heart, title: "Physical Health and", subtitle: "Mental Care" },
  { icon: Smartphone, title: "Technology and", subtitle: "Telehealth Access" },
  { icon: Moon, title: "Sleep and", subtitle: "Recovery" },
  { icon: Users, title: "Family and", subtitle: "Community Support" },
  { icon: Apple, title: "Nutrition and", subtitle: "Lifestyle Education" },
  { icon: BookOpen, title: "Education and", subtitle: "Cultural Change" },
];

const ApproachSection = () => {
  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-5xl mx-auto">
          <h2 className="section-title mb-6">Our Approach</h2>
          <p className="text-foreground/80 text-lg leading-relaxed mb-8">
            At Help for Fire and Help for Police, our mission is rooted in the belief that those who protect us deserve protection themselves. Through the Protect Wellness program—developed by CCFM—we address the growing crisis of unacknowledged trauma and health decline among first responders. Firefighters and law enforcement officers face relentless physical and emotional demands, leaving them at significantly higher risk for PTSD, depression, anxiety, sleep disorders, cancer, and heart disease.
          </p>
          
          <h3 className="font-serif text-2xl md:text-3xl text-navy font-medium mb-6">
            Protecting Those Who Protect Us — A Whole-Person Wellness Solution for Firefighters and Police.
          </h3>
          
          <p className="text-foreground/80 text-lg leading-relaxed">
            Our approach is focused, compassionate, and evidence-based: providing vital education, modern tools, and continuous support to empower the health, resilience, and long-term wellbeing of our nation's frontline heroes
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="bg-navy rounded-lg p-6 text-center transition-transform duration-300 hover:scale-105"
            >
              <pillar.icon className="w-12 h-12 text-cream mx-auto mb-4" />
              <h4 className="font-serif text-cream text-sm md:text-base font-medium">
                {pillar.title}
              </h4>
              <span className="text-cream/80 text-sm">{pillar.subtitle}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
