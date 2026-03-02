import therapyRoom from "@/assets/therapy-room.jpg";
import yogaSunset from "@/assets/yoga-sunset.jpg";
import policeLights from "@/assets/police-lights.jpg";

const cards = [
  {
    image: therapyRoom,
    title: "Trauma Therapy That Meets You Where You Are",
    description: "Your recovery starts with evidence-based mental health support, including:",
    bullets: [
      "Individual Therapy using CBT or EMDR",
      "Group Therapy with peers on similar healing journeys",
      "Couples Counseling to repair connection and communication"
    ],
    footer: "All therapy is led by licensed, trauma-informed clinicians who specialize in working with public safety professionals and their families."
  },
  {
    image: yogaSunset,
    title: "Holistic Wellness & Nervous System Regulation",
    description: "Because trauma is stored in the body, our program includes powerful, somatic-based services to help you regulate, restore, and reconnect:",
    bullets: [
      "Personal Training for physical strength and resilience",
      "Biofeedback to improve heart rate variability and stress response",
      "Yoga, Meditation & Breathwork for emotional regulation",
      "Nutritional Coaching to support gut-brain healing"
    ],
    footer: ""
  },
  {
    image: policeLights,
    title: "Partner Studio Experiences Available",
    description: "For those who prefer to explore alternative wellness options, we offer immersive sessions through select partners:",
    bullets: [
      "Pause Studio & Newport Body Works – sauna, contrast therapy, and sensory reset",
      "The Breathing Room – deep breathwork for trauma release",
      "The Reality Center – sound/light/vibration healing",
      "Valley Salt Cave – halotherapy with Himalayan salt",
      "Unplug Meditation – guided mindfulness and focus training",
      "StretchLab – assisted stretching to release physical tension"
    ],
    footer: ""
  }
];

const WellnessCards = () => {
  return (
    <section className="py-16 md:py-24 bg-cream-dark">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div key={index} className="bg-card rounded-lg overflow-hidden shadow-lg">
              <div className="h-80 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-navy font-medium mb-4">
                  {card.title}
                </h3>
                <p className="text-foreground/80 text-sm mb-4">
                  {card.description}
                </p>
                <ul className="space-y-2 mb-4">
                  {card.bullets.map((bullet, i) => (
                    <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
                {card.footer && (
                  <p className="text-foreground/70 text-xs italic">
                    {card.footer}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WellnessCards;
