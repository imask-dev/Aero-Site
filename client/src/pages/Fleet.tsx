import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Users, Gauge, Calendar } from "lucide-react";

interface AircraftCategory {
  title: string;
  description: string;
  specs: {
    passengers: string;
    range: string;
    speed: string;
  };
  image: string;
  models: string[];
}

const fleet: AircraftCategory[] = [
  {
    title: "Light Jets",
    description: "Perfect for short to mid-range trips. Light jets offer speed and comfort for small groups, accessing smaller airports closer to your destination.",
    specs: { passengers: "6-8", range: "1,500 nm", speed: "450 kts" },
    models: ["Citation CJ3", "Phenom 300", "Learjet 75"],
    // light jet exterior
    image: "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Midsize Jets",
    description: "Balancing range and comfort, midsize jets provide stand-up cabins and coast-to-coast capability for business travel.",
    specs: { passengers: "8-9", range: "3,000 nm", speed: "500 kts" },
    models: ["Citation XLS+", "Hawker 900XP", "Challenger 350"],
    // midsize jet interior
    image: "https://images.unsplash.com/photo-1616622830880-928929e47264?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Heavy Jets",
    description: "The ultimate in luxury and performance. Heavy jets feature spacious cabins, full galleys, and intercontinental range for long-haul flights.",
    specs: { passengers: "10-16", range: "6,000+ nm", speed: "550 kts" },
    models: ["Gulfstream G650", "Global 6000", "Falcon 8X"],
    // heavy jet exterior
    image: "https://images.unsplash.com/photo-1542296332-2e44a996aa0b?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Fleet() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <section className="bg-slate-900 pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">Our Fleet</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From agile light jets to intercontinental heavy jets, we have the perfect aircraft for every mission.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12">
          {fleet.map((category, idx) => (
            <div key={idx} className="bg-card rounded-3xl overflow-hidden shadow-xl border border-border/50 flex flex-col md:flex-row">
              <div className="md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold md:hidden">{category.title}</h3>
              </div>
              
              <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="text-3xl font-display font-bold text-foreground mb-4 hidden md:block">{category.title}</h3>
                <p className="text-muted-foreground mb-8 text-lg">
                  {category.description}
                </p>
                
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <Users className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Pax</div>
                    <div className="font-semibold text-foreground">{category.specs.passengers}</div>
                  </div>
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <Calendar className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Range</div>
                    <div className="font-semibold text-foreground">{category.specs.range}</div>
                  </div>
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <Gauge className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Speed</div>
                    <div className="font-semibold text-foreground">{category.specs.speed}</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-sm font-semibold uppercase text-muted-foreground mb-2">Popular Models</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.models.map(model => (
                      <span key={model} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                        {model}
                      </span>
                    ))}
                  </div>
                </div>

                <Link href="/contact">
                  <Button className="w-full md:w-auto">Request Quote for {category.title}</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
