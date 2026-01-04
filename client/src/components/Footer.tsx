import { Link } from "wouter";
import { Plane, Instagram, Twitter, Linkedin, Facebook, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4 cursor-pointer">
              <Plane className="h-6 w-6 text-primary -rotate-45" />
              <span className="font-display font-bold text-xl text-white">
                SkyLimit<span className="text-primary">Aviation</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Redefining luxury air travel with uncompromising safety, privacy, and flexibility. Your journey begins the moment you contact us.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-slate-400 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/fleet" className="text-slate-400 hover:text-primary transition-colors">The Fleet</Link></li>
              <li><Link href="/safety" className="text-slate-400 hover:text-primary transition-colors">Safety First</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-slate-400">Private Charter</li>
              <li className="text-slate-400">Aircraft Management</li>
              <li className="text-slate-400">Acquisitions & Sales</li>
              <li className="text-slate-400">Maintenance</li>
              <li className="text-slate-400">Medical Transport</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3 text-slate-400">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>123 Aviation Way, Hangar 7<br />Teterboro, NJ 07608</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+1 (800) SKY-LIMIT</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>charter@skylimit.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} SkyLimit Aviation. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
