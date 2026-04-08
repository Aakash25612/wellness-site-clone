import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DollarSign, Salad, Heart, Brain, Users, Dumbbell } from "lucide-react";
import teamSilhouetteHero from "@/assets/team-silhouette-hero.jpg";
import ginaGallivanPhoto from "@/assets/gina-gallivan-photo.jpg";
import debraBennettPhoto from "@/assets/gina-gallivan.jpg";
import alanCortes from "@/assets/alan-cortes.jpg";
import jeffreyMilleganPhoto from "@/assets/team/jeffrey-millegan.png";
import shonnaHillPhoto from "@/assets/team/shonna-hill.png";
import alejandroZavalaPhoto from "@/assets/team/alejandro-zavala.png";
import austinGrinbergPhoto from "@/assets/team/austin-grinberg.png";
import gabeLaraPhoto from "@/assets/team/gabe-lara.png";
import londonMcBridePhoto from "@/assets/team/london-mcbride.png";
import jasonLoyaPhoto from "@/assets/team/jason-loya.png";
import ericHydePhoto from "@/assets/team/eric-hyde.png";
import lindaBrianSeitzPhoto from "@/assets/team/linda-brian-seitz.png";
import georgeCruzPhoto from "@/assets/team/george-cruz.png";
import braunsonLillyPhoto from "@/assets/team/braunson-lilly.png";
import jannaPaynePhoto from "@/assets/team/janna-payne.png";
import jeanineMangognaPhoto from "@/assets/team/jeanine-mangogna.png";
import danSukolPhoto from "@/assets/team/dan-sukol.png";
import markWershingPhoto from "@/assets/team/mark-wershing.png";
import michelleTascoePhoto from "@/assets/team/michelle-tascoe.png";
import drDisienaPhoto from "@/assets/team/dr-disiena.png";
import ranaParkerPhoto from "@/assets/team/rana-parker.png";
import samReedPhoto from "@/assets/team/sam-reed.png";
import danielDuellPhoto from "@/assets/team/daniel-duell.png";
import jordanAronoffPhoto from "@/assets/team/jordan-aronoff.png";
import tinaAghaiPhoto from "@/assets/team/tina-aghai.png";
import joeStableyPhoto from "@/assets/team/joe-stabley.png";
import jonathanChiaPhoto from "@/assets/team/jonathan-chia.png";
import raulAlarconPhoto from "@/assets/team/raul-alarcon.png";
import ishVerveraPhoto from "@/assets/team/ish-ververa.png";
import jasonHymesPhoto from "@/assets/team/jason-hymes.png";
import barbaraPavloPhoto from "@/assets/team/barbara-pavlo.png";

// Leadership
const leadership = {
  title: "Leadership",
  members: [
    {
      name: "Gina Gallivan, Ph.D., ABPP",
      role: "Founder & Program Architect",
      bio: "Dr. Gina Gallivan is a Licensed and Board-Certified Police and Public Safety Psychologist. With more than 20 years of experience serving over 100 police and public safety agencies, authoring seven books on first responder psychology and resilience, and leading responses to some of the most significant critical incidents in U.S. history, she is a nationally recognized authority in trauma, peer support, and officer wellness. Her leadership includes senior roles within the International Association of Chiefs of Police, authorship of national guidelines, and the creation of Southern California's Regional Peer Support Program.",
      image: ginaGallivanPhoto
    }
  ]
};

