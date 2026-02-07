import { Brain, Dumbbell, Heart, Smartphone, Moon, Users, Apple, BookOpen } from "lucide-react";

const pillars = [
  { icon: Brain, title: "Clinical", subtitle: "Treatment" },
  { icon: Dumbbell, title: "Physical", subtitle: "Conditioning" },
  { icon: Heart, title: "Psychiatric", subtitle: "Support" },
  { icon: Smartphone, title: "Telehealth", subtitle: "Options" },
  { icon: Moon, title: "Sleep &", subtitle: "Recovery" },
  { icon: Users, title: "Family &", subtitle: "Couples Support" },
  { icon: Apple, title: "Nutrition &", subtitle: "Wellness" },
  { icon: BookOpen, title: "Aftercare", subtitle: "Coordination" },
];

const ApproachSection = () => {
  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-5xl mx-auto">
          <h2 className="section-title mb-6">Our Treatment Approach</h2>
          <p className="text-foreground/80 text-lg leading-relaxed mb-8">
            The Ultimate Wellness Program provides licensed, intensive outpatient treatment for first responders experiencing PTSD, trauma, burnout, depression, anxiety, and stress-related conditions. We understand the unique demands faced by police officers, firefighters, EMTs, dispatchers, and corrections officers—and we provide structured clinical care designed specifically for those who serve.
          </p>
          
          <h3 className="font-serif text-2xl md:text-3xl text-navy font-medium mb-6">
            Structured Clinical Care for Those Who Protect Our Communities
          </h3>
          
          <p className="text-foreground/80 text-lg leading-relaxed">
            Our approach integrates evidence-based trauma therapy, psychiatric support, and coordinated wellness services within a treatment program that is clinically focused, culturally competent, and designed for lasting recovery.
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
