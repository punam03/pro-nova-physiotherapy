import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/home/CTASection";
import { Target, Eye, Heart, BookOpen } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We treat every patient with empathy, understanding their unique journey to recovery.",
  },
  {
    icon: Target,
    title: "Expertise",
    description: "Our team holds advanced certifications and stays updated with the latest techniques.",
  },
  {
    icon: BookOpen,
    title: "Integrity",
    description: "Honest communication and transparent treatment plans you can trust.",
  },
  {
    icon: Eye,
    title: "Continuous Learning",
    description: "We constantly evolve our methods to provide the best possible care.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                About Us
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About Pro Nova Physiotherapy
              </h1>
              <p className="text-lg text-muted-foreground">
                Your trusted partner in holistic and compassionate healing.
              </p>
            </div>
          </div>
        </section>

        {/* About Content */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Image */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={aboutImage}
                    alt="Pro Nova Physiotherapy clinic"
                    className="w-full h-[500px] object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Restoring Health, One Patient at a Time
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    At Pro Nova Physiotherapy, we believe in holistic and compassionate healing. 
                    Our goal is to restore every patient's strength, confidence, and independence 
                    through scientifically proven physiotherapy techniques.
                  </p>
                  <p>
                    Our clinic specializes in musculoskeletal, neurological, and sports rehabilitation 
                    — helping patients regain functional mobility and long-term wellness.
                  </p>
                  <p>
                    With extended hours from 10 AM to 9 PM, we ensure that quality care is 
                    accessible when you need it most.
                  </p>
                </div>

                {/* Mission & Vision */}
                <div className="mt-8 grid sm:grid-cols-2 gap-6">
                  <div className="bg-secondary rounded-xl p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">Our Mission</h3>
                    <p className="text-sm text-muted-foreground">
                      To empower people to move without pain and live active, fulfilling lives.
                    </p>
                  </div>
                  <div className="bg-secondary rounded-xl p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Eye className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">Our Vision</h3>
                    <p className="text-sm text-muted-foreground">
                      To become Pune's most trusted physiotherapy and rehabilitation clinic.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                What We Stand For
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-elevated transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