// Clinical Team (Section 1 - Comes First)
const clinicalTeamSection = {
  title: "Clinical Team",
  description: "All clinical treatment is provided by licensed mental health professionals with specialized training in police and public safety psychology.",
  subsections: [
    {
      subtitle: "Medical Director",
      members: [
        {
          name: "Daniel Duell, M.D.",
          role: "Board Certified Psychiatrist",
          bio: "Dr. Duell is a board-certified psychiatrist specializing in trauma- and addiction-focused psychiatric care for first responders, including medication-assisted treatment when indicated. His approach emphasizes precise diagnosis and the lowest effective use of medication within an integrated, whole-person treatment model.",
          image: danielDuellPhoto
        },
        {
          name: "Jeffrey Millegan, M.D. MPH DFAPA, CAPT(ret)",
          role: "Board Certified Psychiatrist",
          bio: "Dr. Millegan recently retired from a 21 year career with the Navy that included 2 tours to Iraq, serving as the Navy Psychiatry Specialty Leader and being awarded the Tri-Service Psychiatry lifetime achievement award, Navy Psychiatry lifetime achievement award and Military Health System Trailblazer Award.",
          image: jeffreyMilleganPhoto
        },
        {
          name: "Jason Hymes, M.D., MPH, FAPCM, FASAM, QME",
          role: "Medical Director",
          bio: "Dr. Jason Hymes is a Harvard-trained, board-certified physician with over 40 years of experience in addiction and pain medicine. As Medical Director, he provides expert oversight of withdrawal management, complex medical care, and integrated treatment to support optimal outcomes for first responders and high-performance professionals.",
          image: jasonHymesPhoto
        },
        {
          name: "Joe Stabley",
          role: "Psychiatric Physician's Assistant, Former Combat Medic & Combat Veteran",
          bio: "Joe is a board-certified Physician Assistant with extensive experience in psychiatry, addiction medicine, and trauma-informed care, including work in residential, inpatient, and correctional treatment settings. A retired U.S. Army Special Forces medic and former Battalion Medical Officer, he brings deep operational, medical, and leadership expertise to the care of first responders, veterans, and high-risk populations. His clinical approach integrates psychopharmacology, addiction treatment, and lifestyle medicine within a collaborative, whole-person model of care.",
          image: joeStableyPhoto
        },
        {
          name: "Debra Bennett, PMHNP",
          role: "Psychiatric Mental Health Nurse Practitioner",
          bio: "Debra Bennett is a board-certified Psychiatric Mental Health Nurse Practitioner with over 20 years of experience treating complex mental health and substance use disorders. She specializes in integrative, evidence-based psychiatric care for trauma, PTSD, mood disorders, and addiction, helping first responders achieve stability and long-term recovery.",
          image: debraBennettPhoto
        }
      ]
    },
    {
      subtitle: "Program Director",
      members: [
        {
          name: "Jordan Aronoff",
          role: "Program Director",
          bio: "Jordan brings nearly a decade of healthcare leadership experience overseeing inpatient and outpatient treatment programs, with deep expertise in operations, quality assurance, and patient care systems. He has led multidisciplinary teams, managed complex clinical environments, and guided both daily operations and long-term strategic planning to ensure high standards of care, accountability, and program excellence.",
          image: jordanAronoffPhoto
        }
      ]
    },
    {
      subtitle: "Clinical Director",
      members: [
        {
          name: "Shonna Hill, Psy.D.",
          role: "Clinical Director",
          bio: "Dr. Hill a licensed and highly experienced police and public safety psychologist and former police officer with specialized training in forensic traumatology and emergency crisis response. She has responded as lead psychologist to more than 500 critical incidents, is the creator of a suicide-prevention assessment scale for law enforcement, and has conducted nationally recognized research on officer wellness and social support. Dr. Hill also serves as a POST-certified academy instructor and has extensive experience treating PTSD, complex trauma, and stress-related disorders in first responders, veterans, and their families.",
          image: shonnaHillPhoto
        }
      ]
    },
    {
      subtitle: "Trauma and Addiction Counselors",
      members: [
        {
          name: "Alejandro Zavala, Psy.D., LMFT, CAADC II",
          role: "Trauma and Addiction Counselor",
          bio: "Dr. Zavala has over 12 years of experience treating trauma, substance use disorders, and stress-related conditions. His clinical work focuses on first responders and high-risk populations, with expertise in suicide prevention, addiction treatment, and culturally competent care. He is known for creating psychologically safe, direct, and effective treatment environments that support recovery, resilience, and long-term functioning.",
          image: alejandroZavalaPhoto
        },
        {
          name: "Tina Aghai, LMFT",
          role: "Trauma and Addiction Counselor",
          bio: "Tina Aghai is an addiction specialist who provides individual and group psychotherapy for adults struggling with substance use and co-occurring mental health challenges. She utilizes an insight-oriented, skills-based approach to help clients build self-awareness, develop healthier coping strategies, and achieve sustained recovery.",
          image: tinaAghaiPhoto
        },
        {
          name: "Alan Cortes, LMFT",
          role: "Trauma and Addiction Counselor",
          bio: "Alan works with individuals facing substance use and co-occurring mental health challenges, with a focus on stability, accountability, and long-term recovery. His approach is direct, structured, and grounded in evidence-based treatment, integrating CBT, DBT, Narrative Therapy, and EMDR to support sustainable change.",
          image: alanCortes
        }
      ]
    },
    {
      subtitle: "Clinical Psychologist",
      members: [
        {
          name: "Barbara C. Pavlo, Ph.D.",
          role: "Licensed Clinical Psychologist",
          bio: "Dr. Barbara C. Pavlo is a licensed clinical psychologist with over 25 years of experience and a police psychologist for the Los Angeles Police Department since 2006. An expert in police morale and officer wellness, she provides clinical care, crisis consultation, and specialized support for high-risk operations. She is co-author of The Blue Morale Project and recipient of the LAPD Meritorious Award for suicide prevention.",
          image: barbaraPavloPhoto
        }
      ]
    },
    {
      subtitle: "Behavioral Sleep Medicine Specialist",
      members: [
        {
          name: "Austin Grinberg, Ph.D., DBSM",
          role: "Behavioral Sleep Medicine Specialist",
          bio: "Dr. Grinberg is a California-licensed clinical psychologist and board-certified specialist in Behavioral Sleep Medicine, with expertise in treating insomnia, nightmares, circadian rhythm disorders, and sleep disruption related to trauma and stress. He trains healthcare providers in Cognitive Behavioral Therapy for Insomnia and applies evidence-based behavioral medicine to improve sleep, recovery, and overall functioning in high-stress populations.",
          image: austinGrinbergPhoto
        }
      ]
    }
  ]
};

