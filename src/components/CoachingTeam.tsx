import { DollarSign, Salad, Heart, Brain, Users, Dumbbell } from "lucide-react";

const coaches = [
  {
    icon: DollarSign,
    title: "Financial Wellness Coach",
    description: "Alleviate financial stress with coaching that helps you build a secure financial future, reduce anxiety around money, and align your financial decisions with your long-term well-being."
  },
  {
    icon: Salad,
    title: "Integrative Nutrition & Biohacking Coach",
    description: "Optimize your body and brain through personalized nutrition strategies, gut health support, and cutting-edge biohacking techniques for peak performance."
  },
  {
    icon: Heart,
    title: "Trauma-Informed Yoga Instructor",
    description: "Reconnect with your body through gentle, trauma-sensitive movement that honors your nervous system and promotes healing from the inside out."
  },
  {
    icon: Brain,
    title: "Mindfulness, Meditation & Breathwork Facilitator",
    description: "Cultivate calm, clarity, and connection through guided practices that lower cortisol, build focus, and reset your stress response system."
  },
  {
    icon: Users,
    title: "Fire & Police Chaplains",
    description: "Receive optional spiritual support grounded in compassion and confidentiality. Our chaplains are experienced in walking alongside first responders through grief, transition, and meaning-making."
  },
  {
    icon: Dumbbell,
    title: "Certified Personal Trainers",
    description: "Rebuild physical resilience, strength, and confidence with training that's safe, empowering, and trauma-informed. Sessions are individualized and focus on restoring balance and energy."
  },
];

const CoachingTeam = () => {
  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">Our Coaching Team Includes:</h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {coaches.map((coach, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:border-accent/50"
            >
              <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center mb-4">
                <coach.icon className="w-7 h-7 text-cream" />
              </div>
              <h3 className="font-serif text-navy font-medium text-xl mb-3">
                {coach.title}
              </h3>
              <p className="text-foreground/70 text-sm leading-relaxed">
                {coach.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoachingTeam;
