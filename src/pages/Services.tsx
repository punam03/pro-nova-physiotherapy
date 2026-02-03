import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/home/CTASection";
import { 
  Bone, 
  Brain, 
  Heart, 
  Users, 
  Dumbbell, 
  Baby, 
  Wind,
  Briefcase,
  CheckCircle
} from "lucide-react";

const serviceCategories = [
  {
    icon: Bone,
    title: "Musculoskeletal & Orthopaedic Conditions",
    items: [
      "Back and neck pain",
      "Slip disc / sciatica",
      "Shoulder pain and frozen shoulder",
      "Knee pain and osteoarthritis",
      "Ligament injuries (ACL, MCL, ankle sprain)",
      "Fracture and post-cast stiffness",
      "Tennis elbow and golfer's elbow",
      "Carpal tunnel syndrome",
      "Postural dysfunctions and muscle imbalance",
    ],
  },
  {
    icon: Brain,
    title: "Neurological Conditions",
    items: [
      "Stroke / paralysis rehabilitation",
      "Parkinson's disease",
      "Multiple sclerosis",
      "Spinal cord injury",
      "Cerebral palsy",
      "Balance and coordination problems",
      "Neuropathy and muscle weakness",
    ],
  },
  {
    icon: Users,
    title: "Geriatric (Elderly) Conditions",
    items: [
      "Age-related weakness and balance problems",
      "Osteoporosis and arthritis",
      "Fall prevention and mobility training",
      "Post-joint replacement rehabilitation",
    ],
  },
  {
    icon: Dumbbell,
    title: "Sports & Fitness-Related Injuries",
    items: [
      "Muscle strain and ligament sprain",
      "Tendinitis and bursitis",
      "Overuse injuries",
      "Post-surgical sports rehabilitation",
      "Return-to-sport conditioning",
    ],
  },
  {
    icon: Heart,
    title: "Women's Health Conditions",
    items: [
      "Prenatal and postnatal back pain",
      "Pelvic floor dysfunction",
      "Urinary incontinence",
      "Post-caesarean and post-hysterectomy rehabilitation",
    ],
  },
  {
    icon: Wind,
    title: "Cardiorespiratory Conditions",
    items: [
      "COPD, asthma, and breathing difficulties",
      "Post-cardiac surgery rehabilitation",
      "Post-COVID fatigue and breathlessness",
    ],
  },
  {
    icon: Baby,
    title: "Pediatric Conditions",
    items: [
      "Developmental delay",
      "Cerebral palsy",
      "Poor posture / flat feet",
      "Muscular dystrophy",
    ],
  },
  {
    icon: Briefcase,
    title: "Other Conditions",
    items: [
      "Work-related repetitive strain injuries",
      "Fibromyalgia and chronic pain syndrome",
      "Postural fatigue and ergonomic issues",
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                Our Services
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Comprehensive Physiotherapy Services
              </h1>
              <p className="text-lg text-muted-foreground">
                From pain relief to full recovery — Pro Nova offers specialized physiotherapy 
                programs for all age groups.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {serviceCategories.map((category, index) => (
                <div
                  key={category.title}
                  className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                      <category.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">{category.title}</h2>
                  </div>
                  <ul className="space-y-3">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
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

export default Services;