// Peer Support & Wellness Team (Section 2)
const peerSupportWellnessTeam = {
  title: "Peer Support & Wellness Team",
  members: [
    { name: "Gabe Lara", role: "Regional Peer Support Leader & Case Manager, Retired Police Sgt.", bio: "With decades of law enforcement experience, Gabe brings firsthand understanding of the challenges faced by first responders.", image: gabeLaraPhoto },
    { name: "Ish Ververa", role: "Peer Support/Case Manager, Retired Police Lt.", bio: "Ish combines his extensive police background with compassionate peer support expertise.", image: ishVerveraPhoto },
    { name: "London McBride", role: "Peer Support/Case Manager, Retired Detective", bio: "London's investigative background and empathetic approach make him an invaluable team member.", image: londonMcBridePhoto },
    { name: "Jason Loya", role: "Peer Support/Case Manager, Retired Assistant Fire Chief", bio: "Jason understands the unique pressures of fire service and helps firefighters navigate their recovery.", image: jasonLoyaPhoto },
    { name: "Eric Hyde", role: "Peer Support/Case Manager, Retired Lt.", bio: "Eric's leadership experience translates into effective support for those in crisis.", image: ericHydePhoto },
    { name: "Linda & Brian Seitz", role: "Retired Police Captain", bio: "This dynamic duo brings combined decades of police experience and couples counseling expertise.", image: lindaBrianSeitzPhoto },
    { name: "Jonathan Chia", role: "Army Veteran/Wellness Pioneer & Co-Founder, Reality Center", bio: "Jonathan brings innovative wellness technology and veteran-focused healing approaches.", image: jonathanChiaPhoto },
    { name: "George Cruz", role: "Personal Trainer", bio: "George specializes in trauma-informed fitness training that rebuilds physical and mental resilience.", image: georgeCruzPhoto },
    { name: "Braunson Lilly", role: "Nutritionist and Biohacker", bio: "Braunson optimizes healing through cutting-edge nutrition and biohacking strategies.", image: braunsonLillyPhoto },
    { name: "Janna Payne", role: "Workers' Comp Specialist", bio: "Janna navigates the complex workers' compensation system to ensure you get the coverage you deserve.", image: jannaPaynePhoto },
    { name: "Jeanine Mangogna", role: "Trauma-Informed Yoga Instructor", bio: "Jeanine guides gentle, body-aware yoga practices designed for trauma recovery.", image: jeanineMangognaPhoto },
    { name: "Rana Parker", role: "Law Enforcement/Shift Work Specialist", bio: "Rana addresses the unique health challenges of shift work and irregular schedules.", image: ranaParkerPhoto },
    { name: "Dr. Douglas DiSiena", role: "Chiropractic, Brain Wellness & Nutrition", bio: "Dr. DiSiena provides holistic physical and neurological wellness support.", image: drDisienaPhoto },
    { name: "Sam Reed", role: "Lieutenant/Group Facilitator", bio: "Sam facilitates powerful group sessions that build connection and shared healing.", image: samReedPhoto },
    { name: "Dan Sukol", role: "Chaplain & Retired Police Officer", bio: "Dan provides spiritual support with deep understanding of law enforcement culture.", image: danSukolPhoto },
    { name: "Raul Alarcon", role: "Retired Sgt", bio: "Raul brings sergeant-level experience and peer support expertise.", image: raulAlarconPhoto },
    { name: "Sgt. Mark Wershing", role: "Retired Police Helicopter Pilot", bio: "Mark's unique aviation background provides perspective on high-stress operational roles.", image: markWershingPhoto },
    { name: "Michelle Tascoe", role: "Financial Coaching", bio: "Michelle helps reduce financial stress through practical coaching and planning.", image: michelleTascoePhoto },
  ],
  coachingRoles: [
    {
      icon: DollarSign,
      title: "Financial Wellness Coach",
      description: "Alleviate financial stress with coaching that helps you build a secure financial future, reduce anxiety around money, and align your financial decisions with your long-term well-being."
    },
    {
      icon: Salad,
      title: "Integrative Nutrition Coach",
      description: "Optimize your body and brain through personalized nutrition strategies, gut health support, and evidence-based techniques for peak performance."
    },
    {
      icon: Heart,
      title: "Trauma-Informed Yoga Instructor",
      description: "Reconnect with your body through gentle, trauma-sensitive movement that honors your nervous system and promotes healing from the inside out."
    },
    {
      icon: Brain,
      title: "Mindfulness & Meditation Facilitator",
      description: "Cultivate calm, clarity, and connection through guided practices that lower cortisol, build focus, and reset your stress response system."
    },
    {
      icon: Users,
      title: "Fire & Police Chaplains",
      description: "Receive optional spiritual support grounded in compassion and confidentiality. Our chaplains are experienced in walking alongside first responders through grief, transition, and meaning-making."
    },
    {
      icon: Dumbbell,
      title: "Certified Personal Trainers",
      description: "Rebuild physical resilience, strength, and confidence with training that's safe, empowering, and trauma-informed. Sessions are individualized and focus on restoring balance and energy."
    },
  ]
};

