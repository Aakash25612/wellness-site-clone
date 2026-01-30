import heroImage from "@/assets/hero-sunset-silhouette.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-cream/80 via-cream/40 to-transparent" />
      
      <div className="relative container mx-auto h-full flex items-center px-4">
        <div className="max-w-xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-tight mb-6">
            <span className="block">Healing the Mind.</span>
            <span className="block">Rebuilding the Body.</span>
            <span className="block">Restoring the Spirit.</span>
          </h1>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
