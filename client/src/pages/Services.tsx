import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Plane, Wrench, Briefcase, UserCheck } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Private Charter",
    description: "On-demand charter services to over 5,000 airports worldwide. We find the perfect aircraft for your mission, schedule, and budget.",
    // private jet luxury service
    image: "https://images.unsplash.com/photo-1583412856488-69335805553e?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: UserCheck,
    title: "Aircraft Management",
    description: "Complete turnkey management for aircraft owners. We handle crew staffing, maintenance, regulatory compliance, and hangaring, offsetting costs through charter revenue.",
    // pilot cockpit
    image: "https://images.unsplash.com/photo-1585828062973-108257211516?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Our certified maintenance teams ensure your aircraft is always airworthy. From routine inspections to AOG support, we keep you flying safely.",
    // mechanic working on plane
    image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Briefcase,
    title: "Sales & Acquisitions",
    description: "Expert guidance for buying or selling aircraft. We provide market analysis, inspection oversight, and contract negotiation to protect your interests.",
    // handshake business
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <section className="bg-slate-900 pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">Our Services</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Comprehensive aviation solutions delivered with precision and expertise.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {services.map((service, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-xl">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-3xl font-display font-bold text-slate-900">{service.title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {service.description}
                </p>
                <div className="pt-2">
                  <Link href="/contact">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-6">Need a custom solution?</h2>
          <p className="text-blue-100 text-lg mb-8">
            Our team is available 24/7 to discuss your specific aviation requirements.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-semibold shadow-lg">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
