import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Brain, Heart, Users, Dumbbell, Leaf, Moon, Activity, Apple } from "lucide-react";
import meditationHero from "@/assets/meditation-hero.jpg";
import firstRespondersBadges from "@/assets/first-responders-badges-clean.png";
import groupYoga from "@/assets/group-yoga.jpg";
import familySupport from "@/assets/family-support.jpg";
import fitnessTraining from "@/assets/fitness-training.jpg";
import nutritionHealthy from "@/assets/nutrition-healthy.jpg";
import equineTherapy from "@/assets/equine-therapy.jpg";
import biofeedback from "@/assets/biofeedback.jpg";

const TreatmentApproach = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      
      {/* Hero Banner with Image */}
      <section className="relative min-h-[400px] md:min-h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${meditationHero})` }}
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative container mx-auto px-4 py-24 md:py-32 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-medium mb-6">
            Our Treatment Approach
          </h1>
          <p className="text-cream/90 text-lg md:text-xl max-w-3xl mx-auto">
            Evidence-Based Care for First Responders
          </p>
        </div>
      </section>
      
      {/* Introduction */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-6 text-foreground/80 text-lg leading-relaxed">
              <p>
                Healing from trauma requires more than talking about what happened. It requires structured, evidence-based treatment that addresses the nervous system, the body, and the realities of first responder culture.
              </p>
              <p>
                <strong>The Ultimate Wellness Program</strong> is a licensed Intensive Outpatient Program designed specifically for police, fire, EMS, dispatch, corrections, and other public safety professionals. This is a hybrid program and can be done entirely online.
              </p>
              <p className="bg-navy/5 border-l-4 border-accent p-6 rounded-r-lg">
                <strong>All clinical care is provided by licensed mental health professionals with specialized training in police and public safety psychology.</strong>
              </p>
            </div>
            <div className="relative">
              <img 
                src={firstRespondersBadges} 
                alt="First responder badges - EMT, Fire, Police" 
                loading="lazy"
                className="rounded-lg shadow-xl w-full object-contain bg-black p-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Individual Trauma Treatment */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
              <Brain className="w-7 h-7 text-cream" />
            </div>
            <h2 className="section-title mb-0">Individual Trauma Treatment</h2>
          </div>
          <p className="text-foreground/80 text-lg mb-6">
            Every client is assigned a culturally competent licensed clinician and receives individual therapy tailored to their history, symptoms, and goals.
          </p>
          <div className="bg-card p-6 rounded-lg shadow-md">
            <h3 className="font-serif text-xl text-navy font-medium mb-4">Individual treatment includes:</h3>
            <ul className="space-y-2 text-foreground/80">
              <li className="flex items-start gap-2"><span className="text-accent">•</span> Cognitive Behavioral Therapy (CBT)</li>
              <li className="flex items-start gap-2"><span className="text-accent">•</span> Eye Movement Desensitization and Reprocessing (EMDR)</li>
              <li className="flex items-start gap-2"><span className="text-accent">•</span> Trauma-focused treatment planning</li>
              <li className="flex items-start gap-2"><span className="text-accent">•</span> Symptom stabilization and coping skill development</li>
            </ul>
          </div>
          <p className="text-foreground/70 mt-6">
            Individual sessions focus on reducing PTSD symptoms, improving emotional regulation, addressing sleep disruption, and restoring a sense of safety and control.
          </p>
        </div>
      </section>

      {/* Group-Based Clinical Care with Image */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
                  <Users className="w-7 h-7 text-cream" />
                </div>
                <h2 className="section-title mb-0">Group-Based Clinical Care</h2>
              </div>
              <p className="text-foreground/80 text-lg mb-4">
                Group work is an important part of recovery, but this is not generic group therapy.
              </p>
              <p className="text-foreground/80 text-lg mb-6">
                <strong>Groups are clinically led and designed specifically for first responders.</strong>
              </p>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h3 className="font-serif text-xl text-navy font-medium mb-4">Groups may include:</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> PTSD and trauma recovery groups</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Nightmares and sleep-focused groups</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Stress, anger, and emotional regulation groups</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Peer-supported process groups</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Psychoeducation on trauma and nervous system recovery</li>
                </ul>
              </div>
              <p className="text-foreground/70 mt-6">
                Group sessions are facilitated by police and public safety psychologists and clinicians who understand first responder culture.
              </p>
            </div>
            <div>
              <img 
                src={groupYoga} 
                alt="Group wellness session" 
                loading="lazy"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Couples and Family Support with Image */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="order-2 lg:order-1">
              <img 
                src={familySupport} 
                alt="Family support and connection" 
                loading="lazy"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
                  <Heart className="w-7 h-7 text-cream" />
                </div>
                <h2 className="section-title mb-0">Couples and Family Support</h2>
              </div>
              <p className="text-foreground/80 text-lg mb-6">
                Trauma does not affect only the individual. It impacts relationships, communication, and family stability.
              </p>
              <p className="text-foreground/80 text-lg mb-6">
                When clinically appropriate, the program includes couples and family sessions designed to help partners and family members better understand trauma, improve communication, and support the recovery process.
              </p>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h3 className="font-serif text-xl text-navy font-medium mb-4">This work focuses on:</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Rebuilding trust and connection</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Improving communication under stress</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Educating partners and families about trauma and recovery</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Reducing conflict related to symptoms, work stress, and emotional withdrawal</li>
                </ul>
              </div>
              <p className="text-foreground/70 mt-6">
                Couples and family support is integrated into the overall treatment plan and coordinated with individual and group clinical care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Psychiatric Support */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
              <Activity className="w-7 h-7 text-cream" />
            </div>
            <h2 className="section-title mb-0">Psychiatric Support and Medication Management</h2>
          </div>
          <p className="text-foreground/80 text-lg">
            When appropriate, clients have access to psychiatric evaluation and medication management as part of their treatment plan.
          </p>
          <p className="text-foreground/70 mt-4">
            This allows symptoms such as sleep disturbance, anxiety, depression, and mood instability to be addressed safely and appropriately within the overall recovery process.
          </p>
        </div>
      </section>

      {/* Nervous System Regulation with Image */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
                  <Moon className="w-7 h-7 text-cream" />
                </div>
                <h2 className="section-title mb-0">Nervous System Regulation and Body-Based Recovery</h2>
              </div>
              <p className="text-foreground/80 text-lg mb-6">
                Trauma impacts both the brain and the body. Our program includes evidence-based, body-focused services to support nervous system regulation and recovery.
              </p>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h3 className="font-serif text-xl text-navy font-medium mb-4">These services include:</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Biofeedback for nervous system regulation</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Trauma-informed yoga and movement</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Breathwork and mindfulness practices</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Somatic techniques to reduce physiological stress</li>
                </ul>
              </div>
              <p className="text-foreground/70 mt-6">
                These interventions support improved sleep, reduced hyperarousal, and greater emotional stability.
              </p>
            </div>
            <div>
              <img 
                src={biofeedback} 
                alt="Biofeedback and nervous system regulation" 
                loading="lazy"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Physical Conditioning with Image */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="order-2 lg:order-1">
              <img 
                src={fitnessTraining} 
                alt="Professional fitness training facility" 
                loading="lazy"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
                  <Dumbbell className="w-7 h-7 text-cream" />
                </div>
                <h2 className="section-title mb-0">Physical Conditioning and Strength Restoration</h2>
              </div>
              <p className="text-foreground/80 text-lg mb-6">
                Physical resilience plays an important role in emotional recovery.
              </p>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h3 className="font-serif text-xl text-navy font-medium mb-4">Clients have access to trauma-informed personal training focused on:</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Restoring strength and endurance</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Reducing injury risk</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Supporting stress regulation</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Rebuilding confidence in the body</li>
                </ul>
              </div>
              <p className="text-foreground/70 mt-6">
                All physical training is individualized and adapted to each client's recovery stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nutrition with Image */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
                  <Apple className="w-7 h-7 text-cream" />
                </div>
                <h2 className="section-title mb-0">Nutrition and Brain-Body Healing</h2>
              </div>
              <p className="text-foreground/80 text-lg mb-6">
                Nutrition is integrated into treatment to support mood regulation, energy, sleep, and cognitive functioning.
              </p>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h3 className="font-serif text-xl text-navy font-medium mb-4">Clients receive guidance focused on:</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Nutrition for stress and trauma recovery</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Gut-brain health</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Energy stabilization</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Sustainable lifestyle changes</li>
                </ul>
              </div>
              <p className="text-foreground/70 mt-6">
                This is nutritional support for healing, not dieting.
              </p>
            </div>
            <div>
              <img 
                src={nutritionHealthy} 
                alt="Healthy nutrition for recovery" 
                loading="lazy"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Experiential Services with Image */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="order-2 lg:order-1">
              <img 
                src={equineTherapy} 
                alt="Equine therapy" 
                loading="lazy"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
                  <Leaf className="w-7 h-7 text-cream" />
                </div>
                <h2 className="section-title mb-0">Experiential and Supportive Services</h2>
              </div>
              <p className="text-foreground/80 text-lg mb-6">
                When clinically appropriate, clients may also participate in supportive experiences that promote grounding, connection, and recovery.
              </p>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h3 className="font-serif text-xl text-navy font-medium mb-4">These may include:</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Equine-assisted experiences</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Meditation and mindfulness practices</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Trauma-informed yoga</li>
                  <li className="flex items-start gap-2"><span className="text-accent">•</span> Peer support activities</li>
                </ul>
              </div>
              <p className="text-foreground/70 mt-6">
                All experiences are coordinated with clinical treatment and integrated into the overall care plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coordinated Treatment Model */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="section-title text-center mb-6">Coordinated Treatment Model</h2>
          <div className="text-center space-y-4 text-foreground/80 text-lg">
            <p>
              Care at The Ultimate Wellness Program is intentionally coordinated.
            </p>
            <p>
              Clinicians, peer support staff, fitness professionals, and wellness providers collaborate to ensure treatment is structured, personalized, culturally competent, and clinically appropriate.
            </p>
            <p className="font-medium text-navy">
              This is not fragmented care. It is a coordinated recovery process.
            </p>
          </div>
        </div>
      </section>

      {/* Higher Levels of Care */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-serif text-3xl text-cream font-medium mb-6">Higher Levels of Care</h2>
          <p className="text-cream/80 text-lg mb-4">
            Some individuals may require detoxification or residential treatment before outpatient care is appropriate.
          </p>
          <p className="text-cream/80 text-lg">
            If a higher level of care is clinically indicated, our team will assist with assessment, referral, and coordination to ensure safety and continuity of care.
          </p>
          <div className="mt-8">
            <a
              href="tel:888-797-4268"
              className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded font-medium text-lg transition-colors"
            >
              Call 888-797-4268 to Learn More
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TreatmentApproach;
