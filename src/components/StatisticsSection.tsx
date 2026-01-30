import firefightersImage from "@/assets/firefighters-action.jpg";
import policeImage from "@/assets/police-lights.jpg";

const StatisticsSection = () => {
  return (
    <section className="py-16 md:py-24">
      {/* Firefighters Section */}
      <div className="relative mb-16">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${firefightersImage})` }}
        />
        <div className="absolute inset-0 bg-navy/85" />
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-cream font-medium mb-4">
              Firefighters
            </h2>
            <p className="text-cream/90 text-lg max-w-3xl mx-auto">
              Did you know that firefighters are three times more likely to die by suicide than in the line of duty?
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <span className="stat-number text-cream">3x</span>
              <p className="text-cream/80 mt-4 text-lg">
                More likely to die by suicide than in the line of duty
              </p>
            </div>
            <div>
              <span className="stat-number text-cream">20%</span>
              <p className="text-cream/80 mt-4 text-lg">
                Nearly 20% of firefighters suffer from PTSD, compared to 6.8% in the general population
              </p>
            </div>
            <div>
              <span className="stat-number text-cream">50%</span>
              <p className="text-cream/80 mt-4 text-lg">
                Up to 50% of firefighters report serious symptoms of burnout or compassion fatigue
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Law Enforcement Section */}
      <div className="relative">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${policeImage})` }}
        />
        <div className="absolute inset-0 bg-navy/85" />
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-cream font-medium mb-4">
              Law Enforcement
            </h2>
            <p className="text-cream/90 text-lg max-w-3xl mx-auto">
              Did you know that early trauma exposure in law enforcement leads to higher risks of alcohol use, divorce, and sleep disorders?
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 text-center max-w-3xl mx-auto">
            <div>
              <span className="stat-number text-cream">54%</span>
              <p className="text-cream/80 mt-4 text-lg">
                Police officers are 54% more likely to die by suicide than the general public
              </p>
            </div>
            <div>
              <span className="stat-number text-cream">1 in 3</span>
              <p className="text-cream/80 mt-4 text-lg">
                1 in 3 police officers experience PTSD or severe depression
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
