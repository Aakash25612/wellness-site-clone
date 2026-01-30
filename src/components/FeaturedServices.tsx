const FeaturedServices = () => {
  return (
    <section className="py-16 md:py-24 bg-navy">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="font-serif text-2xl md:text-3xl text-cream font-medium mb-8">
            Featured Services
          </h2>
          
          <div className="space-y-6 text-cream/90 text-lg leading-relaxed">
            <p>
              Our approach emphasizes preventative wellness—helping individuals build resilience, manage stress proactively, and address challenges before they escalate into more serious mental health concerns.
            </p>
            <p>
              We offer a full spectrum of wellness services, from psychological assessments and trauma-informed therapy to peer support training, wellness boot camps, and couples workshops.
            </p>
            <p>
              By integrating physical, emotional, and psychological care, we promote lasting well-being for those who serve our communities.
            </p>
            <p className="font-medium text-cream">
              Our mission is to protect and strengthen the mental health of first responders through compassionate, expert-driven, and holistic support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
