import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Bone, 
  Brain, 
  Heart, 
  Users, 
  Dumbbell, 
  Baby, 
  Wind,
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Bone,
    title: "Musculoskeletal Care",
    description: "Back pain, neck pain, joint issues, and post-fracture rehabilitation.",
  },
  {
    icon: Brain,
    title: "Neurological Rehab",
    description: "Stroke recovery, Parkinson's, spinal cord injuries, and balance disorders.",
  },
  {
    icon: Users,
    title: "Geriatric Care",
    description: "Fall prevention, mobility training, and post-surgery rehabilitation for seniors.",
  },
  {
    icon: Dumbbell,
    title: "Sports Injuries",
    description: "Sports rehabilitation, injury prevention, and return-to-sport conditioning.",
  },
  {
    icon: Heart,
    title: "Women's Health",
    description: "Prenatal care, pelvic floor therapy, and post-surgery recovery.",
  },
  {
    icon: Wind,
    title: "Cardiorespiratory",
    description: "COPD, post-cardiac surgery, and post-COVID rehabilitation.",
  },
  {
    icon: Baby,
    title: "Pediatric Care",
    description: "Developmental delays, cerebral palsy, and postural corrections.",
  },
];

const ServicesOverview = () => {
  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Physiotherapy Care
          </h2>
          <p className="text-muted-foreground">
            From pain relief to full recovery — specialized programs for all age groups and conditions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/services" className="flex items-center gap-2">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
