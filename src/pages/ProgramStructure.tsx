import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import ProgramTimeline from "@/components/ProgramTimeline";
import Footer from "@/components/Footer";
import { Check } from "lucide-react";
import healingPath from "@/assets/healing-path.jpg";
import treatmentRoom from "@/assets/treatment-room.jpg";

const weeklySchedule = [
  { day: "Monday", activities: ["Individual Therapy", "Personal Training", "Nutritional Counseling"] },
  { day: "Tuesday", activities: ["Group Therapy", "Yoga & Meditation", "Biofeedback Session"] },
  { day: "Wednesday", activities: ["EMDR/CBT Session", "Breathwork", "Peer Support Meeting"] },
  { day: "Thursday", activities: ["Couples/Family Session", "Physical Training", "Clinical Workshop"] },
  { day: "Friday", activities: ["Integration Session", "Experiential Therapy", "Treatment Planning"] },
];

const ProgramStructure = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      
      {/* Hero Banner with Image */}
      <section className="relative min-h-[400px] md:min-h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${healingPath})` }}
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative container mx-auto px-4 py-24 md:py-32 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-medium mb-6">
            Program Structure
          </h1>
          <p className="text-cream/90 text-lg md:text-xl max-w-3xl mx-auto">
            A 12-week structured treatment program designed specifically for first responders and trauma survivors.
          </p>
        </div>
      </section>
      
      {/* Program Overview */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="section-title mb-6">Your Treatment Program</h2>
            <p className="text-foreground/80 text-lg leading-relaxed">
              Our Intensive Outpatient Program (IOP) is structured to provide comprehensive clinical care while allowing you to maintain your daily responsibilities. The program runs for 12 weeks with flexible scheduling options.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl text-cream font-bold">12</span>
              </div>
              <h3 className="font-serif text-xl text-navy font-medium mb-2">Weeks</h3>
              <p className="text-foreground/70">Complete treatment program with personalized pacing</p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl text-cream font-bold">3-5</span>
              </div>
              <h3 className="font-serif text-xl text-navy font-medium mb-2">Days/Week</h3>
              <p className="text-foreground/70">Flexible scheduling to fit your life</p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl text-cream font-bold">4-6</span>
              </div>
              <h3 className="font-serif text-xl text-navy font-medium mb-2">Hours/Day</h3>
              <p className="text-foreground/70">Intensive but balanced daily sessions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Image Section */}
      <section className="py-0">
        <div className="relative h-[300px] md:h-[400px]">
          <img 
            src={treatmentRoom} 
            alt="Our treatment facility" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
            <p className="text-cream text-lg md:text-xl font-serif max-w-2xl mx-auto">
              A comfortable, professional environment designed for healing
            </p>
          </div>
        </div>
      </section>
      
      {/* Weekly Schedule */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Sample Weekly Schedule</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-4">
              {weeklySchedule.map((day, index) => (
                <div key={index} className="bg-card rounded-lg p-6 shadow-md">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="md:w-32">
                      <h3 className="font-serif text-xl text-navy font-medium">{day.day}</h3>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {day.activities.map((activity, i) => (
                        <span key={i} className="inline-flex items-center gap-2 bg-navy/10 text-navy px-4 py-2 rounded-full text-sm">
                          <Check size={14} className="text-accent" />
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-foreground/60 mt-6 text-sm">
              * Schedule is customized based on individual treatment needs and availability
            </p>
          </div>
        </div>
      </section>
      
      {/* Program Phases */}
      <ProgramTimeline />
      
      {/* What's Included */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">What's Included</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-navy font-medium mb-4">Clinical Services</h3>
              {[
                "Individual trauma therapy (CBT, EMDR)",
                "Group therapy led by police & public safety psychologists",
                "Psychiatric support and medication management",
                "Peer support from retired first responders",
                "Family and couples counseling"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="text-accent mt-1 flex-shrink-0" size={20} />
                  <span className="text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-navy font-medium mb-4">Wellness Services</h3>
              {[
                "Personal training and physical conditioning",
                "Trauma-informed yoga and meditation",
                "Nutritional counseling",
                "Biofeedback and nervous system regulation",
                "Equine therapy (when clinically appropriate)"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="text-accent mt-1 flex-shrink-0" size={20} />
                  <span className="text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default ProgramStructure;
