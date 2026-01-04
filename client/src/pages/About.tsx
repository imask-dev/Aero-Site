import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Header */}
      <section className="bg-slate-900 pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-4"
          >
            About Us
          </motion.h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Redefining the standards of private aviation through excellence and dedication.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 lg:order-1">
            {/* team meeting aviation office */}
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop" 
              alt="Our Team" 
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">Our History</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">A Legacy of Excellence</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
              Founded in 2010 by a group of veteran pilots and aviation executives, SkyLimit Aviation began with a single vision: to create a charter company that puts the passenger experience above all else.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              What started with two aircraft has grown into a premier global aviation firm. Today, we manage a diverse fleet and serve clients ranging from Fortune 500 executives to heads of state and touring entertainers. Our growth is a testament to our unwavering commitment to safety, service, and reliability.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h4 className="text-xl font-bold mb-4 font-display text-slate-900">Our Mission</h4>
            <p className="text-slate-600">
              To provide the safest, most efficient, and most comfortable private aviation solutions, tailored to the unique needs of every client.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h4 className="text-xl font-bold mb-4 font-display text-slate-900">Our Vision</h4>
            <p className="text-slate-600">
              To be the world's most trusted partner in private aviation, setting the industry benchmark for operational excellence.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h4 className="text-xl font-bold mb-4 font-display text-slate-900">Our Values</h4>
            <p className="text-slate-600">
              Safety without compromise. Integrity in every interaction. Excellence in every detail. Client privacy above all.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
