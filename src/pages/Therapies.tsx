import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import WellnessCards from "@/components/WellnessCards";
import Footer from "@/components/Footer";
import { Brain, Heart, Users, Dumbbell, Leaf, Sparkles } from "lucide-react";

const therapies = [
  {
    icon: Brain,
    title: "Cognitive Behavioral Therapy (CBT)",
    description: "CBT helps you identify and change negative thought patterns and behaviors. Through structured sessions, you'll develop practical coping strategies for managing stress, anxiety, and trauma-related symptoms.",
    benefits: ["Challenge negative thinking", "Develop coping skills", "Build healthy behaviors", "Manage stress and anxiety"]
  },
  {
    icon: Sparkles,
    title: "EMDR (Eye Movement Desensitization and Reprocessing)",
    description: "EMDR is a powerful therapy for processing traumatic memories. Using bilateral stimulation, it helps your brain process and integrate difficult experiences, reducing their emotional impact.",
    benefits: ["Process traumatic memories", "Reduce PTSD symptoms", "Decrease emotional distress", "Improve sleep quality"]
  },
  {
    icon: Users,
    title: "Group Therapy",
    description: "Connect with peers who understand your experiences. Our group sessions provide a safe space to share, learn, and heal together with others on similar journeys.",
    benefits: ["Peer support and connection", "Shared experiences", "Learn from others", "Build community"]
  },
  {
    icon: Heart,
    title: "Couples & Family Counseling",
    description: "Trauma affects the whole family. Our couples and family therapy helps repair relationships, improve communication, and build stronger bonds during the healing process.",
    benefits: ["Improve communication", "Repair relationships", "Family healing", "Strengthen bonds"]
  },
  {
    icon: Dumbbell,
    title: "Somatic & Body-Based Therapies",
    description: "Trauma is stored in the body. Through yoga, breathwork, and biofeedback, we help regulate your nervous system and release physical tension held from traumatic experiences.",
    benefits: ["Nervous system regulation", "Release physical tension", "Mind-body connection", "Stress reduction"]
  },
  {
    icon: Leaf,
    title: "Holistic Wellness Modalities",
    description: "Complement your therapy with alternative wellness experiences including sauna, cold plunge, float therapy, meditation, and sound healing for complete mind-body restoration.",
    benefits: ["Stress relief", "Physical recovery", "Mental clarity", "Relaxation"]
  },
];

const Therapies = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      
      {/* Hero Banner */}
      <section className="bg-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-medium mb-6">
            Our Therapies
          </h1>
          <p className="text-cream/80 text-lg md:text-xl max-w-3xl mx-auto">
            Evidence-based trauma therapy combined with holistic wellness modalities for complete healing of mind, body, and spirit.
          </p>
        </div>
      </section>
      
      {/* Therapy Approach */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="section-title mb-6">Our Therapeutic Approach</h2>
          <p className="text-foreground/80 text-lg leading-relaxed mb-4">
            At First Responder Psychological Services, we understand that healing from trauma requires more than talk therapy alone. Our integrated approach combines evidence-based psychological treatments with body-based wellness modalities.
          </p>
          <p className="text-foreground/80 text-lg leading-relaxed">
            All therapy is led by licensed, trauma-informed clinicians who specialize in working with public safety professionals and their families.
          </p>
        </div>
      </section>
      
      {/* Therapies Grid */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {therapies.map((therapy, index) => (
              <div key={index} className="bg-card rounded-lg p-8 shadow-md hover:shadow-lg transition-all">
                <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center mb-6">
                  <therapy.icon className="w-7 h-7 text-cream" />
                </div>
                <h3 className="font-serif text-xl text-navy font-medium mb-4">
                  {therapy.title}
                </h3>
                <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                  {therapy.description}
                </p>
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-navy">Key Benefits:</h4>
                  <ul className="space-y-1">
                    {therapy.benefits.map((benefit, i) => (
                      <li key={i} className="text-sm text-foreground/70 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Partner Studios */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-6">Partner Studio Experiences</h2>
          <p className="text-foreground/80 text-lg text-center max-w-3xl mx-auto mb-12">
            For those who prefer to explore alternative wellness options, we offer immersive sessions through select partners.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { name: "Pause Studio & Newport Body Works", service: "Sauna, contrast therapy, and sensory reset" },
              { name: "The Breathing Room", service: "Deep breathwork for trauma release" },
              { name: "The Reality Center", service: "Sound/light/vibration healing" },
              { name: "Valley Salt Cave", service: "Halotherapy with Himalayan salt" },
              { name: "Unplug Meditation", service: "Guided mindfulness and focus training" },
              { name: "StretchLab", service: "Assisted stretching to release physical tension" },
              { name: "SoCal Hyperbaric Oxygen Center", service: "100% pure oxygen therapy in a pressurized chamber" },
            ].map((partner, index) => (
              <div key={index} className="bg-navy/5 border border-navy/10 rounded-lg p-6">
                <h3 className="font-serif text-lg text-navy font-medium mb-2">{partner.name}</h3>
                <p className="text-foreground/70 text-sm">{partner.service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <WellnessCards />
      <Footer />
    </div>
  );
};

export default Therapies;
