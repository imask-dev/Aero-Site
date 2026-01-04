import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40 z-10" />
          {/* landing page hero - private jet interior luxury */}
          <img 
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Private Jet Interior" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6">
              Your World, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">Without Limits</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 mb-8 max-w-2xl font-light leading-relaxed">
              Experience the pinnacle of private aviation. Whether for business or leisure, SkyLimit Aviation delivers uncompromising safety, privacy, and personalized service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full">
                  Request a Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/fleet">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full">
                  Explore Our Fleet
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-2">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">Elevating Your Journey</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-card p-8 rounded-2xl shadow-lg border border-border/50 hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-bold mb-3">Unmatched Safety</h4>
              <p className="text-muted-foreground leading-relaxed">
                Our fleet adheres to the rigorous safety standards. We employ only the most experienced pilots and maintain strict maintenance protocols.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-card p-8 rounded-2xl shadow-lg border border-border/50 hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-bold mb-3">Time Efficiency</h4>
              <p className="text-muted-foreground leading-relaxed">
                Skip the lines and delays. Arrive just 15 minutes before departure and land closer to your final destination at thousands of executive airports.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-card p-8 rounded-2xl shadow-lg border border-border/50 hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-bold mb-3">Premium Service</h4>
              <p className="text-muted-foreground leading-relaxed">
                From gourmet catering to ground transportation, our concierge team handles every detail of your itinerary with precision and care.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual Break / Image Section */}
      <section className="relative py-32 bg-slate-900">
         <div className="absolute inset-0 opacity-40">
           {/* private jet exterior runway */}
           <img 
             src="https://pixabay.com/get/g08f765491ba7bbedf7536d1fb8bb9287c5f3b0ead292c843d48d645faae9e97b4a5b87c14a37c24a61e4c9667a2d7001eeae9d65a8be33f196365b8cb87ac6e4_1280.jpg" 
             alt="Private Jet on Runway" 
             className="w-full h-full object-cover"
           />
         </div>
         <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
           <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Ready to fly on your terms?</h2>
           <p className="text-slate-200 text-lg mb-8 max-w-2xl mx-auto">
             Access over 5,000 aircraft worldwide. No membership fees, no black-out dates. Just simple, transparent private charter.
           </p>
           <Link href="/contact">
             <Button className="bg-white text-slate-900 hover:bg-slate-100 font-semibold px-8 py-6 rounded-full text-lg">
               Contact Our Team
             </Button>
           </Link>
         </div>
      </section>

      <Footer />
    </div>
  );
}
