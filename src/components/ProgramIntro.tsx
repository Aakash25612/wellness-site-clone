const ProgramIntro = () => {
  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <h2 className="section-title mb-4">
          The Ultimate Wellness Program
        </h2>
        <h3 className="font-serif text-2xl md:text-3xl text-navy mb-8">
          We Accept Workers' Comp!
        </h3>
        
        <h4 className="font-serif text-xl md:text-2xl text-navy font-medium mb-8">
          Intensive Outpatient Program for First Responders
        </h4>
        
        <div className="space-y-6 text-foreground/80 text-lg leading-relaxed">
          <p>
            This is not group therapy in a beige room. It's a structured, clinically supervised treatment program that combines evidence-based trauma therapy with comprehensive wellness support.
          </p>
          <p>
            If you're feeling overwhelmed, burned out, or stuck in survival mode, you are not alone. Our Intensive Outpatient Program (IOP) is designed for first responders and trauma survivors navigating the effects of chronic stress, PTSD, or emotional exhaustion.
          </p>
          <p>
            Here, treatment is collaborative, clinically focused, and customized. Our licensed clinicians and wellness professionals work together to support your recovery—emotionally, physically, and spiritually.
          </p>
        </div>
        
        <div className="mt-12">
          <h5 className="font-serif text-xl text-navy font-medium mb-6">
            What You'll Experience:
          </h5>
          <ul className="space-y-3 text-foreground/80 text-lg">
            <li>• Individual trauma therapy (EMDR, CBT) tailored to your history and goals</li>
            <li>• Group therapy led by police and public safety psychologists</li>
            <li>• Psychiatric support and medication management when indicated</li>
            <li>• Culturally competent, first responder-informed clinical care</li>
            <li>• Experiential therapy including equine therapy, yoga, and meditation</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProgramIntro;
