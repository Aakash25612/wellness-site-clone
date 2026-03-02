import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import welcomeReception from "@/assets/welcome-reception.jpg";
import facilityExterior from "@/assets/facility-exterior.jpg";

const steps = [
  {
    number: "01",
    title: "Reach Out",
    description: "Fill out our contact form or call us. We'll respond within 24 hours to schedule your initial consultation."
  },
  {
    number: "02",
    title: "Intake Assessment",
    description: "Meet with our clinical team for a confidential assessment. We'll discuss your history, needs, and treatment goals."
  },
  {
    number: "03",
    title: "Insurance Verification",
    description: "Our team will verify your insurance benefits or Workers' Comp coverage and explain any costs."
  },
  {
    number: "04",
    title: "Treatment Plan",
    description: "We'll create a customized treatment plan tailored to your specific clinical needs and schedule."
  },
  {
    number: "05",
    title: "Begin Treatment",
    description: "Start your treatment with your dedicated team of licensed clinicians, peer support specialists, and wellness professionals."
  },
];

const Admissions = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      
      {/* Hero Banner with Image */}
      <section className="relative min-h-[400px] md:min-h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${welcomeReception})` }}
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative container mx-auto px-4 py-24 md:py-32 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-medium mb-6">
            Start Your Treatment
          </h1>
          <p className="text-cream/90 text-lg md:text-xl max-w-3xl mx-auto">
            Take the first step toward recovery. Our compassionate team is here to guide you through the admissions process.
          </p>
        </div>
      </section>
      
      {/* Admissions Process */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">The Admissions Process</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16 h-16 bg-navy rounded-full flex items-center justify-center">
                    <span className="font-serif text-xl text-cream font-bold">{step.number}</span>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="font-serif text-xl text-navy font-medium mb-2">{step.title}</h3>
                    <p className="text-foreground/70">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facility Image */}
      <section className="py-0">
        <div className="relative h-[300px] md:h-[400px]">
          <img 
            src={facilityExterior} 
            alt="Our clinical facility" 
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
            <p className="text-cream text-lg md:text-xl font-serif max-w-2xl mx-auto">
              A welcoming environment for your healing journey
            </p>
          </div>
        </div>
      </section>

      {/* Higher Level of Care Notice */}
      <section className="py-12 bg-cream-dark">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-card border-l-4 border-accent p-6 rounded-r-lg shadow-md">
            <h3 className="font-serif text-xl text-navy font-medium mb-3">Need Residential or Detox Care?</h3>
            <p className="text-foreground/80">
              If a higher level of care such as detox or residential treatment is clinically indicated, our admissions team will assist with assessment, referral, and coordination.
            </p>
            <a href="tel:888-797-4268" className="inline-block mt-4 text-accent font-medium hover:underline">
              Call 888-797-4268 to discuss your options →
            </a>
          </div>
        </div>
      </section>
      
      {/* Contact Information */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Contact Information</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-card p-6 rounded-lg shadow-md text-center">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-cream" />
              </div>
              <h3 className="font-serif text-lg text-navy font-medium mb-2">24/7 Helpline</h3>
              <a href="tel:888-797-4268" className="text-accent hover:underline font-semibold">
                888-797-4268
              </a>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md text-center">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-cream" />
              </div>
              <h3 className="font-serif text-lg text-navy font-medium mb-2">Email Us</h3>
              <a href="mailto:info@ultimatewellnessprogram.com" className="text-accent hover:underline text-sm">
                info@ultimatewellnessprogram.com
              </a>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md text-center">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-cream" />
              </div>
              <h3 className="font-serif text-lg text-navy font-medium mb-2">Location</h3>
              <p className="text-foreground/70 text-sm">Southern California</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md text-center">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-cream" />
              </div>
              <h3 className="font-serif text-lg text-navy font-medium mb-2">Hours</h3>
              <p className="text-foreground/70 text-sm">24/7 Support Available</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* What to Expect */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="section-title text-center mb-8">What to Expect</h2>
          <div className="bg-card p-8 rounded-lg shadow-md">
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-xl text-navy font-medium mb-2">Confidentiality</h3>
                <p className="text-foreground/70">
                  Your privacy is protected by HIPAA. We understand the unique concerns first responders have about seeking mental health treatment, and we maintain strict confidentiality.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-navy font-medium mb-2">No Pressure</h3>
                <p className="text-foreground/70">
                  The initial consultation is just a conversation. There's no obligation to enroll. We're here to answer your questions and help you understand your options.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-navy font-medium mb-2">Insurance Support</h3>
                <p className="text-foreground/70">
                  We accept most major insurance providers and Workers' Compensation. Our admissions team will verify your benefits and explain any costs before you begin.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-navy font-medium mb-2">Immediate Support</h3>
                <p className="text-foreground/70">
                  If you're in crisis, call our 24/7 helpline at 888-797-4268. For immediate emergencies, dial 911 or the National Suicide Hotline at 988.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Admissions;
