const ProgramIntro = () => {
  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <h2 className="section-title mb-4">
          The Ultimate Wellness Program
        </h2>
        <h3 className="font-serif text-2xl md:text-3xl text-navy mb-8">
          We Accept Workers Comp!
        </h3>
        
        <h4 className="font-serif text-xl md:text-2xl text-navy font-medium mb-8">
          Holistic Wellness Program for First Responders
        </h4>
        
        <div className="space-y-6 text-foreground/80 text-lg leading-relaxed">
          <p>
            This is not group therapy in a beige room. It's an immersive, hands-on healing experience that blends evidence-based trauma therapy with full-body nervous system restoration.
          </p>
          <p>
            If you're feeling overwhelmed, burned out, or stuck in survival mode, you are not alone. Our Intensive Outpatient Program (IOP) is designed for first responders and trauma survivors navigating the effects of chronic stress, PTSD, or emotional exhaustion.
          </p>
          <p>
            Here, healing is collaborative, compassionate, and customized. Our trauma-informed clinicians and wellness professionals walk beside you as you recover—emotionally, physically, and spiritually.
          </p>
        </div>
        
        <div className="mt-12">
          <h5 className="font-serif text-xl text-navy font-medium mb-6">
            What You'll Experience:
          </h5>
          <ul className="space-y-3 text-foreground/80 text-lg">
            <li>• Trauma therapy tailored to your story and goals</li>
            <li>• Whole-body recovery to regulate the nervous system</li>
            <li>• Culturally competent, first responder-informed care</li>
            <li>• A personalized, flexible schedule to fit your life</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProgramIntro;