const TeamMemberCard = ({ name, role, bio, image }: { name: string; role: string; bio: string; image?: string }) => (
  <div className="bg-card rounded-lg p-6 shadow-md hover:shadow-lg transition-all border border-border">
    {image ? (
      <img 
        src={image} 
        alt={name} 
        loading="lazy"
        className="w-20 h-20 mx-auto mb-4 rounded-full object-cover"
      />
    ) : (
      <div className="w-20 h-20 mx-auto mb-4 bg-navy rounded-full flex items-center justify-center">
        <span className="font-serif text-xl text-cream font-medium">
          {name.split(" ").map(n => n[0]).join("").slice(0, 2)}
        </span>
      </div>
    )}
    <h3 className="font-serif text-navy font-medium text-xl mb-1 text-center">
      {name}
    </h3>
    <p className="text-accent text-sm text-center mb-3 font-medium">
      {role}
    </p>
    <p className="text-foreground/70 text-sm leading-relaxed">
      {bio}
    </p>
  </div>
);

const LeaderCard = ({ name, role, bio, image }: { name: string; role: string; bio: string; image?: string }) => (
  <div className="bg-card rounded-lg p-8 shadow-lg border border-accent/20 max-w-4xl mx-auto">
    <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
      {image ? (
        <img 
          src={image} 
          alt={name} 
          loading="lazy"
          className="w-32 h-32 rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <div className="w-32 h-32 bg-navy rounded-full flex items-center justify-center flex-shrink-0">
          <span className="font-serif text-3xl text-cream font-medium">
            {name.split(" ").map(n => n[0]).join("").slice(0, 2)}
          </span>
        </div>
      )}
      <div className="text-center md:text-left">
        <p className="text-accent font-medium mb-1">{role}</p>
        <h3 className="font-serif text-navy font-medium text-2xl mb-4">
          {name}
        </h3>
        <p className="text-foreground/70 leading-relaxed">
          {bio}
        </p>
      </div>
    </div>
  </div>
);

