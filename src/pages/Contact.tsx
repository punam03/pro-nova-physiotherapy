import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "Shop no. 3, Khamkar Garden Society, opposite to Bhagvan Mahavir Swami Udyan Dolphin Chowk, Chaitraban, Rajiv Gandhi Nagar, Bibwewadi, Pune, Maharashtra 411037",
    href: "https://www.google.com/maps/dir//Shop+no.+3,+Khamkar+Garden+Society,+opposite+to+Bhagvan+Mahavir+Swami+Udyan+Dolphin+Chowk,+Chaitraban,+Rajiv+Gandhi+Nagar,+Bibwewadi,+Pune,+Maharashtra+411037",
    subtext: "",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+91 93735 63983",
    href: "tel:+919373563983",
  },
  {
    icon: Mail,
    title: "Email",
    content: "pronovaphysio@gmail.com",
    href: "mailto:pronovaphysio@gmail.com",
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: "Mon-Sat: 10 AM – 8 PM",
    subtext: "Sunday: Closed",
  },
];

const faqs = [
  {
    question: "Do I need a doctor's referral to visit?",
    answer: "No, you can book directly without a referral.",
  },
  {
    question: "How long is a typical session?",
    answer: "Usually 30–45 minutes depending on the treatment.",
  },
  {
    question: "Do you offer home physiotherapy?",
    answer: "Yes, we offer home visits upon request.",
  },
  {
    question: "What should I wear for a session?",
    answer: "Comfortable, stretchable clothing is recommended.",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                Contact Us
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Get in Touch
              </h1>
              <p className="text-lg text-muted-foreground">
                We're here to help you recover, move better, and feel stronger.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-8">
                  Contact Information
                </h2>
                <div className="grid sm:grid-cols-2 gap-6 mb-12">
                  {contactInfo.map((info) => (
                    <div
                      key={info.title}
                      className="bg-card rounded-xl p-6 shadow-card"
                    >
                      <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {info.title}
                      </h3>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-primary hover:underline"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{info.content}</p>
                      )}
                      {info.subtext && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {info.subtext}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* WhatsApp Button */}
                <div className="bg-secondary rounded-xl p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                      <MessageCircle className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        WhatsApp Us
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Quick responses on WhatsApp
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <a
                      href="https://api.whatsapp.com/send?phone=919373563983"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Start WhatsApp Chat
                    </a>
                  </Button>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-8">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Your Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Phone
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your condition or query..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                    />
                  </div>
                  <Button type="submit" variant="accent" size="lg" className="w-full">
                    <Send className="w-5 h-5" />
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                  FAQ
                </span>
                <h2 className="text-3xl font-bold text-foreground">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-card rounded-xl p-6 shadow-card"
                  >
                    <h3 className="font-semibold text-foreground mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
