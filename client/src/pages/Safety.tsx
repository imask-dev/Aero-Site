import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, Shield, UserCheck } from "lucide-react";

export default function Safety() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="bg-slate-900 pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">Safety First</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Our commitment to your safety is absolute. It is the foundation of everything we do.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto mb-16">
           <h2 className="text-3xl font-display font-bold text-slate-900 mb-6 text-center">Rigorous Standards, Peace of Mind</h2>
           <p className="text-lg text-slate-600 leading-relaxed text-center">
             At SkyLimit Aviation, we don't just meet regulatory requirements—we exceed them. Our safety management system (SMS) is integrated into every aspect of our operations, from pilot training to aircraft maintenance.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
             <img 
               src="https://pixabay.com/get/g168f4b3680f7fd9a70e26fb2c82da594bf6616217a4abcae7f433e2d59f4220c983fd903d6598b88781ae67761940492ded5df2785f3058148c0074fd4ce4623_1280.jpg" 
               alt="Pilot Checklist" 
               className="rounded-2xl shadow-xl w-full h-[400px] object-cover" 
             />
          </div>
          <div className="flex flex-col justify-center space-y-8">
            <div className="flex items-start">
              <div className="bg-primary/10 p-3 rounded-lg mr-4 shrink-0">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">ARG/US Platinum Rated</h3>
                <p className="text-slate-600">We hold the highest safety rating in the industry, demonstrating our commitment to operational excellence and best practices.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary/10 p-3 rounded-lg mr-4 shrink-0">
                <UserCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Experienced Crew</h3>
                <p className="text-slate-600">Our pilots average over 5,000 flight hours and undergo rigorous bi-annual simulator training for every specific aircraft type they fly.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary/10 p-3 rounded-lg mr-4 shrink-0">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Maintenance Protocols</h3>
                <p className="text-slate-600">Every aircraft undergoes comprehensive pre-flight and post-flight inspections by certified mechanics to ensure total airworthiness.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