const OurTeam = () => {
  return (
    <div className="min-h-screen bg-cream">
      <TopBar />
      <Navigation />
      
      {/* Hero Banner with Image */}
      <section className="relative min-h-[400px] md:min-h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${teamSilhouetteHero})` }}
        />
        <div className="absolute inset-0 bg-navy/75" />
        <div className="relative container mx-auto px-4 py-24 md:py-32 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-medium mb-6">
            Our Team
          </h1>
          <p className="text-cream/90 text-lg md:text-xl max-w-3xl mx-auto">
            A dedicated team of licensed professionals and experienced specialists committed to first responder treatment and recovery
          </p>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">{leadership.title}</h2>
          {leadership.members.map((member, index) => (
            <LeaderCard key={index} {...member} />
          ))}
        </div>
      </section>

      {/* Clinical Team Section (FIRST) */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-4">{clinicalTeamSection.title}</h2>
          <p className="text-foreground/80 text-lg text-center max-w-4xl mx-auto mb-12">
            {clinicalTeamSection.description}
          </p>
          
          {clinicalTeamSection.subsections.map((subsection, idx) => (
            <div key={idx} className="mb-12 last:mb-0">
              <h3 className="font-serif text-2xl text-navy font-medium text-center mb-8">
                {subsection.subtitle}
              </h3>
              <div className={`grid gap-6 ${subsection.members.length === 1 ? 'max-w-2xl mx-auto' : subsection.members.length <= 2 ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto'}`}>
                {subsection.members.map((member, index) => (
                  <TeamMemberCard key={index} {...member} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Peer Support & Wellness Team Section (SECOND) */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">{peerSupportWellnessTeam.title}</h2>
          
          {/* Coaching Roles */}
          <div className="mb-16">
            <h3 className="font-serif text-2xl text-navy font-medium text-center mb-8">
              Our Wellness Team Includes
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {peerSupportWellnessTeam.coachingRoles.map((coach, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:border-accent/50"
                >
                  <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center mb-4">
                    <coach.icon className="w-7 h-7 text-cream" />
                  </div>
                  <h4 className="font-serif text-navy font-medium text-xl mb-3">
                    {coach.title}
                  </h4>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {coach.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Peer Support & Wellness Team Members */}
          <div>
            <h3 className="font-serif text-2xl text-navy font-medium text-center mb-8">
              Meet Our Peer Support & Wellness Specialists
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {peerSupportWellnessTeam.members.map((member, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg p-6 shadow-md hover:shadow-lg transition-all border border-border"
                >
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      loading="lazy"
                      className="w-16 h-16 mx-auto mb-4 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 mx-auto mb-4 bg-navy rounded-full flex items-center justify-center">
                      <span className="font-serif text-lg text-cream font-medium">
                        {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </span>
                    </div>
                  )}
                  <h4 className="font-serif text-navy font-medium text-lg mb-1 text-center">
                    {member.name}
                  </h4>
                  <p className="text-accent text-sm text-center mb-2 font-medium">
                    {member.role}
                  </p>
                  <p className="text-foreground/70 text-xs text-center">
                    {member.bio}
                  </p>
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

export default OurTeam;
