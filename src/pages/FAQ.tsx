import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import meditationHero from "@/assets/meditation-hero.jpg";

const faqs = [
  {
    category: "Program Basics",
    questions: [
      {
        q: "What is the Intensive Outpatient Program (IOP)?",
        a: "Our IOP is a licensed, structured treatment program designed specifically for first responders and trauma survivors. This is not a retreat or coaching program—it is real clinical treatment combining evidence-based trauma therapy with holistic wellness services. The program includes individual therapy, group therapy led by police and public safety psychologists, psychiatric support, physical training, yoga, nutrition coaching, and more. Treatment is intensive but flexible, allowing you to maintain your daily responsibilities while focusing on recovery."
      },
      {
        q: "Who is this program for?",
        a: "Our program is designed for first responders (police officers, firefighters, EMTs, dispatchers, corrections officers), military veterans, and their families. It's ideal for those experiencing PTSD, burnout, chronic stress, depression, anxiety, or anyone seeking comprehensive trauma recovery support from licensed professionals who understand first responder culture."
      },
      {
        q: "How long does the program last?",
        a: "The core treatment program runs for 12 weeks, typically 3-5 days per week, 4-6 hours per day. However, we personalize the schedule based on your clinical needs, work schedule, and treatment progress. Some participants may benefit from extended treatment or aftercare coordination."
      },
      {
        q: "Is this only group therapy?",
        a: "No, this is not only group therapy. Our program includes both individual and group therapy. While group sessions provide valuable peer support and connection, you'll also receive dedicated one-on-one therapy with a licensed clinician tailored to your specific needs and trauma history. All clinical treatment is provided by licensed mental health professionals."
      },
    ]
  },
  {
    category: "Insurance & Payment",
    questions: [
      {
        q: "Do you accept Workers' Compensation?",
        a: "Yes! We accept Workers' Compensation for work-related trauma and PTSD. Our team includes a Workers' Comp Specialist who can help navigate the claims process and ensure you receive the coverage you're entitled to."
      },
      {
        q: "What insurance do you accept?",
        a: "We work with most major insurance providers and can verify your benefits before you begin. Our admissions team will help you understand your coverage and any out-of-pocket costs. We also offer payment plans for self-pay clients."
      },
      {
        q: "How much does the program cost?",
        a: "Program costs vary based on your specific treatment plan and insurance coverage. Contact our admissions team for a personalized quote and benefits verification. We're committed to making care accessible."
      },
    ]
  },
  {
    category: "Getting Started",
    questions: [
      {
        q: "How do I get started?",
        a: "Simply fill out our contact form or call us at 888-797-4268. We'll schedule a confidential intake assessment where we learn about your history, needs, and goals. From there, we'll create a personalized treatment plan and help you begin your recovery."
      },
      {
        q: "Is everything confidential?",
        a: "Absolutely. We maintain strict confidentiality in accordance with HIPAA regulations. Your privacy is protected, and we understand the unique concerns first responders may have about seeking mental health treatment."
      },
      {
        q: "Can I continue working while in the program?",
        a: "Yes, our program is designed to be intensive yet flexible. We work around your schedule and can accommodate shift work. Many participants continue working or are on leave during treatment. We'll help you find the right balance."
      },
      {
        q: "Do you offer virtual/telehealth options?",
        a: "Yes, we offer telehealth options for certain services and can create hybrid treatment plans. However, many of our wellness modalities (physical training, yoga, experiential therapy) require in-person participation for maximum benefit."
      },
    ]
  },
  {
    category: "Treatment & Approach",
    questions: [
      {
        q: "What makes your program different from traditional therapy?",
        a: "Our program goes beyond talk therapy to address trauma on every level—mental, physical, emotional, and spiritual. This is licensed clinical treatment combining evidence-based therapies like EMDR and CBT with somatic practices, physical fitness, nutrition, peer support from retired first responders, and experiential therapy. It's whole-person treatment from professionals who understand first responder culture."
      },
      {
        q: "Will I be treated by people who understand first responders?",
        a: "Yes. Our entire clinical team is trained in first responder culture and many are retired police officers, firefighters, and military veterans themselves. All clinical treatment is provided by licensed mental health professionals with specialized training in police and public safety psychology. We understand the unique stressors, culture, and challenges you face."
      },
      {
        q: "What if I'm not ready to talk about my trauma?",
        a: "That's okay. Treatment happens at your pace. We have multiple therapeutic approaches, and not all require immediately discussing traumatic events. We'll meet you where you are and build trust together."
      },
      {
        q: "What if I need a higher level of care?",
        a: "If a higher level of care such as detox or residential treatment is clinically indicated, our admissions team will assist with assessment, referral, and coordination to ensure safety and continuity of care."
      },
    ]
  },
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      
      {/* Hero Banner with Image */}
      <section className="relative min-h-[350px] md:min-h-[400px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${meditationHero})` }}
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative container mx-auto px-4 py-20 md:py-28 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-medium mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-cream/90 text-lg md:text-xl max-w-3xl mx-auto">
            Find answers to common questions about our Intensive Outpatient Program, insurance, and how to get started.
          </p>
        </div>
      </section>
      
      {/* FAQ Sections */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 max-w-4xl">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="font-serif text-2xl text-navy font-medium mb-6">
                {category.category}
              </h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${categoryIndex}-${index}`}
                    className="bg-card rounded-lg shadow-sm border border-border px-6"
                  >
                    <AccordionTrigger className="text-left font-medium text-navy hover:no-underline py-6">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-foreground/80 pb-6 leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>
      
      {/* Still Have Questions */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl text-cream font-medium mb-4">
            Still Have Questions?
          </h2>
          <p className="text-cream/80 text-lg mb-6 max-w-2xl mx-auto">
            Our team is here to help. Contact us for a confidential conversation about your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:888-797-4268"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded font-medium transition-colors"
            >
              Call 888-797-4268
            </a>
            <a
              href="/admissions"
              className="bg-transparent border-2 border-cream text-cream hover:bg-cream hover:text-navy px-8 py-3 rounded font-medium transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default FAQ;
