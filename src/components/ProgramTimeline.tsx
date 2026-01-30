import meditationLake from "@/assets/meditation-lake.jpg";

const phases = [
  {
    weeks: "Weeks 1-3",
    title: "Foundations",
    items: [
      "CBT & core coping skills",
      "Nutrition and wellness support",
      "Sauna/Cold plunge/Float therapy",
      "Physical training"
    ]
  },
  {
    weeks: "Weeks 4-6",
    title: "Deepening Work",
    items: [
      "Trauma-focused therapy",
      "Biofeedback",
      "Mindfulness practices",
      "Anger management strategies"
    ]
  },
  {
    weeks: "Week 7-9",
    title: "Resilience Building",
    items: [
      "Relapse prevention strategies",
      "Equine therapy",
      "Relationship skills",
      "Coping with bureaucratic stress/administrative betrayal"
    ]
  },
  {
    weeks: "Week 10-12",
    title: "Integration",
    items: [
      "Aftercare planning",
      "Spiritual support",
      "Long-term wellness maintenance"
    ]
  }
];

const ProgramTimeline = () => {
  return (
    <section className="relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${meditationLake})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy/80" />
      
      <div className="relative py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl text-cream font-medium mb-4">
              Personalized Healing for Mind, Body, and Spirit
            </h2>
            <h3 className="font-serif text-2xl text-cream/90 mb-6">
              Why Choose Our Program?
            </h3>
            <p className="text-cream/80 text-lg max-w-3xl mx-auto">
              As your needs evolve, your schedule can include additional modalities like equine therapy, spiritual support, or sensory-based experiences.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {phases.map((phase, index) => (
              <div
                key={index}
                className="bg-cream/95 backdrop-blur rounded-lg p-6 shadow-xl"
              >
                <div className="text-center mb-4">
                  <span className="inline-block bg-navy text-cream px-4 py-1 rounded-full text-sm font-medium mb-2">
                    {phase.weeks}
                  </span>
                  <h4 className="font-serif text-navy text-xl font-medium">
                    {phase.title}
                  </h4>
                </div>
                <ul className="space-y-2">
                  {phase.items.map((item, i) => (
                    <li key={i} className="text-foreground/80 text-sm flex items-start gap-2">
                      <span className="text-accent mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <h3 className="font-serif text-2xl text-cream mb-4">
              Why Choose Our IOP?
            </h3>
            <p className="text-cream/80 text-lg max-w-3xl mx-auto">
              This program isn't just therapy—it's a full-spectrum healing experience created for those who give everything and need a safe place to rebuild. You'll leave each session more grounded, energized, and connected to your purpose. This is about more than coping—it's about recovering, rebuilding, and thriving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramTimeline;
